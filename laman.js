/* Fungsi yang dikongsi oleh semua halaman HikayatLah */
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
const BAB_ASAL = Object.keys(BAB).find(k => BAB[k].video !== 0 && BAB[k].radio), UMUM = 'utama' in document.documentElement.dataset;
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

/* Lima tingkatan sebagai tab di atas dulang bab, atau sebagai poster bergambar pada halaman Belajar. f(t) dipanggil apabila tingkatan ditukar. */
const barisTingkatan = (bekas, kini, f, gambar) => {
  bekas.className = gambar ? 'rak-poster lima-t' : 'tab-t'; bekas.setAttribute('role', 'group'); bekas.setAttribute('aria-label', 'Pilih tingkatan');
  bekas.innerHTML = Object.keys(TINGKATAN).map(t => `<button${gambar ? ' class="poster"' : ''} aria-label="Tingkatan ${t}" aria-pressed="${+t === kini}">${gambar ? `<img src="media/tingkatan/t${t}-kecil.webp" alt="">` : ''}<span><em>Tingkatan</em><b>${t}</b></span></button>`).join('');
  bekas.querySelectorAll('button').forEach((b, i) => { b.onclick = () => halus(() => { tekan(bekas, i); f(i + 1); }); });
};
/* Poster bab yang siap: gambar, nombor dan nama di atas plat berwarna bab itu. Bab semasa mempunyai plat emas. */
const rakPoster = (bekas, t, kini, pautan, penuh) => {
  const siap = siapDalam(t), n = siap.length;
  bekas.className = penuh ? 'rak-poster penuh' : 'rak-poster'; bekas.style.setProperty('--n', Math.max(4, n)); bekas.style.setProperty('--p', [1, 2, 2, 3, 2, 5, 3, 4, 4, 3, 5][n] || 5); bekas.classList.toggle('padat', !penuh && (n === 5 || n > 6 && n !== 9));
  bekas.innerHTML = n ? siap.map(k => `<a class="poster" style="--w:${BAB[k].warna[2]}" href="${pautan(k)}" aria-label="Bab ${BAB[k].no}: ${BAB[k].pendek}"${k === kini ? ' aria-current="page"' : ''}><img src="${BAB[k].media}${BAB[k].kulit}-kecil.webp" alt=""><span><b>${BAB[k].no}</b><em>${BAB[k].pendek}${penuh && BAB[k].nama !== BAB[k].pendek ? `<small>${BAB[k].nama}</small>` : ''}</em></span></a>`).join('')
    : `<div class="belum"><img src="media/tingkatan/t${t}-kecil.webp" alt=""><div><h3>Tingkatan ${t} akan datang</h3><p>${TINGKATAN[t].tema}.</p><a href="tingkatan.html?t=${t}">Lihat senarai bab</a></div></div>`;
};
/* Pilihan tingkatan dan bab pada halaman yang dikongsi: Tonton, Radio, Latihan dan Main */
const pilihBab = bekas => {
  bekas.className = 'tukar'; bekas.setAttribute('role', 'navigation'); bekas.setAttribute('aria-label', 'Pilih tingkatan dan bab');
  bekas.innerHTML = '<div></div><div class="dulang"><div></div></div>';
  const rak = bekas.querySelector('.dulang > div'), lukis = t => rakPoster(rak, t, KOD, k => `?bab=${k}`);
  barisTingkatan(bekas.firstChild, BAB[KOD].t, lukis); lukis(BAB[KOD].t);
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
/* Gambar permainan bergerak dan berulang selagi kelihatan. Gambar pegun kekal jika video tidak dapat dimuatkan. */
const gelungMain = (akar, kecil) => {
  if (tenang || navigator.connection?.saveData) return;
  const o = new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector('video'); if (!v) return; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { threshold: .2 });
  akar.querySelectorAll('.gelung').forEach(g => {
    const img = g.querySelector('img'), v = document.createElement('video'); v.muted = v.loop = v.playsInline = true; v.preload = 'none'; v.setAttribute('aria-hidden', 'true'); v.disablePictureInPicture = true;
    v.dataset.src = img.getAttribute('src').replace(/(-kecil)?\.webp$/, m => (kecil && /^permainan\//.test(img.getAttribute('src')) ? '-kecil' : '') + '.mp4');
    v.onplaying = () => v.classList.add('ada'); v.onerror = () => v.remove(); img.after(v); o.observe(g);
  });
};
const kadMain = (bekas, kod) => { bekas.className = 'cepat tiga'; bekas.innerHTML = PERMAINAN.filter(([j]) => permainanBab(kod).includes(j)).map(([j, n, , l]) => `<a href="permainan/${j}.html?bab=${kod}"><i class="gelung"><img src="${gambarMain(j, kod)}" alt="" loading="lazy"></i><span><b>${n}</b>${mainSelesai(j, kod) ? 'Selesai. Main lagi?' : l}</span></a>`).join(''); gelungMain(bekas, true); };

/* Setiap bab mempunyai warnanya sendiri */
const warnaBab = k => { const s = document.documentElement.style; ['--m', '--dasar', '--terang'].forEach((n, i) => s.setProperty(n, BAB[k].warna[i])); };
/* Navigasi yang sama pada semua halaman */
const kepalaLaman = kini => {
  const j = document.createElement('nav');
  j.className = 'nav'; j.setAttribute('aria-label', 'Utama');
  j.innerHTML = `<div class="isi"><a class="jenama" href="${kini === 'index.html' ? kini : 'utama.html'}" aria-label="HikayatLah"><img src="media/ikon/logo.png" alt="" width="40" height="40">HikayatLah</a><div class="menu">${[['utama.html', 'Utama', 'M3 11l9-8 9 8M5.500 9v11h13V9M10 20v-6h4v6'], ['tingkatan.html', 'Belajar', 'M3 5c4-1.500 7-1 9 1 2-2 5-2.500 9-1v14c-4-1.500-7-1-9 1-2-2-5-2.500-9-1zM12 6v14'], ['galeri.html', 'Tonton', 'M3 5h18v14H3zM10 9l5 3-5 3z'], ['podcast.html', 'Radio', 'M3 9h18v11H3zM6 9l12-5M8 17a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM14 13h4M14 16h4'], ['latihan.html', 'Latihan', 'M5 3h14v18H5zM8.500 9l1.500 1.500L13 7.500M8.500 15.500L10 17l3-3M15 9h1M15 15.500h1'], ['permainan.html', 'Main', 'M7 8h10a5 5 0 0 1 5 5v1a4 4 0 0 1-7 2.500H9A4 4 0 0 1 2 14v-1a5 5 0 0 1 5-5zM7 10.500v4M5 12.500h4M16 11.500h.1M18.500 13.500h.1']].map(([u, n, d]) => `<a href="${u}" ${u === kini ? 'aria-current="page"' : ''}>${garis(d).replace('<svg', '<svg class="t"').replace('2.6', '2')}${n}</a>`).join('')}</div></div>`;
  document.body.prepend(j);
  document.body.insertAdjacentHTML('afterbegin', '<div id="pentas" aria-hidden="true"><canvas id="kanvas"></canvas><div class="tirai kiri"></div><div class="tirai bawah"></div><div class="tirai penuh"></div><canvas id="zarah"></canvas></div>');
  warnaBab(KOD); PENTAS = mulaPentas();
};
/* Babak filem sesuatu bab untuk pentas, dan tajuk dua baris seperti pada halaman utama */
const filem = k => { const [g, fx, dx, kesan, atas] = BAB[k].filem; return { src: `${BAB[k].media}${g}.webp`, fx, dx, kesan, atas }; };
const tajukFilem = k => `<h1 aria-label="${BAB[k].nama}"${BAB[k].pendek.length > 10 ? ' class="panjang"' : ''}><small aria-hidden="true">${filem(k).atas}</small><span aria-hidden="true">${BAB[k].pendek}</span></h1>`;
/* Pentas kelihatan melalui pembuka halaman dan jeda filem antara bahagian. muka: babak pembuka, jeda: babak bagi setiap jeda. */
const babakLaman = (muka, jeda = []) => {
  const tingkap = [...document.querySelectorAll('.muka-filem, .jeda-filem')]; let tunggu = false, m = muka;
  const kira = () => {
    tunggu = false; const r = tingkap.map(x => x.getBoundingClientRect()), nampak = r.map((x, i) => [Math.min(x.bottom, innerHeight) - Math.max(x.top, 0), i]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0])[0];
    PENTAS.rehat = !nampak; if (!nampak) { document.body.dataset.tirai = 'padat'; return; }
    const i = nampak[1], buka = tingkap[i].matches('.muka-filem'); PENTAS.tukar(buka ? m : jeda[(i - 1) % jeda.length], true);
    document.body.dataset.tirai = buka ? (innerWidth < innerHeight * 1.15 ? 'bawah' : 'kiri') : 'tiada'; document.body.classList.toggle('di-atas', scrollY < 30);
  };
  const jadual = () => { if (!tunggu) { tunggu = true; requestAnimationFrame(kira); } };
  addEventListener('scroll', jadual, { passive: true }); addEventListener('resize', jadual); kira();
  return { muka(b) { m = b; kira(); } };
};

/* Soalan: tanda jawapan, kemudian panggil siap(betul). Kekunci 1 hingga 4 atau A hingga D juga boleh digunakan. */
const soalan = (bekas, pilihan, betul, siap) => {
  bekas.innerHTML = pilihan.map(p => `<button>${p}</button>`).join('');
  const semua = [...bekas.children];
  semua.forEach((b, i) => b.onclick = () => {
    semua.forEach(x => x.disabled = true);
    semua[betul].classList.add('betul');
    b.classList.add('dihitam'); if (i !== betul) b.classList.add('salah');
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

/* Gambar kecil dengan teks, untuk panel pilihan() */
const buku = (g, t) => `<div class="buku"><img src="${M}${g}-kecil.webp" alt="" loading="lazy"><div>${t}</div></div>`;

/* Permainan soal satu per satu, dengan rak keputusan */
const siri = (w, S, pilih, tajuk, kiraan, akhir, ulang) => {
  const mula = (i, betul, sudah) => {
    const rak = `<div class="langkah" role="img" aria-label="${sudah.length} daripada ${S.length} selesai">${S.map((_, j) => `<i class="${j === i ? 'kini' : j < sudah.length ? sudah[j] ? 'ya' : 'tak' : ''}"></i>`).join('')}</div>`;
    if (i === S.length) { w.innerHTML = `${rak}<h3>${akhir(betul, S.length)}</h3><div class="baris"><button class="butang">${ulang}</button></div>`; w.querySelector('.butang').onclick = () => mula(0, 0, []); return; }
    const [s, b, x] = S[i], p = pilih(S[i]);
    w.innerHTML = `${rak}<p class="nota">${kiraan} ${i + 1} daripada ${S.length}</p><h3>${s}</h3><div class="pilihan"></div><p class="maklum" aria-live="polite"></p>`;
    soalan(w.querySelector('.pilihan'), p, p.indexOf(b), ok => {
      const m = w.querySelector('.maklum'); m.className = 'maklum ' + (ok ? 'ya' : 'tak'); m.innerHTML = `<b>${ok ? 'Tepat!' : tajuk(b)}</b>${x}`;
      const n = document.createElement('button'); n.className = 'butang'; n.textContent = i + 1 < S.length ? 'Seterusnya' : 'Lihat keputusan'; m.after(n); n.focus({ preventScroll: true });
      n.onclick = () => mula(i + 1, betul + ok, [...sudah, ok]);
    });
  };
  mula(0, 0, []);
};

/* Keputusan beradegan: T = [gambar, gambar akibat, situasi, pilihan, kedudukan jawapan, penjelasan] */
const keputusan = (w, T, k) => {
  let tepat = 0;
  const putus = i => {
    const [g, akibat, s, p, b, x] = T[i];
    w.innerHTML = `<div class="adegan"><img class="bingkai" src="${M}${g}-kecil.webp" alt=""></div><div><p class="nota">Keputusan ${i + 1} daripada ${T.length}</p><h3 tabindex="-1">${s}</h3><div class="pilihan"></div><p class="maklum" aria-live="polite"></p><div class="baris"></div></div>`;
    soalan(w.querySelector('.pilihan'), p, b, ok => {
      tepat += ok; w.querySelector('img').src = `${M}${akibat}-kecil.webp`; const m = w.querySelector('.maklum'); m.className = 'maklum ' + (ok ? 'ya' : 'tak'); m.innerHTML = `<b>${ok ? k.ya : k.tak}</b>${x}`;
      const n = document.createElement('button'); n.className = 'butang'; n.textContent = i + 1 < T.length ? 'Keputusan seterusnya' : 'Lihat keputusan'; w.querySelector('.baris').append(n); n.focus({ preventScroll: true });
      n.onclick = () => {
        if (i + 1 < T.length) { putus(i + 1); w.querySelector('h3').focus({ preventScroll: true }); return; }
        w.innerHTML = `<div class="adegan"><img class="bingkai" src="${M}${k.gambar}-kecil.webp" alt=""></div><div><h3 tabindex="-1">${k.tajuk(tepat)}</h3><p>${k.akhir(tepat)}</p><div class="baris"><button class="butang">Cuba semula</button></div></div>`;
        w.querySelector('.butang').onclick = () => { tepat = 0; putus(0); }; w.querySelector('h3').focus({ preventScroll: true });
      };
    });
  };
  putus(0);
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
  v.oncontextmenu = e => e.preventDefault();   /* tiada menu "Simpan video" */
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

/* Buku cerita: helaian kertas yang melentur, sebagai buku dua muka, satu muka (telefon) dan skrin penuh.
   Halaman: kulit, nota, tajuk, babak (bilangan ganjil), tamat. */
const bukuCerita = (() => {
  const N = 16, TENANG = matchMedia('(prefers-reduced-motion: reduce)'), licin = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  let ac;
  const desir = () => { try {   /* bunyi kertas yang perlahan */
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume().catch(() => {});
    const n = ac.sampleRate * .32 | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / n) ** 2;
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = .7; f.frequency.setValueAtTime(1500, ac.currentTime); f.frequency.linearRampToValueAtTime(3800, ac.currentTime + .3); g.gain.value = .06; s.connect(f).connect(g).connect(ac.destination); s.start();
  } catch { /* tanpa bunyi */ } };
  const buat = (el, laman, { ukur, kemas }) => {
    let satu, W, T, kini = 0, helai = null, x0 = null, t0, pid;   /* kini = muka kanan (dua muka) atau muka semasa (satu muka) */
    const muka = (i, sisi) => laman[i] ? `<div class="bk-isi ${laman[i][0] || sisi}">${laman[i][1]}</div>` : '', langkah = () => satu ? 1 : 2, boleh = a => a > 0 ? kini + langkah() < laman.length : kini > 0;
    const lukis = (kr, kn) => { el.innerHTML = (satu ? '' : `<div class="bk-muka kiri">${muka(kr, 'genap')}</div>`) + `<div class="bk-muka kanan">${muka(kn, 'ganjil')}</div><div class="bk-bayang kn"></div>${satu ? '' : '<div class="bk-bayang kr"></div>'}`; };
    const tengah = i => { el.style.translate = !satu && i === 0 ? '-25% 0' : '0 0'; };
    const diam = () => { helai = null; lukis(kini - 1, kini); tengah(kini); kemas(kini, satu, boleh);
      for (let i = kini + 1; i < kini + 4; i++) { const m = /src="([^"]+)"/.exec(laman[i]?.[1] || ''); if (m) new Image().src = m[1]; } };
    const angkat = arah => {
      const j = arah > 0 ? kini : kini - langkah(), depan = muka(j, 'ganjil'), belakang = satu ? '<div class="bk-isi"></div>' : muka(j + 1, 'genap');
      if (arah > 0) lukis(kini - 1, kini + langkah()); else lukis(kini - 3, kini);
      tengah(arah > 0 ? kini + langkah() : j);
      const h = document.createElement('div'), w = W / N, J = []; h.className = 'bk-helai'; h.setAttribute('aria-hidden', 'true'); el.append(h);
      for (let i = 0, ibu = h; i < N; i++) {
        const s = document.createElement('div'); s.className = 'bk-jalur'; s.style.cssText = `width:${w + 1}px;left:${i ? w : 0}px`;
        s.innerHTML = `<div class="bk-sisi a">${depan}</div><div class="bk-sisi b">${belakang}</div>`;
        s.querySelector('.a .bk-isi').style.left = -i * w + 'px'; s.querySelector('.b .bk-isi').style.left = -(N - 1 - i) * w + 'px';
        ibu.append(s); ibu = s; J.push(s);
      }
      helai = { arah, J, p: 0, kn: el.querySelector('.bk-bayang.kn'), kr: el.querySelector('.bk-bayang.kr') }; letak(arah > 0 ? 0 : 1);
    };
    /* Tepi luar mendahului tulang buku, jadi kertas kelihatan melentur */
    const letak = p => {
      helai.p = p; let dulu = 0, gd = 0;
      helai.J.forEach((s, i) => { const a = -180 * licin(p * 1.45 - .45 * (1 - i / (N - 1))), g = Math.sin(-a * Math.PI / 180) * .3; s.style.transform = `rotateY(${a - dulu}deg)`; s.style.setProperty('--g0', i ? gd : g); s.style.setProperty('--g1', g); dulu = a; gd = g; });
      const b = Math.sin(p * Math.PI); helai.kn.style.opacity = b * .75; if (helai.kr) helai.kr.style.opacity = p > .5 ? b * .6 : 0;
    };
    const habis = ya => {
      const h = helai, dari = h.p, ke = (h.arah > 0) === ya ? 1 : 0, ms = TENANG.matches ? 1 : 180 + 620 * Math.abs(ke - dari), mula = performance.now(); h.jalan = true; if (ya) desir(); else tengah(kini);
      const f = t => { if (helai !== h) return; const k = Math.min(1, Math.max(0, (t - mula) / ms)); letak(dari + (ke - dari) * (1 - (1 - k) ** 2.2)); if (k < 1) requestAnimationFrame(f); else { if (ya) kini += h.arah * langkah(); diam(); } }; requestAnimationFrame(f);
    };
    const selak = a => { if (!helai && boleh(a)) { angkat(a); habis(true); } };
    const lepas = e => {
      if (x0 === null || e.pointerId !== pid) return; const d = e.clientX - x0, siap = e.type === 'pointerup'; x0 = null;
      if (helai && !helai.jalan) { const r = helai.arah > 0 ? helai.p : 1 - helai.p; habis(siap && (r > .3 || (r > .04 && e.timeStamp - t0 < 280))); }
      else if (!helai && siap && Math.abs(d) < 8) { const b = el.getBoundingClientRect(); selak(e.clientX < b.left + b.width * (satu ? .3 : .5) ? -1 : 1); }
    };
    el.className = 'bk'; el.tabIndex = 0; el.setAttribute('role', 'group');
    el.onpointerdown = e => { if (helai || e.button || e.target.closest('a')) return; x0 = e.clientX; t0 = e.timeStamp; pid = e.pointerId; };
    addEventListener('pointermove', e => {
      if (x0 === null || e.pointerId !== pid) return; const d = e.clientX - x0;
      if (!helai) { if (Math.abs(d) < 8 || !boleh(d < 0 ? 1 : -1)) return; angkat(d < 0 ? 1 : -1); }
      if (helai.jalan) return; const r = Math.max(0, Math.min(1, -d * helai.arah / (W * (satu ? .95 : 1.7)))); letak(helai.arah > 0 ? r : 1 - r);
    });
    addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas);
    el.onkeydown = e => { const a = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (a) { e.preventDefault(); selak(a); } };
    const saiz = () => {
      const u = ukur(); if (!u.l || (u.l === W && u.t === T && u.satu === satu)) return;
      ({ satu, l: W, t: T } = u); if (!satu) kini += kini % 2; el.classList.toggle('satu', satu); el.style.setProperty('--l', W + 'px'); el.style.setProperty('--t', T + 'px'); x0 = null; diam();
    };
    addEventListener('resize', saiz);
    return { selak, saiz, get kini() { return kini; }, get satu() { return satu; }, ke(i) { kini = satu ? i : i + i % 2; if (W) diam(); } };
  };
  return bekas => {
    const { buku: B, kisah: K } = window.SOALAN[KOD], besar = innerWidth * devicePixelRatio > 900, X = BAB[KOD], sambung = (() => { let x = bekas.closest('main > section')?.nextElementSibling; while (x && !(x.matches('section') && x.id)) x = x.nextElementSibling; return x?.id; })();
    const kulit = b => ['kulit', `<img src="${M}${X.kulit}${b ? '' : '-kecil'}.webp" alt=""><div class="bk-kata"><h3>${B.tajuk}</h3><p>${X.tanya}</p></div>`];
    const babak = b => K.map(([g, t], i) => ['', `<img src="${M}${g}${b ? '' : '-kecil'}.webp" alt=""><div class="bk-kata"><p>${t}</p><small>${i + 1}</small></div>`]);
    const tamat = ['polos', `<div class="bk-kata"><h3>${B.tamat}</h3><a class="butang" href="latihan.html?bab=${KOD}">Uji diri kamu</a><a class="butang kosong" href="${sambung && /t\d-bab/.test(location.pathname) ? '#' + sambung : KOD + '.html'}">Terus belajar</a></div>`];
    bekas.className = 'cerita';
    bekas.innerHTML = `<div class="bk-pentas"><div></div></div><div class="bk-kawal"><button class="anak" aria-label="Halaman sebelumnya">${IKON.kiri}</button><output aria-live="polite"></output><button class="anak" aria-label="Halaman seterusnya">${IKON.kanan}</button></div><button class="butang">Baca skrin penuh</button>
      <dialog class="bk-penuh" aria-label="${B.tajuk}, skrin penuh"><div class="bk-jalan" aria-hidden="true">${'<i></i>'.repeat(K.length + 2)}</div><button class="bk-tutup" aria-label="Tutup skrin penuh">${IKON.tutup}</button><div></div></dialog>`;
    const pentas = bekas.firstChild, [undur, maju] = bekas.querySelectorAll('.anak'), no = bekas.querySelector('output'), dlg = bekas.querySelector('dialog'), jalan = [...dlg.firstChild.children];
    const L1 = [kulit(0), ['polos', `<div class="bk-kata"><p>${B.nota || 'Cerita ini diringkaskan. Suasana ialah gambaran pencerita, dan faktanya dirujuk daripada buku teks.'}</p></div>`], ['polos', `<div class="bk-kata"><h3>${B.tajuk}</h3><p>Tingkatan ${X.t}, Bab ${X.no}</p></div>`], ...babak(0), tamat];
    const kecil = buat(pentas.firstChild, L1, {
      ukur: () => { const w = pentas.clientWidth, satu = w < 640, l = Math.floor(satu ? Math.min(w - 8, 400) : Math.min(w / 2, 470, Math.max(300, (innerHeight - 260) / 1.18))); return { satu, l: w ? l : 0, t: Math.round(l * (satu ? 1.36 : 1.18)) }; },
      kemas: (k, satu, boleh) => { no.textContent = k ? `${Math.min(k + (satu ? 1 : 2), L1.length)} / ${L1.length}` : 'Buka buku'; undur.disabled = !boleh(-1); maju.disabled = !boleh(1); }
    });
    const L2 = [kulit(besar), ...babak(besar), tamat], penuh = buat(dlg.lastChild, L2, { ukur: () => ({ satu: true, l: dlg.clientWidth, t: dlg.clientHeight }), kemas: k => jalan.forEach((x, i) => x.classList.toggle('isi-ya', i <= k)) });
    pentas.firstChild.setAttribute('aria-label', `Buku cerita ${B.tajuk}. Guna anak panah untuk menyelak.`); dlg.lastChild.setAttribute('aria-label', 'Buku cerita. Guna anak panah untuk menyelak.');
    undur.onclick = () => kecil.selak(-1); maju.onclick = () => kecil.selak(1); kecil.saiz();
    /* Kedua-dua paparan membuka babak yang sama */
    bekas.querySelector(':scope > .butang').onclick = () => { dlg.showModal(); document.documentElement.classList.add('kunci'); penuh.saiz(); penuh.ke(Math.max(0, kecil.kini - (kecil.satu ? 2 : 3))); dlg.lastChild.focus({ preventScroll: true }); };
    bekas.querySelector('.bk-tutup').onclick = () => dlg.close();
    dlg.onclose = () => { document.documentElement.classList.remove('kunci'); kecil.ke(penuh.kini ? penuh.kini + 2 : 0); };
    dlg.addEventListener('click', e => { if (e.target.closest('a')) dlg.close(); });
  };
})();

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
      if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: BAB[ep].radio, artist: 'Radio HikayatLah', album: `Tingkatan ${BAB[ep].t}, Bab ${BAB[ep].no}`, artwork: [{ src: new URL(`${BAB[ep].media}${BAB[ep].kulit}-kecil.webp`, ASAS_LAMAN).href, sizes: '800x450', type: 'image/webp' }] });
    },
    masa: () => e.mula ? (a.readyState ? a.currentTime : e.simpanan) : ambil(kunci(), 0),
    main() { simpan('episod', e.ep); if (!e.mula) { e.simpanan = ambil(kunci(), 0); e.sumber(e.simpanan); } if (a.ended) a.currentTime = 0; return a.play().catch(() => {}); },
    ke(t) { e.simpanan = Math.max(0, t); if (e.mula && a.readyState) a.currentTime = e.simpanan; else e.sumber(e.simpanan); simpan(kunci(), e.simpanan); e.maklum(); },
    tukarMuzik() { const t = e.masa(), jalan = !a.paused; e.muzik = !e.muzik; simpan('muzik', e.muzik); if (e.mula) { e.simpanan = t; e.sumber(t); if (jalan) a.play().catch(() => {}); } e.maklum(); },
    laju(x) { simpan('laju', x); a.playbackRate = x; e.maklum(); },
    /* Pemasa tidur hidup bersama enjin, supaya tombolnya betul walaupun halaman radio dibuka semula */
    tidur: 0, tidurkan(minit) { clearTimeout(pemasa); e.tidur = minit; if (minit) pemasa = setTimeout(() => { e.tidur = 0; a.pause(); e.maklum(); }, minit * 60000); e.maklum(); }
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
    ke(t) { E.pilih(ep()); E.ke(t); }, tukarMuzik() { E.tukarMuzik(); }, laju(x) { E.laju(x); }, get tidur() { return E.tidur; }, tidurkan(minit) { E.tidurkan(minit); }
  };
  return r;
})();
/* Radio tanpa putus: pautan yang ditekan semasa radio berbunyi dibuka dalam bingkai penuh, sementara halaman ini terus memainkan audio.
   Alamat, tajuk dan butang kembali tetap berfungsi seperti biasa. */
const bukaBingkai = (url, baharu = true) => {
  let b = $('bingkai-laman'), kembali = false;
  if (b) { b.contentWindow.location.replace(url); return; }
  if (baharu) history.pushState({ bingkai: 1 }, '', url);
  b = document.createElement('iframe'); b.id = 'bingkai-laman'; b.title = 'HikayatLah'; b.allow = 'autoplay; fullscreen; web-share'; b.allowFullscreen = true; b.src = url;
  document.querySelectorAll('video').forEach(v => v.pause());
  /* Dipanggil oleh laman.js di dalam bingkai sebaik sahaja halamannya sedia, dan sekali lagi apabila semuanya dimuatkan */
  const selaras = window.selarasBingkai = () => {
    const d = b.contentWindow, u = d?.location.href; if (!u || u === 'about:blank') return;
    if (!b.classList.contains('bingkai-sedia')) { b.dataset.tatal = scrollY; b.classList.add('bingkai-sedia'); document.documentElement.classList.add('berbingkai'); scrollTo({ top: 0, behavior: 'instant' }); b.focus({ preventScroll: true }); }
    ukurBingkai();
    if (history.state?.bingkai && u !== location.href) history.replaceState({ bingkai: 1 }, '', u);
    document.title = d.document.title;
    /* Permainan mempunyai bunyi sendiri. Radio berehat, kemudian bersambung apabila pelajar keluar daripadanya. */
    const main = /\/permainan\//.test(d.location.pathname);
    if (main && !ENJIN.a.paused) { kembali = true; ENJIN.a.pause(); } else if (!main && kembali) { kembali = false; ENJIN.main(); }
  };
  b.onload = selaras; b.dataset.tajuk = document.title; document.body.append(b);
};
/* iPhone: halaman luar mesti kekal satu skrin tanpa tatal, jika tidak bingkai teranjak dan menu bawahnya terpotong.
   Warna latar dan jarak selamat (takuk, bar bawah) dikongsi dengan halaman di dalam bingkai. */
const ukurBingkai = () => {
  const b = $('bingkai-laman'), d = b?.contentDocument?.documentElement; if (!d || !b.classList.contains('bingkai-sedia')) return;
  if (scrollY) scrollTo({ top: 0, behavior: 'instant' });
  const p = document.createElement('div'); p.style.cssText = 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)'; document.documentElement.append(p);
  const g = getComputedStyle(p); d.style.setProperty('--luar-atas', g.paddingTop); d.style.setProperty('--luar-bawah', g.paddingBottom); p.remove();
  document.documentElement.style.background = b.contentWindow.getComputedStyle(d).backgroundColor;
};
if (!LUAR) { addEventListener('resize', ukurBingkai); addEventListener('scroll', ukurBingkai, { passive: true }); }
const tutupBingkai = () => { const b = $('bingkai-laman'); if (!b) return; const y = +b.dataset.tatal || 0; document.title = b.dataset.tajuk; b.remove(); document.documentElement.classList.remove('berbingkai'); document.documentElement.style.background = ''; dispatchEvent(new Event('resize')); scrollTo({ top: y, behavior: 'instant' }); ENJIN.maklum(); };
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
  d.className = 'radio-mini'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Radio HikayatLah');
  d.innerHTML = `<i></i><button class="main"></button><div><strong></strong><span></span></div><a>Buka Radio HikayatLah</a><button class="tutup" aria-label="Tutup radio">${IKON.tutup}</button>`;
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
    pautan.forEach((a, i) => { if (a.classList.toggle('aktif', i === kini) && a.offsetLeft) a.parentNode.scrollLeft = a.offsetLeft - a.parentNode.offsetLeft - 60; });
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

/* Aplikasi: pemasangan, dan pelajaran luar talian. Audio dan video sengaja tidak boleh disimpan. */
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
