/* Kandungan permainan bagi Bab 1 hingga Bab 3 dan Bab 5 hingga Bab 10, Tingkatan 2. Dalam Bab 9, perahu membawa warisan, bukan dagangan.
   Nama, tahun, tempat dan barang dirujuk daripada kandungan laman yang disemak dengan Buku Teks Sejarah Tingkatan 2 (DBP, 2017).
   Dialog, bangunan dan angka permainan ialah rekaan. */
/* kes.babak: t = [x%, y%, kata petunjuk atau null, penjelasan]. dalam = [[jauh di atas, dekat di bawah], [[x%, y%, lebar, tinggi, kedalaman 0 hingga 1], ...]] untuk kesan 3D. kes.ayat: kedudukan ganjil ialah ruang kosong. */
const KES = {
  1: { tajuk: 'Kes Tahun 1025', mula: 'Tahun 1025. Dalam tahun yang sama, tiga kerajaan menjadi lemah. Pelabuhannya jauh antara satu sama lain. Siapakah yang datang, dan mengapa?',
    babak: [
      { g: 'bab-1/28-lembah-bujang', dalam: [[0.15,0.75], [[55,18,26,12,0.05],[13,35,10,16,0.45],[55,86,10,18,0.95],[30,84,14,20,0.95],[8,76,14,24,1],[94,76,10,24,1]]], alt: 'Pelabuhan di Lembah Bujang di kaki Gunung Jerai', arah: 'Sebuah pelabuhan yang aman. Di manakah ini, dan apakah namanya bagi pedagang India?', t: [
        [55, 84, 'Lembah Bujang', 'Kami datang dari China. Pedagang dari timur dan barat bertemu di Lembah Bujang ini.'],
        [30, 82, 'Kataha', 'Di India, kami menamakan Kedah Tua sebagai Kataha.'],
        [55, 14, null, 'Gunung itu menjadi petunjuk kepada para pelayar.']] },
      { g: 'bab-1/16-palembang', dalam: [[0.15,0.8], [[79,18,10,18,0.15],[28,52,24,22,0.6],[63,80,16,20,1],[93,56,12,24,0.8]]], alt: 'Bandar pelabuhan Palembang di tepi Sungai Musi', arah: 'Jauh di selatan, ada pelabuhan yang lebih besar. Kuasa manakah yang berpusat di sini?', t: [
        [64, 78, 'Srivijaya', 'Kamu berada di Palembang, pusat kerajaan Srivijaya.'],
        [28, 52, 'Selat Melaka', 'Kapal kami mengawal Selat Melaka dan Selat Sunda. Tiada siapa lalu tanpa kami tahu.'],
        [79, 20, null, 'Penuntut agama Buddha datang ke sini dari jauh.']] },
      { g: 'bab-1/18-serangan-chola', dalam: [[0.05,0.75], [[46,38,14,22,0.45],[18,38,14,40,0.7],[88,62,16,26,0.85],[64,86,16,14,1]]], alt: 'Armada Chola muncul daripada ribut', arah: 'Layar muncul daripada ribut! Siapakah mereka, dan bilakah ini berlaku?', t: [
        [46, 38, 'Chola', 'Itu tentera Chola dari selatan India!'],
        [18, 42, '1025', 'Pukul gendang! Ingatlah tahun ini, tahun 1025.'],
        [63, 86, 'Gangga Nagara', 'Kapal dari Gangga Nagara membawa berita. Pelabuhan mereka sudah musnah.'],
        [90, 60, null, 'Selamatkan kanak-kanak dahulu!']] }],
    ayat: ['Pedagang India menamakan Kedah Tua sebagai ', 'Kataha', '. Perdagangannya masyhur di ', 'Lembah Bujang', '. Dari Palembang, ', 'Srivijaya', ' menguasai ', 'Selat Melaka', ' dan Selat Sunda. Tetapi pada tahun ', '1025', ', tentera ', 'Chola', ' menyerang. Pelabuhan ', 'Gangga Nagara', ' turut dimusnahkan.'],
    palsu: { 'Dai Viet': 'Dai Viet menawan Champa pada tahun 1471.', '1478': 'Pada tahun 1478, kerajaan Demak menyerang Majapahit.', 'Chenla': 'Chenla menyebabkan kemerosotan Funan.' },
    akhir: 'Kamu memulihkan kisah tahun 1025', penting: 'Laluan laut membawa kekayaan, tetapi laluan yang sama boleh membawa musuh. Tiga kerajaan ini dilemahkan oleh satu serangan.' },
  2: { tajuk: 'Kes Haruman Misteri', mula: 'Di sebuah istana yang jauh, seketul kayu hitam dibakar. Baunya sungguh wangi. Tetapi petinya tidak bernama. Dari manakah kayu ini datang, dan siapakah yang menghantarnya?',
    babak: [
      { g: 'bab-2/01-hutan-gaharu', dalam: [[.3, .85], [[60, 50, 16, 50, .5], [47, 62, 22, 40, .85], [30, 66, 14, 40, .9], [6, 60, 12, 80, 1], [92, 80, 16, 40, 1]]], alt: 'Pencari hasil hutan menemukan kayu wangi di dalam sebatang pokok besar', arah: 'Jejak pertama membawa kita ke hutan. Apakah nama kayu ini, dan apakah kegunaannya?', t: [
        [61, 48, 'gaharu', 'Lihat isi pokok ini, hitam dan wangi. Inilah gaharu.'],
        [49, 52, 'perubatan', 'Orang luar mencarinya sebagai bahan pewangi dan perubatan.'],
        [32, 58, null, 'Datuk, bolehkah saya membawanya pulang?']] },
      { g: 'bab-2/09-datu', dalam: [[.2, .8], [[26, 50, 14, 50, .75], [34, 76, 18, 36, .95], [71, 58, 22, 40, .7], [86, 70, 16, 34, .85]]], alt: 'Datu menerima hasil hutan di balai tepi sungai', arah: 'Kayu itu dibawa ke sebuah balai. Wilayah apakah ini, dan ke manakah barangnya pergi?', t: [
        [71, 52, 'Pradatuan', 'Aku Datu di sini, tetapi aku bukan berketurunan raja. Wilayahku dipanggil Pradatuan.'],
        [86, 68, 'Palembang', 'Aku mencatat semuanya. Esok, barang ini ke pelabuhan Palembang.'],
        [25, 48, null, 'Saya membawa rotan. Rotan mudah didapati di seluruh Alam Melayu.']] },
      { g: 'bab-2/06-maharaja-pulau', dalam: [[.1, .8], [[20, 12, 30, 16, .05], [43, 42, 14, 34, .6], [30, 60, 40, 36, .65], [80, 84, 20, 20, .95], [66, 92, 12, 16, 1]]], alt: 'Raja Srivijaya di atas kapal diraja di muara sungai', arah: 'Sebuah kapal diraja lalu di muara. Siapakah tuan pelabuhan ini?', t: [
        [44, 38, 'Maharaja di Pulau', 'Di hulu, aku Raja di Gunung. Di laut, aku Maharaja di Pulau.'],
        [17, 62, 'Srivijaya', 'Kami pendayung kapal diraja. Kerajaan ini bernama Srivijaya.'],
        [81, 82, 'Tuhan Vatakvurah', 'Perahu kami mesti melapor kepada Tuhan Vatakvurah. Dia menyelia perdagangan dan perkapalan.'],
        [66, 90, null, 'Daulat Tuanku!']] }],
    ayat: ['Kayu misteri itu ialah ', 'gaharu', ', bahan pewangi dan ', 'perubatan', '. Kayu itu dihantar dari sebuah ', 'Pradatuan', ' ke pelabuhan ', 'Palembang', '. Di sana, ', 'Tuhan Vatakvurah', ' menyelia perdagangan. Pelabuhan ini milik kerajaan ', 'Srivijaya', ', dan rajanya digelar ', 'Maharaja di Pulau', '.'],
    palsu: { 'Kedatuan': 'Kedatuan ditadbir oleh Datu yang berketurunan raja.', 'Oc Eo': 'Oc Eo ialah pelabuhan kerajaan Funan.', 'Ketua Air': 'Ketua Air menjaga pengairan di kampung Champa.' },
    akhir: 'Kamu menemukan asal usul kayu wangi itu', penting: 'Sesuatu barang dagangan melalui banyak tangan: pencari di hutan, Datu di wilayah, penyelia di pelabuhan dan raja di pusat. Pemerintahan yang teratur menjadikan perdagangan maju.' },
  3: { tajuk: 'Kes Batu yang Bisu', mula: 'Tiga petunjuk ditemukan di Sumatera: sebuah taman, sebuah janji dan sebuah kapal. Semuanya milik kerajaan yang sama. Batu-batunya tidak bersuara, tetapi tulisannya masih ada. Kerajaan apakah ini?',
    babak: [
      { g: 'bab-3/05-taman-sriksetra', dalam: [[.15, .8], [[18, 34, 20, 16, .15], [32, 68, 24, 50, .9], [49, 60, 14, 32, .75], [65, 44, 12, 60, .5], [84, 66, 14, 28, .75], [70, 92, 40, 16, 1]]], alt: 'Pemerintah menanam pokok kelapa di sebuah taman di tepi sungai', arah: 'Batu Talang Tuwo mencatat peristiwa ini. Siapakah yang membuka taman, dan apakah namanya?', t: [
        [49, 56, 'Sri Jayanasa', 'Baginda Sri Jayanasa sendiri yang membuka taman ini.'],
        [63, 44, 'Sriksetra', 'Namanya Sriksetra. Semoga hasil tanamannya dapat dimakan.'],
        [73, 46, '684', 'Pahatlah tahunnya pada batu: tahun 684!'],
        [84, 66, null, 'Pokok buah-buahan ini akan besar tidak lama lagi.']] },
      { g: 'bab-3/17-taat-setia', dalam: [[.1, .75], [[72, 14, 40, 20, .02], [76, 40, 40, 10, .2], [17, 54, 12, 60, .75], [32, 56, 10, 50, .8], [62, 66, 18, 56, .9], [92, 80, 14, 40, 1]]], alt: 'Orang ramai menundukkan kepala di hadapan sebuah batu di tepi sungai', arah: 'Dua tahun kemudian, sebuah batu didirikan di Jambi. Apakah pesanan yang dibawanya?', t: [
        [16, 44, 'Karang Brahi', 'Batu ini didirikan di Karang Brahi.'],
        [32, 44, 'taat setia', 'Dengar baik-baik! Berikan taat setia kepada raja.'],
        [77, 41, 'Srivijaya', 'Kapal itu membawa utusan kerajaan Srivijaya.'],
        [58, 58, null, 'Kami berjanji.']] },
      { g: 'bab-3/29-limbungan-palembang', dalam: [[.1, .8], [[76, 32, 24, 22, .15], [36, 36, 54, 60, .55], [10, 80, 18, 24, .95], [80, 68, 14, 52, .9], [92, 72, 12, 48, .95], [50, 92, 18, 14, 1]]], alt: 'Kapal besar sedang dibina di limbungan sambil diperhatikan oleh utusan China', arah: 'Seorang utusan China memandang dengan kagum. Di manakah limbungan ini, dan apakah nama kapalnya?', t: [
        [80, 56, 'Kun-lun-po', 'Dalam rekod negeri kami, kapal Melayu ini dinamakan Kun-lun-po.'],
        [91, 58, 'Palembang', 'Selamat datang ke Palembang, pusat binaan kapal kami.'],
        [40, 40, null, 'Kapal ini akan belayar hingga ke pelabuhan Tonkin.'],
        [17, 84, null, 'Papan yang baik dan tangan yang sabar. Itulah rahsia tukang kapal.']] }],
    ayat: ['Batu Talang Tuwo mencatat pembukaan taman ', 'Sriksetra', ' oleh ', 'Sri Jayanasa', ' pada tahun ', '684', '. Batu di ', 'Karang Brahi', ' pula menuntut ', 'taat setia', ' kepada raja. Kedua-duanya milik kerajaan ', 'Srivijaya', '. Di ', 'Palembang', ', tukangnya membina kapal ', 'Kun-lun-po', '.'],
    palsu: { 'Prapanca': 'Prapanca mengarang Nagarakertagama di Majapahit.', 'Trowulan': 'Batu bersurat Trowulan milik kerajaan Majapahit.', '192': 'Batu bersurat Champa di Kauthara bertarikh 192 M.' },
    akhir: 'Kamu membuat batu itu bersuara', penting: 'Tanpa batu bersurat, taman dan janji itu sudah lama dilupakan. Tulisan ialah bukti yang membolehkan ahli sejarah memahami masyarakat silam.' },
  5: { tajuk: 'Kes Kota yang Tewas', mula: 'Ogos 1511. Kota yang pernah disinggahi kapal dari seluruh dunia kini sunyi. Siapakah yang menjatuhkannya? Musuh di luar, atau retak di dalam?',
    babak: [
      { g: 'bab-5/34-pembesar-bertelagah', dalam: [[0.25,0.55], [[50,45,14,20,0.05],[16,60,20,30,0.75],[83,60,20,30,0.75],[10,92,15,14,1],[90,92,15,14,1]]], alt: 'Pembesar Melaka bertelagah di balai istana', arah: 'Di dalam istana, ada sesuatu yang tidak kena. Siapakah yang bertelagah?', t: [
        [33, 42, 'pembesar', 'Kamu yang bersalah! Tidak, kamu! Para pembesar bersaing merebut kuasa.'],
        [95, 48, 'Askar upahan', 'Askar upahan datang dari luar. Mereka tidak taat setia kepada Melaka.'],
        [50, 50, null, 'Takhta di tengah balai, tetapi semua orang sibuk menuding jari.']] },
      { g: 'bab-5/45-perahu-berapi', dalam: [[0,0.75], [[8,40,14,22,0.4],[31,72,15,14,0.95],[60,55,8,10,0.55],[85,78,20,24,1]]], alt: 'Perahu berapi menghala ke armada musuh pada waktu malam', arah: 'Layar asing muncul di kaki langit. Siapakah mereka, dan siapakah ketuanya?', t: [
        [82, 23, 'Portugis', 'Itu armada Portugis. Mereka mahu menguasai Melaka.'],
        [65, 24, 'Alfonso de Albuquerque', 'Kapal ketua mereka. Alfonso de Albuquerque memimpin serangan ini.'],
        [31, 72, null, 'Perahu berapi! Inilah antara strategi Melaka untuk menghadapi musuh.']] },
      { g: 'bab-5/40-kota-jatuh', dalam: [[0,0.8], [[70,25,16,14,0.12],[10,45,14,35,0.7],[95,62,10,30,0.85],[57,77,12,18,1]]], alt: 'Kota Melaka yang sunyi dengan payung kuning yang rosak', arah: 'Kota sudah sunyi. Berapa kali diserang, dan bilakah ia jatuh?', t: [
        [43, 49, 'tiga kali', 'Portugis menyerang tiga kali. Dalam serangan ketiga, kota ini tewas.'],
        [57, 76, '24 Ogos 1511', 'Payung diraja ini ditinggalkan pada 24 Ogos 1511.'],
        [70, 24, null, 'Istana sudah kosong. Sultan Mahmud Shah berundur, tetapi baginda tidak menyerah.']] }],
    ayat: ['Di dalam istana, para ', 'pembesar', ' bersaing merebut kuasa. ', 'Askar upahan', ' pula tidak taat setia kepada Melaka. Pada tahun 1511, angkatan ', 'Portugis', ' di bawah pimpinan ', 'Alfonso de Albuquerque', ' menyerang sebanyak ', 'tiga kali', '. Akhirnya, Melaka jatuh pada ', '24 Ogos 1511', '.'],
    palsu: { 'Lopez de Sequeira': 'Lopez de Sequeira mengetuai kedatangan Portugis pada tahun 1509, bukan serangan tahun 1511.', '1414': 'Pada tahun 1414, Sultan Iskandar Shah memeluk Islam.', 'Zheng He': 'Laksamana Zheng He datang dari China membawa persahabatan.' },
    akhir: 'Kamu memulihkan kisah kejatuhan Melaka', penting: 'Meriam Portugis memang kuat, tetapi Melaka sudah lemah dari dalam. Perpecahan memudahkan musuh.' },
  6: { tajuk: 'Kes Kota yang Hilang', mula: 'Tahun 1535. Sebuah kota kayu terbakar, dan rajanya lenyap pada waktu malam. Ke manakah baginda pergi? Mengapakah musuh tidak dapat mengejar?',
    babak: [
      { g: 'bab-6/02-kota-terbakar', dalam: [[0,0.7], [[80,27,20,14,0.12],[8,30,12,28,0.75],[67,52,13,12,0.5],[28,62,28,36,1]]], alt: 'Rakyat berundur dengan perahu sambil melihat kota terbakar', arah: 'Api di kaki langit. Kota manakah ini, dan siapakah yang menyerang?', t: [
        [78, 27, 'Kota Kara', 'Itu Kota Kara di Pekan Tua, pusat pemerintahan kita yang pertama.'],
        [27, 40, '1535', 'Tahun 1535 tidak akan kami lupakan. Tetapi kami akan bangkit semula.'],
        [67, 52, 'Portugis', 'Portugis yang memusnahkannya! Cepat, dayung!'],
        [50, 65, null, 'Jangan takut. Raja kita masih selamat.']] },
      { g: 'bab-6/09-sungai-sempit', dalam: [[0.25,0.6], [[68,48,10,12,0.15],[36,52,20,24,0.7],[88,50,14,40,0.85],[10,65,16,35,1]]], alt: 'Perahu diraja melalui sungai yang sempit di dalam hutan', arah: 'Jejak baginda menuju ke dalam hutan. Mengapakah tempat ini dipilih?', t: [
        [36, 42, 'Sayong Pinang', 'Perahu diraja mudik ke Sayong Pinang.'],
        [62, 76, 'sempit', 'Sungai ini sempit. Kapal perang musuh sukar melintasinya.'],
        [85, 42, null, 'Akar dan pokok melindungi laluan ini daripada pandangan.']] },
      { g: 'bab-6/12-johor-lama', dalam: [[0,0.75], [[45,18,22,14,0.2],[85,38,14,18,0.35],[12,45,13,30,0.6],[83,75,10,18,0.9],[23,80,22,22,0.95],[96,95,12,12,1]]], alt: 'Pelabuhan Johor Lama yang sibuk dengan kota di atas bukit', arah: 'Beberapa tahun kemudian, sebuah pelabuhan hidup semula. Di manakah ini?', t: [
        [48, 16, 'Johor Lama', 'Pusat pemerintahan baharu ini terletak di Johor Lama.'],
        [82, 72, '1540', 'Sejak tahun 1540, pusat pemerintahan berpindah ke sini. Pedagang pun kembali.'],
        [86, 38, null, 'Sungai di sini lebar dan dalam, sesuai untuk kapal dagang.']] }],
    ayat: ['Pada tahun ', '1535', ', ', 'Kota Kara', ' dimusnahkan oleh ', 'Portugis', '. Sultan Alauddin Riayat Shah I berundur ke ', 'Sayong Pinang', ' kerana sungainya ', 'sempit', '. Pada tahun ', '1540', ', pusat pemerintahan dipindahkan ke ', 'Johor Lama', '.'],
    palsu: { 'Belanda': 'Belanda menandatangani perjanjian dengan Johor pada tahun 1606.', 'Tungkal': 'Tungkal ialah wilayah yang menjadi punca Perang Johor-Jambi.', '1722': 'Pada tahun 1722, Raja Kechil dikalahkan.' },
    akhir: 'Kamu menjejaki perjalanan Kesultanan Johor Riau', penting: 'Berundur tidak bermakna menyerah. Pusat pemerintahan dipindahkan sebagai strategi pertahanan, kemudian perdagangan dihidupkan semula.' },
  7: { tajuk: 'Kes Putera dari Kampar', mula: 'Melaka sudah jatuh, tetapi alat kebesarannya tidak dijumpai oleh musuh. Siapakah yang membawanya, dan ke manakah warisan itu pergi?',
    babak: [
      { g: 'bab-7/07-kampar', dalam: [[0.05,0.4], [[22,35,14,25,0.75],[43,55,15,38,0.95],[20,78,20,25,1],[90,88,14,14,1]]], alt: 'Seorang raja tua memandang laut ketika matahari terbenam', arah: 'Seorang raja memandang ke laut. Di manakah baginda, dan siapakah yang datang?', t: [
        [43, 33, 'Kampar', 'Inilah Kampar di Sumatera. Sultan Mahmud Shah bersemayam di sini.'],
        [87, 56, 'Tun Saban', 'Tetamu dari Perak! Tun Saban datang bersama Nakhoda Kassim.'],
        [22, 38, 'Raja Muzaffar', 'Mereka mahu menjemput putera sultan, Raja Muzaffar.']] },
      { g: 'bab-7/10-alat-kebesaran', dalam: [[0.05,0.9], [[28,35,24,24,0.6],[45,57,34,10,0.82],[40,72,26,12,0.9],[51,84,9,12,1],[78,77,15,12,1]]], alt: 'Gendang nobat, pedang, keris, cap mohor dan surat di dalam perahu', arah: 'Sebuah perahu membawa muatan yang luar biasa. Apakah nama pedang ini?', t: [
        [42, 57, 'Cura Si Manja Kini', 'Pedang ini bernama Cura Si Manja Kini.'],
        [20, 34, null, 'Nobat dimainkan dalam istiadat diraja.'],
        [51, 84, null, 'Cap mohor. Dengan cap ini, titah raja diperakui.'],
        [78, 76, null, 'Inilah Surat Ciri, antara alat kebesaran yang dibawa.']] },
      { g: 'bab-7/11-tanah-abang', dalam: [[0.05,0.6], [[75,40,22,26,0.5],[10,10,20,14,0.7],[20,75,22,22,0.95],[31,68,7,20,1],[93,78,12,15,0.9]]], alt: 'Perahu tiba di istana kayu di tepi Sungai Perak', arah: 'Perahu tiba di tepi Sungai Perak. Bila, dan di manakah takhta ini didirikan?', t: [
        [74, 36, 'Tanah Abang', 'Istana di Tanah Abang, di pesisir Sungai Perak.'],
        [33, 70, '1528', 'Tahun 1528. Hari ini, sebuah kesultanan bermula.'],
        [92, 76, null, 'Sungai membekalkan makanan dan menjadi jalan raya.']] }],
    ayat: ['', 'Tun Saban', ' dan Nakhoda Kassim pergi ke ', 'Kampar', ' untuk menjemput ', 'Raja Muzaffar', '. Baginda membawa pedang ', 'Cura Si Manja Kini', '. Pada tahun ', '1528', ', baginda mengasaskan Kesultanan Perak di ', 'Tanah Abang', '.'],
    palsu: { 'Raja Lumu': 'Raja Lumu mengasaskan Kesultanan Selangor.', '1766': 'Pada tahun 1766, Raja Lumu ditabalkan sebagai Sultan Selangor.', 'Pekan': 'Pekan ialah pusat pemerintahan Pahang.' },
    akhir: 'Kamu memulihkan kisah pengasasan Kesultanan Perak', penting: 'Sebuah kota boleh ditawan, tetapi warisan boleh dibawa. Alat kebesaran menjadi tanda bahawa kesultanan Melaka diteruskan.' },
  8: { tajuk: 'Kes Takhta Kosong', mula: 'Tahun 1770. Negeri ini belum mempunyai raja sendiri. Siapakah yang akan duduk di takhta, dan siapakah yang memilih baginda?',
    babak: [
      { g: 'bab-8/14-empat-penghulu', dalam: [[0.1,0.5], [[35,48,16,34,0.6],[68,50,14,28,0.6],[52,78,8,14,0.75],[13,65,20,40,1],[88,62,20,38,1]]], alt: 'Empat orang penghulu berunding pada waktu malam', arah: 'Malam, tahun 1770. Siapakah yang berunding di sini?', t: [
        [34, 38, 'Empat Penghulu Luak', 'Kami Penghulu Luak Sungai Ujong, Jelebu, Johol dan Rembau. Kami perlu mencari seorang raja.'],
        [52, 76, null, 'Pelita masih menyala. Mereka berunding hingga jauh malam. Inilah semangat permuafakatan.'],
        [79, 24, null, 'Bumbung melentik seperti tanduk. Gaya rumah ini memberi bayangan tentang asal usul penduduknya.']] },
      { g: 'bab-8/15-utusan-minangkabau', dalam: [[0.02,0.6], [[75,35,28,32,0.45],[76,48,10,22,0.6],[12,60,13,32,0.85],[33,60,10,32,1],[95,85,12,18,1]]], alt: 'Utusan menghadap di hadapan istana Minangkabau', arah: 'Utusan sudah tiba di seberang. Di manakah tempat ini, dan apakah permintaan mereka?', t: [
        [70, 27, 'Minangkabau', 'Istana ini terletak di Minangkabau, Sumatera. Ramai penduduk luak berasal dari sini.'],
        [33, 52, 'anak raja', 'Kami membawa pesanan daripada para penghulu. Izinkan kami menjemput seorang anak raja.'],
        [25, 33, null, 'Payung kuning. Warna ini dikaitkan dengan raja.']] },
      { g: 'bab-8/16-raja-melewar', dalam: [[0,0.7], [[38,18,18,14,0.65],[48,55,18,40,0.85],[10,72,14,26,1],[85,65,16,30,1]]], alt: 'Raja Melewar menunggang kuda putih dan disambut rakyat', arah: 'Rakyat bersorak! Siapakah yang tiba, bila, dan ke manakah baginda menuju?', t: [
        [41, 36, 'Raja Melewar', 'Inilah Raja Melewar, pengasas kerajaan Negeri Sembilan.'],
        [85, 60, '1773', 'Ingat tahun ini baik-baik: 1773. Baginda memakai gelaran Yamtuan Seri Menanti.'],
        [80, 34, 'Seri Menanti', 'Di sanalah Seri Menanti, pusat kerajaan baharu.'],
        [11, 80, null, 'Gendang dipalu untuk menyambut ketibaan raja.']] }],
    ayat: ['', 'Empat Penghulu Luak', ' bersepakat mencari seorang raja. Mereka menghantar utusan ke ', 'Minangkabau', ' untuk menjemput seorang ', 'anak raja', '. Pada tahun ', '1773', ', ', 'Raja Melewar', ' memerintah di ', 'Seri Menanti', '.'],
    palsu: { 'Parsi': 'Dari Parsi datangnya Maharaja Derbar Raja, pengasas Kedah.', '1762': 'Pada tahun 1762, Long Yunus menyatukan Kelantan.', 'Long Yunus': 'Long Yunus menyatukan Kelantan.' },
    akhir: 'Kamu memulihkan kisah penubuhan Negeri Sembilan', penting: 'Raja tidak merebut takhta. Baginda dijemput melalui permuafakatan. Hingga kini, pemilihan Yamtuan ditentukan oleh Undang Yang Empat.' },
  9: { tajuk: 'Kes Takhta dari Bawah', mula: 'Sebuah takhta kuning masih kosong di Negeri Sembilan. Siapakah yang memilih pemiliknya? Jejaknya tidak bermula di istana, tetapi di sebuah rumah kampung.',
    babak: [
      { g: 'bab-9/28-ibu-soko', dalam: [[0.15,0.6], [[30,40,14,26,0.6],[76,18,14,14,0.1],[60,45,16,18,0.55],[14,70,16,32,0.95],[55,76,30,28,1]]], alt: 'Seorang wanita tua menceritakan sejarah keluarga kepada kanak-kanak', arah: 'Di rumah ini, seorang wanita menghafal segala-galanya. Siapakah beliau?', t: [
        [30, 26, 'Ibu Soko', 'Mereka memanggil saya Ibu Soko. Saya menghafal adat dan asal usul keluarga ini.'],
        [77, 47, 'suku ibu', 'Kami menjadi anggota suku ibu. Begitulah adat kami.'],
        [77, 17, null, 'Bumbungnya melentik. Rumah pusaka ini akan diwarisi oleh anak perempuan.']] },
      { g: 'bab-9/34-memilih-buapak', dalam: [[0.2,0.6], [[30,48,18,24,0.6],[57,48,12,22,0.6],[82,48,16,24,0.65],[20,85,22,26,1],[70,85,14,24,1],[92,75,14,34,0.95]]], alt: 'Sebuah keluarga besar bermuafakat di bawah rumah', arah: 'Orang ramai berkumpul di bawah rumah. Siapakah yang mereka lantik?', t: [
        [57, 40, 'Buapak', 'Saya terima amanah ini. Mulai hari ini, saya Buapak yang mengetuai Perut kita.'],
        [81, 40, 'Lembaga', 'Selepas ini, para Buapak akan melantik seorang Lembaga untuk mengetuai Suku.'],
        [26, 40, null, 'Setiap orang boleh bersuara. Tiada siapa yang dipaksa.']] },
      { g: 'bab-9/35-undang-yang-empat', dalam: [[0.15,0.55], [[57,30,14,20,0.1],[33,60,14,28,0.7],[70,60,14,26,0.7],[10,60,14,34,0.95],[93,60,12,34,0.95],[52,85,12,12,0.9]]], alt: 'Empat orang Undang bermesyuarat di hadapan takhta kosong', arah: 'Akhirnya, takhta itu! Siapakah yang memilih, dan siapakah yang akan duduk di atasnya?', t: [
        [33, 38, 'Undang Yang Empat', 'Kami Undang dari Sungai Ujong, Jelebu, Johol dan Rembau.'],
        [57, 32, 'Yamtuan Besar', 'Takhta ini disediakan untuk Yamtuan Besar.'],
        [92, 38, 'permuafakatan', 'Kami tidak berebut. Keputusan ini dibuat melalui permuafakatan.'],
        [52, 84, null, 'Kain kuning di atas dulang. Warna ini dikaitkan dengan raja.']] }],
    ayat: ['Dalam Adat Perpatih, setiap anak menjadi anggota ', 'suku ibu', '. Adat dan asal usul keluarga dihafal oleh ', 'Ibu Soko', '. Anak buah melantik ', 'Buapak', ', dan Buapak melantik ', 'Lembaga', '. Di peringkat tertinggi, ', 'Undang Yang Empat', ' memilih ', 'Yamtuan Besar', ' melalui ', 'permuafakatan', '.'],
    palsu: { 'Menteri Besar': 'Menteri Besar mengetuai Majlis Mesyuarat Kerajaan Negeri.', 'Awang Batil': 'Awang Batil ialah penglipur lara di Perlis.', 'keris kuasa': 'Keris kuasa dikucup dalam istiadat pertabalan Sultan atau Raja.' },
    akhir: 'Kamu memulihkan kisah takhta yang dibina dari bawah', penting: 'Kuasa di sini bermula dengan keluarga. Tanpa Ibu Soko, tiada pelantikan pemimpin adat yang boleh dilaksanakan.' },
  10: { tajuk: 'Kes Kerajaan yang Hilang', mula: 'Di kaki Gunung Santubong, serpihan emas dan tembikar tertanam di dalam tanah. Dahulu, siapakah yang tinggal di sini? Mengapakah kapal dari jauh singgah di muara ini?',
    babak: [
      { g: 'bab-10/04-santubong', dalam: [[0.15,0.8], [[38,14,20,14,0.05],[85,30,14,22,0.25],[45,60,30,22,0.8],[20,85,24,16,1]]], alt: 'Pedagang luar dan penduduk berjual beli di jeti Santubong', arah: 'Sebuah muara yang sibuk. Di manakah ini, dan pada zaman apa?', t: [
        [32, 60, 'Santubong', 'Selamat datang ke Santubong! Kami membekalkan kapur barus, kayu laka dan lilin.'],
        [46, 56, 'abad ketujuh', 'Pada abad ketujuh, inilah pusat perdagangan utama di Sarawak.'],
        [35, 88, null, 'Lebah madu, lilin dan kulit penyu. Semuanya hasil dari hutan dan laut.'],
        [87, 28, null, 'Kapal dagang dari jauh. Angin membawa mereka ke muara ini.']] },
      { g: 'bab-10/08-emas-santubong', dalam: [[0.3,0.7], [[30,30,34,34,0.95],[56,40,14,24,0.9],[79,28,12,30,0.8],[94,55,12,24,0.9]]], alt: 'Pengkaji membersihkan objek emas dan serpihan tembikar di tapak cari gali', arah: 'Lebih seribu tahun kemudian, tanah yang sama digali. Apakah yang ditinggalkan?', t: [
        [14, 81, 'T\'ang dan Sung', 'Serpihan tembikar zaman Dinasti T\'ang dan Sung. Ada hubungan dengan China!'],
        [34, 71, 'Buddha', 'Objek emas ini berkaitan dengan agama Buddha.'],
        [79, 32, null, 'Pelita ini milik pengkaji. Kerja cari gali memerlukan kesabaran.']] },
      { g: 'bab-10/07-batu-gambar', dalam: [[0.2,0.75], [[30,26,14,14,0.05],[62,50,26,44,0.55],[24,72,10,26,0.9],[35,70,9,24,0.9],[10,40,12,50,0.8]]], alt: 'Dua orang penjelajah menemukan batu berukir di dalam hutan', arah: 'Di dalam hutan, ada seseorang yang diukir pada batu. Kerajaan siapakah ini?', t: [
        [60, 36, 'Batu Gambar', 'Ukiran manusia pada batu besar. Inilah Batu Gambar di Santubong.'],
        [25, 58, 'Datu Merpati', 'Menurut cerita lama, Datu Merpati mengasaskan kerajaan di sini.'],
        [35, 58, 'Sawaku', 'Nama kerajaannya Sawaku. Kuasanya di sekitar Sungai Sarawak.'],
        [30, 24, null, 'Gunung itu masih memerhatikan segala-galanya.']] }],
    ayat: ['Pada ', 'abad ketujuh', ', ', 'Santubong', ' menjadi pusat perdagangan utama di Sarawak. Pengkaji menemukan tembikar zaman Dinasti ', 'T\'ang dan Sung', ' serta objek emas yang berkaitan dengan agama ', 'Buddha', '. Ukiran pada ', 'Batu Gambar', ' menjadi bukti kewujudan kerajaan ', 'Sawaku', ' yang diasaskan oleh ', 'Datu Merpati', '.'],
    palsu: { 'Tugau': 'Tugau mengasaskan kerajaan Melano di Sungai Retus pada abad ke-11.', 'Batu Berhala': 'Batu Berhala dijumpai di Samarahan dan dikaitkan dengan kerajaan Samadong.', 'Bukit Tengkorak': 'Bukit Tengkorak ialah pusat pembuatan tembikar di Semporna, Sabah.' },
    akhir: 'Kamu memulihkan kisah kerajaan Sawaku', penting: 'Kerajaan ini tidak meninggalkan istana. Tetapi batu, emas dan serpihan tembikar membuktikan bahawa Sarawak sudah lama berhubung dengan dunia.' }
};
const BARANG = { beras: 'Beras', padi: 'Padi', garam: 'Garam', gajah: 'Gajah', gading: 'Gading', emas: 'Emas', timah: 'Bijih timah', sirih: 'Sirih', gaharu: 'Kayu gaharu', kapur: 'Kapur barus', kain: 'Kain pelikat', kainG: 'Kain', tembikar: 'Tembikar', rempah: 'Rempah', cengkih: 'Bunga cengkih', pala: 'Buah pala', lada: 'Lada hitam', teh: 'Teh', wangian: 'Wangian', sutera: 'Kain sutera', besi: 'Besi', lilin: 'Lilin', sarang: 'Sarang burung', moko: 'Gendang gangsa', kuning: 'Kain kuning diraja', keris: 'Keris', wau: 'Wau', batik: 'Batik', naskhah: 'Hikayat Merong Mahawangsa', wayang: 'Wayang kulit', gendang: 'Gendang', kitab: 'Kitab Buddha', ukiran: 'Batu ukiran', batuS: 'Batu bersurat', lontar: 'Nagarakertagama', akayet: 'Akayet Inra Patra', emasT: 'Kepingan emas bertulis', arca: 'Patung gangsa' };
/* bukan: hanya barang yang pasti tidak dikaitkan dengan tempat itu dalam bab ini, dan mesti ada dalam senarai ok tempat lain */
const PERAHU = {
  1: { perlu: 4, leg: [
    { n: 'Gangga Nagara', ok: ['emas', 'timah'], bukan: ['kitab', 'ukiran', 'moko'], cerita: 'Gangga Nagara sering dikunjungi oleh pedagang luar kerana <b>emas</b> dan <b>bijih timah</b>.' },
    { n: 'Srivijaya', ok: ['kitab'], bukan: ['timah', 'ukiran'], cerita: 'Srivijaya ialah pusat pengajian agama Buddha. Dari sini, para penuntut membawa pulang ilmu dan <b>kitab Buddha</b>.' },
    { n: 'Angkor', ok: ['ukiran'], bukan: ['timah', 'kitab'], cerita: 'Angkor terkenal dengan kota dan binaan batunya. Bawa <b>batu ukiran</b> untuk membina Angkor Thom.' },
    { n: 'Bengkel gangsa', ok: ['moko'], bukan: ['kitab', 'ukiran'], cerita: 'Pembuatan gangsa ialah kepandaian asli di Alam Melayu. Bawa <b>gendang gangsa</b> dari bengkel tukangnya.' }] },
  2: { perlu: 4, leg: [
    { n: 'Kepulauan Maluku', ok: ['cengkih'], bukan: ['garam', 'besi', 'sarang'], cerita: '<b>Bunga cengkih</b> ditanam di Kepulauan Maluku. Kapal datang dari jauh untuk mendapatkannya.' },
    { n: 'Pulau Banda', ok: ['pala'], bukan: ['besi', 'sarang', 'garam'], cerita: '<b>Buah pala</b> ditanam di Pulau Banda.' },
    { n: 'Utara Borneo', ok: ['sarang'], bukan: ['pala', 'besi', 'cengkih'], cerita: '<b>Sarang burung</b> layang-layang banyak didapati di utara Pulau Borneo. Orang menggunakannya untuk kesihatan dan perubatan.' },
    { n: 'Majapahit', ok: ['garam'], bukan: ['sarang', 'besi'], cerita: 'Masyarakat Majapahit mengusahakan pembuatan <b>garam</b>, gula dan minyak.' },
    { n: 'Angkor', ok: ['besi'], bukan: ['pala', 'sarang', 'cengkih'], cerita: '<b>Bijih besi</b> dilombong di pergunungan Phnom Dek, Angkor.' }] },
  3: { perlu: 4, leg: [
    { n: 'Srivijaya', ok: ['batuS'], bukan: ['lontar', 'akayet', 'arca'], cerita: 'Perahu ini membawa bukti sejarah, bukan dagangan. Dari Srivijaya, bawa <b>batu bersurat</b> seperti Talang Tuwo. Bahasanya Melayu, dan tulisannya Palava.' },
    { n: 'Champa', ok: ['akayet'], bukan: ['lontar', 'arca', 'emasT'], cerita: 'Karya sastera Champa yang masyhur ialah <b>Akayet Inra Patra</b> dan Akayet Deva Mano.' },
    { n: 'Majapahit', ok: ['lontar'], bukan: ['akayet', 'arca', 'emasT'], cerita: 'Prapanca mengarang <b>Nagarakertagama</b> di Majapahit pada tahun 1365.' },
    { n: 'Kedah Tua', ok: ['emasT'], bukan: ['lontar', 'akayet'], cerita: 'Di Kedah Tua, tulisan ditemukan pada pinggan tanah liat, kepingan perak dan <b>kepingan emas</b>.' },
    { n: 'Gangga Nagara', ok: ['arca'], bukan: ['lontar', 'akayet', 'emasT'], cerita: 'Di Tanjung Rambutan, <b>patung Buddha daripada gangsa</b> setinggi 18 meter ditemukan. Muatkan replikanya sahaja!' }] },
  5: { perlu: 4, leg: [
    { n: 'Alam Melayu', ok: ['rempah', 'timah', 'emas', 'kapur'], bukan: ['kain', 'tembikar'], cerita: 'Melaka mengumpulkan <b>rempah</b>, <b>bijih timah</b>, <b>emas</b> dan <b>kapur barus</b> dari Alam Melayu untuk dijual kepada pedagang luar.' },
    { n: 'India', ok: ['kain'], bukan: ['tembikar', 'timah', 'rempah'], cerita: '<b>Kain pelikat</b> antara barangan luar yang dibawa masuk ke Melaka. Pedagang India membayar cukai 6 peratus.' },
    { n: 'China', ok: ['tembikar'], bukan: ['kain', 'rempah', 'timah'], cerita: 'Pedagang China membawa <b>tembikar</b>. Mereka memberikan hadiah bernilai 5 peratus sebagai cukai tidak rasmi.' }] },
  6: { perlu: 3, leg: [
    { n: 'Jambi', ok: ['lada'], bukan: ['tembikar', 'kainG', 'beras'], cerita: 'Pelabuhan Johor Riau menerima barang dari merata tempat. Dari Jambi, datang <b>lada hitam</b>.' },
    { n: 'Inderagiri', ok: ['emas'], bukan: ['tembikar', 'kainG', 'beras'], cerita: 'Inderagiri membekalkan <b>emas</b> ke pelabuhan Johor Riau.' },
    { n: 'Klang dan Pulau Bangka', ok: ['timah'], bukan: ['kainG', 'teh', 'beras'], cerita: 'Klang dan Pulau Bangka membekalkan <b>bijih timah</b>.' },
    { n: 'Jawa dan Siam', ok: ['beras'], bukan: ['teh', 'emas', 'wangian'], cerita: 'Pedagang Jawa dan Siam membawa <b>beras</b>. Pedagang Jawa memilih Johor kerana tidak berminat berdagang dengan Portugis di Melaka.' },
    { n: 'China', ok: ['tembikar', 'teh'], bukan: ['lada', 'beras', 'timah'], cerita: 'Dari China, datang <b>tembikar</b> dan <b>teh</b>.' },
    { n: 'Gujerat', ok: ['kainG', 'wangian'], bukan: ['lada', 'beras', 'timah'], cerita: 'Pedagang Gujerat membawa <b>kain</b> dan <b>wangian</b>.' }] },
  7: { perlu: 4, leg: [
    { n: 'Perak', ok: ['timah'], bukan: ['lada', 'sutera', 'padi'], cerita: '<b>Bijih timah</b> ialah hasil utama Perak. Mata wangnya juga bongkah timah, yang dinamakan bidor.' },
    { n: 'Selangor', ok: ['timah', 'padi'], bukan: ['lada', 'sutera'], cerita: 'Selangor melombong <b>bijih timah</b>. Masyarakatnya juga menanam <b>padi</b> dan menjual lebihannya.' },
    { n: 'Terengganu', ok: ['lada', 'emas', 'sutera', 'timah'], bukan: ['padi'], cerita: 'Pada abad ke-18, Kuala Terengganu ialah pelabuhan entrepot. <b>Emas</b>, <b>bijih timah</b> dan <b>kain sutera</b> didagangkan, dan <b>lada hitam</b> ditanam.' }] },
  8: { perlu: 4, leg: [
    { n: 'Kedah', ok: ['gajah', 'gading', 'beras', 'garam'], bukan: ['timah', 'sirih', 'gaharu'], cerita: 'Di Lembah Bujang, pedagang tempatan dan luar bertemu. Kedah membekalkan <b>gajah</b> dan <b>gading</b>, serta memperdagangkan <b>beras</b> dan <b>garam</b>.' },
    { n: 'Perlis', ok: ['beras', 'timah'], bukan: ['gajah', 'sirih', 'gaharu', 'emas'], cerita: 'Di pertemuan cabang sungai di Kangar, pedagang berkumpul. Perlis menjual <b>beras</b> dan <b>bijih timah</b>.' },
    { n: 'Kelantan', ok: ['emas'], bukan: ['gajah', 'timah', 'sirih', 'garam'], cerita: 'Pangkalan Galoh di Sungai Kelantan bermaksud Pangkalan Permata. Dagangan utamanya ialah <b>emas</b>.' },
    { n: 'Negeri Sembilan', ok: ['timah', 'sirih', 'gaharu', 'kapur'], bukan: ['gajah', 'garam', 'beras'], cerita: 'Pedagang Rembau berdagang dengan Johor dan Melaka. Barangnya ialah <b>bijih timah</b>, <b>sirih</b>, <b>kayu gaharu</b> dan <b>kapur barus</b>.' }] },
  9: { perlu: 4, leg: [
    { n: 'Istana', ok: ['kuning', 'keris'], bukan: ['wau', 'wayang', 'batik'], cerita: 'Perahu ini membawa warisan, bukan dagangan. Dari istana, bawa <b>kain kuning</b> yang melambangkan raja dan <b>keris</b> kuasa yang dikucup dalam istiadat pertabalan.' },
    { n: 'Kelantan', ok: ['wau', 'batik', 'keris'], bukan: ['naskhah'], cerita: 'Kelantan terkenal dengan <b>wau</b> dan <b>batik</b>. Pertukangan senjata tradisional seperti <b>keris</b> juga berkembang pesat di sini.' },
    { n: 'Kedah', ok: ['naskhah'], bukan: ['wau', 'batik'], cerita: 'Dari Kedah, bawa <b>Hikayat Merong Mahawangsa</b>. Karya sekitar tahun 1821 ini mengisahkan pengasasan Kedah.' },
    { n: 'Pentas warisan', ok: ['wayang', 'gendang'], bukan: ['naskhah', 'batik', 'keris'], cerita: 'Akhir sekali, warisan yang bergerak dan bersuara. Bawa <b>wayang kulit</b>, iaitu warisan kebangsaan, dan <b>gendang</b> yang mengiringinya.' }] },
  10: { perlu: 4, leg: [
    { n: 'Chu-Po', ok: ['besi'], bukan: ['sarang', 'moko', 'tembikar'], cerita: 'Pada abad ketiga, pelabuhan Chu-Po di utara Sabah mengeksport <b>besi</b> ke Funan dan Champa.' },
    { n: 'Santubong', ok: ['kapur', 'lilin'], bukan: ['sarang', 'moko'], cerita: 'Pada abad ketujuh, Santubong membekalkan <b>kapur barus</b> dan <b>lilin</b>. Pelabuhan ini juga membekalkan kayu laka, lebah madu dan kulit penyu.' },
    { n: 'China', ok: ['tembikar'], bukan: ['kapur', 'besi', 'moko'], cerita: 'Dari China, datang <b>tembikar</b> zaman Dinasti T\'ang dan Sung. Serpihannya ditemukan di Santubong.' },
    { n: 'Jawa', ok: ['moko'], bukan: ['sarang', 'besi', 'tembikar'], cerita: '<b>Gendang gangsa</b> Moko dibuat di Jawa. Gendang yang bernama Timbang Dayang ditemukan di Pulau Banggi, Sabah.' },
    { n: 'Utara Sabah', ok: ['sarang'], bukan: ['moko', 'tembikar'], cerita: 'Sejak abad ke-15, Kesultanan Sulu meningkatkan perdagangan di sini. <b>Sarang burung</b> menarik pedagang China.' }] }
};
/* peta: ~ air, . tanah rata, b bukit, h hutan, I istana atau penempatan awal. laut: laluan kapal [y, x mula, x akhir].
   Zaman yang mempunyai peta sendiri bermula dengan tanah baharu dan bekalan awal. */
const NEGERI = {
  1: { tajuk: 'Bina Negeri: Srivijaya', belajar: 'Srivijaya kuat kerana menguasai laluan laut dan menghargai ilmu. Tetapi kuasa laut juga mudah terdedah kepada serangan dari laut.', zaman: [
    { t: '683', tajuk: 'Sungai Musi', had: 5, awal: [10, 4], bina: ['sawah', 'pelabuhan'], m: 'Bina satu pelabuhan dan kumpul 12 beras.', capai: s => [['Pelabuhan', s.bil('pelabuhan'), 1], ['Beras', s.beras, 12]],
      peta: ['hh..~.hh', 'h...~~.h', '..I..~..', '.....~~.', '~~....~~', '~~~~..~~', '~~~~~~~~', '~~~~~~~~'], laut: [[7.5, .3, 7.6], [6.5, .3, 7.6]],
      mula: 'Tahun 683. Dapunta Hyang Sri Jayanasa tiba di Palembang bersama pengikutnya. Sungai Musi mengalir ke laut yang sibuk. Kamu pembesar baginda. Mulakan!', akhir: 'Pelabuhan pertama sudah siap. Dalam sejarah sebenar, Palembang di Lembah Sungai Musi menjadi pusat kerajaan Srivijaya.', petua: 'Bina pelabuhan di tepi air dan sawah di tepi sungai.' },
    { t: 'Abad 8', tajuk: 'Raja dua selat', had: 9, bina: ['sawah', 'pelabuhan', 'wihara'], m: 'Miliki tiga pelabuhan dan bina sebuah pusat pengajian.', capai: s => [['Pelabuhan', s.bil('pelabuhan'), 3], ['Pusat pengajian', s.bil('wihara'), 1]],
      mula: 'Kapal dari timur dan barat melalui Selat Melaka dan Selat Sunda. Kuasai pelabuhannya. Sami dari jauh juga datang untuk belajar.', akhir: 'Srivijaya kini masyhur. Dalam sejarah sebenar, kerajaan ini menjadi kuasa perdagangan utama dan pusat pengajian agama Buddha.', petua: 'Tambah pelabuhan dahulu. Hasilnya membiayai pusat pengajian.' },
    { t: '1025', tajuk: 'Layar dari selatan India', had: 7, bina: ['sawah', 'pelabuhan', 'kota'], m: 'Kumpul 12 pertahanan sebelum tentera Chola tiba.', capai: s => [['Pertahanan', s.tahan, 12]], musuh: 1,
      mula: 'Berita buruk! Armada Chola sedang belayar ke sini. Bersedialah.', akhir: 'Dalam permainan ini, kota kamu bertahan. Dalam sejarah sebenar, serangan tentera Chola pada tahun 1025 menyebabkan Srivijaya menjadi lemah.', petua: 'Setiap kota memberikan 3 pertahanan dan memerlukan 2 beras.' }] },
  2: { tajuk: 'Bina Negeri: Angkor', belajar: 'Air yang disimpan dengan bijak menghasilkan beras yang banyak. Beras yang banyak membolehkan sebuah kerajaan membina kota, candi dan kuasa.', zaman: [
    { t: 'Mula', tajuk: 'Di tepi Tonle Sap', had: 5, awal: [10, 4], bina: ['sawah', 'pelabuhan'], m: 'Bina satu pelabuhan dan kumpul 14 beras.', capai: s => [['Pelabuhan', s.bil('pelabuhan'), 1], ['Beras', s.beras, 14]],
      peta: ['h..bb..h', '.......h', '~~..I...', '~~~.....', '~~~~....', '~~~~~...', '~~~~~~~~', '~~~~~~~~'], laut: [[7.5, .3, 7.6], [6.5, .3, 7.6]],
      mula: 'Tasik besar ini bernama Tonle Sap. Hujan mengisinya, dan tanah di sekelilingnya subur. Kamu pembesar raja Angkor. Mulakan dengan memberi makan kepada rakyat!', akhir: 'Rakyat sudah mempunyai makanan. Dalam sejarah sebenar, Tonle Sap membekalkan air kepada sawah padi.', petua: 'Bina pelabuhan di tepi air. Sawah di tepi air memberikan lebih banyak beras.' },
    { t: 'Baray', tajuk: 'Laut yang digali', had: 8, bina: ['sawah', 'pelabuhan', 'baray'], m: 'Gali dua baray dan kumpul 30 beras.', capai: s => [['Baray', s.bil('baray'), 2], ['Beras', s.beras, 30]],
      mula: 'Sawah yang jauh dari tasik kekurangan air. Raja mempunyai satu idea: gali kolam yang sangat besar untuk menyimpan air hujan.', akhir: 'Air sampai ke sawah! Dalam sejarah sebenar, baray membolehkan padi dituai tiga hingga empat kali setahun.', petua: 'Letakkan baray di antara beberapa petak sawah. Setiap sawah di sebelahnya mendapat 2 beras lagi.' },
    { t: 'Abad 12', tajuk: 'Gunung batu', had: 10, bina: ['sawah', 'pelabuhan', 'baray', 'kota', 'candi'], m: 'Bina sebuah candi besar dan kumpul 3 pertahanan.', capai: s => [['Candi besar', s.bil('candi'), 1], ['Pertahanan', s.tahan, 3]],
      mula: 'Beras yang berlebihan memberi makan kepada tukang batu. Kini raja mahu membina sebuah candi yang menyentuh langit, dan sebuah kota untuk melindungi rakyat.', akhir: 'Menara batu berdiri di atas kota kamu. Dalam sejarah sebenar, Suryavarman II membina Angkor Wat pada abad ke-12.', petua: 'Candi memerlukan 16 emas dan 24 beras. Tambah pelabuhan jika emas tidak mencukupi.' }] },
  3: { tajuk: 'Bina Negeri: Funan', belajar: 'Masyarakat Funan mengawal air, membina kapal yang besar dan mendirikan candi. Setiap binaan mempunyai fungsinya, dan ketiga-tiganya menyokong kerajaan yang sama.', zaman: [
    { t: 'Delta', tajuk: 'Air masin di sawah', had: 6, awal: [14, 6], bina: ['sawah', 'pelabuhan', 'terusan'], m: 'Gali satu terusan, bina satu pelabuhan dan kumpul 14 beras.', capai: s => [['Terusan', s.bil('terusan'), 1], ['Pelabuhan', s.bil('pelabuhan'), 1], ['Beras', s.beras, 14]],
      peta: ['h....~~.', '....~~..', '...~~...', '..I~....', '...~~...', '....~~..', '..~~~~~~', '~~~~~~~~'], laut: [[7.5, .3, 7.6], [6.6, 2.3, 7.6]],
      mula: 'Sungai Mekong bercabang di tanah yang rendah ini. Tanahnya subur, tetapi air masin masuk ke sawah dan air sungai sering melimpah. Kamu pembesar raja Funan. Jinakkan air itu!', akhir: 'Air sudah menurut perintah kamu. Dalam sejarah sebenar, sistem pengairan Funan mengawal limpahan air dan mengalirkan air masin keluar dari tanah pertanian.', petua: 'Letakkan terusan di antara beberapa petak sawah. Setiap sawah di sebelahnya mendapat 2 beras lagi.' },
    { t: 'Kapal', tajuk: 'Tujuh ratus penumpang', had: 8, bina: ['sawah', 'terusan', 'limbungan'], m: 'Bina dua limbungan dan kumpul 18 emas.', capai: s => [['Limbungan', s.bil('limbungan'), 2], ['Emas', s.emas, 18]],
      mula: 'Beras sudah mencukupi. Sekarang, raja mahu kapal yang belum pernah dilihat oleh sesiapa: cukup besar untuk membawa seluruh kampung.', akhir: 'Kapal raksasa itu meluncur ke laut! Dalam sejarah sebenar, kapal besar Funan boleh memuatkan sehingga 700 orang dan 1000 tan kargo.', petua: 'Limbungan mesti di tepi air. Hasilnya 5 emas pada setiap giliran.' },
    { t: 'Candi', tajuk: 'Rumah untuk semua', had: 8, bina: ['sawah', 'terusan', 'bata'], m: 'Bina sebuah candi bata. Kumpul 36 emas dan 36 beras untuk membiayainya.', capai: s => [['Candi bata', s.bil('bata'), 1]],
      mula: 'Rakyat mahu sebuah tempat untuk beribadat, belajar dan bertemu. Tukang bata sudah menunggu arahan kamu.', akhir: 'Candi kamu berdiri di tepi sungai. Dalam sejarah sebenar, tinggalan Candi Go Cay Thi ditemukan di Oc Eo. Candi menjadi rumah ibadat, pusat pendidikan dan tempat pertemuan masyarakat.', petua: 'Candi bata memerlukan 36 emas dan 36 beras. Tambah sawah di sebelah terusan supaya beras cepat terkumpul.' }] },
  5: { tajuk: 'Bina Negeri: Melaka', belajar: 'Pelabuhan membawa kekayaan dan kota membawa pertahanan. Tetapi sejarah Melaka menunjukkan bahawa kota yang kuat pun boleh tewas apabila pemimpinnya tidak bersatu.', zaman: [
    { t: '1400', tajuk: 'Sebuah muara', had: 4, awal: [10, 4], bina: ['sawah', 'pelabuhan'], m: 'Bina satu pelabuhan dan kumpul 12 beras.', capai: s => [['Pelabuhan', s.bil('pelabuhan'), 1], ['Beras', s.beras, 12]],
      peta: ['..h..~hh', '....~~.h', '....~...', 'bb..~~..', 'b..I.~..', '.....~~.', '..~~~~~~', '~~~~~~~~'], laut: [[7.5, 0, 7.6], [6.5, 2.4, 7.6]],
      mula: 'Sekitar tahun 1400, hanya ada sebuah perkampungan nelayan di muara Sungai Bertam. Parameswara, putera dari Palembang, melihat sebuah kerajaan. Kamu pembesar baginda. Mulakan!', akhir: 'Pelabuhan pertama sudah siap. Dalam sejarah sebenar, muara Melaka terlindung daripada angin monsun, jadi kapal dapat berlabuh dengan selamat.', petua: 'Bina pelabuhan di tepi air dan sawah di tepi sungai.' },
    { t: '1414', tajuk: 'Cahaya Islam', had: 7, bina: ['sawah', 'pelabuhan', 'masjid'], m: 'Bina sebuah masjid. Tambah pelabuhan dan sawah untuk membiayainya.', capai: s => [['Masjid', s.bil('masjid'), 1]],
      mula: 'Tahun 1414. Sultan Iskandar Shah memeluk Islam, diikuti oleh para pembesar dan rakyat. Kota ini memerlukan tempat beribadat dan menuntut ilmu.', akhir: 'Masjid kamu sudah berdiri. Dalam sejarah sebenar, Islam menjadi agama rasmi pada zaman Sultan Muzaffar Shah. Madrasah, masjid dan surau menjadi tempat belajar.', petua: 'Pelabuhan memberikan emas pada setiap giliran. Bina lebih banyak pelabuhan dahulu.' },
    { t: '1511', tajuk: 'Layar di kaki langit', had: 7, bina: ['sawah', 'pelabuhan', 'kota'], m: 'Kumpul 12 pertahanan sebelum Portugis menyerang.', capai: s => [['Pertahanan', s.tahan, 12]], musuh: 1,
      mula: 'Portugis datang dengan kapal perang dan meriam. Alfonso de Albuquerque mengetuai mereka. Bukit membantu pertahanan. Bersedialah!', akhir: 'Dalam permainan ini, kota kamu bertahan. Dalam sejarah sebenar, Melaka jatuh pada 24 Ogos 1511. Pembesar berpecah dan askar upahan tidak setia. Tembok sahaja tidak cukup.', petua: 'Bina kota di atas bukit untuk mendapat pertahanan yang lebih tinggi.' }] },
  6: { tajuk: 'Bina Negeri: Johor Riau', belajar: 'Kerajaan ini kehilangan kota, tetapi bukan harapan. Pusat pemerintahan berpindah mengikut keperluan: bertahan apabila diserang, berdagang apabila selamat.', zaman: [
    { t: '1528', tajuk: 'Warisan Melaka', had: 5, awal: [14, 6], bina: ['sawah', 'pelabuhan', 'kota'], m: 'Bina satu kota, satu pelabuhan dan kumpul 12 beras.', capai: s => [['Kota', s.bil('kota'), 1], ['Pelabuhan', s.bil('pelabuhan'), 1], ['Beras', s.beras, 12]],
      peta: ['hhb.~.hb', 'h...~~.h', '.....~..', '..I..~~.', '.h....~.', 'b....~~.', '...~~~~~', 'bh.~~~~~'], laut: [[7.5, 3.4, 7.6], [6.5, 3.4, 7.6]],
      mula: 'Melaka sudah jatuh, tetapi warisnya masih ada. Sultan Alauddin Riayat Shah I mahu membuka negeri di pesisir Sungai Johor. Himpunkan rakyat dan bina kota!', akhir: 'Negeri baharu sudah bermula. Dalam sejarah sebenar, Kota Kara di Pekan Tua dibina pada tahun 1528 dan dipagari pancang kayu setinggi 12 meter.', petua: 'Kota memerlukan beras juga. Bina sawah di tepi sungai.' },
    { t: '1535', tajuk: 'Kota Kara musnah', had: 7, bina: ['sawah', 'pelabuhan', 'kota'], runtuh: 'kota', m: 'Semua kota kamu musnah. Bina semula 8 pertahanan.', capai: s => [['Pertahanan', s.tahan, 8]], musuh: 1,
      mula: 'Portugis menyerang! Kota Kara dimusnahkan. Rakyat selamat, tetapi semua kota perlu dibina semula. Adakah kamu akan menyerah?', akhir: 'Kamu bangkit semula! Dalam sejarah sebenar, sultan berundur ke Sayong Pinang. Sungainya sempit, jadi kapal perang musuh sukar melintasinya.', petua: 'Kutip emas daripada pelabuhan, kemudian bina kota di atas bukit.' },
    { t: '1540', tajuk: 'Johor Lama', had: 9, bina: ['sawah', 'pelabuhan', 'kota'], m: 'Miliki tiga pelabuhan dan kumpul 20 emas.', capai: s => [['Pelabuhan', s.bil('pelabuhan'), 3], ['Emas', s.emas, 20]],
      mula: 'Keadaan semakin selamat. Kini tiba masanya untuk berdagang semula. Carilah tepi sungai yang sesuai untuk kapal besar.', akhir: 'Pelabuhan kamu sibuk! Dalam sejarah sebenar, pusat pemerintahan dipindahkan ke Johor Lama pada tahun 1540 kerana sungainya lebar dan dalam.', petua: 'Bina pelabuhan lebih awal supaya emas terkumpul lebih cepat.' }] },
  7: { tajuk: 'Bina Negeri: Empat Takhta', belajar: 'Setiap kesultanan mempunyai kekuatan sendiri. Pahang bersahabat dengan Melaka, Perak dan Selangor kaya dengan bijih timah, dan Terengganu hidup dengan perdagangan.', zaman: [
    { t: '1470', tajuk: 'Pahang', had: 6, awal: [14, 6], bina: ['sawah', 'pelabuhan', 'kota'], m: 'Kumpul 6 pertahanan dan 10 beras.', capai: s => [['Pertahanan', s.tahan, 6], ['Beras', s.beras, 10]], musuh: 1,
      peta: ['hh...hhb', 'h.....hb', '....h...', '~~..I...', '.~~....~', '..~~~.~~', 'b...~~~~', 'bb..~~~~'], laut: [[7.5, 4.4, 7.6], [6.5, 4.4, 7.6]],
      mula: 'Sultan Mansur Shah menghantar puteranya, Raja Muhammad, ke Pahang. Baginda ditabalkan sebagai Sultan Muhammad Shah di Pekan. Siam pula menjadi ancaman. Lindungi negeri ini!', akhir: 'Pahang selamat. Dalam sejarah sebenar, Siam menyerang pada zaman Sultan Abdul Jamil Shah, dan Pahang bertahan dengan bantuan Melaka.', petua: 'Dua buah kota sudah mencukupi. Jangan lupa sawah.' },
    { t: '1528', tajuk: 'Perak', had: 7, awal: [8, 6], bina: ['sawah', 'pelabuhan', 'lombong'], m: 'Bina dua lombong timah dan kumpul 12 emas.', capai: s => [['Lombong', s.bil('lombong'), 2], ['Emas', s.emas, 12]],
      peta: ['bbhh..bb', 'b.....hb', '..I.....', '~~~~....', '...~~...', 'h...~~~~', 'hb......', 'bbb...hh'], laut: [[3.5, .3, 3.6], [5.5, 4.4, 7.6]],
      mula: 'Raja Muzaffar tiba dari Kampar dan bersemayam di Tanah Abang, di tepi Sungai Perak. Bukit di sini menyimpan bijih timah.', akhir: 'Timah membawa kekayaan. Dalam sejarah sebenar, perlombongan bijih timah ialah kegiatan utama di Perak, dan bongkah timah dijadikan mata wang bidor.', petua: 'Lombong mesti dibina di atas bukit dan memberikan 4 emas setiap giliran.' },
    { t: '1708', tajuk: 'Terengganu', had: 7, awal: [8, 4], bina: ['sawah', 'pelabuhan', 'lada'], m: 'Bina dua kebun lada hitam dan dua pelabuhan.', capai: s => [['Kebun lada', s.bil('lada'), 2], ['Pelabuhan', s.bil('pelabuhan'), 2]],
      peta: ['bh...~~~', 'h....~~~', '..I..~~~', '....~~~~', '~~~~~~~~', '....~~~~', 'h....~~~', 'bhh..~~~'], laut: [[4.5, .3, 7.6], [3.5, 4.4, 7.6]],
      mula: 'Tun Zainal Abidin ditabalkan di Tanjung Baru, Kuala Berang, dengan bantuan Raja Patani. Laut terbentang di hadapan. Jadikan negeri ini tumpuan pedagang!', akhir: 'Pedagang mula berdatangan. Dalam sejarah sebenar, lada hitam diusahakan pada abad ke-18, dan Kuala Terengganu menjadi pelabuhan entrepot.', petua: 'Bina satu pelabuhan dahulu, kemudian guna hasilnya untuk kebun lada.' },
    { t: '1766', tajuk: 'Selangor', had: 7, awal: [10, 4], bina: ['sawah', 'pelabuhan', 'lombong'], m: 'Bina satu lombong, satu pelabuhan dan kumpul 20 beras.', capai: s => [['Lombong', s.bil('lombong'), 1], ['Pelabuhan', s.bil('pelabuhan'), 1], ['Beras', s.beras, 20]],
      peta: ['~~~...hb', '~~~....b', '~~...I..', '~~~~~~..', '~~...~~~', '~~~....h', '~~~..h.b', '~~~~..bb'], laut: [[3.5, .3, 5.6], [1.5, .3, 2.6]],
      mula: 'Raja Lumu menghadap Sultan Perak dan ditabalkan sebagai Sultan Salehuddin Shah. Negeri baharu ini memerlukan makanan, perdagangan dan hasil bumi.', akhir: 'Takhta keempat sudah teguh. Dalam sejarah sebenar, Selangor melombong bijih timah, menanam padi, dan menjual lebihannya.', petua: 'Bina sawah di tepi sungai untuk mendapat lebih banyak beras.' }] },
  8: { tajuk: 'Bina Negeri: Kedah', belajar: 'Kedudukan pelabuhan membawa kekayaan, pertahanan melindungi rakyat, dan ibu negeri melambangkan kerajaan yang teguh.', zaman: [
    { t: '630', tajuk: 'Raja yang datang dari laut', had: 4, awal: [10, 4], bina: ['sawah', 'pelabuhan'], m: 'Bina satu pelabuhan dan kumpul 12 beras.', capai: s => [['Pelabuhan', s.bil('pelabuhan'), 1], ['Beras', s.beras, 12]],
      peta: ['bbh..hhb', 'bh....h.', 'h...~~~~', '...~~...', '..I~....', '~~~~....', '~~~...h.', '~~~..hhb'], laut: [[6.5, .1, 2.6], [5.6, .1, 2.6]],
      mula: 'Sekitar tahun 630 M, Maharaja Derbar Raja tiba dari Parsi di Kuala Sungai Merbok. Baginda membina pusat kerajaan di Sungai Mas. Kini kamu pembesar baginda. Bantu negeri ini bermula!', akhir: 'Pelabuhan kamu sudah hidup. Dalam sejarah sebenar, kedudukan Kuala Sungai Merbok yang menghala ke Selat Melaka menarik kedatangan pedagang.', petua: 'Tanpa pelabuhan dan bekalan makanan, negeri sukar berkembang. Cuba bina di tepi sungai.' },
    { t: '1282', tajuk: 'Ancaman dari luar', had: 5, bina: ['sawah', 'pelabuhan', 'kota'], m: 'Kumpul 8 pertahanan sebelum ancaman tiba.', capai: s => [['Pertahanan', s.tahan, 8]], musuh: 1,
      mula: 'Ratusan tahun berlalu. Siam dan Acheh mengancam Kedah. Bukit memberikan kedudukan yang baik untuk sebuah kota. Di manakah kamu akan bertahan?', akhir: 'Kota kamu cukup kuat. Dalam sejarah sebenar, Tunku Ahmad membuka Kota Siputih pada tahun 1282 untuk menghadapi ancaman Siam dan Acheh.', petua: 'Musuh sudah kelihatan! Kota di atas bukit memberikan pertahanan yang lebih tinggi.' },
    { t: '1735', tajuk: 'Ibu negeri baharu', had: 7, bina: ['sawah', 'pelabuhan', 'kota', 'balai'], m: 'Bina Balai Besar. Tambah pelabuhan dan sawah untuk membiayainya.', capai: s => [['Balai Besar', s.bil('balai'), 1]],
      mula: 'Sultan Muhammad Jiwa Zainal Adilin Mu\'adzam Shah II mahu membina ibu negeri baharu. Sebuah Balai Besar diperlukan sebagai lambangnya.', akhir: 'Balai Besar sudah berdiri! Dalam sejarah sebenar, Balai Besar dibina pada tahun 1735 ketika Alor Setar diisytiharkan sebagai ibu negeri.', petua: 'Perbendaharaan belum mencukupi. Pelabuhan memberikan emas pada setiap giliran.' }] },
  9: { tajuk: 'Bina Negeri: Luak', belajar: 'Negeri Sembilan dibina dari bawah. Perut membentuk Suku, Suku membentuk Luak, dan Undang memilih Yamtuan Besar. Setiap peringkat bergantung pada permuafakatan.', zaman: [
    { t: 'Perut', tajuk: 'Rumah ibu yang pertama', had: 6, awal: [14, 6], bina: ['sawah', 'pelabuhan', 'pusaka'], m: 'Bina satu rumah pusaka dan satu pelabuhan, kemudian kumpul 10 beras.', capai: s => [['Rumah pusaka', s.bil('pusaka'), 1], ['Pelabuhan', s.bil('pelabuhan'), 1], ['Beras', s.beras, 10]],
      peta: ['bbh..hhb', 'b.....hb', '...I....', '~~......', '.~~~....', '...~~~~.', 'h....~~~', 'bh..h.~~'], laut: [[5.5, 3.3, 6.6], [6.5, 5.3, 7.6]],
      mula: 'Perantau Minangkabau tiba di lembah ini dengan Adat Perpatih dalam ingatan mereka. Mulakan dengan unit yang terkecil, iaitu Perut. Bina sebuah rumah pusaka untuk seorang ibu dan keluarganya.', akhir: 'Perut yang pertama sudah menetap. Dalam Adat Perpatih, rumah dan tanah pusaka diwarisi oleh anak perempuan supaya wanita tidak terabai.', petua: 'Pelabuhan memberikan emas pada setiap giliran. Sawah di tepi sungai memberikan lebih banyak beras.' },
    { t: 'Suku', tajuk: 'Keluarga bertambah', had: 8, bina: ['sawah', 'pelabuhan', 'pusaka'], m: 'Miliki tiga rumah pusaka dan kumpul 12 beras.', capai: s => [['Rumah pusaka', s.bil('pusaka'), 3], ['Beras', s.beras, 12]],
      mula: 'Anak-anak sudah dewasa. Mereka berkahwin dengan orang dari suku lain, dan orang semenda mengerjakan sawah isteri mereka. Beberapa Perut kini membentuk sebuah Suku.', akhir: 'Suku kamu sudah besar. Buapak mengetuai setiap Perut, dan mereka melantik seorang Lembaga untuk mengetuai Suku.', petua: 'Bina sawah dahulu, kemudian rumah pusaka. Setiap rumah memerlukan beras.' },
    { t: 'Luak', tajuk: 'Balai untuk semua', had: 9, bina: ['sawah', 'pelabuhan', 'pusaka', 'mesyuarat'], m: 'Bina satu balai adat sebagai tempat bermuafakat.', capai: s => [['Balai adat', s.bil('mesyuarat'), 1]],
      mula: 'Beberapa Suku kini mendiami satu Luak. Lembaga mahu memilih seorang Undang. Mereka memerlukan sebuah balai yang cukup besar untuk mendengar semua suara.', akhir: 'Balai kamu sudah siap. Dalam sejarah sebenar, Lembaga memilih Undang, dan Undang Yang Empat memilih Yamtuan Besar. Tanpa Ibu Soko, tiada pelantikan yang boleh dibuat.', petua: 'Balai adat memerlukan 14 emas dan 12 beras. Tambah pelabuhan supaya emas cepat terkumpul.' }] },
  10: { tajuk: 'Bina Negeri: Sarawak', belajar: 'Muara sungai membawa pedagang, besi membawa kemajuan, dan rumah panjang menyatukan penduduk pedalaman. Setiap kawasan mempunyai cara hidupnya sendiri.', zaman: [
    { t: 'Abad 7', tajuk: 'Muara Santubong', had: 4, awal: [10, 4], bina: ['sawah', 'pelabuhan'], m: 'Bina satu pelabuhan dan kumpul 12 beras.', capai: s => [['Pelabuhan', s.bil('pelabuhan'), 1], ['Beras', s.beras, 12]],
      peta: ['~~~~~~~~', '~~b~~~~~', '.bb.~~..', '.b..~..h', '....~I..', '.h..~~..', '..h..~.h', 'hh...~~.'], laut: [[.5, .3, 7.6], [1.5, 3.4, 7.6]],
      mula: 'Abad ketujuh. Sebuah gunung berdiri di tepi laut, dan sungai mengalir di kakinya. Datu Merpati melihat tempat yang sesuai untuk sebuah kerajaan. Kamu pembesarnya. Mulakan!', akhir: 'Kapal pertama sudah berlabuh. Dalam sejarah sebenar, Santubong menjadi pusat perdagangan utama di Sarawak pada abad ketujuh.', petua: 'Bina pelabuhan di tepi air dan sawah di tepi sungai.' },
    { t: 'Abad 13', tajuk: 'Api di Santubong', had: 7, bina: ['sawah', 'pelabuhan', 'relau'], m: 'Bina dua relau besi dan kumpul 12 emas.', capai: s => [['Relau besi', s.bil('relau'), 2], ['Emas', s.emas, 12]],
      mula: 'Enam ratus tahun berlalu. Kini, api menyala pada waktu malam. Penduduk belajar melebur bijih besi. Bantu mereka membina relau!', akhir: 'Relau kamu menyala! Dalam sejarah sebenar, industri peleburan bijih besi muncul di Santubong pada abad ke-13.', petua: 'Relau memerlukan emas dan beras. Tambah pelabuhan dahulu jika perbendaharaan kosong.' },
    { t: 'Hulu', tajuk: 'Rumah panjang', had: 7, awal: [22, 6], bina: ['sawah', 'kota', 'panjang'], m: 'Bina satu rumah panjang dan kumpul 3 pertahanan.', capai: s => [['Rumah panjang', s.bil('panjang'), 1], ['Pertahanan', s.tahan, 3]],
      peta: ['bbh..hbb', 'bh....hb', 'h..I...h', '.....~~~', '~~~~~~..', '...~....', 'h......h', 'bbh..hbb'], laut: [[4.5, .3, 5.6], [3.5, 5.4, 7.6]],
      mula: 'Kita mudik ke pedalaman. Tiada pelabuhan di sini, jadi emas kamu terhad. Penduduk mengikut kata Tuai Rumah. Mereka mahu hidup di bawah satu bumbung yang selamat.', akhir: 'Rumah panjang kamu sudah siap. Dalam sejarah sebenar, rumah panjang dibina untuk keselamatan, pertahanan dan kerjasama. Kayu belian menjadi bahan utamanya.', petua: 'Emas tidak bertambah di hulu. Simpan 13 emas untuk rumah panjang dan kota.' }] }
};
