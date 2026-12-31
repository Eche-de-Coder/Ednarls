const db = supabase.createClient('https://suvkjfulstryvmkaiudw.supabase.co', 'sb_publishable_gzL0Q2SdiB_4dtB-Ca3tqg_D5Tm_nqa');
const imageUrl = p => db.storage.from('products').getPublicUrl(p).data.publicUrl;
const naira = n => '₦' + Number(n).toLocaleString('en-NG');

const wasPrice = p => Math.round(p.price * 100 / (100 - p.discount));

const badge = (p, side = 'right-3') => {
  if (!p.discount) return '';
  const color = p.discount >= 40 ? 'bg-red-700 text-white' :
    p.discount >= 11 ? 'bg-orange-700 text-white' :
    'bg-yellow-400 text-black';
  return `<span class="absolute top-3 ${side} px-3 py-1 rounded-full text-label-md ${color}">${p.discount}% discount</span>`;
};

const priceHTML = p =>
  (p.discount ? `<s class="mr-2 text-label-md text-light-on-surface-variant align-top">${naira(wasPrice(p))}</s>` : '') +
  naira(p.price);

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const LABELS = { loafers: 'Loafers', male: 'Male Shoes', female: 'Female Shoes', palm: 'Palm Slippers', sandals: 'Sandals' };

const shareLink = p => {
  const site = location.hostname.endsWith('github.io') ?
    'https://ednarls.vercel.app' : location.origin;
  return `${site}/${p.id}`;
};

async function share(p) {
  const url = shareLink(p);
  if (navigator.share) {
    try { await navigator.share({ title: p.name, text: `${p.name}: ${naira(p.price)}`, url }); } catch {}
  } else {
    await navigator.clipboard.writeText(url);
    alert('Link copied');
  }
}