/* Muzik latar permainan. Dimainkan terus oleh pelayar, jadi tiada fail audio dan boleh digunakan tanpa internet.
   Setiap bab mempunyai alat dan tangga nada sendiri, dan setiap permainan mempunyai rentak sendiri. Lagu ialah gubahan asal.
   Alat: sape, gambus, gong, bonang (gamelan dan kulintangan), rebab, suling, gendang. */
const Muzik = (() => {
  /* Tangga nada dalam semiton daripada nada dasar. melodi: alat utama, iring: alat iringan */
  const BAB_MUZIK = {
    1: { dasar: 47, nada: [0, 1, 3, 7, 8], melodi: 'bonang', iring: 'suling' },            // Alam Melayu: gong dan gamelan awal
    2: { dasar: 45, nada: [0, 2, 5, 7, 10], melodi: 'bonang', iring: 'gambus' },          // Angkor dan Srivijaya: istana dan pelabuhan, nada rendah
    3: { dasar: 46, nada: [0, 1, 5, 7, 8], melodi: 'bonang', iring: 'rebab' },            // Batu bersurat dan candi: gamelan perlahan dengan gesekan rebab
    5: { dasar: 50, nada: [0, 2, 3, 5, 7, 8, 10], melodi: 'gambus', iring: 'bonang' },    // Melaka: pelabuhan, gambus
    6: { dasar: 48, nada: [0, 2, 3, 5, 7, 9, 10], melodi: 'gambus', iring: 'suling' },    // Johor Riau: rentak zapin
    7: { dasar: 50, nada: [0, 2, 4, 7, 9], melodi: 'bonang', iring: 'suling' },           // Pahang dan Terengganu: gamelan
    8: { dasar: 47, nada: [0, 1, 5, 7, 8], melodi: 'rebab', iring: 'bonang' },            // Kedah dan Kelantan: rebab
    9: { dasar: 49, nada: [0, 2, 3, 7, 8], melodi: 'rebab', iring: 'gambus' },            // warisan: wayang kulit
    10: { dasar: 52, nada: [0, 2, 4, 7, 9], melodi: 'sape', iring: 'bonang' }             // Sarawak dan Sabah: sape dan kulintangan
  };
  /* tempo: rentak seminit. gendang: 16 langkah, D = dung (bes), t = tak, . = senyap. padat: berapa kerap nada melodi berbunyi */
  const RENTAK = {
    kes: { tempo: 58, gendang: ['D...............', '................'], padat: .42, oktaf: 0, gong: 1, gema: .5 },
    perahu: { tempo: 88, gendang: ['D..tD.t.D..tD.t.', 'D..tD.t.D.ttD.tt'], padat: .72, oktaf: 0, gong: 1, gema: .28 },
    negeri: { tempo: 70, gendang: ['D.....t.....D...', 'D.....t...t.D.t.'], padat: .58, oktaf: 0, gong: 1, gema: .38 }
  };
  const KUAT = .5, KUNCI = 'muzik-permainan', SR = 24000;
  let ctx, induk, gema, simpanan = {}, lagu, langkah = 0, masaSeterusnya = 0, jam, hidup = false, buka = true, tidur;
  try { buka = localStorage.getItem(KUNCI) !== '0'; } catch {}

  const rawak = benih => () => { benih = benih + 0x6D2B79F5 | 0; let t = Math.imul(benih ^ benih >>> 15, 1 | benih); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const hz = n => 440 * 2 ** ((n - 69) / 12);

  /* Bunyi setiap alat dikira sekali bagi setiap nada, kemudian disimpan */
  const kira = {
    tali(f, saat, redup, cerah) {   /* Karplus-Strong: tali yang dipetik */
      const n = SR * saat | 0, d = new Float32Array(n), p = SR / f, N = Math.ceil(p) + 2, g = new Float32Array(N), r = rawak(f * 100 | 0);
      let w = 0; for (let i = 0; i < p; i++) { w += (r() * 2 - 1 - w) * cerah; g[i] = w * (1 - Math.abs(2 * i / p - 1) * .3); }
      const tunda = p - .5, a = tunda | 0, pecah = tunda - a; for (let i = 0; i < n; i++) { if (i < p) { d[i] = g[i]; continue; } const x = d[i - a] || 0, y = d[i - a - 1] || 0, z = d[i - a - 2] || 0, s = x + (y - x) * pecah, u = y + (z - y) * pecah; d[i] = (s * .5 + u * .5) * redup; }
      return d;
    },
    logam(f, saat, separa) {   /* gong dan bonang: nada separa yang tidak harmoni, dengan alunan */
      const n = SR * saat | 0, d = new Float32Array(n);
      for (const [k, kuat, luput, alun] of separa) if (f * k < SR * .45) for (let i = 0; i < n; i++) { const t = i / SR; d[i] += kuat * Math.exp(-t / luput) * Math.sin(6.28318 * f * k * t) * (alun ? 1 + alun * Math.sin(6.28318 * 1.7 * t) : 1); }
      for (let i = 0; i < 60; i++) d[i] *= i / 60; return d;
    },
    gendang(dung) {
      const n = SR * (dung ? .5 : .16) | 0, d = new Float32Array(n), r = rawak(dung ? 7 : 8); let w = 0, fasa = 0;
      for (let i = 0; i < n; i++) { const t = i / SR; fasa += 6.28318 * (dung ? 74 + 60 * Math.exp(-t * 34) : 300 + 160 * Math.exp(-t * 60)) / SR; w += (r() * 2 - 1 - w) * (dung ? .12 : .5); d[i] = Math.sin(fasa) * Math.exp(-t * (dung ? 9 : 34)) * (dung ? .9 : .4) + w * Math.exp(-t * (dung ? 55 : 45)) * .5; }
      return d;
    }
  };
  const bunyiAlat = {
    sape: f => kira.tali(f, 2.6, .9972, .42), gambus: f => kira.tali(f, 1.5, .992, .75),
    bonang: f => kira.logam(f, 1.9, [[1, .6, .75, .06], [2.02, .2, .42, 0], [2.76, .16, .22, 0], [5.4, .07, .08, 0]]),
    gong: f => kira.logam(f, 6.5, [[1, .75, 2.9, .14], [1.51, .22, 1.9, .1], [2.02, .2, 1.4, 0], [2.67, .1, .8, 0], [3.9, .05, .35, 0]]),
    dung: () => kira.gendang(1), tak: () => kira.gendang(0)
  };
  const petik = (alat, n, t, kuat, pan = 0) => {
    const k = alat + n; let b = simpanan[k];
    if (!b) { const d = bunyiAlat[alat](hz(n)); b = simpanan[k] = ctx.createBuffer(1, d.length, SR); b.copyToChannel(d, 0); }
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; g.gain.value = kuat; s.connect(g); keluar(g, pan); s.start(t);
  };
  const keluar = (g, pan) => { const p = ctx.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(induk.kering); p.connect(induk.basah); };
  /* Alat yang berterusan: rebab digesek, suling ditiup */
  const gesek = (alat, n, t, lama, kuat, pan) => {
    const o = ctx.createOscillator(), v = ctx.createOscillator(), vg = ctx.createGain(), l = ctx.createBiquadFilter(), g = ctx.createGain(), f = hz(n), re = alat === 'rebab';
    o.type = re ? 'sawtooth' : 'triangle'; o.frequency.setValueAtTime(f * (re ? .965 : .985), t); o.frequency.exponentialRampToValueAtTime(f, t + (re ? .16 : .09));
    v.frequency.value = re ? 5.1 : 4.6; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * (re ? .009 : .006), t + Math.min(.6, lama)); v.connect(vg).connect(o.frequency);
    l.type = re ? 'bandpass' : 'lowpass'; l.frequency.value = re ? Math.min(1500, f * 2.6) : f * 3; l.Q.value = re ? .9 : .4;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(kuat, t + (re ? .14 : .08)); g.gain.setValueAtTime(kuat * .85, t + Math.max(.15, lama * .7)); g.gain.linearRampToValueAtTime(0, t + lama + .18);
    o.connect(l).connect(g); keluar(g, pan); o.start(t); v.start(t); o.stop(t + lama + .25); v.stop(t + lama + .25);
  };

  /* Gubah lagu: dua rangkap yang berulang (A A B A), 4 bar bagi setiap rangkap, sentiasa pulang ke nada dasar */
  const gubah = (main, bab) => {
    const B = BAB_MUZIK[bab] || BAB_MUZIK[8], R = RENTAK[main] || RENTAK.kes, r = rawak(bab * 977 + main.charCodeAt(0) * 31 + main.length), L = B.nada.length;
    const nada = i => B.dasar + 12 + B.nada[(i % L + L) % L] + 12 * Math.floor(i / L);
    const rangkap = mula => { const N = []; let i = mula; for (let b = 0; b < 4; b++) for (let s = 0; s < 8; s++) {
      const kuat = s % 4 === 0, akhir = b === 3 && s >= 6; if (akhir) continue;
      if (kuat ? r() < R.padat + .3 : r() < R.padat * (s % 2 ? .55 : .9)) { i += [-2, -1, -1, 0, 1, 1, 2][r() * 7 | 0]; i = Math.max(-2, Math.min(L + 2, i)); if (b === 3 && s === 4) i = mula > 2 ? L : 0; N.push([b * 8 + s, i]); } } return N; };
    const A = rangkap(0), C = rangkap(3), nota = [];
    [A, A, C, A].forEach((F, k) => F.forEach(([s, i], j) => { const lepas = F[j + 1]?.[0] ?? 32; nota.push([k * 32 + s, nada(i), Math.min(6, lepas - s), i]); }));
    return { B, R, nota, nada, panjang: 128, r, peta: nota.reduce((m, n) => (m[n[0]] = n, m), {}) };
  };

  const main1 = (s, t) => {   /* satu langkah = setengah rentak */
    const { B, R, nada } = lagu, d = 30 / R.tempo, p = s % lagu.panjang, bar = p >> 3, goyang = (lagu.r() - .5) * .018, n = lagu.peta[p], kedua = (langkah / lagu.panjang | 0) % 2;
    if (p % 32 === 0) petik('gong', B.dasar - 12, t, .5); else if (p % 32 === 16) petik('gong', B.dasar - 5, t, .26);
    if (n) { const k = .3 + lagu.r() * .09;
      if (B.melodi === 'rebab') gesek('rebab', n[1], t + goyang, n[2] * d * .92, k * .3, -.15);
      else { petik(B.melodi, n[1], t + goyang + .01, k * (B.melodi === 'sape' ? 1.35 : 1), -.15); if (B.melodi === 'sape' && n[2] > 2 && lagu.r() < .4) petik('sape', n[1] + 2, t + goyang - .05, k * .4, -.15); } }
    /* iringan: pola yang saling mengunci, lebih penuh pada pusingan kedua */
    if (B.iring === 'suling') { if (kedua && n && n[2] > 3) gesek('suling', n[1] + 12, t + .03, n[2] * d * .9, .045, .35); }
    else if (p % 2 === (bar % 2 ? 1 : 0) && (kedua || p % 4 < 2)) petik(B.iring, nada([0, 2, 4, 2, 1, 3, 2, 0][(p >> 1) % 8]) + (B.iring === 'bonang' ? 12 : 0), t + .008, .085, .35);
    if (B.melodi === 'sape' || B.melodi === 'gambus') { if (p % 8 === 0) petik(B.melodi, B.dasar, t, .2, -.3); }   /* tali dengung */
    const G = R.gendang[bar % 4 === 3 ? 1 : 0]; for (const j of [0, 1]) { const c = G[(p % 8) * 2 + j]; if (c === 'D') petik('dung', 0, t + j * d / 2, .3, .1); else if (c === 't') petik('tak', 0, t + j * d / 2, .15, .2); }
  };
  const jadual = () => { if (!ctx || ctx.state !== 'running') return; const d = 30 / lagu.R.tempo; if (masaSeterusnya < ctx.currentTime - .3) masaSeterusnya = ctx.currentTime + .08; while (masaSeterusnya < ctx.currentTime + .7) { main1(langkah, masaSeterusnya); langkah++; masaSeterusnya += d; } };

  const sedia = (c, main, bab) => {
    ctx = c; simpanan = {}; langkah = 0; lagu = gubah(main, bab);
    const n = c.sampleRate * 2.4 | 0, b = c.createBuffer(2, n, c.sampleRate), r = rawak(42);
    for (const k of [0, 1]) { const d = b.getChannelData(k); let w = 0; for (let i = 0; i < n; i++) { const t = i / n; w += (r() * 2 - 1 - w) * (.55 - .4 * t); d[i] = w * (1 - t) ** 2.6; } }
    gema = c.createConvolver(); gema.buffer = b; const kering = c.createGain(), basah = c.createGain(), akhir = c.createGain(), had = c.createDynamicsCompressor();
    basah.gain.value = lagu.R.gema; akhir.gain.value = 0; had.threshold.value = -16; had.ratio.value = 4;
    kering.connect(had); basah.connect(gema).connect(had); had.connect(akhir).connect(c.destination); induk = { kering, basah, akhir };
  };
  const pudar = (ke, saat) => { const g = induk.akhir.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(ke, t + saat); };
  const mula = () => { clearTimeout(tidur); if (!hidup) { hidup = true; masaSeterusnya = ctx.currentTime + .12; jam = setInterval(jadual, 150); jadual(); } pudar(KUAT, 3.5); };
  const henti = () => { if (!hidup) return; pudar(0, 1); tidur = setTimeout(() => { clearInterval(jam); hidup = false; }, 1100); };

  return {
    get buka() { return buka; }, sedia, gubah, jadualSehingga(saat) { const d = 30 / lagu.R.tempo; let t = .05; induk.akhir.gain.value = KUAT; while (t < saat) { main1(langkah, t); langkah++; t += d; } },
    main(c, permainan, bab) { if (!ctx) sedia(c, permainan, bab); if (buka) mula(); },
    tukar(c, permainan, bab) { buka = !buka; try { localStorage.setItem(KUNCI, buka ? '1' : '0'); } catch {} if (buka) { c.resume(); this.main(c, permainan, bab); } else henti(); return buka; }
  };
})();
