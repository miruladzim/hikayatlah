/* Enjin soalan yang dikongsi oleh semua bab. Soalan disimpan dalam data/<kod bab>.js. */
const { bank: BANK, esei: ESEI, topik: NAMA_TOPIK, menu: MENU, ujian: GAMBAR_UJIAN } = window.SOALAN[KOD];
const kocok = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* Empat soalan bagi setiap topik, supaya setiap kertas seimbang */
const kertasUjian = () => kocok(Object.keys(NAMA_TOPIK).flatMap(t => kocok(BANK.filter(s => s.topik === t)).slice(0, 4)));

/* Enjin soalan untuk kuiz pelajaran, latihan ikut topik dan peperiksaan.
   ujian: bilangan minit (jawapan hanya ditunjukkan pada akhir). rekod: kunci markah terbaik. keluar: kembali ke menu. */
const main = (bekas, asal, { ujian = 0, rekod, keluar, mohor } = {}) => {
  const kertas = asal.map(s => {
    if (s.susun) { let c; do c = kocok(s.susun); while (c.every((x, i) => x === s.susun[i])); return { s, susun: c }; }
    const p = kocok(s.p); return { s, p, betul: p.indexOf(s.p[0]) };
  });
  const n = kertas.length, jawab = Array(n).fill(null), tanda = new Set();
  let k = 0, tamat = ujian ? Date.now() + ujian * 60000 : 0, detik, siap = false;
  const tepat = i => kertas[i].susun ? !!jawab[i] && jawab[i].every((x, j) => x === kertas[i].s.susun[j]) : jawab[i] === kertas[i].betul;
  const q = s => bekas.querySelector(s);
  const catat = (i, ok) => { const l = new Set(ambil('salah', [])); ok ? l.delete(kertas[i].s.id) : l.add(kertas[i].s.id); simpan('salah', [...l]); };

  const keputusan = () => {
    if (siap) return; siap = true; clearInterval(detik);
    const betul = kertas.filter((_, i) => tepat(i)).length, peratus = Math.round(betul / n * 100);
    if (ujian) kertas.forEach((_, i) => catat(i, tepat(i)));
    if (rekod) { const r = ambil('latihan', {}); r[rekod] = Math.max(r[rekod] ?? 0, peratus); simpan('latihan', r); }
    const kata = peratus >= 80 ? 'Cemerlang! Kamu layak menasihati sultan.' : peratus >= 50 ? 'Bagus! Sedikit lagi untuk cemerlang.' : 'Jangan putus asa. Tonton kisahnya semula, kemudian cuba lagi.';
    const topik = [...new Set(kertas.map(x => x.s.topik))];
    bekas.innerHTML = `<div class="kuiz"><div class="tulis markah-akhir"><div class="mohor" role="img" aria-label="${betul} daripada ${n} betul">${mohor ? betul : peratus + '%'}<small>${mohor ? `daripada ${n}` : `${betul} daripada ${n}`}</small></div><h3 tabindex="-1">${kata}</h3><div class="baris" style="justify-content:center"><button class="butang" id="semula">Cuba semula</button>${keluar ? '<button class="butang kosong" id="keluar">Pilih latihan lain</button>' : '<a class="butang kosong" href="latihan.html">Latihan penuh</a>'}</div></div>
      <div class="tulis" style="align-content:start;justify-items:stretch">${topik.length > 1 ? `<h3>Markah ikut topik</h3><div class="markah">${topik.map(t => { const ids = kertas.map((x, i) => i).filter(i => kertas[i].s.topik === t), b = ids.filter(tepat).length; return `<div><span>${NAMA_TOPIK[t]}</span><i style="--p:${b / ids.length * 100}%"></i><span>${b}/${ids.length}</span></div>`; }).join('')}</div>` : ''}
      <details ${ujian ? 'open' : ''}><summary>Semak semua jawapan</summary><ol class="ulas">${kertas.map((x, i) => `<li><strong>${i + 1}. ${x.s.s}</strong><span class="${tepat(i) ? 'ya' : 'tak'}">${tepat(i) ? 'Betul' : jawab[i] === null ? 'Tidak dijawab' : 'Jawapan kamu: ' + (x.susun ? jawab[i].join(' → ') : x.p[jawab[i]])}</span>${tepat(i) ? '' : `<span>Jawapan betul: ${x.susun ? x.s.susun.join(' → ') : x.s.p[0]}</span>`}<span>${x.s.x}</span></li>`).join('')}</ol></details></div></div>`;
    q('#semula').onclick = () => main(bekas, ujian ? kertasUjian() : kocok(asal), { ujian, rekod, keluar, mohor });
    if (q('#keluar')) q('#keluar').onclick = keluar;
    q('h3').focus({ preventScroll: true });
    scrollTo({ top: bekas.getBoundingClientRect().top + scrollY - 150, behavior: 'smooth' });
  };

  const papar = () => {
    const x = kertas[k];
    bekas.innerHTML = `<div class="kuiz"><div class="gambar"><img src="${M}${x.s.g}-kecil.webp" alt=""></div><div class="kanan">
      <div class="atas"><span>Soalan ${k + 1} daripada ${n}</span>${ujian ? '<span class="jam" role="timer" aria-label="Masa berbaki"></span>' : `<span class="langkah" aria-hidden="true">${kertas.map((_, i) => `<i class="${i === k ? 'kini' : jawab[i] === null ? '' : tepat(i) ? 'ya' : 'tak'}"></i>`).join('')}</span>`}</div>
      <h3 tabindex="-1">${x.s.s}</h3><div id="ruang"></div>${ujian ? '' : '<p class="maklum" aria-live="polite"></p>'}
      <div class="baris" id="tindakan"></div>${ujian ? `<div class="nombor" role="group" aria-label="Pergi ke soalan">${kertas.map((_, i) => `<button class="${jawab[i] !== null ? 'ada ' : ''}${tanda.has(i) ? 'tanda' : ''}" aria-current="${i === k}" aria-label="Soalan ${i + 1}${jawab[i] !== null ? ', dijawab' : ''}${tanda.has(i) ? ', ditanda' : ''}">${i + 1}</button>`).join('')}</div>` : ''}</div></div>`;
    const ruang = q('#ruang'), tindakan = q('#tindakan');
    const pergi = i => { k = i; papar(); q('h3').focus({ preventScroll: true }); };
    const nilai = ok => {
      catat(k, ok); const m = q('.maklum'); m.className = 'maklum ' + (ok ? 'ya' : 'tak'); m.innerHTML = `<b>${ok ? 'Betul!' : 'Belum tepat'}</b>${x.s.x}`;
      const i = q('.langkah')?.children[k]; if (i) i.className = ok ? 'ya' : 'tak';
      tindakan.innerHTML = `<button class="butang">${k + 1 < n ? 'Soalan seterusnya' : 'Lihat keputusan'}</button>`;
      tindakan.firstChild.onclick = () => k + 1 < n ? pergi(k + 1) : keputusan(); tindakan.firstChild.focus({ preventScroll: true });
    };

    if (x.susun) {
      const lukis = fokus => {
        ruang.innerHTML = `<ol class="susun">${x.susun.map((t, i) => `<li><span>${t}</span><button aria-label="Naikkan ${t}" ${i ? '' : 'disabled'}>${IKON.naik}</button><button aria-label="Turunkan ${t}" ${i < x.susun.length - 1 ? '' : 'disabled'}>${IKON.turun}</button></li>`).join('')}</ol>`;
        [...ruang.querySelectorAll('li')].forEach((li, i) => [...li.querySelectorAll('button')].forEach((b, a) => { b.onclick = () => { const j = i + (a ? 1 : -1); [x.susun[i], x.susun[j]] = [x.susun[j], x.susun[i]]; if (ujian) { jawab[k] = [...x.susun]; tandaNombor(); } lukis([j, a]); }; }));
        if (fokus) { const b = ruang.querySelectorAll('li')[fokus[0]].querySelectorAll('button'); (b[fokus[1]].disabled ? b[1 - fokus[1]] : b[fokus[1]]).focus(); }
      };
      lukis();
      if (!ujian) { tindakan.innerHTML = '<button class="butang">Semak susunan</button>'; tindakan.firstChild.onclick = () => { jawab[k] = [...x.susun]; ruang.querySelectorAll('li').forEach((li, i) => li.classList.add(x.susun[i] === x.s.susun[i] ? 'betul' : 'salah')); ruang.querySelectorAll('button').forEach(b => { b.disabled = true; }); nilai(tepat(k)); }; }
    } else {
      ruang.innerHTML = '<div class="pilihan"></div>'; const p = ruang.firstChild;
      if (ujian) {
        p.innerHTML = x.p.map((t, i) => `<button class="${jawab[k] === i ? 'dipilih' : ''}" aria-pressed="${jawab[k] === i}">${t}</button>`).join('');
        [...p.children].forEach((b, i) => { b.onclick = () => { jawab[k] = i; [...p.children].forEach((c, j) => { c.classList.toggle('dipilih', i === j); c.setAttribute('aria-pressed', i === j); }); tandaNombor(); }; });
      } else soalan(p, x.p, x.betul, (ok, i) => { jawab[k] = i; nilai(ok); });
    }
    function tandaNombor() { q('.nombor').children[k].classList.add('ada'); }
    if (ujian) {
      tindakan.innerHTML = `<button class="butang kosong" ${k ? '' : 'disabled'}>Sebelum</button><button class="butang kosong" aria-pressed="${tanda.has(k)}">${tanda.has(k) ? 'Buang tanda' : 'Tanda untuk semak'}</button><button class="butang">${k + 1 < n ? 'Seterusnya' : 'Hantar jawapan'}</button>`;
      const [a, b, c] = tindakan.children, kosong = () => jawab.filter(j => j === null).length;
      a.onclick = () => pergi(k - 1); b.onclick = () => { tanda.has(k) ? tanda.delete(k) : tanda.add(k); papar(); };
      let pasti = false; c.onclick = () => { if (k + 1 < n) return pergi(k + 1); if (kosong() && !pasti) { pasti = true; c.textContent = `${kosong()} belum dijawab. Hantar juga?`; return; } keputusan(); };
      [...q('.nombor').children].forEach((b, i) => { b.onclick = () => pergi(i); });
      const lukisJam = () => { const j = q('.jam'); if (!j) return clearInterval(detik); const s = Math.max(0, Math.ceil((tamat - Date.now()) / 1000)); j.textContent = jam(s); j.classList.toggle('sikit', s <= 60); if (!s) keputusan(); };
      clearInterval(detik); detik = setInterval(lukisJam, 500); lukisJam();
    }
  };
  papar();
};
