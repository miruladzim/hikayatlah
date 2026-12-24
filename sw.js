/* Luar talian untuk Jendela Sejarah. Tukar VERSI apabila senarai fail berubah. */
const VERSI = 'js-3397fe71', SIMPANAN = 'js-simpanan', BAB = 'js-bab';
/* Cap jari gambar setiap bab, diisi oleh terbit.py. Apabila berubah, salinan pada peranti dimuatkan semula. */
const GAMBAR = {"t2/bab-5": "b433caa7", "t2/bab-6": "a4f3bbdc", "t2/bab-7": "c7efa941", "t2/bab-8": "789b3f50", "t2/bab-9": "e62ab43f"};
const INTI = ["galeri.html", "index.html", "kandungan.js", "laman.js", "latihan.html", "permainan.html", "podcast.html", "soalan.js", "tingkatan.html", "utama.html", "media/tingkatan/t1-kecil.webp", "media/tingkatan/t1.webp", "media/tingkatan/t2-kecil.webp", "media/tingkatan/t2.webp", "media/tingkatan/t3-kecil.webp", "media/tingkatan/t3.webp", "media/tingkatan/t4-kecil.webp", "media/tingkatan/t4.webp", "media/tingkatan/t5-kecil.webp", "media/tingkatan/t5.webp", "permainan/aras.js", "permainan/asas.js", "permainan/enjin.js", "permainan/gaya.css", "permainan/kes.html", "permainan/lapisan.js", "permainan/model.js", "permainan/negeri.html", "permainan/negeri.webp", "permainan/perahu.html", "permainan/perahu.webp", "style.css", "laman.webmanifest", "media/ikon/192.png", "media/ui/daun-kanan.webp", "media/ui/daun-kanan-sempit.webp", "media/ui/daun-kiri-sempit.webp", "media/ui/daun-kiri.webp", "media/ui/jalur.webp", "media/ui/kertas.webp", "media/ui/manuskrip.webp", "media/ui/songket.webp", "media/ui/fon/alegreya-sans-400-ext.woff2", "media/ui/fon/alegreya-sans-400.woff2", "media/ui/fon/alegreya-sans-500-ext.woff2", "media/ui/fon/alegreya-sans-500.woff2", "media/ui/fon/alegreya-sans-700-ext.woff2", "media/ui/fon/alegreya-sans-700.woff2", "media/ui/fon/alegreya-sans-800-ext.woff2", "media/ui/fon/alegreya-sans-800.woff2", "media/ui/fon/almendra-700-ext.woff2", "media/ui/fon/almendra-700.woff2", "media/ui/fon/cinzel-800.woff2"];

const segarkan = async () => {
  const c = await caches.open(BAB), lama = await (await c.match('versi-gambar'))?.json(), kini = { ...GAMBAR };
  if (lama) for (const bab of Object.keys(GAMBAR).filter(b => lama[b] && lama[b] !== GAMBAR[b])) {
    const hasil = await Promise.allSettled((await c.keys()).filter(k => k.url.includes(`/media/${bab}/`) && k.url.endsWith('.webp')).map(async k => { const r = await fetch(k.url, { cache: 'reload' }); if (r.ok) await c.put(k.url, r); else if (r.status === 404) await c.delete(k); else throw 0; }));
    if (hasil.some(h => h.status === 'rejected')) kini[bab] = lama[bab];   /* cuba lagi pada kemas kini seterusnya */
  }
  await c.put('versi-gambar', new Response(JSON.stringify({ ...lama, ...kini })));
};
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSI);
  /* Alamat bersama versi, seperti dalam halaman, supaya salinan lama pada pelayar atau pelayan tidak tersimpan sebagai versi baharu */
  await Promise.all(INTI.map(async f => { const r = await fetch(`${f}?v=${VERSI.slice(3)}`, { cache: 'reload' }); if (!r.ok) throw new Error(f); await c.put(f, r); }));
  await segarkan();
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('js-') && k !== VERSI && k !== SIMPANAN && k !== BAB) await caches.delete(k);
  await self.clients.claim();
})()));

/* Audio meminta sebahagian fail sahaja (Range), jadi potong daripada simpanan */
const sebahagian = async (r, julat) => {
  const b = await r.blob(), m = /bytes=(\d+)-(\d*)/.exec(julat);
  if (!m) return new Response(b, { headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes' } });
  const a = +m[1], z = m[2] ? Math.min(+m[2], b.size - 1) : b.size - 1;
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${z}/${b.size}`, 'Content-Length': z - a + 1 } });
};
/* Halaman sentiasa disemak dengan pelayan. laman.js memberitahu sebaik sahaja pautan disentuh, jadi halamannya sudah dalam perjalanan. */
const awal = new Map(), halaman = href => fetch(href, { cache: 'no-cache' });
self.addEventListener('message', e => {
  const href = e.data?.awal, ada = awal.get(href);
  if (typeof href !== 'string' || !href.startsWith(location.origin + '/') || (ada && Date.now() - ada.masa < 15000)) return;
  if (awal.size > 20) awal.clear();
  awal.set(href, { masa: Date.now(), jawapan: halaman(href).catch(() => null) });
});
const ambilHalaman = async href => { const a = awal.get(href); awal.delete(href); return (a && Date.now() - a.masa < 15000 && await a.jawapan) || halaman(href); };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.mp3$/.test(u.pathname)) { e.respondWith((async () => { const r = await (await caches.open(SIMPANAN)).match(u.pathname); return r ? sebahagian(r, e.request.headers.get('range') || '') : fetch(e.request); })()); return; }
  if (/\.(mp4|vtt)$/.test(u.pathname)) return;
  const kunci = u.pathname.endsWith('/') ? 'index.html' : u.pathname;
  /* Fail bab kekal antara versi. laman.js memuatkan semula gambarnya apabila senarai.json bab itu berubah. */
  const gudang = /t\d-bab-\d+|media\/t\d\//.test(u.pathname) ? BAB : VERSI;
  if (/\.(webp|png|woff2)$/.test(u.pathname)) {   /* gambar dan fon: simpanan dahulu */
    e.respondWith((async () => { const c = await caches.open(gudang), ada = e.request.cache !== 'no-cache' && await c.match(kunci); if (ada) return ada;
      try { const r = await fetch(e.request); if (r.ok) c.put(kunci, r.clone()); return r; }
      catch { return (await c.match(kunci.replace(/(?<!-kecil)\.webp$/, '-kecil.webp'))) || Response.error(); }   /* luar talian: versi kecil sudah memadai */
    })()); return;
  }
  e.respondWith((async () => {                     /* halaman dan skrip: internet dahulu, supaya sentiasa terkini */
    const c = await caches.open(gudang), versi = await caches.open(VERSI);
    /* Gaya dan skrip mempunyai versi (?v=) yang ditambah oleh terbit.py. Versi yang sama tidak pernah berubah, jadi tidak perlu disemak lagi. */
    const tetap = u.search === '?v=' + VERSI.slice(3), ada = tetap && await versi.match(kunci);
    if (ada) return ada;
    try {
      const r = await (e.request.mode === 'navigate' ? ambilHalaman(u.href.split('#')[0]) : fetch(e.request));
      if (r.redirected && e.request.mode === 'navigate') return Response.redirect(r.url);
      if (r.ok) { c.put(kunci, r.clone()); if (tetap && c !== versi) versi.put(kunci, r.clone()); } return r;
    }
    catch { return (await c.match(kunci)) || (e.request.mode === 'navigate' ? (await caches.open(VERSI)).match('utama.html') : Response.error()); }
  })());
});
