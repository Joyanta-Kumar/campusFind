-- CampusFind v1.0: run once in Supabase > SQL Editor on a new project
create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text not null, full_name text not null,
  role text not null default 'student' check (role in ('student','admin')));
create table public.items (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles,
  type text not null check (type in ('lost','found')),
  name text not null check (char_length(trim(name)) between 2 and 60),
  category text not null check (category in ('ID card','Keys','Phone','Electronics','Books','Bag or wallet','Clothing','Other')),
  location text not null check (char_length(trim(location)) between 2 and 80),
  item_date date not null,
  description text not null check (char_length(trim(description)) between 5 and 500),
  photo_path text,
  status text not null default 'pending_review' check (status in ('pending_review','active','claim_pending','returned','rejected')),
  created_at timestamptz not null default now());
create table public.item_private (
  item_id uuid primary key references public.items on delete cascade,
  details text not null check (char_length(details) <= 500));
create table public.claims (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references public.items on delete cascade,
  claimant_id uuid not null references public.profiles,
  proof text not null check (char_length(trim(proof)) between 20 and 500),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  decided_by uuid references public.profiles, decided_at timestamptz);
create unique index one_pending_claim on public.claims (item_id) where status = 'pending';

create function public.new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  -- To allow only university accounts, remove the two dashes and edit the domain:
  -- if new.email not like '%@youruniversity.edu' then raise exception 'University email only'; end if;
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  return new;
end $$;
create trigger on_signup after insert on auth.users for each row execute function public.new_user();

create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin') $$;

-- Signed-in users may only READ, and only the rows these rules allow
alter table public.profiles enable row level security;
alter table public.items enable row level security;
alter table public.item_private enable row level security;
alter table public.claims enable row level security;
revoke all on public.profiles, public.items, public.item_private, public.claims from anon, authenticated;
grant select on public.profiles, public.items, public.item_private, public.claims to authenticated;
create policy p_read on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
create policy c_read on public.claims for select to authenticated using (claimant_id = auth.uid() or public.is_admin());
create policy i_read on public.items for select to authenticated using (
  status = 'active' or reporter_id = auth.uid() or public.is_admin()
  or exists (select 1 from public.claims c where c.item_id = items.id and c.claimant_id = auth.uid()));
create policy d_read on public.item_private for select to authenticated using (
  public.is_admin() or exists (select 1 from public.items i where i.id = item_id and i.reporter_id = auth.uid()));

-- All changes go through these functions
create function public.report_item(p_type text, p_name text, p_category text, p_location text,
  p_date date, p_description text, p_details text, p_photo text) returns void
language plpgsql security definer set search_path = '' as $$
declare new_id uuid;
begin
  if auth.uid() is null then raise exception 'Please sign in'; end if;
  if p_date > (now() at time zone 'Asia/Dhaka')::date then raise exception 'Date cannot be in the future'; end if;
  if p_type = 'found' and char_length(trim(coalesce(p_details,''))) < 5 then raise exception 'Add private details for a found item'; end if;
  if p_photo is not null and p_photo not like auth.uid()::text || '/%' then raise exception 'Invalid photo'; end if;
  if (select count(*) from public.items where reporter_id = auth.uid() and status = 'pending_review') >= 10
    then raise exception 'You already have 10 reports waiting for review'; end if;
  insert into public.items (reporter_id, type, name, category, location, item_date, description, photo_path)
  values (auth.uid(), p_type, p_name, p_category, p_location, p_date, p_description, p_photo) returning id into new_id;
  insert into public.item_private values (new_id, coalesce(p_details,''));
end $$;

create function public.claim_item(p_item uuid, p_proof text) returns void
language plpgsql security definer set search_path = '' as $$
declare it public.items;
begin
  if auth.uid() is null then raise exception 'Please sign in'; end if;
  select * into it from public.items where id = p_item for update;
  if it.id is null or it.type <> 'found' or it.status <> 'active' then raise exception 'This item cannot be claimed now'; end if;
  if it.reporter_id = auth.uid() then raise exception 'You cannot claim your own report'; end if;
  insert into public.claims (item_id, claimant_id, proof) values (p_item, auth.uid(), p_proof);
  update public.items set status = 'claim_pending' where id = p_item;
end $$;

create function public.review_item(p_item uuid, p_to text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Administrators only'; end if;
  update public.items set status = p_to where id = p_item and
    ((status = 'pending_review' and p_to in ('active','rejected')) or (status = 'active' and p_to = 'rejected'));
  if not found then raise exception 'That status change is not allowed'; end if;
end $$;

create function public.decide_claim(p_claim uuid, p_approve boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare cl public.claims;
begin
  if not public.is_admin() then raise exception 'Administrators only'; end if;
  select * into cl from public.claims where id = p_claim for update;
  if cl.id is null or cl.status <> 'pending' then raise exception 'Claim already decided'; end if;
  if cl.claimant_id = auth.uid() then raise exception 'You cannot decide your own claim'; end if;
  update public.claims set status = case when p_approve then 'approved' else 'rejected' end,
    decided_by = auth.uid(), decided_at = now() where id = p_claim;
  if not p_approve then update public.items set status = 'active' where id = cl.item_id; end if;
end $$;

create function public.mark_returned(p_item uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'Administrators only'; end if;
  update public.items i set status = 'returned' where i.id = p_item and (
    (i.type = 'lost' and i.status = 'active') or (i.status = 'claim_pending'
    and exists (select 1 from public.claims c where c.item_id = i.id and c.status = 'approved')));
  if not found then raise exception 'Item cannot be marked returned yet'; end if;
end $$;

revoke execute on all functions in schema public from public, anon;
grant execute on function public.is_admin, public.report_item, public.claim_item,
  public.review_item, public.decide_claim, public.mark_returned to authenticated;

-- Private photo storage
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 1048576, array['image/jpeg']);
create policy photo_add on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy photo_read on storage.objects for select to authenticated using (
  bucket_id = 'photos' and ((storage.foldername(name))[1] = auth.uid()::text
  or exists (select 1 from public.items i where i.photo_path = storage.objects.name)));
