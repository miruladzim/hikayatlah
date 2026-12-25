/* Kandungan laman, disusun ikut tingkatan dan bab.
   Bab yang belum siap ialah teks biasa. Bab yang siap ialah objek, dengan halaman t<T>-bab-<N>.html,
   data data/t<T>-bab-<N>.js dan media media/t<T>/bab-<N>/. sementara: senarai bab belum disahkan dengan buku teks. */
/* filem: gambar skrin penuh bab itu, fokus mendatar (0 hingga 1), alihan ke kanan pada skrin lebar, suasana (hujan, atau kosong) dan baris pertama tajuk.
   warna: warna bab itu, iaitu gelap (untuk lapisan di atas gambar), dasar dan dasar yang lebih terang. */
const TINGKATAN = {
  1: { tema: 'Dari gua prasejarah ke tamadun dunia', sementara: true, bab: [
    'Mengenali Sejarah', 'Zaman Air Batu', 'Zaman Prasejarah', 'Mengenali Tamadun', 'Tamadun Awal Dunia', 'Peningkatan Tamadun Yunani dan Rom', 'Peningkatan Tamadun India dan China', 'Tamadun Islam dan Sumbangannya'] },
  2: { tema: 'Kerajaan Alam Melayu dan kesultanannya', bab: [
    { nama: 'Kerajaan Alam Melayu', filem: ['01-angin-monsun', .5, .16, '', 'Kisah'], warna: ['28 15 4', '#46270c', '#5f3610'], pendek: 'Tujuh Kerajaan', tanya: 'Siapakah yang menguasai laut ini sebelum Melaka?', video: 0, kulit: '01-angin-monsun', muka: '20-angkor-wat', luas: '26-armada-majapahit', latih: '17-pengajian-buddha', main: '10-fan-shih-man', topik: 5 },
    { nama: 'Sistem Pemerintahan dan Kegiatan Ekonomi Masyarakat Kerajaan Alam Melayu', filem: ['01-hutan-gaharu', .45, .2, '', 'Kisah'], warna: ['27 8 20', '#431531', '#5b2145'], pendek: 'Harum Gaharu', tanya: 'Siapakah yang memberi makan kepada sebuah kerajaan?', video: 0, kulit: '01-hutan-gaharu', muka: '06-maharaja-pulau', luas: '17-baray', latih: '11-pembesar-angkor', main: '37-tuhan-vatakvurah', topik: 5 },
    { nama: 'Sosiobudaya Masyarakat Kerajaan Alam Melayu', filem: ['01-batu-bersuara', .62, .16, '', 'Kisah'], warna: ['20 20 8', '#34330f', '#474617'], pendek: 'Batu Bersuara', tanya: 'Apakah yang masih diceritakan oleh sebuah batu?', video: 0, kulit: '01-batu-bersuara', muka: '02-pahat-batu', luas: '27-borobudur', latih: '07-prapanca', main: '17-taat-setia', topik: 5 },
    'Agama, Kepercayaan dan Keunikan Warisan Masyarakat Kerajaan Alam Melayu',
    { nama: 'Kesultanan Melayu Melaka', filem: ['33-empayar-melaka', .6, .1, '', 'Kesultanan Melayu'], warna: ['7 20 20', '#12302f', '#1c4341'], pendek: 'Melaka', tanya: 'Mengapakah kota sehebat ini jatuh?', radio: 'Kota yang Tidak Pernah Tidur', tempoh: 394, kulit: '33-empayar-melaka', muka: '38-tentera-bergajah', luas: '01-pelabuhan', latih: '20-alat-timbang', main: '45-perahu-berapi', topik: 5 },
    { nama: 'Kesultanan Johor Riau', filem: ['30-raja-kechil', .42, .27, '', 'Kesultanan'], warna: ['17 10 24', '#2b1d3a', '#3c2a50'], pendek: 'Johor Riau', tanya: 'Bagaimanakah kerajaan yang terus diburu boleh menjadi lebih hebat?', radio: 'Kerajaan yang Enggan Mati', tempoh: 392, kulit: '19-pelabuhan-riau', muka: '30-raja-kechil', luas: '12-johor-lama', latih: '16-meterai', main: '02-kota-terbakar', topik: 5 },
    { nama: 'Kesultanan Melayu Pahang, Perak, Terengganu dan Selangor', filem: ['08-merentas-selat', .3, .3, 'hujan', 'Kisah'], warna: ['8 15 27', '#14253f', '#1f3656'], pendek: 'Empat Takhta', tanya: 'Apabila sebuah kota jatuh, ke manakah warisannya pergi?', radio: 'Empat Takhta, Satu Warisan', tempoh: 390, kulit: '01-empat-perahu', muka: '08-merentas-selat', luas: '16-kuala-terengganu', latih: '26-hukum-kanun-pahang', main: '10-alat-kebesaran', topik: 5 },
    { nama: 'Kerajaan Kedah, Kelantan, Negeri Sembilan dan Perlis', filem: ['01-gunung-jerai', .28, .3, '', 'Kisah'], warna: ['13 20 8', '#213016', '#30451f'], pendek: 'Empat Jalan', tanya: 'Di manakah sebuah negeri mencari rajanya?', radio: 'Empat Jalan ke Takhta', tempoh: 342, kulit: '01-gunung-jerai', muka: '16-raja-melewar', luas: '30-lembah-bujang', latih: '28-penuntut-agama', main: '14-empat-penghulu', topik: 5 },
    /* Belum dirakam: tiada radio, dan video: 0. Kisah bergambar digunakan dahulu. */
    { nama: 'Warisan Kerajaan Kedah, Kelantan, Negeri Sembilan dan Perlis', filem: ['23-wayang-kulit', .5, .2, '', 'Kisah'], warna: ['24 8 8', '#3c1717', '#532222'], pendek: 'Peti Pusaka', tanya: 'Apakah yang tinggal apabila zaman berlalu?', video: 0, kulit: '01-peti-pusaka', muka: '23-wayang-kulit', luas: '18-tebar-layar', latih: '13-penulis-1821', main: '28-ibu-soko', topik: 5 },
    { nama: 'Sarawak dan Sabah', filem: ['01-sungai-besar', .55, .12, '', 'Kisah'], warna: ['4 20 25', '#083c4a', '#0f5464'], pendek: 'Sungai Bercerita', tanya: 'Apakah yang dibawa oleh sebatang sungai?', video: 0, kulit: '01-sungai-besar', muka: '09-datu-merpati', luas: '18-kampung-air', latih: '22-kenyalang', main: '13-syarif-osman', topik: 5 }] },
  3: { tema: 'Kedatangan kuasa Barat dan penentangan masyarakat tempatan', bab: [
    'Kedatangan Kuasa Barat', 'Pentadbiran Negeri-negeri Selat', 'Pentadbiran Negeri-negeri Melayu Bersekutu', 'Pentadbiran Negeri-negeri Melayu Tidak Bersekutu', 'Pentadbiran Barat di Sarawak dan Sabah', 'Kesan Pentadbiran Barat Terhadap Ekonomi dan Sosial', 'Penentangan Masyarakat Tempatan', 'Kebijaksanaan Raja dan Pembesar Melayu Menangani Cabaran Barat'] },
  4: { tema: 'Perjuangan menuju kemerdekaan', bab: [
    'Warisan Negara Bangsa', 'Kebangkitan Nasionalisme', 'Konflik Dunia dan Pendudukan Jepun di Negara Kita', 'Era Peralihan Kuasa British di Negara Kita', 'Persekutuan Tanah Melayu 1948', 'Ancaman Komunis dan Perisytiharan Darurat', 'Usaha ke Arah Kemerdekaan', 'Pilihan Raya', 'Perlembagaan Persekutuan Tanah Melayu 1957', 'Pemasyhuran Kemerdekaan'] },
  5: { tema: 'Membina Malaysia dan masa hadapannya', sementara: true, bab: [
    'Kedaulatan Negara', 'Perlembagaan Persekutuan', 'Raja Berperlembagaan dan Demokrasi Berparlimen', 'Sistem Persekutuan', 'Pembentukan Malaysia', 'Cabaran Selepas Pembentukan Malaysia', 'Membina Kesejahteraan Negara', 'Membina Kemakmuran Negara', 'Dasar Luar Malaysia', 'Kecemerlangan Malaysia di Persada Dunia'] }
};
/* Bab yang siap, dengan kod seperti "t2-bab-5" */
const BAB = {};
for (const [t, x] of Object.entries(TINGKATAN)) x.bab.forEach((b, i) => {
  if (b.nama) BAB[`t${t}-bab-${i + 1}`] = { ...b, t: +t, no: i + 1, media: `media/t${t}/bab-${i + 1}/` };
});
const adaVideo = k => BAB[k].video !== 0, adaRadio = k => !!BAB[k]?.radio, permainanBab = k => BAB[k].permainan || ['kes', 'perahu', 'negeri'];
const siapDalam = t => Object.keys(BAB).filter(k => BAB[k].t === +t);
