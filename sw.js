/* Luar talian untuk Jendela Sejarah. Tukar VERSI apabila senarai fail berubah. */
const VERSI = 'js-0a9b63d4', SIMPANAN = 'js-simpanan';
const INTI = ["bab-5.html", "bab-6.html", "bank-5.js", "bank-6.js", "galeri.html", "index.html", "laman.js", "latihan.html", "podcast.html", "soalan.js", "media/podcast-bab-5.json", "media/podcast-bab-6.json", "media/bab-5/hidup.json", "media/bab-6/hidup.json", "style.css", "laman.webmanifest", "media/ikon/192.png", "media/ui/daun-kanan.webp", "media/ui/daun-kiri.webp", "media/ui/jalur.webp", "media/ui/kertas.webp", "media/ui/manuskrip.webp", "media/ui/songket.webp", "media/ui/fon/alegreya-sans-400-ext.woff2", "media/ui/fon/alegreya-sans-400.woff2", "media/ui/fon/alegreya-sans-500-ext.woff2", "media/ui/fon/alegreya-sans-500.woff2", "media/ui/fon/alegreya-sans-700-ext.woff2", "media/ui/fon/alegreya-sans-700.woff2", "media/ui/fon/alegreya-sans-800-ext.woff2", "media/ui/fon/alegreya-sans-800.woff2", "media/ui/fon/almendra-700-ext.woff2", "media/ui/fon/almendra-700.woff2", "media/ui/fon/cinzel-800.woff2"];
const GAMBAR = ["media/bab-5/01-pelabuhan.webp", "media/bab-5/02-parameswara.webp", "media/bab-5/09-perahu-tiba.webp", "media/bab-5/33-empayar-melaka.webp", "media/bab-5/35-rasuah.webp", "media/bab-6/01-kota-kara.webp", "media/bab-6/04-perahu-ke-johor.webp", "media/bab-6/12-johor-lama.webp", "media/bab-5/01-pelabuhan-kecil.webp", "media/bab-5/02-parameswara-kecil.webp", "media/bab-5/03-syahbandar-kecil.webp", "media/bab-5/04-istana-kecil.webp", "media/bab-5/05-ilmu-islam-kecil.webp", "media/bab-5/06-utusan-china-kecil.webp", "media/bab-5/07-serangan-portugis-kecil.webp", "media/bab-5/08-kampung-nelayan-kecil.webp", "media/bab-5/09-perahu-tiba-kecil.webp", "media/bab-5/10-potret-parameswara-kecil.webp", "media/bab-5/11-bukit-pertahanan-kecil.webp", "media/bab-5/12-pokok-bakau-kecil.webp", "media/bab-5/13-muara-terlindung-kecil.webp", "media/bab-5/14-membina-melaka-kecil.webp", "media/bab-5/15-kapal-berdatangan-kecil.webp", "media/bab-5/16-pedagang-kain-kecil.webp", "media/bab-5/17-tembikar-china-kecil.webp", "media/bab-5/18-rempah-timah-emas-kecil.webp", "media/bab-5/19-ramai-bahasa-kecil.webp", "media/bab-5/20-alat-timbang-kecil.webp", "media/bab-5/21-mengira-cukai-kecil.webp", "media/bab-5/23-bendahara-kecil.webp", "media/bab-5/24-penghulu-bendahari-kecil.webp", "media/bab-5/25-temenggung-kecil.webp", "media/bab-5/26-laksamana-kecil.webp", "media/bab-5/27-hukum-kanun-kecil.webp", "media/bab-5/28-sultan-dan-ulama-kecil.webp", "media/bab-5/29-masjid-kecil.webp", "media/bab-5/30-tulisan-jawi-kecil.webp", "media/bab-5/31-ilmu-tersebar-kecil.webp", "media/bab-5/32-armada-zheng-he-kecil.webp", "media/bab-5/33-empayar-melaka-kecil.webp", "media/bab-5/34-pembesar-bertelagah-kecil.webp", "media/bab-5/35-rasuah-kecil.webp", "media/bab-5/36-kapal-di-kaki-langit-kecil.webp", "media/bab-5/37-meriam-kecil.webp", "media/bab-5/38-tentera-bergajah-kecil.webp", "media/bab-5/39-jambatan-melaka-kecil.webp", "media/bab-5/40-kota-jatuh-kecil.webp", "media/bab-5/41-sultan-berundur-kecil.webp", "media/bab-5/42-johor-riau-kecil.webp", "media/bab-5/43-melaka-hari-ini-kecil.webp", "media/bab-5/44-giliran-kamu-kecil.webp", "media/bab-5/45-perahu-berapi-kecil.webp", "media/bab-5/46-serang-balas-kecil.webp", "media/bab-6/01-kota-kara-kecil.webp", "media/bab-6/02-kota-terbakar-kecil.webp", "media/bab-6/03-raja-ali-kecil.webp", "media/bab-6/04-perahu-ke-johor-kecil.webp", "media/bab-6/05-himpun-rakyat-kecil.webp", "media/bab-6/06-pancang-kayu-kecil.webp", "media/bab-6/07-meriam-kota-kecil.webp", "media/bab-6/08-armada-portugis-kecil.webp", "media/bab-6/09-sungai-sempit-kecil.webp", "media/bab-6/10-kapal-tersangkut-kecil.webp", "media/bab-6/11-kota-sayong-kecil.webp", "media/bab-6/12-johor-lama-kecil.webp", "media/bab-6/13-tiga-segi-kecil.webp", "media/bab-6/14-armada-acheh-kecil.webp", "media/bab-6/15-kapal-oranje-kecil.webp", "media/bab-6/16-meterai-kecil.webp", "media/bab-6/17-gali-parit-kecil.webp", "media/bab-6/18-melaka-1641-kecil.webp", "media/bab-6/19-pelabuhan-riau-kecil.webp", "media/bab-6/20-gudang-bawah-tanah-kecil.webp", "media/bab-6/21-mas-kupang-katun-kecil.webp", "media/bab-6/22-lada-gaharu-kecil.webp", "media/bab-6/23-pedagang-beras-kecil.webp", "media/bab-6/24-orang-laut-kecil.webp", "media/bab-6/25-bina-kapal-kecil.webp", "media/bab-6/26-tun-seri-lanang-kecil.webp", "media/bab-6/27-sulalatus-salatin-kecil.webp", "media/bab-6/28-hikayat-hang-tuah-kecil.webp", "media/bab-6/29-pulau-penyengat-kecil.webp", "media/bab-6/30-raja-kechil-kecil.webp", "media/bab-6/31-opu-bugis-kecil.webp", "media/bab-6/32-sultan-sulaiman-kecil.webp", "media/bab-6/33-perjanjian-1824-kecil.webp", "media/bab-6/34-murid-sungai-kecil.webp"];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(VERSI);
  await c.addAll(INTI);
  self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('js-') && k !== VERSI && k !== SIMPANAN) await caches.delete(k);
  await self.clients.claim();
  /* Gambar pelajaran dimuatkan di belakang tabir, kecuali jika pelajar memilih untuk menjimatkan data */
  if (!(self.navigator.connection && self.navigator.connection.saveData)) { const c = await caches.open(VERSI); await Promise.allSettled(GAMBAR.map(async g => { if (!await c.match(g)) await c.add(g); })); }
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
  if (/\.(webp|png|woff2)$/.test(u.pathname)) {   /* gambar dan fon: simpanan dahulu */
    e.respondWith((async () => { const c = await caches.open(VERSI), ada = await c.match(kunci); if (ada) return ada; const r = await fetch(e.request); if (r.ok) c.put(kunci, r.clone()); return r; })()); return;
  }
  e.respondWith((async () => {                     /* halaman dan skrip: internet dahulu, supaya sentiasa terkini */
    const c = await caches.open(VERSI);
    try { const r = await fetch(e.request); if (r.ok) c.put(kunci, r.clone()); return r; }
    catch { return (await c.match(kunci)) || (e.request.mode === 'navigate' ? c.match('index.html') : Response.error()); }
  })());
});
