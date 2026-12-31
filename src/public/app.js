const sb = supabase.createClient(CONFIG.url, CONFIG.key);
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const say = t => $('#msg').textContent = t;
let me;

async function api(path, method = 'GET', body) {
  const { data } = await sb.auth.getSession();
  const res = await fetch('/api' + path, { method, headers: { Authorization: 'Bearer ' + data.session?.access_token, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  const out = await res.json();
  if (!res.ok) throw new Error(out.error);
  return out;
}
const input = (name, label, type = 'text') => `<label>${label}<br><input name="${name}" type="${type}" required maxlength="1000" style="width:100%;box-sizing:border-box"></label>`;
const options = list => list.map(c => `<option>${c}</option>`).join('');
const cats = ['Electronics', 'Documents', 'Bags', 'Clothing', 'Accessories', 'Keys', 'Other'];
const btn = (label, path, method = 'POST') => `<button data-path="${path}" data-method="${method}">${label}</button>`;
const tag = (title, body, type = '') => `<article class="tag ${type}"><h3>${esc(title)}</h3>${body}</article>`;
const list = (items, fn) => items.map(fn).join('') || '<p>Nothing here yet.</p>';
function form(el, path, done) {
  el.onsubmit = async e => {
    e.preventDefault();
    try { await api(path, 'POST', Object.fromEntries(new FormData(el))); el.reset(); say(done); if (path === '/verification') start(); }
    catch (err) { say(err.message); }
  };
}

const pages = {
  async Browse() {
    $('#view').innerHTML = `<div class="row"><input id="q" placeholder="Search by item name" aria-label="Search"><select id="c" aria-label="Category"><option value="">All categories</option>${options(cats)}</select><select id="t" aria-label="Type"><option value="">Lost and found</option>${options(['LOST', 'FOUND'])}</select></div><div id="items"></div>`;
    let latest = 0;
    const load = async () => {
      const n = ++latest;
      const rows = await api('/reports?' + new URLSearchParams({ search: $('#q').value, category: $('#c').value, type: $('#t').value }));
      if (n !== latest) return;
      $('#items').innerHTML = list(rows, r => tag(`${r.report_type}: ${r.item_name}`,
        `<p>${esc(r.public_description)}</p><p>${esc(r.category)}, ${esc(r.location)}, ${esc(r.incident_date)}</p>` +
        (r.report_type === 'FOUND' && me.role !== 'ADMIN' ? `<details><summary>This is mine</summary><form data-claim="${r.id}"><textarea name="written_proof" required maxlength="1000" placeholder="Describe something only the owner would know"></textarea><button>Send claim</button></form></details>` : ''), r.report_type));
      document.querySelectorAll('[data-claim]').forEach(f => form(f, `/reports/${f.dataset.claim}/claims`, 'Claim sent'));
    };
    $('#q').oninput = $('#c').onchange = $('#t').onchange = () => load().catch(e => say(e.message));
    await load();
  },
  async Report() {
    $('#view').innerHTML = `<form id="f"><label>I have<br><select name="report_type"><option value="LOST">lost an item</option><option value="FOUND">found an item</option></select></label>${input('item_name', 'Item name')}<label>Category<br><select name="category">${options(cats)}</select></label>${input('public_description', 'Public description')}${input('private_details', 'Private identifying details (only admins see this)')}${input('location', 'Location')}${input('incident_date', 'Date', 'date')}<button>Send report</button></form>`;
    form($('#f'), '/reports', 'Report sent for review');
  },
  async 'My items'() {
    const d = await api('/mine');
    $('#view').innerHTML = '<h2>My reports</h2>' + list(d.reports, r => tag(r.item_name, esc(r.status), r.report_type)) +
      '<h2>My claims</h2>' + list(d.claims, c => tag(c.item_reports.item_name, esc(c.status) + (c.status === 'PENDING' ? ' ' + btn('Withdraw claim', `/claims/${c.id}/withdraw`, 'PATCH') : '')));
  },
  async Notifications() {
    $('#view').innerHTML = list(await api('/notifications'), n => tag(n.message, esc(new Date(n.created_at).toLocaleString())));
  },
  async Admin() {
    const d = await api('/admin');
    const act = (a, id, label) => btn(label, `/admin/${a}/${id}`) + ' ';
    const count = s => d.reports.filter(r => r.status === s).length;
    const pending = d.claims.filter(c => c.status === 'PENDING');
    $('#view').innerHTML = `<p>Reports: ${d.reports.length}. Pending: ${count('PENDING_REVIEW')}. Active: ${count('ACTIVE') + count('CLAIM_PENDING')}. Returned: ${count('RETURNED')}. Rejected: ${count('REJECTED')}. Pending claims: ${pending.length}.</p>
<h2>Verification requests</h2>` + list(d.people.filter(p => p.account_status === 'PENDING'), p => tag(p.full_name, `<p>${esc(p.email)}, ID ${esc(p.student_id)}, ${esc(p.department)}, ${esc(p.academic_year)}</p>` + act('verify_approve', p.id, 'Approve') + act('verify_reject', p.id, 'Reject'))) +
      '<h2>Reports to review</h2>' + list(d.reports.filter(r => r.status === 'PENDING_REVIEW'), r => tag(r.item_name, `<p>${esc(r.public_description)}</p><p>Private: ${esc(r.private_details)}</p><p>${esc(r.category)}, ${esc(r.location)}, ${esc(r.incident_date)}</p>` + act('report_approve', r.id, 'Approve') + act('report_reject', r.id, 'Reject'), r.report_type)) +
      '<h2>Claims to review</h2>' + list(pending, c => tag(c.item_reports.item_name, `<p>${esc(c.profiles.full_name)} (${esc(c.profiles.student_id)}, ${esc(c.profiles.email)})</p><p>Proof: ${esc(c.written_proof)}</p><p>Item private details: ${esc(c.item_reports.private_details)}</p>` + act('claim_approve', c.id, 'Approve') + act('claim_reject', c.id, 'Reject'))) +
      '<h2>Awaiting handover</h2>' + list(d.claims.filter(c => c.status === 'APPROVED' && c.item_reports.status !== 'RETURNED'), c => tag(c.item_reports.item_name, `<p>${esc(c.profiles.full_name)}</p>` + act('return', c.report_id, 'I handed it over'))) +
      '<h2>Students</h2>' + list(d.people.filter(p => ['VERIFIED', 'SUSPENDED'].includes(p.account_status)), p => tag(p.full_name, esc(p.account_status) + ' ' + (p.account_status === 'VERIFIED' ? act('suspend', p.id, 'Suspend') : act('reactivate', p.id, 'Reactivate')))) +
      '<h2>Recent admin actions</h2>' + list(d.logs, l => `<p>${esc(l.action)}, ${esc(new Date(l.created_at).toLocaleString())}</p>`);
  },
};

let current;
const show = async name => { current = name; say(''); try { await pages[name](); } catch (e) { say(e.message); } };

$('#view').onclick = async e => {
  const b = e.target.closest('[data-path]');
  if (!b || !confirm(b.textContent + '?')) return;
  b.disabled = true;
  try { await api(b.dataset.path, b.dataset.method); await show(current); say('Done'); }
  catch (err) { say(err.message); b.disabled = false; }
};

async function start() {
  const { data } = await sb.auth.getSession();
  if (!data.session) {
    $('#view').innerHTML = '<p>Report lost items, find them, and claim what is yours.</p><button id="in">Sign in with Google</button>';
    $('#in').onclick = () => sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin } });
    return;
  }
  try { me = await api('/me'); } catch (e) { return say(e.message); }
  const s = me.account_status;
  const names = me.role === 'ADMIN' ? ['Admin', 'Browse'] : s === 'VERIFIED' ? ['Browse', 'Report', 'My items', 'Notifications'] : [];
  $('#nav').innerHTML = names.map(n => `<button>${n}</button>`).join('') + '<button>Sign out</button>';
  $('#nav').onclick = async e => {
    const n = e.target.textContent;
    if (n === 'Sign out') { await sb.auth.signOut(); location.reload(); }
    else if (pages[n]) show(n);
  };
  if (names.length) return show(names[0]);
  if (s === 'PENDING') $('#view').innerHTML = '<p>Your verification is waiting for an administrator. Reload this page later.</p>';
  else if (s === 'SUSPENDED') $('#view').innerHTML = '<p>Your account is suspended. Contact the college office.</p>';
  else {
    $('#view').innerHTML = `<h2>Verify you are a student</h2>${s === 'REJECTED' ? '<p>Your last request was rejected. Check the details and resubmit.</p>' : ''}<form id="f">${input('full_name', 'Full name')}${input('student_id', 'Student ID')}${input('department', 'Department')}${input('academic_year', 'Year or semester')}<button>Send for verification</button></form>`;
    form($('#f'), '/verification', 'Sent for verification');
  }
}
start();
