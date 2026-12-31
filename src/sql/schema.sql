create table profiles(
 id uuid primary key references auth.users on delete cascade,
 email text not null, full_name text,
 role text not null default 'STUDENT' check(role in('STUDENT','ADMIN')),
 account_status text not null default 'UNVERIFIED' check(account_status in('UNVERIFIED','PENDING','VERIFIED','REJECTED','SUSPENDED')),
 student_id text, department text, academic_year text);
create table item_reports(
 id uuid primary key default gen_random_uuid(),
 reporter_id uuid not null references profiles,
 report_type text not null check(report_type in('LOST','FOUND')),
 item_name text not null,
 category text not null check(category in('Electronics','Documents','Bags','Clothing','Accessories','Keys','Other')),
 public_description text not null, private_details text not null,
 location text not null, incident_date date not null,
 status text not null default 'PENDING_REVIEW' check(status in('PENDING_REVIEW','ACTIVE','CLAIM_PENDING','RETURNED','REJECTED','CLOSED')),
 returned_by uuid, returned_at timestamptz, created_at timestamptz not null default now());
create table claims(
 id uuid primary key default gen_random_uuid(),
 report_id uuid not null references item_reports,
 claimant_id uuid not null references profiles,
 written_proof text not null,
 status text not null default 'PENDING' check(status in('PENDING','APPROVED','REJECTED','WITHDRAWN','UNSUCCESSFUL')),
 created_at timestamptz not null default now());
create unique index one_approved on claims(report_id) where status='APPROVED';
create unique index one_pending on claims(report_id,claimant_id) where status='PENDING';
create table notifications(id bigint generated always as identity primary key,
 user_id uuid not null references profiles, message text not null, created_at timestamptz default now());
create table activity_logs(id bigint generated always as identity primary key,
 admin_id uuid not null references profiles, action text not null, target_id uuid not null, created_at timestamptz default now());

create function submit_claim(p_user uuid,p_report uuid,p_proof text) returns void language plpgsql as $$
declare r item_reports;
begin
 select * into r from item_reports where id=p_report for update;
 if r.id is null or r.report_type<>'FOUND' or r.status not in('ACTIVE','CLAIM_PENDING') or r.reporter_id=p_user
    or exists(select 1 from claims where report_id=p_report and status='APPROVED')
 then raise exception 'This item cannot be claimed'; end if;
 insert into claims(report_id,claimant_id,written_proof) values(p_report,p_user,p_proof);
 update item_reports set status='CLAIM_PENDING' where id=p_report;
end $$;

create function reopen_if_unclaimed(p_report uuid) returns void language sql as $$
 update item_reports set status='ACTIVE' where id=p_report and status='CLAIM_PENDING'
 and not exists(select 1 from claims where report_id=p_report and status in('PENDING','APPROVED'));
$$;

create function withdraw_claim(p_user uuid,p_claim uuid) returns void language plpgsql as $$
declare rid uuid;
begin
 select report_id into rid from claims where id=p_claim and claimant_id=p_user;
 perform 1 from item_reports where id=rid for update;
 update claims set status='WITHDRAWN' where id=p_claim and claimant_id=p_user and status='PENDING';
 if not found then raise exception 'Only your own pending claim can be withdrawn'; end if;
 perform reopen_if_unclaimed(rid);
end $$;

create function admin_act(p_admin uuid,p_action text,p_id uuid) returns void language plpgsql as $$
declare u uuid; rid uuid; msg text;
begin
 if p_action in('verify_approve','verify_reject') then
  update profiles set account_status=case when p_action='verify_approve' then 'VERIFIED' else 'REJECTED' end
   where id=p_id and account_status='PENDING' returning id into u;
  msg:=case when p_action='verify_approve' then 'Your verification was approved.' else 'Your verification was rejected. Correct it and resubmit.' end;
 elsif p_action in('suspend','reactivate') then
  update profiles set account_status=case when p_action='suspend' then 'SUSPENDED' else 'VERIFIED' end
   where id=p_id and role='STUDENT' and account_status=case when p_action='suspend' then 'VERIFIED' else 'SUSPENDED' end returning id into u;
  msg:='Your account status changed: '||p_action;
 elsif p_action in('report_approve','report_reject') then
  update item_reports set status=case when p_action='report_approve' then 'ACTIVE' else 'REJECTED' end
   where id=p_id and status='PENDING_REVIEW' returning reporter_id,
   'Your report "'||item_name||'" was '||case when status='ACTIVE' then 'approved.' else 'rejected.' end into u,msg;
 elsif p_action in('claim_approve','claim_reject') then
  select report_id into rid from claims where id=p_id;
  perform 1 from item_reports where id=rid and status='CLAIM_PENDING' for update;
  if not found then raise exception 'Report is not awaiting a claim decision'; end if;
  update claims set status=case when p_action='claim_approve' then 'APPROVED' else 'REJECTED' end
   where id=p_id and status='PENDING' returning claimant_id into u;
  msg:=case when p_action='claim_approve' then 'Your claim was approved. Visit the office to collect the item.' else 'Your claim was rejected.' end;
  if u is not null and p_action='claim_approve' then
   with o as(update claims set status='UNSUCCESSFUL' where report_id=rid and status='PENDING' returning claimant_id)
   insert into notifications(user_id,message) select claimant_id,'Your claim was unsuccessful.' from o;
  end if;
  perform reopen_if_unclaimed(rid);
 elsif p_action='return' then
  update item_reports set status='RETURNED',returned_by=p_admin,returned_at=now()
   where id=p_id and report_type='FOUND' and status='CLAIM_PENDING'
   and exists(select 1 from claims where report_id=p_id and status='APPROVED') returning reporter_id into u;
  msg:='An item you reported or claimed has been returned.';
  if u is not null then insert into notifications(user_id,message)
   select claimant_id,msg from claims where report_id=p_id and status='APPROVED'; end if;
 end if;
 if u is null then raise exception 'Action not allowed in the current state'; end if;
 insert into notifications(user_id,message) values(u,msg);
 insert into activity_logs(admin_id,action,target_id) values(p_admin,p_action,p_id);
end $$;

-- Lock the data down: only the backend (secret key) may read or write.
alter table profiles enable row level security;
alter table item_reports enable row level security;
alter table claims enable row level security;
alter table notifications enable row level security;
alter table activity_logs enable row level security;
revoke execute on all functions in schema public from public,anon,authenticated;
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
grant usage on all sequences in schema public to service_role;
grant execute on all functions in schema public to service_role;
