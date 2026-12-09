/* Data materi Pertemuan 1 (Wilayah dan Alam) untuk 5 kampung.
   Foto dibaca dari folder gambar/kelasN/<id>.jpg (boleh juga .png / .jpeg / .webp).
   Kalau fotonya belum ada, game memakai ilustrasi bawaan (scene). */
window.KAMPUNG = {
 1: {nama:'Sunda', kelas:1, prov:'Jawa Barat', acc:'#2E6B3F', puji:['Hade pisan!','Artinya: bagus sekali'], angle:null,
  items:[
   {id:'tangkuban-parahu', nama:'Gunung Tangkuban Parahu', scene:'gunung', fakta:'Gunung berapi di utara kota Bandung. Di puncaknya ada kawah besar.'},
   {id:'gede-pangrango', nama:'Gunung Gede-Pangrango', scene:'sejuk', fakta:'Dua gunung yang berdampingan di Jawa Barat.'},
   {id:'sawah-bertingkat', nama:'Sawah bertingkat', scene:'sawah', fakta:'Sawah dibuat bertingkat di lereng bukit agar tanah tidak longsor.'},
   {id:'kebun-teh', nama:'Kebun teh', scene:'teh', fakta:'Teh tumbuh di dataran tinggi yang sejuk, seperti di Puncak dan Pangalengan.'},
   {id:'sungai-citarum', nama:'Sungai Citarum', scene:'sungai', fakta:'Sungai terpanjang di Jawa Barat.'},
   {id:'waduk-jatiluhur', nama:'Waduk Jatiluhur', scene:'danau', fakta:'Waduk besar di aliran Sungai Citarum, dipakai untuk mengairi sawah dan membuat listrik.'},
   {id:'gedung-sate', nama:'Gedung Sate (Bandung)', scene:'kota', fakta:'Kantor Gubernur Jawa Barat di Bandung, ibu kota provinsi.'}
  ]},
 2: {nama:'Betawi', kelas:2, prov:'DKI Jakarta', acc:'#A8382C', puji:['Mantep bener!','Bagus banget!'], angle:0,
  items:[
   {id:'monas', nama:'Monas', scene:'kota', fakta:'Monumen Nasional di pusat Jakarta. Puncaknya berlapis emas.'},
   {id:'pesisir-jakarta', nama:'Pesisir utara Jakarta', scene:'pantai', fakta:'Jakarta berada di tepi Laut Jawa, di Teluk Jakarta.'},
   {id:'sungai-ciliwung', nama:'Sungai Ciliwung', scene:'sungai', fakta:'Mengalir dari Puncak, melewati Depok, lalu ke Jakarta.'},
   {id:'kepulauan-seribu', nama:'Kepulauan Seribu', scene:'pulau', fakta:'Pulau-pulau kecil di laut utara Jakarta, jumlahnya sekitar 110.'},
   {id:'sunda-kelapa', nama:'Pelabuhan Sunda Kelapa', scene:'pelabuhan', fakta:'Pelabuhan tua Jakarta, tempat kapal kayu bersandar.'},
   {id:'setu-babakan', nama:'Setu Babakan', scene:'danau', fakta:'Perkampungan budaya Betawi di Jakarta Selatan, ada danaunya (setu).'},
   {id:'dataran-rendah', nama:'Dataran rendah yang panas', scene:'panas', fakta:'Jakarta dataran rendah dekat laut, jadi udaranya panas.'}
  ]},
 3: {nama:'Minangkabau', kelas:3, prov:'Sumatera Barat', acc:'#8A2E3B', puji:['Rancak bana!','Artinya: bagus sekali'], angle:-45,
  items:[
   {id:'gunung-marapi', nama:'Gunung Marapi', scene:'gunung', fakta:'Gunung berapi yang masih aktif di Sumatera Barat.'},
   {id:'bukit-barisan', nama:'Bukit Barisan', scene:'sejuk', fakta:'Deretan pegunungan di sepanjang Pulau Sumatera.'},
   {id:'danau-maninjau', nama:'Danau Maninjau', scene:'danau', fakta:'Danau yang terbentuk dari kawah gunung berapi zaman dahulu.'},
   {id:'danau-singkarak', nama:'Danau Singkarak', scene:'danau', fakta:'Danau terbesar di Sumatera Barat.'},
   {id:'ngarai-sianok', nama:'Ngarai Sianok', scene:'ngarai', fakta:'Lembah dalam dengan tebing curam di dekat Bukittinggi.'},
   {id:'kelok-44', nama:'Kelok 44', scene:'gunung', fakta:'Jalan berkelok-kelok menuju Danau Maninjau.'},
   {id:'pantai-padang', nama:'Pantai Padang', scene:'pantai', fakta:'Pantai di kota Padang yang menghadap Samudra Hindia.'},
   {id:'jam-gadang', nama:'Jam Gadang', scene:'kota', fakta:'Menara jam di kota Bukittinggi.'}
  ]},
 4: {nama:'Jawa', kelas:4, prov:'Jawa Tengah & DI Yogyakarta', acc:'#7A4A1E', puji:['Apik tenan!','Artinya: bagus sekali'], angle:90,
  items:[
   {id:'gunung-merapi', nama:'Gunung Merapi', scene:'gunung', fakta:'Salah satu gunung berapi paling aktif di Indonesia.'},
   {id:'gunung-merbabu', nama:'Gunung Merbabu', scene:'sejuk', fakta:'Gunung di sebelah utara Merapi.'},
   {id:'dataran-tinggi-dieng', nama:'Dataran Tinggi Dieng', scene:'dataran', fakta:'Sekitar 2.000 meter di atas laut, udaranya sangat dingin.'},
   {id:'telaga-warna', nama:'Telaga Warna', scene:'danau', fakta:'Telaga di Dieng yang airnya tampak berwarna hijau kebiruan.'},
   {id:'sawah-jawa', nama:'Sawah yang luas', scene:'sawah', fakta:'Tanahnya subur karena abu gunung berapi.'},
   {id:'bengawan-solo', nama:'Bengawan Solo', scene:'sungai', fakta:'Sungai terpanjang di Pulau Jawa.'},
   {id:'pantai-selatan', nama:'Pantai selatan', scene:'pantai', fakta:'Menghadap Samudra Hindia, ombaknya besar.'},
   {id:'tugu-yogyakarta', nama:'Tugu Yogyakarta', scene:'kota', fakta:'Tugu penanda di tengah kota Yogyakarta.'}
  ]},
 5: {nama:'Makassar', kelas:5, prov:'Sulawesi Selatan', acc:'#1D5F7A', puji:['Luar biasa!','Jawabanmu tepat'], angle:45,
  items:[
   {id:'pantai-losari', nama:'Pantai Losari', scene:'pantai', fakta:'Pantai di Makassar, terkenal untuk melihat matahari terbenam.'},
   {id:'selat-makassar', nama:'Selat Makassar', scene:'pulau', fakta:'Selat yang memisahkan Pulau Sulawesi dan Kalimantan.'},
   {id:'latimojong', nama:'Pegunungan Latimojong', scene:'gunung', fakta:'Pegunungan tertinggi di Pulau Sulawesi.'},
   {id:'sawah-sulsel', nama:'Sawah Sulawesi Selatan', scene:'sawah', fakta:'Sulawesi Selatan termasuk penghasil beras terbesar di Indonesia.'},
   {id:'pelabuhan-paotere', nama:'Pelabuhan Paotere', scene:'pelabuhan', fakta:'Pelabuhan tua tempat kapal-kapal kayu bersandar.'},
   {id:'kapal-pinisi', nama:'Kapal pinisi', scene:'pelabuhan', fakta:'Kapal layar buatan pelaut Sulawesi Selatan, diakui UNESCO.'},
   {id:'benteng-rotterdam', nama:'Benteng Rotterdam', scene:'kota', fakta:'Benteng peninggalan Kerajaan Gowa di kota Makassar.'}
  ]}
};

const BS = ['Benar','Salah'];
const QS = {t:'pg', q:'Menurut QS Al-Hujurat: 13, Allah menjadikan kita bersuku-suku supaya…', o:['Saling mengenal','Saling mengejek','Saling menjauh','Saling berebut'], a:0, scene:'pulau', info:'Kita belajar budaya suku lain supaya saling mengenal.'};

/* t: pg (pilihan ganda) · bs (benar/salah) · kompas · foto (pilih foto yang benar; o = id item)
   foto: id item yang fotonya ditampilkan di soal · scene: ilustrasi bila tanpa foto */
window.SOAL = {
1:[
 {t:'foto', q:'Mana foto kebun teh?', o:['kebun-teh','sungai-citarum','gedung-sate','tangkuban-parahu'], a:0, info:'Teh tumbuh di dataran tinggi yang sejuk.'},
 {t:'pg', q:'Gunung di foto ini adalah…', foto:'tangkuban-parahu', o:['Tangkuban Parahu','Merapi','Latimojong','Marapi'], a:0, info:'Gunung berapi di utara kota Bandung.'},
 {t:'bs', q:'Kota Depok termasuk Provinsi Jawa Barat.', o:BS, a:0, scene:'kompas', info:'Kita sudah berada di tanah Sunda!'},
 {t:'pg', q:'Apa ibu kota Provinsi Jawa Barat?', foto:'gedung-sate', o:['Bandung','Semarang','Padang','Makassar'], a:0},
 {t:'pg', q:'“Wilujeng enjing” artinya…', o:['Selamat pagi','Terima kasih','Apa kabar','Selamat tidur'], a:0, scene:'sejuk'},
 {t:'bs', q:'Udara di dataran tinggi Jawa Barat terasa panas sekali.', foto:'gede-pangrango', o:BS, a:1, info:'Udaranya sejuk karena dataran tinggi.'},
 {t:'pg', q:'Sungai terpanjang di Jawa Barat adalah…', foto:'sungai-citarum', o:['Citarum','Bengawan Solo','Musi','Mahakam'], a:0},
 {t:'foto', q:'Mana foto sawah bertingkat?', o:['sawah-bertingkat','waduk-jatiluhur','kebun-teh','gedung-sate'], a:0},
 {t:'pg', q:'Sawah dibuat bertingkat di lereng bukit supaya…', foto:'sawah-bertingkat', o:['Tanah tidak longsor','Bisa jadi kolam','Dekat dengan laut','Jadi tempat bermain'], a:0},
 {t:'pg', q:'Suku yang tinggal di Jawa Barat adalah suku…', o:['Sunda','Betawi','Minangkabau','Makassar'], a:0, scene:'teh'},
 QS],
2:[
 {t:'foto', q:'Mana foto Monas?', o:['monas','sungai-ciliwung','kepulauan-seribu','setu-babakan'], a:0, info:'Monumen Nasional di pusat Jakarta.'},
 {t:'pg', q:'Jakarta berada di tepi…', foto:'pesisir-jakarta', o:['Laut','Gunung tinggi','Danau','Gurun'], a:0, info:'Jakarta ada di pesisir utara Pulau Jawa.'},
 {t:'kompas', q:'Dari Depok, Jakarta ada di arah mana?', o:['Utara','Selatan','Timur','Barat'], a:0},
 {t:'bs', q:'Dari Depok ke Jakarta harus naik pesawat.', o:BS, a:1, scene:'kompas', info:'Cukup naik kereta atau mobil. Jakarta tetangga dekat Depok!'},
 {t:'bs', q:'Sungai Ciliwung mengalir melewati Depok, lalu ke Jakarta.', foto:'sungai-ciliwung', o:BS, a:0},
 {t:'foto', q:'Mana foto pulau-pulau kecil seperti Kepulauan Seribu?', o:['kepulauan-seribu','monas','dataran-rendah','setu-babakan'], a:0},
 {t:'bs', q:'Udara Jakarta sejuk seperti di pegunungan.', foto:'dataran-rendah', o:BS, a:1, info:'Jakarta dataran rendah, jadi udaranya panas.'},
 {t:'pg', q:'Dalam bahasa Betawi, “Babe” artinya…', o:['Bapak','Ibu','Kakak','Adik'], a:0, scene:'kota', info:'“Nyak” artinya ibu, “Babe” artinya bapak.'},
 {t:'pg', q:'Perkampungan budaya Betawi yang ada danaunya bernama…', foto:'setu-babakan', o:['Setu Babakan','Kepulauan Seribu','Sunda Kelapa','Monas'], a:0},
 {t:'pg', q:'Suku asli Jakarta adalah suku…', o:['Betawi','Sunda','Jawa','Minangkabau'], a:0, scene:'sungai'},
 QS],
3:[
 {t:'foto', q:'Mana foto Ngarai Sianok?', o:['ngarai-sianok','pantai-padang','jam-gadang','danau-singkarak'], a:0},
 {t:'pg', q:'Apa ibu kota Provinsi Sumatera Barat?', foto:'pantai-padang', o:['Padang','Bandung','Semarang','Makassar'], a:0},
 {t:'kompas', q:'Dari Depok, Sumatera Barat ada di arah mana?', o:['Barat laut','Timur','Selatan','Timur laut'], a:0, info:'Menyeberangi Selat Sunda ke Pulau Sumatera.'},
 {t:'pg', q:'Danau di foto ini terbentuk dari kawah gunung berapi. Namanya…', foto:'danau-maninjau', o:['Maninjau','Toba','Sentani','Poso'], a:0},
 {t:'pg', q:'Danau terbesar di Sumatera Barat adalah…', foto:'danau-singkarak', o:['Singkarak','Maninjau','Toba','Telaga Warna'], a:0},
 {t:'pg', q:'Gunung berapi yang masih aktif di Sumatera Barat adalah…', foto:'gunung-marapi', o:['Marapi','Merbabu','Latimojong','Tangkuban Parahu'], a:0},
 {t:'foto', q:'Mana foto Jam Gadang?', o:['jam-gadang','kelok-44','bukit-barisan','danau-maninjau'], a:0, info:'Menara jam di Bukittinggi.'},
 {t:'bs', q:'Pantai Padang menghadap Samudra Hindia.', foto:'pantai-padang', o:BS, a:0},
 {t:'pg', q:'Jalan berkelok-kelok menuju Danau Maninjau disebut…', foto:'kelok-44', o:['Kelok 44','Kelok 9','Jalur Puncak','Jalan Daendels'], a:0},
 {t:'pg', q:'“Salamaik pagi” artinya…', o:['Selamat pagi','Selamat malam','Terima kasih','Sampai jumpa'], a:0, scene:'danau'},
 QS],
4:[
 {t:'foto', q:'Mana foto dataran tinggi seperti Dieng?', o:['dataran-tinggi-dieng','pantai-selatan','tugu-yogyakarta','bengawan-solo'], a:0},
 {t:'pg', q:'Apa ibu kota Provinsi Jawa Tengah?', o:['Semarang','Bandung','Padang','Makassar'], a:0, scene:'sawah', info:'Ibu kota DI Yogyakarta adalah Yogyakarta.'},
 {t:'kompas', q:'Dari Depok, Jawa Tengah & DI Yogyakarta ada di arah mana?', o:['Timur','Barat','Utara','Barat laut'], a:0},
 {t:'pg', q:'Gunung berapi paling aktif di perbatasan Jawa Tengah dan DIY adalah…', foto:'gunung-merapi', o:['Merapi','Latimojong','Tangkuban Parahu','Singgalang'], a:0},
 {t:'pg', q:'Telaga di Dieng yang airnya hijau kebiruan bernama…', foto:'telaga-warna', o:['Telaga Warna','Danau Maninjau','Setu Babakan','Waduk Jatiluhur'], a:0},
 {t:'pg', q:'Sungai terpanjang di Pulau Jawa adalah…', foto:'bengawan-solo', o:['Bengawan Solo','Citarum','Ciliwung','Musi'], a:0},
 {t:'foto', q:'Mana foto Tugu Yogyakarta?', o:['tugu-yogyakarta','gunung-merbabu','telaga-warna','sawah-jawa'], a:0},
 {t:'bs', q:'Di Jawa Tengah tidak ada sawah.', foto:'sawah-jawa', o:BS, a:1, info:'Justru ada sawah luas karena tanahnya subur.'},
 {t:'bs', q:'Ombak di pantai selatan Jawa besar dan kuat.', foto:'pantai-selatan', o:BS, a:0, info:'Karena itu kita tidak boleh berenang sembarangan di sana.'},
 {t:'pg', q:'“Sugeng enjing” artinya…', o:['Selamat pagi','Selamat siang','Terima kasih','Permisi'], a:0, scene:'dataran'},
 QS],
5:[
 {t:'foto', q:'Mana foto kapal pinisi?', o:['kapal-pinisi','latimojong','sawah-sulsel','benteng-rotterdam'], a:0, info:'Kapal layar buatan pelaut Sulawesi Selatan.'},
 {t:'pg', q:'Apa ibu kota Provinsi Sulawesi Selatan?', foto:'pantai-losari', o:['Makassar','Padang','Semarang','Bandung'], a:0},
 {t:'kompas', q:'Dari Depok, Sulawesi Selatan ada di arah mana?', o:['Timur laut','Barat laut','Selatan','Barat'], a:0, info:'Menyeberangi Laut Jawa ke Pulau Sulawesi.'},
 {t:'pg', q:'Selat yang memisahkan Sulawesi dan Kalimantan adalah…', foto:'selat-makassar', o:['Selat Makassar','Selat Sunda','Selat Malaka','Selat Bali'], a:0},
 {t:'pg', q:'Pegunungan tertinggi di Pulau Sulawesi adalah…', foto:'latimojong', o:['Latimojong','Bukit Barisan','Dieng','Merbabu'], a:0},
 {t:'foto', q:'Mana foto Benteng Rotterdam?', o:['benteng-rotterdam','pantai-losari','pelabuhan-paotere','sawah-sulsel'], a:0, info:'Peninggalan Kerajaan Gowa di Makassar.'},
 {t:'pg', q:'Pelabuhan tua tempat kapal kayu bersandar di Makassar bernama…', foto:'pelabuhan-paotere', o:['Paotere','Sunda Kelapa','Tanjung Priok','Tanjung Perak'], a:0},
 {t:'pg', q:'“Tabe’” artinya…', o:['Permisi','Terima kasih','Selamat tinggal','Selamat pagi'], a:0, scene:'pantai'},
 {t:'bs', q:'Sulawesi Selatan termasuk penghasil beras terbesar di Indonesia.', foto:'sawah-sulsel', o:BS, a:0},
 {t:'bs', q:'Depok punya pelabuhan besar seperti Makassar.', o:BS, a:1, scene:'pelabuhan', info:'Depok tidak berada di tepi laut.'},
 QS]
};
