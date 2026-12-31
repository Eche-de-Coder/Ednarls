const URL_BASE = 'https://suvkjfulstryvmkaiudw.supabase.co';
const KEY = 'sb_publishable_gzL0Q2SdiB_4dtB-Ca3tqg_D5Tm_nqa';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const naira = n => '₦' + Number(n).toLocaleString('en-NG');

module.exports = async (req, res) => {
  const id = String(req.query.id || '');
  if (!/^[0-9a-f-]{36}$/i.test(id)) return res.redirect(302, '/');
  
  const r = await fetch(`${URL_BASE}/rest/v1/products?id=eq.${id}&is_active=eq.true&select=*`, { headers: { apikey: KEY } });
  const [p] = r.ok ? await r.json() : [];
  if (!p) return res.redirect(302, '/');
  
  const off = p.discount ?
    ` (${p.discount}% off, was ${naira(Math.round(p.price * 100 / (100 - p.discount)))})` : '';
  const title = esc(`${p.name}: ${naira(p.price)}${off}`);
  const desc = esc([p.description, p.material, p.lead_time].filter(Boolean).join(' · '));
  const image = esc(`${URL_BASE}/storage/v1/object/public/products/${p.image_path}`);
  
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send(`<!DOCTYPE html><html><head><meta charset="utf-8">
<title>${title}</title>
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${image}">
<meta property="og:url" content="https://${esc(req.headers.host)}/${id}">
<meta name="twitter:card" content="summary_large_image">
</head><body><a href="/?product=${id}">View product</a>
<script>location.replace('/?product=${id}')</script></body></html>`);
};