/* Fungsi yang dikongsi oleh semua halaman Jendela Sejarah */
const $ = id => document.getElementById(id);
const tekan = (bekas, k) => bekas.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === k));
const tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Tukar isi halaman dengan lembut. Butang kekal boleh ditekan sepanjang masa. */
const halus = f => { f(); if (!tenang) document.querySelector('main').animate([{ opacity: .3 }, {}], { duration: 260, easing: 'ease-out' }); };
/* Pelayar mengabaikan sentuhan semasa peralihan antara halaman (lihat style.css). Tamatkan peralihan dan teruskan sentuhan itu. */
addEventListener('pagereveal', e => {
  const v = e.viewTransition; if (!v) return;
  const terus = k => { if (k.target !== document.documentElement) return; v.skipTransition(); requestAnimationFrame(() => document.elementFromPoint(k.clientX, k.clientY)?.closest('a, button')?.click()); };
  addEventListener('click', terus); v.finished.finally(() => removeEventListener('click', terus));
});
/* Gambar yang baru tiba muncul perlahan-lahan, bukan tiba-tiba */
if (!tenang) addEventListener('load', e => { if (e.target.tagName === 'IMG' && e.target.loading === 'lazy') e.target.animate([{ opacity: 0 }, {}], { duration: 380, easing: 'ease-out' }); }, true);
/* Halaman seterusnya mula diambil sebaik sahaja pautan disentuh, supaya ia terbuka lebih cepat (lihat sw.js) */
if ('serviceWorker' in navigator && !navigator.connection?.saveData) for (const jenis of ['pointerover', 'pointerdown']) addEventListener(jenis, e => {
  const a = e.target.closest?.('a[href]'), ke = a?.href.split('#')[0];
  if (a?.origin === location.origin && ke !== location.href.split('#')[0]) navigator.serviceWorker.controller?.postMessage({ awal: ke });
}, { passive: true });
const ikon = d => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
const garis = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const IKON = {
  main: ikon('M6 3l15 9-15 9z'), jeda: ikon('M5 3h5v18H5zM14 3h5v18h-5z'), kiri: garis('M15 5l-7 7 7 7'), kanan: garis('M9 5l7 7-7 7'), naik: garis('M5 15l7-7 7 7'), turun: garis('M5 9l7 7 7-7'), tutup: garis('M6 6l12 12M18 6L6 18'),
  bunyi: ikon('M3 9v6h4l6 5V4L7 9zM16 8.500a5 5 0 0 1 0 7v-7zM16 4a9 9 0 0 1 0 16v-2.300a6.800 6.800 0 0 0 0-11.400z'), senyap: ikon('M3 9v6h4l6 5V4L7 9zM15.500 9l1.500-1.500 2 2 2-2L22.500 9l-2 2 2 2-1.500 1.500-2-2-2 2-1.500-1.500 2-2z'),
  penuh: ikon('M3 3h7v3H6v4H3zM14 3h7v7h-3V6h-4zM3 14h3v4h4v3H3zM18 14h3v7h-7v-3h4z')
};
const jam = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const simpan = (k, v) => { try { v === undefined ? localStorage.removeItem('js-' + k) : localStorage.setItem('js-' + k, JSON.stringify(v)); } catch { /* storan dimatikan */ } };
const ambil = (k, asal) => { try { return JSON.parse(localStorage.getItem('js-' + k)) ?? asal; } catch { return asal; } };
/* Rekod lama menggunakan nombor bab sahaja. Tukar sekali kepada kod seperti "t2-bab-5" supaya markah pelajar kekal. */
if (!ambil('versi', 0)) {
  const kod = n => `t2-bab-${n}`, L = {}, awal = { j: 6, e: 7, k: 8 };
  for (const [k, v] of Object.entries(ambil('latihan', {}))) { const u = /^uji(?:-(\d))?$/.exec(k); L[u ? `${kod(u[1] || 5)}:uji` : k.includes(':') ? k : `${kod(k[1] === '-' ? awal[k[0]] : 5)}:${k}`] = v; }
  simpan('latihan', L);
  simpan('salah', ambil('salah', []).map(x => typeof x === 'number' ? `${kod(x < 100 ? 5 : Math.floor(x / 100))}:${x % 100}` : x));
  simpan('tempat', Object.fromEntries(Object.entries(ambil('tempat', {})).map(([k, v]) => [/^\d$/.test(k) ? kod(k) : k, v])));
  for (const k of ['bab', 'episod']) if (typeof ambil(k) === 'number') simpan(k, kod(ambil(k)));
  for (const n of [5, 6, 7, 8]) { const a = n === 5 ? 'radio' : 'radio-' + n, m = ambil(a); if (m) simpan('radio-' + kod(n), m); simpan(a); }
  simpan('harian'); simpan('versi', 2);
}
/* Bab semasa: data-bab pada <html>, kemudian ?bab= pada alamat, kemudian bab terakhir yang dibuka. */
const BAB_ASAL = Object.keys(BAB)[0], UMUM = 'utama' in document.documentElement.dataset;
const KOD = [document.documentElement.dataset.bab, new URLSearchParams(location.search).get('bab')?.replace(/^\d+$/, 't2-bab-$&'), ambil('bab'), BAB_ASAL].find(k => BAB[k]);
/* Bab yang dibuka sebelum ini, untuk halaman utama dan menu. Kosong bagi pelajar baharu. */
const TERAKHIR = UMUM ? [ambil('bab')].find(k => BAB[k]) : KOD;
/* Halaman Tonton, Radio dan Latihan mengingati bab hanya selepas datanya dimuatkan (lihat halamanBab) */
if (!UMUM && (document.documentElement.dataset.bab || /permainan/.test(location.pathname))) simpan('bab', KOD);
const M = BAB[KOD].media;
/* Tingkatan pilihan pelajar */
const TK = () => TINGKATAN[ambil('tingkatan')] ? +ambil('tingkatan') : BAB[TERAKHIR || BAB_ASAL].t;
/* Skrip yang dimuatkan kemudian menggunakan versi yang sama dengan laman.js */
const VERSI_LAMAN = new URL(document.currentScript.src).search;
const ASAS_LAMAN = new URL('.', document.currentScript.src);
const skrip = src => new Promise((ya, tidak) => { const s = document.createElement('script'); s.src = src + VERSI_LAMAN; s.onload = ya; s.onerror = tidak; document.body.append(s); });
const muatData = kod => window.SOALAN?.[kod] ? Promise.resolve() : skrip(`data/${kod}.js`);

/* Baris lima tingkatan. f(t) dipanggil apabila tingkatan ditukar. */
const barisTingkatan = (bekas, kini, f) => {
  bekas.className = 'tingkat'; bekas.setAttribute('role', 'group'); bekas.setAttribute('aria-label', 'Pilih tingkatan');
  bekas.innerHTML = '<span>Tingkatan</span><div class="petak">' + Object.keys(TINGKATAN).map(t => `<button aria-label="Tingkatan ${t}" aria-pressed="${+t === kini}">${t}</button>`).join('') + '</div>';
  bekas.querySelectorAll('button').forEach((b, i) => { b.onclick = () => halus(() => { tekan(bekas.lastChild, i); f(i + 1); }); });
};
/* Pilihan tingkatan dan bab pada halaman yang dikongsi: Tonton, Radio dan Latihan */
const pilihBab = bekas => {
  bekas.className = 'tukar'; bekas.setAttribute('role', 'navigation'); bekas.setAttribute('aria-label', 'Pilih tingkatan dan bab');
  bekas.innerHTML = '<div></div><div class="tingkat"></div><p class="nama-bab"></p>';
  const [atas, baris, nama] = bekas.children, tajuk = k => `Bab ${BAB[k].no}: ${BAB[k].pendek}`;
  const lukis = t => {
    const siap = siapDalam(t), sebut = k => { nama.textContent = k ? tajuk(k) : 'Pilih nombor bab'; }, asal = siap.includes(KOD) ? KOD : '';
    baris.hidden = !siap.length;
    baris.innerHTML = `<span>Bab</span><div class="petak">${siap.map(k => `<a href="?bab=${k}" aria-label="${tajuk(k)}" ${k === KOD ? 'aria-current="page"' : ''}>${BAB[k].no}</a>`).join('')}</div>`;
    if (!siap.length) { nama.innerHTML = `Tingkatan ${t} akan datang. <a href="tingkatan.html?t=${t}">Lihat senarai bab</a>`; return; }
    sebut(asal);
    baris.querySelectorAll('a').forEach((a, i) => { a.onpointerenter = a.onfocus = () => sebut(siap[i]); a.onpointerleave = a.onblur = () => sebut(asal); });   /* nama bab muncul sebelum ditekan */
  };
  barisTingkatan(atas, BAB[KOD].t, lukis); lukis(BAB[KOD].t);
};
/* Halaman yang memerlukan data bab. Menu dan pemilih dilukis dahulu, supaya pelajar tidak tersangkut jika data gagal dimuatkan. */
const tiadaData = () => {
  const t = $('tukar'), h = document.querySelector('h1');
  if (!h.textContent) h.textContent = BAB[KOD].nama;
  while (t.nextElementSibling) t.nextElementSibling.remove();
  document.querySelectorAll('main > *').forEach(x => { if (!x.contains(t)) x.remove(); });
  t.insertAdjacentHTML('afterend', `<div class="lembar tulis" role="status"><h2>Bab ${BAB[KOD].no} belum ada dalam peranti ini</h2><p>Sambungkan internet, kemudian cuba lagi. Bab yang pernah kamu buka masih boleh digunakan.</p><button class="butang">Cuba lagi</button></div>`);
  t.nextElementSibling.querySelector('button').onclick = () => location.reload();
};
const halamanBab = (isi, ...lagi) => {
  document.body.classList.add('memuat'); pilihBab($('tukar'));
  lagi.reduce((p, s) => p.then(() => skrip(s)), muatData(KOD)).then(() => { simpan('bab', KOD); isi(); }, tiadaData).finally(() => document.body.classList.remove('memuat'));
};
/* Kad bab yang siap, dengan rekod pelajar */
const rakBab = (bekas, t) => {
  const rekod = ambil('latihan', {}), salah = ambil('salah', []);
  bekas.className = 'rak-bab';
  bekas.innerHTML = siapDalam(t).map(k => {
    const b = BAB[k], uji = rekod[k + ':uji'], cuba = Object.keys(rekod).filter(r => r.startsWith(k + ':') && r !== k + ':uji').length, silap = salah.filter(s => String(s).startsWith(k + ':')).length;
    return `<li><a class="muka-bab" href="${k}.html" aria-label="Buka Bab ${b.no}"><img src="${b.media}${b.muka}-kecil.webp" alt="" loading="lazy"></a><div><p class="nota">Bab ${b.no}</p><h3><a href="${k}.html">${b.nama}</a></h3><p>${b.tanya}</p>
      <p class="rekod">${uji !== undefined ? `Peperiksaan terbaik: <b>${uji}%</b>` : 'Peperiksaan belum dicuba'}<br>${cuba ? `${cuba} daripada ${b.topik} topik latihan dicuba` : `${b.topik} topik latihan`}</p>
      <div class="baris"><a class="butang" href="${k}.html">Belajar</a><a href="galeri.html?bab=${k}">Tonton</a>${adaRadio(k) ? `<a href="podcast.html?bab=${k}">Radio</a>` : ''}<a href="latihan.html?bab=${k}">Latihan</a><a href="permainan.html?bab=${k}">Main</a></div>
      ${silap ? `<a class="ulang" href="latihan.html?bab=${k}#salah">Ulang ${silap} soalan yang pernah salah</a>` : ''}</div></li>`;
  }).join('');
  bekas.hidden = !bekas.innerHTML;
};
/* Senarai bab yang akan datang */
const babNanti = (bekas, t) => {
  const x = TINGKATAN[t], l = x.bab.map((b, i) => [b, i + 1]).filter(([b]) => !b.nama);
  bekas.innerHTML = l.length ? `<h3>Akan datang</h3>${x.sementara ? '<p class="nota">Senarai ini sementara dan akan disahkan dengan buku teks.</p>' : ''}<ol class="bab">${l.map(([b, n]) => `<li><div><b>${n}</b><span>${b}</span></div></li>`).join('')}</ol>` : '';
};
/* Gambar yang bergerak apabila kelihatan. Jika klip belum ada, gambar pegun digunakan. */
const klip = (nama, alt, kelas = '') => `<video class="klip ${kelas}" data-src="${M}${nama}.mp4" poster="${M}${nama}-kecil.webp" muted loop playsinline preload="none" role="img" aria-label="${alt}"></video>`;
const isiJulat = r => r.style.setProperty('--isi', (r.value - r.min) / (r.max - r.min) * 100 + '%');

/* Luar talian, hanya gambar kecil sesuatu bab yang pasti ada. Gunakannya apabila gambar besar gagal dimuatkan. */
addEventListener('error', e => { const g = e.target; if (g.tagName === 'IMG' && /\/bab-\d+\/[\w-]+\.webp$/.test(g.src) && !g.src.endsWith('-kecil.webp')) g.src = g.src.replace('.webp', '-kecil.webp'); }, true);

/* Tiga permainan bagi sesuatu bab. Kandungannya dalam permainan/aras.js */
const PERMAINAN = [['kes', 'Kes Sejarah', 'Suluh tempat kejadian, cari petunjuk dan pulihkan halaman sejarah yang koyak.', 'Bukti, tokoh dan sebab', '5 minit'],
  ['perahu', 'Perahu Dagang', 'Dayung perahu, kumpul barang dagangan yang betul dan elakkan batu.', 'Ingatan dan ulang kaji', '2 minit'],
  ['negeri', 'Bina Negeri', 'Bina pelabuhan, sawah dan kota, kemudian hadapi peristiwa sebenar.', 'Kronologi dan sebab-akibat', '6 minit']];
const mainSelesai = (jenis, kod) => { try { return !!JSON.parse(localStorage.getItem('permainan'))?.[`${jenis}:${kod}`]; } catch { return false; } };
const gambarMain = (jenis, kod) => jenis === 'kes' ? `${BAB[kod].media}${BAB[kod].main}-kecil.webp` : `permainan/${jenis}.webp`;
const kadMain = (bekas, kod) => { bekas.className = 'cepat tiga'; bekas.innerHTML = PERMAINAN.filter(([j]) => permainanBab(kod).includes(j)).map(([j, n, , l]) => `<a href="permainan/${j}.html?bab=${kod}"><img src="${gambarMain(j, kod)}" alt="" loading="lazy"><span><b>${n}</b>${mainSelesai(j, kod) ? 'Selesai. Main lagi?' : l}</span></a>`).join(''); };

/* Navigasi yang sama pada semua halaman */
const kepalaLaman = kini => {
  const j = document.createElement('nav');
  j.className = 'nav'; j.setAttribute('aria-label', 'Utama');
  j.innerHTML = `<div class="isi"><a class="jenama" href="${kini === 'index.html' ? kini : 'utama.html'}" aria-label="Jendela Sejarah"><svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M4 28V14C4 7 9 3 15 2c6 1 11 5 11 12v14zM15 2v26M4 17h22M9.500 9.500l2 2-2 2-2-2zM20.500 9.500l2 2-2 2-2-2z"/></svg>Jendela Sejarah</a><div class="menu">${[['utama.html', 'Utama', 'M3 11l9-8 9 8M5.500 9v11h13V9M10 20v-6h4v6'], ['tingkatan.html', 'Belajar', 'M3 5c4-1.500 7-1 9 1 2-2 5-2.500 9-1v14c-4-1.500-7-1-9 1-2-2-5-2.500-9-1zM12 6v14'], ['galeri.html', 'Tonton', 'M3 5h18v14H3zM10 9l5 3-5 3z'], ['podcast.html', 'Radio', 'M3 9h18v11H3zM6 9l12-5M8 17a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM14 13h4M14 16h4'], ['latihan.html', 'Latihan', 'M5 3h14v18H5zM8.500 9l1.500 1.500L13 7.500M8.500 15.500L10 17l3-3M15 9h1M15 15.500h1'], ['permainan.html', 'Main', 'M7 8h10a5 5 0 0 1 5 5v1a4 4 0 0 1-7 2.500H9A4 4 0 0 1 2 14v-1a5 5 0 0 1 5-5zM7 10.500v4M5 12.500h4M16 11.500h.1M18.500 13.500h.1']].map(([u, n, d]) => `<a href="${u}" ${u === kini ? 'aria-current="page"' : ''}>${garis(d).replace('<svg', '<svg class="t"').replace('2.6', '2')}${n}</a>`).join('')}</div></div>`;
  document.body.prepend(j);
};

/* Jendela berukir yang terbuka */
const jendela = () => {
  const j = document.querySelector('.buka-jendela'); if (!j) return;
  j.insertAdjacentHTML('beforeend', '<div class="daun kiri"></div><div class="daun kanan"></div><button class="selak"></button>');
  const b = j.querySelector('.selak'), tukar = buka => { j.classList.toggle('terbuka', buka); b.textContent = buka ? 'Tutup jendela' : 'Buka jendela'; };
  b.onclick = () => tukar(!j.classList.contains('terbuka'));
  tukar(tenang); if (!tenang) setTimeout(() => tukar(true), 450);
};

/* Soalan: tanda jawapan, kemudian panggil siap(betul). Kekunci 1 hingga 4 atau A hingga D juga boleh digunakan. */
const soalan = (bekas, pilihan, betul, siap) => {
  bekas.innerHTML = pilihan.map(p => `<button>${p}</button>`).join('');
  const semua = [...bekas.children];
  semua.forEach((b, i) => b.onclick = () => {
    semua.forEach(x => x.disabled = true);
    semua[betul].classList.add('betul');
    if (i !== betul) b.classList.add('salah');
    siap(i === betul, i);
  });
};
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const k = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
  if (k < 0) return;
  const p = [...document.querySelectorAll('.pilihan')].find(x => { const r = x.getBoundingClientRect(); return r.height && r.top < innerHeight && r.bottom > 0 && x.querySelector('button:enabled'); });
  p?.children[k]?.click();
});

const pilihan = (butang, panel, data) => {
  const buka = k => { tekan(butang, k); panel.innerHTML = `<h3>${data[k][1]}</h3>${data[k][2]}`; };
  butang.innerHTML = data.map(d => `<button>${d[0]}</button>`).join('');
  butang.querySelectorAll('button').forEach((b, i) => b.onclick = () => buka(i));
  buka(0);
};

/* Gambar untuk diteroka: kamera mendekati titik yang dipilih. titik: [[x%, y%, tajuk, teks], ...] */
const teroka = (bekas, gambar, alt, titik) => {
  bekas.className = 'teroka';
  bekas.innerHTML = `<div class="gulung"><div class="peta"><img src="${gambar}" alt="${alt}" loading="lazy">${titik.map((t, i) => `<button style="left:${t[0]}%;top:${t[1]}%" aria-label="${i + 1}: ${t[2]}">${i + 1}</button>`).join('')}</div></div><div class="info" aria-live="polite"></div>`;
  const peta = bekas.querySelector('.peta'), info = bekas.querySelector('.info'), jumpa = new Set();
  const kira = () => `<p class="kira">${titik.map((_, i) => `<i class="${jumpa.has(i) ? 'ya' : ''}"></i>`).join('')} ${jumpa.size} daripada ${titik.length} ditemui</p>`;
  let kini = -1;
  const buka = k => {
    if (k === kini) {   /* tekan sekali lagi untuk melihat seluruh gambar */
      kini = -1; tekan(peta, -1); peta.style.transform = ''; peta.style.setProperty('--balas', 1);
      return;
    }
    kini = k; jumpa.add(k); tekan(peta, k);
    peta.children[k + 1].classList.add('jumpa');
    const z = 1.7, had = v => Math.min(0, Math.max(100 - 100 * z, 50 - v * z));
    peta.style.transformOrigin = '0 0';
    peta.style.transform = `translate(${had(titik[k][0])}%, ${had(titik[k][1])}%) scale(${z})`;
    peta.style.setProperty('--balas', 1 / z);
    info.innerHTML = `<div><h3>${titik[k][2]}</h3><p>${titik[k][3]}</p></div>${kira()}${jumpa.size === titik.length ? '<p><strong>Semua sudah ditemui. Hebat!</strong></p>' : ''}`;
  };
  peta.querySelectorAll('button').forEach((b, i) => b.onclick = () => buka(i));
  info.innerHTML = `<div><h3>Cari ${titik.length} rahsia</h3><p>Tekan setiap nombor untuk mendekatinya. Tekan sekali lagi untuk kembali.</p></div>${kira()}`;
};

/* Mesin masa. detik: [[tahun, tajuk, teks, gambar], ...] */
const mesinMasa = (bekas, detik, mula = 0) => {
  bekas.className = 'mesin';
  bekas.innerHTML = `<div class="skrin">${detik.map(d => `<img src="${M}${d[3]}.webp" alt="" loading="lazy"${d[4] ? ` style="object-position:${d[4]}"` : ''}>`).join('')}<div class="cerita"><div class="tahun" aria-hidden="true"></div><div aria-live="polite"><h3></h3><p></p></div></div></div>
    <div class="kemudi"><button class="anak" aria-label="Peristiwa sebelumnya">${IKON.kiri}</button><div class="landasan"><input type="range" min="0" max="${detik.length - 1}" step="1" aria-label="Pilih tahun"><div>${detik.map(d => `<button>${d[0]}</button>`).join('')}</div></div><button class="anak" aria-label="Peristiwa seterusnya">${IKON.kanan}</button></div>`;
  const q = s => bekas.querySelector(s), julat = q('input'), tahun = q('.tahun'), [undur, maju] = bekas.querySelectorAll('.anak');
  let kini = -1, kiraan;
  const pergi = k => {
    k = Math.max(0, Math.min(detik.length - 1, k)); if (k === kini) return;
    const dari = kini < 0 ? +detik[k][0] : +tahun.textContent, ke = +detik[k][0]; kini = k;
    julat.value = k; julat.setAttribute('aria-valuetext', `${ke}: ${detik[k][1]}`); isiJulat(julat);
    bekas.querySelectorAll('.skrin img').forEach((g, i) => g.classList.toggle('ada', i === k));
    tekan(q('.landasan div'), k); undur.disabled = !k; maju.disabled = k === detik.length - 1;
    q('h3').textContent = detik[k][1]; q('.cerita p').textContent = detik[k][2];
    cancelAnimationFrame(kiraan);
    if (tenang || document.hidden) { tahun.textContent = ke; return; }
    const t0 = performance.now(), jalan = t => { const p = Math.min(1, (t - t0) / 650); tahun.textContent = Math.round(dari + (ke - dari) * (1 - (1 - p) ** 3)); if (p < 1) kiraan = requestAnimationFrame(jalan); };
    kiraan = requestAnimationFrame(jalan);
  };
  julat.oninput = () => pergi(+julat.value);
  undur.onclick = () => pergi(kini - 1); maju.onclick = () => pergi(kini + 1);
  q('.landasan div').querySelectorAll('button').forEach((b, i) => b.onclick = () => pergi(i));
  let x0; const sk = q('.skrin');
  sk.onpointerdown = e => { x0 = e.clientX; }; sk.onpointerup = e => { const d = e.clientX - x0; if (Math.abs(d) > 45) pergi(kini + (d < 0 ? 1 : -1)); };
  pergi(mula);
};
const DETIK = [
  ['1400', 'Melaka diasaskan', 'Sekitar tahun ini, Parameswara mengasaskan Melaka di muara Sungai Bertam.', '09-perahu-tiba'],
  ['1405', 'Zheng He tiba', 'Laksamana Zheng He dari China datang ke Melaka sebagai utusan.', '32-armada-zheng-he'],
  ['1414', 'Islam di istana', 'Sultan Iskandar Shah memeluk Islam, diikuti oleh para pembesar dan rakyat.', '28-sultan-dan-ulama'],
  ['1446', 'Undang-undang ditulis', 'Sultan Muzaffar Shah mula memerintah. Hukum Kanun Melaka mula ditulis pada zaman baginda.', '27-hukum-kanun'],
  ['1509', 'Portugis tiba', 'Lopez de Sequeira tiba pada 11 September. Rundingan kemudiannya gagal.', '36-kapal-di-kaki-langit'],
  ['1511', 'Melaka jatuh', 'Portugis menyerang pada 25 Julai, 10 Ogos dan 24 Ogos.', '40-kota-jatuh'],
  ['1528', 'Akhir perjuangan sultan', 'Sultan Mahmud Shah mangkat di Kampar selepas berusaha mendapatkan semula Melaka.', '41-sultan-berundur']
];

/* Pemain video dengan sarikata dan soalan. henti: [[saat, soalan, pilihan, betul, sebab], ...] */
const pemain = (bekas, { fail, label, henti = [] }) => {
  bekas.className = 'pemain';
  bekas.innerHTML = `<div class="layar"><video src="${fail}.mp4" poster="${fail}.webp" preload="metadata" playsinline aria-label="${label}"><track kind="captions" srclang="ms" label="Bahasa Melayu" src="${fail}.vtt"></video>
    <button class="mula" aria-label="Main video">${IKON.main}</button><div class="sarikata"><span></span></div>
    <div class="soal-video" hidden><h3></h3><div class="pilihan"></div><p class="maklum" aria-live="polite"></p></div></div>
    <div class="kawal"><button class="main" aria-label="Main">${IKON.main}</button><div class="lorong"><input type="range" min="0" max="100" step="0.1" value="0" aria-label="Kedudukan video"></div><output>0:00</output>
    <button class="laju" aria-label="Kelajuan">1x</button><button class="cc" aria-label="Sarikata" aria-pressed="true">CC</button><button class="bunyi" aria-label="Senyapkan">${IKON.bunyi}</button><button class="penuh" aria-label="Skrin penuh">${IKON.penuh}</button></div>`;
  const q = s => bekas.querySelector(s), v = q('video'), lorong = q('.lorong input'), sari = q('.sarikata span'), soal = q('.soal-video'), sudah = new Set();
  const lukis = () => { lorong.value = v.currentTime; isiJulat(lorong); q('output').textContent = `${jam(v.currentTime)} / ${jam(v.duration || 0)}`; };
  const kunci = k => bekas.querySelectorAll('.kawal button:not(.penuh), .lorong input').forEach(b => b.disabled = k);
  v.onloadedmetadata = () => { lorong.max = v.duration; lukis(); lorong.insertAdjacentHTML('afterend', henti.map(h => `<i style="left:${h[0] / v.duration * 100}%"></i>`).join('')); };
  if (v.readyState) v.onloadedmetadata();
  const togol = () => v.paused ? v.play() : v.pause();
  q('.main').onclick = q('.mula').onclick = v.onclick = () => { if (soal.hidden) togol(); };
  bekas.onkeydown = e => {
    if (!soal.hidden || /INPUT|BUTTON/.test(e.target.tagName) && e.key === ' ') return;
    if (e.key === 'k' || e.key === ' ') { e.preventDefault(); togol(); }
    if (e.target !== lorong && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); v.currentTime += e.key === 'ArrowRight' ? 5 : -5; }
  };
  v.onplay = v.onpause = () => { bekas.classList.toggle('jalan', !v.paused); q('.main').innerHTML = v.paused ? IKON.main : IKON.jeda; q('.main').setAttribute('aria-label', v.paused ? 'Main' : 'Jeda'); if (!v.paused) { q('.mula').hidden = true; radio.henti(); } };
  v.onended = () => { q('.mula').hidden = false; };
  const tanya = k => {
    const [saat, s, p, betul, sebab] = henti[k];
    v.pause(); kunci(true);
    if (v.currentTime - saat > 1) v.currentTime = saat;   /* pengguna melompat melepasi soalan */
    q('.mula').hidden = true; soal.hidden = false; q('.soal-video h3').textContent = s; q('.maklum').textContent = '';
    soalan(q('.pilihan'), p, betul, ok => {
      sudah.add(k); bekas.querySelectorAll('.lorong i')[k]?.classList.add('siap');
      q('.maklum').innerHTML = `<b>${ok ? 'Betul!' : 'Belum tepat.'}</b> ${sebab}`;
      const b = document.createElement('button'); b.className = 'butang'; b.textContent = 'Sambung kisah';
      b.onclick = () => { b.remove(); soal.hidden = true; kunci(false); q('.main').focus(); v.play(); };
      soal.append(b); b.focus();
    });
  };
  const semak = () => { lukis(); if (!soal.hidden) return; const k = henti.findIndex((h, i) => !sudah.has(i) && v.currentTime >= h[0]); if (k >= 0) tanya(k); };
  v.ontimeupdate = semak; lorong.oninput = () => { v.currentTime = +lorong.value; semak(); };
  const trek = v.textTracks[0]; trek.mode = 'hidden';
  /* iPhone menggunakan skrin penuh sendiri, jadi tunjukkan sarikata asli di sana */
  v.addEventListener('webkitbeginfullscreen', () => { trek.mode = 'showing'; }); v.addEventListener('webkitendfullscreen', () => { trek.mode = 'hidden'; });
  trek.oncuechange = () => { const c = trek.activeCues[0]; sari.textContent = c ? c.text : ''; };
  q('.cc').onclick = () => { const on = q('.sarikata').hidden; q('.sarikata').hidden = !on; q('.cc').setAttribute('aria-pressed', on); };
  q('.laju').onclick = () => { const l = [1, 1.25, 1.5, .75]; v.playbackRate = l[(l.indexOf(v.playbackRate) + 1) % 4]; q('.laju').textContent = v.playbackRate + 'x'; };
  q('.bunyi').onclick = () => { v.muted = !v.muted; q('.bunyi').innerHTML = v.muted ? IKON.senyap : IKON.bunyi; q('.bunyi').setAttribute('aria-label', v.muted ? 'Hidupkan bunyi' : 'Senyapkan'); };
  q('.penuh').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (bekas.requestFullscreen) bekas.requestFullscreen(); else v.webkitEnterFullscreen?.(); };
  return v;
};

/* Kisah bergambar: gambar dan ayat yang boleh dileret. babak: [[gambar, teks], ...] */
const kisahGambar = (bekas, babak) => {
  bekas.className = 'kisah-gambar';
  bekas.innerHTML = `<div class="skrin">${babak.map(b => `<img alt="" data-src="${M}${b[0]}.webp">`).join('')}<p aria-live="polite"></p></div><div class="kemudi"><button class="anak" aria-label="Babak sebelumnya">${IKON.kiri}</button><div class="titik" aria-hidden="true">${'<i></i>'.repeat(babak.length)}</div><button class="butang">Seterusnya</button></div>`;
  const g = [...bekas.querySelectorAll('img')], p = bekas.querySelector('p'), titik = [...bekas.querySelectorAll('.titik i')], [undur, maju] = bekas.querySelectorAll('button'), sk = bekas.querySelector('.skrin');
  let k = -1;
  const muat = i => { if (g[i] && !g[i].src) g[i].src = g[i].dataset.src; };
  const pergi = i => {
    if (i < 0) return; if (i >= babak.length) i = 0;
    k = i; muat(k); muat(k + 1); g.forEach((x, j) => x.classList.toggle('ada', j === k)); titik.forEach((x, j) => x.classList.toggle('isi', j <= k));
    p.textContent = babak[k][1]; p.style.animation = 'none'; void p.offsetWidth; p.style.animation = '';
    undur.disabled = !k; maju.textContent = k === babak.length - 1 ? 'Mula semula' : 'Seterusnya'; bekas.setAttribute('aria-label', `Kisah bergambar, babak ${k + 1} daripada ${babak.length}`);
  };
  bekas.setAttribute('role', 'group'); undur.onclick = () => pergi(k - 1); maju.onclick = () => pergi(k + 1);
  bekas.onkeydown = e => { if (e.key === 'ArrowRight' && k < babak.length - 1) pergi(k + 1); if (e.key === 'ArrowLeft') pergi(k - 1); };
  let x0; sk.onpointerdown = e => { x0 = e.clientX; }; sk.onpointerup = e => { const d = e.clientX - x0; if (Math.abs(d) > 45 && (d > 0 || k < babak.length - 1)) pergi(k + (d < 0 ? 1 : -1)); };
  pergi(0);
};

/* Radio: satu audio untuk semua halaman. Kedudukan diingat, dan muzik boleh dimatikan tanpa kehilangan tempat.
   Semasa radio berbunyi, halaman seterusnya dibuka dalam bingkai di atas halaman ini (lihat bukaBingkai), supaya bunyinya tidak terputus.
   Enjin ini hidup dalam halaman luar sahaja. Halaman dalam bingkai menggunakannya melalui `radio`. */
const LUAR = (() => { try { return window.frameElement?.id === 'bingkai-laman' ? window.parent : null; } catch { return null; } })();
const enjinRadio = () => {
  const a = new Audio(), kunci = () => 'radio-' + e.ep; let pemasa;
  a.preload = 'none';
  const e = {
    a, ep: '', muzik: ambil('muzik', true), mula: false, simpanan: 0, dengar: new Set(),
    maklum() { for (const f of e.dengar) f(); },
    sumber(t) {
      a.src = new URL(`${BAB[e.ep].media}radio${e.muzik ? '' : '-suara'}.mp3`, ASAS_LAMAN).href;
      a.playbackRate = a.defaultPlaybackRate = ambil('laju', 1);
      if (t > 0) a.addEventListener('loadedmetadata', () => { a.currentTime = t; }, { once: true });
      e.mula = true;
    },
    pilih(ep) {
      if (e.ep === ep) return;
      a.pause(); e.mula = false; e.ep = ep; e.simpanan = ambil(kunci(), 0);
      if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: BAB[ep].radio, artist: 'Radio Jendela', album: `Tingkatan ${BAB[ep].t}, Bab ${BAB[ep].no}`, artwork: [{ src: new URL(`${BAB[ep].media}${BAB[ep].kulit}-kecil.webp`, ASAS_LAMAN).href, sizes: '800x450', type: 'image/webp' }] });
    },
    masa: () => e.mula ? (a.readyState ? a.currentTime : e.simpanan) : ambil(kunci(), 0),
    main() { simpan('episod', e.ep); if (!e.mula) { e.simpanan = ambil(kunci(), 0); e.sumber(e.simpanan); } if (a.ended) a.currentTime = 0; return a.play().catch(() => {}); },
    ke(t) { e.simpanan = Math.max(0, t); if (e.mula && a.readyState) a.currentTime = e.simpanan; else e.sumber(e.simpanan); simpan(kunci(), e.simpanan); e.maklum(); },
    tukarMuzik() { const t = e.masa(), jalan = !a.paused; e.muzik = !e.muzik; simpan('muzik', e.muzik); if (e.mula) { e.simpanan = t; e.sumber(t); if (jalan) a.play().catch(() => {}); } e.maklum(); },
    laju(x) { simpan('laju', x); a.playbackRate = x; e.maklum(); },
    tidurkan(ms, siap) { clearTimeout(pemasa); if (ms) pemasa = setTimeout(() => { a.pause(); siap(); }, ms); }
  };
  a.ontimeupdate = () => { if (e.mula && a.currentTime) { e.simpanan = a.currentTime; simpan(kunci(), Math.floor(a.currentTime)); } e.maklum(); };
  a.onplay = a.onpause = a.onplaying = a.onwaiting = e.maklum; a.onerror = () => { a.pause(); e.maklum(); }; a.onended = () => { simpan(kunci(), 0); e.maklum(); };
  if ('mediaSession' in navigator) [['play', e.main], ['pause', () => a.pause()], ['seekbackward', () => e.ke(e.masa() - 15)], ['seekforward', () => e.ke(e.masa() + 15)]].forEach(([n, f]) => navigator.mediaSession.setActionHandler(n, f));
  return e;
};
const ENJIN = LUAR?.enjinJendela || (window.enjinJendela = enjinRadio());
const radio = (() => {
  const E = ENJIN, a = E.a, dengar = new Set();
  /* Halaman radio mengawal episod babnya sendiri. Halaman lain mengawal episod yang sedang atau terakhir dimainkan. */
  const sendiri = /podcast/.test(location.pathname) && adaRadio(KOD) ? KOD : '';
  if (!E.mula) E.pilih(sendiri || (adaRadio(ambil('episod')) ? ambil('episod') : BAB_ASAL));
  const ep = () => sendiri || E.ep, milik = () => E.ep === ep(), maklum = () => dengar.forEach(f => f());
  E.dengar.add(maklum); addEventListener('pagehide', () => E.dengar.delete(maklum)); addEventListener('pageshow', () => { E.dengar.add(maklum); maklum(); });
  const r = {
    get ep() { return ep(); }, pantau: f => { dengar.add(f); f(); }, get muzik() { return E.muzik; },
    audio: { get paused() { return !milik() || a.paused; }, get readyState() { return milik() ? a.readyState : 0; }, get playbackRate() { return a.playbackRate; }, get currentTime() { return milik() ? a.currentTime : 0; }, get src() { return a.src; } },
    get masa() { return milik() ? E.masa() : ambil('radio-' + ep(), 0); }, get kedudukan() { return ambil('radio-' + ep(), 0); },
    main() { document.querySelectorAll('.pemain video').forEach(v => v.pause()); E.pilih(ep()); return E.main(); },
    henti() { if (milik()) a.pause(); }, togol() { r.audio.paused ? r.main() : a.pause(); },
    ke(t) { E.pilih(ep()); E.ke(t); }, tukarMuzik() { E.tukarMuzik(); }, laju(x) { E.laju(x); }, tidurkan(ms, siap) { E.tidurkan(ms, siap); }
  };
  return r;
})();
/* Radio tanpa putus: pautan yang ditekan semasa radio berbunyi dibuka dalam bingkai penuh, sementara halaman ini terus memainkan audio.
   Alamat, tajuk dan butang kembali tetap berfungsi seperti biasa. */
const bukaBingkai = (url, baharu = true) => {
  let b = $('bingkai-laman'), kembali = false;
  if (b) { b.contentWindow.location.replace(url); return; }
  if (baharu) history.pushState({ bingkai: 1 }, '', url);
  b = document.createElement('iframe'); b.id = 'bingkai-laman'; b.title = 'Jendela Sejarah'; b.allow = 'autoplay; fullscreen; web-share'; b.allowFullscreen = true; b.src = url;
  document.querySelectorAll('video').forEach(v => v.pause());
  /* Dipanggil oleh laman.js di dalam bingkai sebaik sahaja halamannya sedia, dan sekali lagi apabila semuanya dimuatkan */
  const selaras = window.selarasBingkai = () => {
    const d = b.contentWindow, u = d?.location.href; if (!u || u === 'about:blank') return;
    if (!b.classList.contains('sedia')) { b.classList.add('sedia'); document.documentElement.classList.add('berbingkai'); b.focus(); }
    if (history.state?.bingkai && u !== location.href) history.replaceState({ bingkai: 1 }, '', u);
    document.title = d.document.title;
    /* Permainan mempunyai bunyi sendiri. Radio berehat, kemudian bersambung apabila pelajar keluar daripadanya. */
    const main = /\/permainan\//.test(d.location.pathname);
    if (main && !ENJIN.a.paused) { kembali = true; ENJIN.a.pause(); } else if (!main && kembali) { kembali = false; ENJIN.main(); }
  };
  b.onload = selaras; b.dataset.tajuk = document.title; document.body.append(b);
};
const tutupBingkai = () => { const b = $('bingkai-laman'); if (!b) return; document.title = b.dataset.tajuk; b.remove(); document.documentElement.classList.remove('berbingkai'); ENJIN.maklum(); };
if (LUAR) addEventListener('DOMContentLoaded', () => LUAR.selarasBingkai?.());
else addEventListener('popstate', e => { if (!e.state?.bingkai) tutupBingkai(); else if (!$('bingkai-laman')) bukaBingkai(location.href, false); });
addEventListener('click', e => {
  const a = e.target.closest?.('a[href]');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download') || a.origin !== location.origin) return;
  if (a.hash && a.href.split('#')[0] === location.href.split('#')[0]) return;
  if (!LUAR && !ENJIN.a.paused) { e.preventDefault(); bukaBingkai(a.href); }
});
/* Bar kecil di bawah skrin, supaya kisah boleh didengar sambil belajar */
const radioMini = () => {
  if (radio.audio.paused && (ambil('radio-tutup', false) || !(radio.kedudukan > 3))) return;
  const d = document.createElement('div');
  d.className = 'radio-mini'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Radio Jendela');
  d.innerHTML = `<i></i><button class="main"></button><div><strong></strong><span></span></div><a>Buka Radio Jendela</a><button class="tutup" aria-label="Tutup radio">${IKON.tutup}</button>`;
  document.body.append(d); document.body.classList.add('ada-radio');
  const b = d.querySelector('.main'); b.onclick = radio.togol;
  d.querySelector('.tutup').onclick = () => { radio.henti(); simpan('radio-tutup', true); d.remove(); document.body.classList.remove('ada-radio'); };
  radio.pantau(() => { const j = radio.audio.paused; d.classList.toggle('jeda', j); d.querySelector('strong').textContent = BAB[radio.ep].radio; d.querySelector('a').href = `podcast.html?bab=${radio.ep}`; b.innerHTML = j ? IKON.main : IKON.jeda; b.setAttribute('aria-label', j ? 'Sambung mendengar' : 'Jeda'); d.querySelector('span').textContent = `${j ? 'Sambung dari' : 'Sedang dimainkan'} ${jam(radio.masa)}`; d.querySelector('i').style.width = radio.masa / BAB[radio.ep].tempoh * 100 + '%'; });
};

/* Bar kemajuan membaca dan bahagian semasa pada halaman bab */
const subLaman = () => {
  const pautan = [...document.querySelectorAll('.sub a')], bhg = pautan.map(a => document.querySelector(a.hash)); let akhir = -1;
  const tatal = () => {
    $('kemajuan').style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight)})`;
    let kini = -1; bhg.forEach((b, i) => { if (b.getBoundingClientRect().top < innerHeight * .45) kini = i; });
    if (kini >= 0 && kini !== akhir) { akhir = kini; simpan('tempat', { ...ambil('tempat', {}), [KOD]: [pautan[kini].hash, pautan[kini].textContent] }); }
    pautan.forEach((a, i) => { if (a.classList.toggle('aktif', i === kini) && a.offsetLeft) a.parentNode.scrollLeft = a.offsetLeft - 60; });
  };
  addEventListener('scroll', tatal, { passive: true }); tatal();
};

/* Klip pendek dimuatkan dan bergerak hanya apabila kelihatan */
const klipHidup = async (akar = document) => {
  if (tenang) return;
  let ada = []; try { ada = await (await fetch(M + 'hidup.json')).json(); } catch { return; }
  const o = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
  }), { threshold: .25 });
  akar.querySelectorAll('video.klip').forEach(v => { if (ada.some(n => v.dataset.src.endsWith('/' + n + '.mp4'))) o.observe(v); });
};

/* Aplikasi: pemasangan, luar talian dan simpanan podcast */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
/* Gambar bab yang dibuka dimuatkan di belakang tabir supaya pelajaran itu lengkap tanpa internet.
   Bab lain tidak disimpan, supaya telefon tidak penuh. */
if (!UMUM && 'serviceWorker' in navigator && !navigator.connection?.saveData) navigator.serviceWorker.ready.then(async () => {
  if (!navigator.serviceWorker.controller) await new Promise(r => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true }));
  const { v, gambar } = await (await fetch(M + 'senarai.json')).json(), simpanan = await caches.open('js-bab'), baharu = ambil('gambar', {})[KOD] !== v;
  let cukup = true;
  for (const u of [`${KOD}.html`, `data/${KOD}.js`, M + 'hidup.json', ...(adaRadio(KOD) ? [M + 'radio.json'] : []), ...gambar.map(x => M + x)]) {
    try { if (baharu || !await simpanan.match(new URL(u, location.href).pathname)) { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) await simpanan.put(new URL(u, location.href).pathname, r); else cukup = false; } } catch { cukup = false; }
  }
  if (cukup) simpan('gambar', { ...ambil('gambar', {}), [KOD]: v });
}).catch(() => {});
{
  const papar = () => {
    let d = document.querySelector('.luar');
    if (navigator.onLine) d?.remove();
    else if (!d) { d = document.createElement('div'); d.className = 'luar'; d.setAttribute('role', 'status'); d.textContent = 'Luar talian. Pelajaran masih boleh dibuka.'; document.body.append(d); setTimeout(() => d.remove(), 6000); }
  };
  addEventListener('online', papar); addEventListener('offline', papar); addEventListener('DOMContentLoaded', () => { if (!navigator.onLine) papar(); });
}
let mintaPasang;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); mintaPasang = e; if ($('pasang')) $('pasang').hidden = false; });
const pasangAplikasi = () => {
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) { $('aplikasi').nextElementSibling.remove(); $('aplikasi').remove(); return; }
  const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (apple) $('cara').textContent = 'Pada iPhone atau iPad, tekan butang Kongsi dalam Safari, kemudian pilih Add to Home Screen. Pelajaran boleh dibuka walaupun tiada internet.';
  $('pasang').hidden = !mintaPasang;
  $('pasang').onclick = async () => { if (!mintaPasang) return; mintaPasang.prompt(); await mintaPasang.userChoice; mintaPasang = null; $('pasang').hidden = true; };
};
/* Episod yang disimpan sebelum kandungan disusun ikut tingkatan: pindahkan ke alamat baharu supaya masih boleh dimainkan */
const pindahRadio = (async () => {
  if (!('caches' in window) || !await caches.has('js-simpanan')) return;
  const c = await caches.open('js-simpanan');
  for (const k of await c.keys()) {
    const m = /^(.*\/)media\/podcast-bab-(\d+)(-suara)?\.mp3$/.exec(k.url); if (!m) continue;
    const r = await c.match(k); if (r) await c.put(`${m[1]}media/t2/bab-${m[2]}/radio${m[3] || ''}.mp3`, r);
    await c.delete(k);
  }
})().catch(() => {});
const simpanLuarTalian = async (b, fail) => {
  if (!('caches' in window)) { b.hidden = true; return; }
  await pindahRadio;
  const c = await caches.open('js-simpanan'), ada = async () => (await Promise.all(fail.map(f => c.match(f)))).every(Boolean);
  const lukis = x => { b.textContent = x ? 'Disimpan. Tekan untuk buang' : 'Simpan untuk luar talian (9 MB)'; b.disabled = false; };
  lukis(await ada());
  b.onclick = async () => {
    if (await ada()) { await Promise.all(fail.map(f => c.delete(f))); return lukis(false); }
    b.disabled = true; b.textContent = 'Sedang menyimpan...';
    try { await Promise.all(fail.map(async f => { const r = await fetch(f); if (!r.ok) throw 0; await c.put(f, r); })); lukis(true); }
    catch { b.disabled = false; b.textContent = 'Gagal disimpan. Cuba lagi'; }
  };
};
