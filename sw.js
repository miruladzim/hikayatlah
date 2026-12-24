/* Luar talian untuk Jendela Sejarah. Tukar VERSI apabila senarai fail berubah. */
const VERSI = 'js-dd2befff', SIMPANAN = 'js-simpanan', BAB = 'js-bab';
const INTI = ["galeri.html", "index.html", "kandungan.js", "laman.js", "latihan.html", "permainan.html", "podcast.html", "soalan.js", "tingkatan.html", "utama.html", "media/tingkatan/t1-kecil.webp", "media/tingkatan/t1.webp", "media/tingkatan/t2-kecil.webp", "media/tingkatan/t2.webp", "media/tingkatan/t3-kecil.webp", "media/tingkatan/t3.webp", "media/tingkatan/t4-kecil.webp", "media/tingkatan/t4.webp", "media/tingkatan/t5-kecil.webp", "media/tingkatan/t5.webp", "permainan/aras.js", "permainan/asas.js", "permainan/enjin.js", "permainan/gaya.css", "permainan/kes.html", "permainan/lapisan.js", "permainan/model.js", "permainan/negeri.html", "permainan/negeri.webp", "permainan/perahu.html", "permainan/perahu.webp", "style.css", "laman.webmanifest", "media/ikon/192.png", "media/ui/daun-kanan.webp", "media/ui/daun-kanan-sempit.webp", "media/ui/daun-kiri-sempit.webp", "media/ui/daun-kiri.webp", "media/ui/jalur.webp", "media/ui/kertas.webp", "media/ui/manuskrip.webp", "media/ui/songket.webp", "media/ui/fon/alegreya-sans-400-ext.woff2", "media/ui/fon/alegreya-sans-400.woff2", "media/ui/fon/alegreya-sans-500-ext.woff2", "media/ui/fon/alegreya-sans-500.woff2", "media/ui/fon/alegreya-sans-700-ext.woff2", "media/ui/fon/alegreya-sans-700.woff2", "media/ui/fon/alegreya-sans-800-ext.woff2", "media/ui/fon/alegreya-sans-800.woff2", "media/ui/fon/almendra-700-ext.woff2", "media/ui/fon/almendra-700.woff2", "media/ui/fon/cinzel-800.woff2"];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSI);
  await c.addAll(INTI.map(f => new Request(f, { cache: 'reload' })));   /* jangan ambil salinan lama daripada simpanan pelayar */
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
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (/\.mp3$/.test(u.pathname)) { e.respondWith((async () => { const r = await (await caches.open(SIMPANAN)).match(u.pathname); return r ? sebahagian(r, e.request.headers.get('range') || '') : fetch(e.request); })()); return; }
  if (/\.(mp4|vtt)$/.test(u.pathname)) return;
  const kunci = u.pathname.endsWith('/') ? 'index.html' : u.pathname;
  /* Fail bab kekal antara versi. laman.js memuatkan semula gambarnya apabila senarai.json bab itu berubah. */
  const gudang = /t\d-bab-\d+|media\/t\d\//.test(u.pathname) ? BAB : VERSI;
  if (/\.(webp|png|woff2)$/.test(u.pathname)) {   /* gambar dan fon: simpanan dahulu */
    e.respondWith((async () => { const c = await caches.open(gudang), ada = e.request.cache !== 'no-cache' && await c.match(kunci); if (ada) return ada; const r = await fetch(e.request); if (r.ok) c.put(kunci, r.clone()); return r; })()); return;
  }
  e.respondWith((async () => {                     /* halaman dan skrip: internet dahulu, supaya sentiasa terkini */
    const c = await caches.open(gudang);
    try {
      /* Halaman sentiasa disemak dengan pelayan. Gaya dan skripnya mempunyai versi (?v=) yang ditambah oleh terbit.py, jadi kedua-duanya sepadan. */
      const r = await (e.request.mode === 'navigate' ? fetch(u.href, { cache: 'no-cache' }) : fetch(e.request));
      if (r.redirected && e.request.mode === 'navigate') return Response.redirect(r.url);
      if (r.ok) c.put(kunci, r.clone()); return r;
    }
    catch { return (await c.match(kunci)) || (e.request.mode === 'navigate' ? (await caches.open(VERSI)).match('utama.html') : Response.error()); }
  })());
});
