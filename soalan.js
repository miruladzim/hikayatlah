/* Bank soalan asal bagi Tingkatan 2, Bab 5. Fakta disemak dengan Buku Teks Sejarah Tingkatan 2 (DBP, 2017).
   s: soalan, p: pilihan (jawapan betul sentiasa yang pertama, susunan dikocok), x: penjelasan, g: gambar.
   susun: peristiwa atau langkah dalam turutan yang betul. kuiz: digunakan dalam kuiz di hujung pelajaran. */
const BANK = [
  // 5.1 Pengasasan
  { topik: '5.1', kuiz: 1, g: '10-potret-parameswara', s: 'Siapakah pengasas Kesultanan Melayu Melaka?', p: ['Parameswara', 'Sultan Mansur Shah', 'Sultan Muzaffar Shah', 'Sultan Mahmud Shah'], x: 'Parameswara, seorang putera dari Palembang, mengasaskan Melaka sekitar tahun 1400.' },
  { topik: '5.1', g: '09-perahu-tiba', s: 'Di manakah Melaka diasaskan?', p: ['Muara Sungai Bertam', 'Muara Sungai Pahang', 'Pulau Bentan', 'Kuala Linggi'], x: 'Sungai Bertam juga dikenali sebagai Sungai Melaka.' },
  { topik: '5.1', g: '08-kampung-nelayan', s: 'Apakah keadaan asal muara sungai itu sebelum kerajaan diasaskan?', p: ['Sebuah perkampungan nelayan', 'Sebuah kota batu', 'Sebuah kawasan perlombongan emas', 'Sebuah pusat pengajian'], x: 'Tempat itu ialah perkampungan nelayan dan tempat bertukar barang dagangan.' },
  { topik: '5.1', kuiz: 1, g: '12-pokok-bakau', s: 'Apakah kepentingan pokok bakau dan api-api kepada Melaka?', p: ['Benteng semula jadi yang sukar ditembusi musuh', 'Barang dagangan utama pelabuhan', 'Bahan untuk membuat mata wang', 'Sumber makanan pedagang'], x: 'Akar bakau di pesisir pantai menyukarkan musuh mendarat.' },
  { topik: '5.1', g: '13-muara-terlindung', s: 'Mengapakah kapal dagang dapat berlabuh dengan selamat di Melaka?', p: ['Muaranya terlindung daripada tiupan angin monsun', 'Lautnya sangat cetek', 'Tiada kapal lain di perairan itu', 'Pelabuhannya dibina di atas bukit'], x: 'Muara sungai di Selat Melaka terlindung daripada angin monsun.' },
  { topik: '5.1', g: '11-bukit-pertahanan', s: 'Apakah dua kegunaan bentuk muka bumi yang berbukit di Melaka?', p: ['Benteng pertahanan dan panduan kapal', 'Tempat berniaga dan menanam padi', 'Tempat menyimpan rempah dan melombong timah', 'Tempat membina kapal dan menangkap ikan'], x: 'Bukit membantu pertahanan dan menjadi panduan kepada kapal dagang.' },
  { topik: '5.1', g: '15-kapal-berdatangan', s: 'Melaka terletak di laluan perdagangan antara timur dengan barat. Apakah kesannya?', p: ['Melaka dapat mengawal laluan kapal dagang', 'Melaka sukar dikunjungi pedagang', 'Melaka tidak memerlukan pelabuhan', 'Melaka hanya berdagang dengan Palembang'], x: 'Kedudukan ini membolehkan Melaka mengawal laluan kapal dan menarik pedagang untuk singgah.' },
  // Pentadbiran dan undang-undang
  { topik: 'pentadbiran', kuiz: 1, g: '23-bendahara', s: 'Pembesar manakah yang menjadi penasihat raja dan menteri utama?', p: ['Bendahara', 'Temenggung', 'Laksamana', 'Penghulu Bendahari'], x: 'Bendahara juga ketua hakim dan boleh memangku tugas sultan.' },
  { topik: 'pentadbiran', g: '24-penghulu-bendahari', s: 'Siapakah yang mengetuai semua syahbandar?', p: ['Penghulu Bendahari', 'Bendahara', 'Laksamana', 'Temenggung'], x: 'Penghulu Bendahari memungut hasil kerajaan dan menjadi ketua syahbandar.' },
  { topik: 'pentadbiran', g: '25-temenggung', s: 'Apakah tugas Temenggung?', p: ['Ketua polis dan penjara', 'Ketua angkatan laut', 'Ketua utusan ke negara luar', 'Pemungut ufti'], x: 'Temenggung menjaga bandar dan kota, serta menjadi hakim di darat.' },
  { topik: 'pentadbiran', g: '26-laksamana', s: 'Siapakah yang menjadi hakim di laut dan mengetuai angkatan laut?', p: ['Laksamana', 'Temenggung', 'Bendahara', 'Syahbandar'], x: 'Laksamana juga pengawal peribadi raja dan ketua utusan ke negara luar.' },
  { topik: 'pentadbiran', kuiz: 1, g: '04-istana', s: 'Berapakah bilangan pembesar pada setiap peringkat dalam Sistem Pembesar Empat Lipatan?', p: ['4, 8, 16 dan 32', '4, 6, 8 dan 10', '4, 16, 24 dan 44', '2, 4, 6 dan 8'], x: 'Bilangannya berganda pada setiap peringkat.' },
  { topik: 'pentadbiran', g: '27-hukum-kanun', s: 'Berapakah bilangan fasal dalam Hukum Kanun Melaka?', p: ['44', '25', '84', '32'], x: 'Undang-Undang Laut Melaka pula mengandungi 25 fasal.' },
  { topik: 'pentadbiran', g: '27-hukum-kanun', s: 'Hukum Kanun Melaka mula ditulis pada zaman pemerintahan siapa?', p: ['Sultan Muzaffar Shah', 'Sultan Iskandar Shah', 'Sultan Alauddin Riayat Shah', 'Parameswara'], x: 'Undang-undang ini disusun semula pada zaman Sultan Mahmud Shah.' },
  { topik: 'pentadbiran', g: '15-kapal-berdatangan', s: 'Apakah tujuan Undang-Undang Laut Melaka?', p: ['Menentukan peraturan pelayaran dan perdagangan', 'Menentukan warna pakaian istana', 'Mengatur pewarisan takhta', 'Mengatur pembinaan masjid'], x: 'Undang-undang ini turut menyentuh tanggungjawab nakhoda, anak kapal, kiwi dan syahbandar.' },
  { topik: 'pentadbiran', g: '04-istana', s: 'Mengikut Adat Temenggung, siapakah yang mewarisi takhta?', p: ['Anak lelaki yang sulung', 'Bendahara', 'Adik raja', 'Pembesar yang paling kanan'], x: 'Adat ini menetapkan bahawa takhta diwarisi oleh anak lelaki yang sulung.' },
  { topik: 'pentadbiran', g: '14-membina-melaka', s: 'Rakyat membina istana dan jalan tanpa diberi upah. Apakah nama sistem ini?', p: ['Sistem kerah', 'Sistem serah', 'Sistem ufti', 'Sistem naungan'], x: 'Sistem serah pula ialah pemberian sebahagian hasil tanaman kepada pemerintah.' },
  // Pelabuhan dan perdagangan
  { topik: 'dagang', kuiz: 1, g: '21-mengira-cukai', s: 'Pedagang dari India membawa barang bernilai 1000 keping. Berapakah cukainya?', p: ['60 keping', '30 keping', '50 keping', '100 keping'], x: 'Kadar cukai bagi pedagang India ialah 6 peratus.' },
  { topik: 'dagang', g: '03-syahbandar', s: 'Pedagang dari Alam Melayu membawa barang bernilai 2000 keping. Berapakah cukainya?', p: ['60 keping', '120 keping', '100 keping', '20 keping'], x: 'Kadar cukai bagi pedagang Alam Melayu ialah 3 peratus, jadi 2000 × 3% = 60.' },
  { topik: 'dagang', g: '17-tembikar-china', s: 'Bagaimanakah pedagang dari China membayar cukai di Melaka?', p: ['Memberikan hadiah bernilai 5 peratus', 'Membayar cukai rasmi 6 peratus', 'Menyerahkan kapal mereka', 'Bekerja di pelabuhan'], x: 'Ini dikenali sebagai cukai tidak rasmi, sama seperti pedagang dari Jepun.' },
  { topik: 'dagang', g: '18-rempah-timah-emas', s: 'Barangan manakah yang tidak dikenakan cukai di Melaka?', p: ['Beras', 'Kain pelikat', 'Tembikar', 'Wangian'], x: 'Bahan makanan seperti beras tidak dikenakan cukai.' },
  { topik: 'dagang', g: '20-alat-timbang', s: 'Apakah tugas syahbandar?', p: ['Memeriksa alat timbang dan mengurus cukai', 'Memimpin tentera di darat', 'Menulis undang-undang istana', 'Menjaga penjara'], x: 'Syahbandar juga mengurus pasar dan gudang, serta menjadi hakim di pelabuhan.' },
  { topik: 'dagang', g: '19-ramai-bahasa', s: 'Berapakah bahasa yang dituturkan di Melaka?', p: ['84', '44', '25', '32'], x: 'Bahasa Melayu menjadi bahasa perantaraan atau lingua franca.' },
  { topik: 'dagang', g: '01-pelabuhan', s: 'Apakah maksud emporium?', p: ['Pusat perniagaan besar yang menjual pelbagai barangan', 'Tempat tinggal raja', 'Sejenis kapal besar', 'Cukai ke atas barang import'], x: 'Emporium menjual pelbagai jenis barangan tempatan dan luar.' },
  { topik: 'dagang', g: '18-rempah-timah-emas', s: 'Mata wang timah Melaka mempunyai nama yang terpahat. Nama siapakah itu?', p: ['Sultan yang memerintah', 'Syahbandar', 'Pedagang yang memilikinya', 'Bendahara'], x: 'Mata wang timah ini dikenali sebagai calains.' },
  { topik: 'dagang', g: '26-laksamana', s: 'Bagaimanakah Orang Laut membantu Melaka?', p: ['Sebagai pelayar, penunjuk arah dan tentera', 'Sebagai penulis undang-undang', 'Sebagai pemungut cukai', 'Sebagai guru di madrasah'], x: 'Orang Laut menjaga keselamatan pedagang di perairan Melaka.' },
  // Empayar, Islam dan hubungan luar
  { topik: 'empayar', kuiz: 1, g: '28-sultan-dan-ulama', s: 'Bilakah Sultan Iskandar Shah memeluk Islam?', p: ['1414', '1400', '1446', '1511'], x: 'Pengislaman baginda diikuti oleh para pembesar dan rakyat.' },
  { topik: 'empayar', g: '29-masjid', s: 'Pada zaman siapakah Islam menjadi agama rasmi Melaka?', p: ['Sultan Muzaffar Shah', 'Parameswara', 'Sultan Mahmud Shah', 'Sultan Mansur Shah'], x: 'Pada zaman baginda, madrasah, masjid dan surau menjadi tempat belajar.' },
  { topik: 'empayar', g: '33-empayar-melaka', s: 'Kerajaan manakah yang rela bernaung di bawah Melaka?', p: ['Kedah', 'Pahang', 'Majapahit', 'Siam'], x: 'Lingga dan Patani juga berada di bawah naungan Melaka.' },
  { topik: 'empayar', g: '33-empayar-melaka', s: 'Kawasan manakah yang ditakluk oleh Melaka di Sumatera?', p: ['Siak', 'Beruas', 'Kelantan', 'Patani'], x: 'Rokan, Kampar dan Rupat juga kawasan taklukan di Sumatera.' },
  { topik: 'empayar', g: '06-utusan-china', s: 'Sultan Mansur Shah mengahwini puteri dari kerajaan manakah untuk meluaskan pengaruh Melaka?', p: ['Majapahit', 'China', 'Siam', 'Ryukyu'], x: 'Baginda mengahwini Raden Galuh Cendera Kirana.' },
  { topik: 'empayar', kuiz: 1, g: '32-armada-zheng-he', s: 'Apakah faedah hubungan baik dengan China kepada Melaka?', p: ['Perlindungan daripada ancaman Siam', 'Melaka dapat memerintah China', 'Semua cukai dihapuskan', 'Melaka tidak lagi berdagang'], x: 'Pengiktirafan China membantu mengelakkan ancaman Siam.' },
  { topik: 'empayar', g: '06-utusan-china', s: 'Apakah tanda pengiktirafan China kepada Sultan Melaka?', p: ['Payung kuning, cap mohor dan persalinan', 'Kapal perang dan meriam', 'Beras dan rempah', 'Kota batu'], x: 'Pengurniaan ini menunjukkan China mengiktiraf Sultan Melaka.' },
  { topik: 'empayar', g: '30-tulisan-jawi', s: 'Apakah kesan perkembangan Islam terhadap persuratan di Melaka?', p: ['Tulisan Jawi dan bahasa Melayu berkembang', 'Rakyat berhenti menulis', 'Semua kitab ditulis dalam bahasa Cina', 'Undang-undang bertulis dihapuskan'], x: 'Karya dari Arab dan Parsi seperti Hikayat Amir Hamzah turut disadur.' },
  // 5.3 Pengakhiran
  { topik: '5.3', kuiz: 1, g: '34-pembesar-bertelagah', s: 'Apakah faktor dalaman yang melemahkan Melaka?', p: ['Persaingan kuasa antara pembesar', 'Kekurangan rempah', 'Ketiadaan undang-undang', 'Banjir besar'], x: 'Persaingan kuasa menyebabkan perpecahan dalam kalangan pembesar.' },
  { topik: '5.3', g: '35-rasuah', s: 'Mengapakah askar upahan tidak dapat diharapkan ketika Melaka diserang?', p: ['Mereka tidak taat setia kepada Melaka', 'Mereka masih terlalu muda', 'Mereka hanya pandai berniaga', 'Mereka berada di China'], x: 'Askar upahan datang dari luar dan tidak menunjukkan taat setia.' },
  { topik: '5.3', g: '36-kapal-di-kaki-langit', s: 'Siapakah yang mengetuai kedatangan Portugis ke Melaka pada tahun 1509?', p: ['Lopez de Sequeira', 'Alfonso de Albuquerque', 'Tome Pires', 'Yin Ching'], x: 'Beliau tiba pada 11 September 1509, tetapi rundingan gagal.' },
  { topik: '5.3', g: '37-meriam', s: 'Siapakah yang mengetuai serangan Portugis pada tahun 1511?', p: ['Alfonso de Albuquerque', 'Lopez de Sequeira', 'Laksamana Zheng He', 'Tome Pires'], x: 'Portugis menyerang tiga kali di bawah pimpinan beliau.' },
  { topik: '5.3', g: '40-kota-jatuh', s: 'Bilakah Melaka jatuh ke tangan Portugis?', p: ['24 Ogos 1511', '25 Julai 1511', '10 Ogos 1511', '11 September 1509'], x: 'Melaka jatuh dalam serangan ketiga.' },
  { topik: '5.3', g: '45-perahu-berapi', s: 'Apakah strategi Melaka untuk menghadapi serangan Portugis?', p: ['Menggunakan perahu berapi dan tentera bergajah', 'Menutup semua pasar', 'Meminta kapal dari Jepun', 'Memindahkan pelabuhan ke Pahang'], x: 'Melaka juga menggunakan meriam, lancaran dan kubu kayu di pantai.' },
  { topik: '5.3', g: '42-johor-riau', s: 'Kerajaan manakah yang meneruskan legasi Kesultanan Melayu Melaka?', p: ['Kesultanan Johor Riau', 'Kerajaan Siam', 'Kerajaan Majapahit', 'Kerajaan Kedah'], x: 'Warisan Melaka diteruskan oleh Kesultanan Johor Riau.' },
  { topik: '5.3', g: '41-sultan-berundur', s: 'Di manakah Sultan Mahmud Shah mangkat pada tahun 1528?', p: ['Kampar', 'Bentan', 'Pahang', 'Melaka'], x: 'Baginda berundur ke Kampar selepas Bentan dimusnahkan pada tahun 1526.' },
  { topik: '5.3', g: '40-kota-jatuh', s: 'Susun peristiwa ini daripada yang paling awal.', susun: ['Parameswara mengasaskan Melaka', 'Sultan Iskandar Shah memeluk Islam', 'Lopez de Sequeira tiba di Melaka', 'Melaka jatuh ke tangan Portugis', 'Sultan Mahmud Shah mangkat di Kampar'], x: 'Turutannya ialah sekitar 1400, 1414, 1509, 1511 dan 1528.' },
  { topik: '5.1', g: '02-parameswara', s: 'Susun perkembangan Melaka daripada yang paling awal.', susun: ['Perkampungan nelayan di muara sungai', 'Kerajaan yang diasaskan oleh Parameswara', 'Kunjungan Laksamana Zheng He pada tahun 1405', 'Hukum Kanun Melaka mula ditulis'], x: 'Hukum Kanun Melaka mula ditulis pada zaman Sultan Muzaffar Shah, yang memerintah dari tahun 1446 hingga 1456.' }
].map((s, i) => ({ ...s, id: i }));

const ESEI = [
  ['Terangkan empat sebab Parameswara memilih Melaka sebagai pusat kerajaannya.', 8, ['Terletak di laluan perdagangan utama antara timur dengan barat.', 'Berbukit-bukau, sesuai dijadikan benteng pertahanan dan panduan kapal.', 'Mempunyai pokok bakau dan api-api yang menjadi benteng semula jadi.', 'Muaranya terlindung daripada angin monsun, jadi kapal dapat berlabuh dengan selamat.']],
  ['Bagaimanakah pengurusan pelabuhan yang cekap menarik pedagang ke Melaka?', 6, ['Syahbandar menjaga kebajikan dan keselamatan pedagang.', 'Alat timbang, sukat dan mata wang diperiksa supaya urusan jual beli adil.', 'Cukai perdagangan rendah, dan bahan makanan tidak dikenakan cukai.', 'Pelabuhan menyediakan gudang, penginapan dan khidmat membaiki kapal.']],
  ['Pada pendapat kamu, apakah pengajaran daripada kejatuhan Melaka untuk negara kita hari ini?', 6, ['Perpaduan rakyat perlu dipelihara supaya negara tidak mudah diancam.', 'Pemimpin mesti adil, amanah dan menolak rasuah.', 'Perselisihan perlu diselesaikan melalui perbincangan.', 'Rakyat perlu taat setia dan bersedia mempertahankan negara.']]
];

const kocok = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* Empat soalan bagi setiap topik, supaya setiap kertas seimbang */
const kertasUjian = () => kocok(['5.1', 'pentadbiran', 'dagang', 'empayar', '5.3'].flatMap(t => kocok(BANK.filter(s => s.topik === t)).slice(0, 4)));
const NAMA_TOPIK = { '5.1': 'Pengasasan', pentadbiran: 'Pentadbiran', dagang: 'Perdagangan', empayar: 'Empayar dan Islam', '5.3': 'Pengakhiran' };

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
    q('#semula').onclick = () => main(bekas, rekod === 'uji' ? kertasUjian() : kocok(asal), { ujian, rekod, keluar, mohor });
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
