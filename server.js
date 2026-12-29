// CampusFind backend (middle tier)
import express from 'express';
import { createClient } from '@supabase/supabase-js';
import { randomUUID } from 'node:crypto';

const { SUPABASE_URL, SUPABASE_KEY } = process.env; // publishable key only
const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static('public')); // for local use; Vercel serves public/ itself

const must = r => { if (r.error) throw new Error(r.error.message); return r.data; };

app.get('/api/config', (req, res) => res.json({ url: SUPABASE_URL, key: SUPABASE_KEY }));

// Every route below needs a valid signed-in user
app.use('/api', async (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  const db = createClient(SUPABASE_URL, SUPABASE_KEY, {
    global: { headers: { Authorization: `Bearer ${token}` } }, // database rules apply to this user
    auth: { persistSession: false, autoRefreshToken: false }
  });
  const { data, error } = await db.auth.getUser(token);
  if (error || !data.user) return res.status(401).json({ error: 'Please sign in again.' });
  req.db = db; req.uid = data.user.id;
  next();
});

app.get('/api/data', async (req, res) => {
  const db = req.db;
  const me = must(await db.from('profiles').select('*').eq('id', req.uid).single());
  const items = must(await db.from('items').select('*').order('created_at', { ascending: false }));
  const claims = must(await db.from('claims').select('*').order('created_at', { ascending: false }));
  const secrets = must(await db.from('item_private').select('*'));
  const people = Object.fromEntries(must(await db.from('profiles').select('id,email')).map(p => [p.id, p.email]));
  const paths = items.map(i => i.photo_path).filter(Boolean);
  const links = paths.length ? must(await db.storage.from('photos').createSignedUrls(paths, 3600)) : [];
  for (const i of items) {
    i.secret = secrets.find(s => s.item_id === i.id)?.details;
    i.url = links.find(l => l.path === i.photo_path)?.signedUrl;
  }
  res.json({ me, items, claims, people });
});

app.post('/api/items', async (req, res) => {
  const b = req.body;
  let path = null;
  if (b.photo) {
    const bytes = Buffer.from(String(b.photo).split(',')[1] || '', 'base64');
    if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error('Photo must be a JPEG image.');
    path = `${req.uid}/${randomUUID()}.jpg`;
    must(await req.db.storage.from('photos').upload(path, bytes, { contentType: 'image/jpeg' }));
  }
  must(await req.db.rpc('report_item', { p_type: b.type, p_name: b.name, p_category: b.category, p_location: b.location,
    p_date: b.date, p_description: b.description, p_details: b.details, p_photo: path }));
  res.status(201).json({ ok: true });
});

app.post('/api/claims', async (req, res) => {
  must(await req.db.rpc('claim_item', { p_item: req.body.id, p_proof: req.body.proof }));
  res.status(201).json({ ok: true });
});

app.patch('/api/items/:id', async (req, res) => {
  const { status } = req.body;
  must(status === 'returned'
    ? await req.db.rpc('mark_returned', { p_item: req.params.id })
    : await req.db.rpc('review_item', { p_item: req.params.id, p_to: status }));
  res.json({ ok: true });
});

app.patch('/api/claims/:id', async (req, res) => {
  must(await req.db.rpc('decide_claim', { p_claim: req.params.id, p_approve: req.body.approve === true }));
  res.json({ ok: true });
});

app.use((err, req, res, next) => res.status(400).json({ error: err.message }));

if (!process.env.VERCEL) app.listen(3000, () => console.log('http://localhost:3000'));
export default app;
