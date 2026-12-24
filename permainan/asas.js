/* Alat kongsi bagi ketiga-tiga pratonton: bunyi ringkas dan surat (kotak mesej) */
const $ = id => document.getElementById(id);
const PRATONTON = location.hash === '#pratonton';
let audio, senyap = false;
const dengar = () => { audio ??= new AudioContext(); audio.resume(); return audio; };
function nada(...not) {
  if (senyap) return;
  try {
    dengar();
    not.forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .1;
      o.type = 'triangle'; o.frequency.value = f; o.connect(g).connect(audio.destination);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.12, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + .35);
      o.start(t); o.stop(t + .4);
    });
  } catch {}
}
const butangBunyi = (b, n, buka) => { b.innerHTML = `${n}<span class="keadaan">: ${buka ? 'buka' : 'tutup'}</span>`; b.setAttribute('aria-pressed', buka); };
const bunyi = { betul: () => nada(523, 659, 784), salah: () => nada(220, 175), tekan: () => nada(440), menang: () => nada(392, 523, 659, 784, 1047) };
function surat(isi, butang, buat) {
  const l = $('lapis'); l.hidden = false;
  l.innerHTML = `<div class="surat" role="dialog" aria-modal="true" aria-label="Mesej permainan">${isi}<button class="butang">${butang}</button></div>`;
  const b = l.querySelector('.butang'); b.focus({ preventScroll: true });
  b.onclick = () => { bunyi.tekan(); l.hidden = true; buat?.(); };
}
document.addEventListener('DOMContentLoaded', () => { const b = $('bunyi'); if (b) b.onclick = () => { senyap = !senyap; butangBunyi(b, 'Bunyi', !senyap); }; if (b) butangBunyi(b, 'Bunyi', true); });
/* Muzik latar bermula selepas sentuhan pertama, kerana pelayar tidak membenarkan bunyi sebelum itu. Berhenti seketika apabila halaman disembunyikan. */
document.addEventListener('DOMContentLoaded', () => {
  const b = $('bunyi'); if (!b || PRATONTON) return;
  const main = location.pathname.match(/(\w+)\.html/)?.[1] || 'kes', m = document.createElement('button'), label = () => butangBunyi(m, 'Muzik', Muzik.buka);
  m.id = 'muzik'; label(); b.before(m); m.onclick = e => { e.stopPropagation(); Muzik.tukar(dengar(), main, +BABNO); label(); };
  const mula = e => { if (e.target.closest?.('#muzik')) return; removeEventListener('pointerup', mula); removeEventListener('keydown', mula); if (Muzik.buka) Muzik.main(dengar(), main, +BABNO); };
  addEventListener('pointerup', mula); addEventListener('keydown', mula);
  document.addEventListener('visibilitychange', () => { if (audio) document.hidden ? audio.suspend() : audio.resume(); });
});
/* Bab dipilih melalui alamat, contohnya kes.html?bab=t2-bab-6. Bab yang selesai disimpan dan ditunjukkan pada permainan.html. */
const BABNO = Object.keys(KES).find(b => new URLSearchParams(location.search).get('bab') === 't2-bab-' + b) || '8', MEDIA = '../media/t2/';
const selesai = nama => { try { const r = JSON.parse(localStorage.getItem('permainan')) || {}; r[`${nama}:t2-bab-${BABNO}`] = 1; localStorage.setItem('permainan', JSON.stringify(r)); } catch {} };
const BALAI = `../permainan.html?bab=t2-bab-${BABNO}`;
document.querySelector('.atas a').href = BALAI;
const PAUTAN = `<p>${(/negeri/.test(location.pathname) ? NEGERI : /perahu/.test(location.pathname) ? PERAHU : KES)[+BABNO + 1] ? `<a href="?bab=t2-bab-${+BABNO + 1}">Main Bab ${+BABNO + 1}</a><br>` : ''}<a href="${BALAI}">Pilih permainan lain</a></p>`;
