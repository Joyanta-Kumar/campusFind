import express from 'express';
import { createClient } from '@supabase/supabase-js';

const { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY, PORT = 3000 } = process.env;
if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY || !SUPABASE_SECRET_KEY) throw new Error('Missing Supabase settings, see .env.example');
const db = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
const app = express();
app.use(express.json({ limit: '50kb' }), express.static('public'));
app.get('/config.js', (req, res) => res.type('js').send(`window.CONFIG=${JSON.stringify({ url: SUPABASE_URL, key: SUPABASE_PUBLISHABLE_KEY })}`));

class Fail extends Error { constructor(status, msg) { super(msg); this.status = status; } }
const run = async q => { const { data, error } = await q; if (error) throw new Fail(400, error.message); return data; };
const text = (body, ...keys) => Object.fromEntries(keys.map(k => {
  const v = String(body?.[k] ?? '').trim();
  if (!v || v.length > 1000) throw new Fail(400, `${k.replaceAll('_', ' ')} is required (max 1000 characters)`);
  return [k, v];
}));

app.use('/api', async (req, res, next) => {
  const { data } = await db.auth.getUser((req.headers.authorization || '').replace('Bearer ', ''));
  const u = data?.user;
  if (!u) throw new Fail(401, 'Please sign in');
  await run(db.from('profiles').upsert({ id: u.id, email: u.email, full_name: u.user_metadata?.full_name }, { onConflict: 'id', ignoreDuplicates: true }));
  req.me = await run(db.from('profiles').select('*').eq('id', u.id).single());
  next();
});
const admin = (req, res, next) => { if (req.me.role !== 'ADMIN') throw new Fail(403, 'Administrators only'); next(); };
const student = (req, res, next) => { if (req.me.role !== 'ADMIN' && req.me.account_status !== 'VERIFIED') throw new Fail(403, 'Verified students only'); next(); };

app.get('/api/me', (req, res) => res.json(req.me));
app.post('/api/verification', async (req, res) => {
  if (!['UNVERIFIED', 'REJECTED'].includes(req.me.account_status)) throw new Fail(400, 'You cannot submit verification now');
  await run(db.from('profiles').update({ ...text(req.body, 'full_name', 'student_id', 'department', 'academic_year'), account_status: 'PENDING' }).eq('id', req.me.id));
  res.json({});
});

// Only public columns: never private_details or reporter_id.
app.get('/api/reports', student, async (req, res) => {
  let q = db.from('item_reports').select('id,report_type,item_name,category,public_description,location,incident_date,status')
    .in('status', ['ACTIVE', 'CLAIM_PENDING']).order('created_at', { ascending: false }).limit(100);
  const { search, category, type } = req.query;
  if (search) q = q.ilike('item_name', `%${String(search).replace(/[\\%_]/g, '\\$&')}%`);
  if (category) q = q.eq('category', category);
  if (type) q = q.eq('report_type', type);
  res.json(await run(q));
});
app.post('/api/reports', student, async (req, res) => {
  const row = text(req.body, 'report_type', 'item_name', 'category', 'public_description', 'private_details', 'location', 'incident_date');
  await run(db.from('item_reports').insert({ ...row, reporter_id: req.me.id }));
  res.json({});
});
app.post('/api/reports/:id/claims', student, async (req, res) => {
  await run(db.rpc('submit_claim', { p_user: req.me.id, p_report: req.params.id, p_proof: text(req.body, 'written_proof').written_proof }));
  res.json({});
});
app.patch('/api/claims/:id/withdraw', student, async (req, res) => {
  await run(db.rpc('withdraw_claim', { p_user: req.me.id, p_claim: req.params.id }));
  res.json({});
});
app.get('/api/mine', student, async (req, res) => res.json({
  reports: await run(db.from('item_reports').select('item_name,report_type,status').eq('reporter_id', req.me.id)),
  claims: await run(db.from('claims').select('id,status,item_reports(item_name)').eq('claimant_id', req.me.id)),
}));
app.get('/api/notifications', student, async (req, res) =>
  res.json(await run(db.from('notifications').select('message,created_at').eq('user_id', req.me.id).order('id', { ascending: false }).limit(50))));

app.get('/api/admin', admin, async (req, res) => {
  const [people, reports, claims, logs] = await Promise.all([
    run(db.from('profiles').select('*').eq('role', 'STUDENT')),
    run(db.from('item_reports').select('*').order('created_at', { ascending: false })),
    run(db.from('claims').select('*,profiles(full_name,email,student_id),item_reports(item_name,private_details,status)')),
    run(db.from('activity_logs').select('action,created_at').order('id', { ascending: false }).limit(20)),
  ]);
  res.json({ people, reports, claims, logs });
});
app.post('/api/admin/:action/:id', admin, async (req, res) => {
  await run(db.rpc('admin_act', { p_admin: req.me.id, p_action: req.params.action, p_id: req.params.id }));
  res.json({});
});

app.use((err, req, res, next) => { console.error(err.message); res.status(err.status || 500).json({ error: err.status ? err.message : 'Server error' }); });
if (!process.env.VERCEL) app.listen(PORT, () => console.log(`CampusFind: http://localhost:${PORT}`));
export default app;
