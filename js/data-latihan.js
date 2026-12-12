/* Data latihan: flashcard dan bank soal kuis per bab dan tingkat.
   Bagian dari Modul Interaktif Matn Al-Ajrumiyyah. Dimuat sebelum js/app.js
   (lihat urutan <script> di ajrumiyyah-pro.html); konstanta di sini dipakai di sana. */
const FLASHCARD_DATA = [
  { q:'Apa definisi Kalām?', a:'Lafaz tersusun (murakkab), memberi pemahaman sempurna (mufīd), dan disengaja dengan kaidah Arab (bil-wadh\'i).' },
  { q:'Berapa pembagian Kalām?', a:'Tiga: Isim, Fi\'il, dan Harf.' },
  { q:'Sebutkan tanda-tanda Isim!', a:'Khafadh/Jar, Tanwin, kemasukan Alif-Lam, dan kemasukan huruf jar/qasam.' },
  { q:'Sebutkan tanda-tanda Fi\'il!', a:'Kemasukan Qad, Sin, Saufa, dan Ta\' Ta\'nits Sakinah.' },
  { q:'Apa definisi I\'rab?', a:'Perubahan akhir kata karena perbedaan amil yang masuk padanya, baik lafzhi maupun taqdiri.' },
  { q:'Berapa pembagian I\'rab?', a:'Empat: Rafa\', Nashab, Khafadh, dan Jazam.' },
  { q:'Berapa tanda Rafa\'? Sebutkan!', a:'4 tanda: Dhammah, Wawu, Alif, Nun.' },
  { q:'Berapa tanda Nashab? Sebutkan!', a:'5 tanda: Fathah, Alif, Kasrah, Ya\', dan membuang Nun.' },
  { q:'Berapa tanda Khafadh? Sebutkan!', a:'3 tanda: Kasrah, Ya\', Fathah.' },
  { q:'Berapa tanda Jazam? Sebutkan!', a:'2 tanda: Sukun dan Membuang (huruf \'illat atau Nun).' },
  { q:'Apakah isim bisa di-jazam?', a:'Tidak. Isim tidak pernah menerima jazam.' },
  { q:'Apakah fi\'il bisa di-jar?', a:'Tidak. Fi\'il tidak pernah menerima jar/khafadh.' },
  { q:'Sebutkan 4 jenis kata yang di-i\'rab dengan HURUF!', a:'Tatsniyah, Jama\' Mudzakkar Salim, Asma\'ul Khamsah, Af\'alul Khamsah.' },
  { q:'Apa definisi Fa\'il?', a:'Isim marfu\' yang fi\'ilnya disebutkan sebelumnya (subjek pelaku).' },
  { q:'Apa definisi Na\'ib Fa\'il?', a:'Isim marfu\' yang tidak disebutkan bersamanya fa\'ilnya (subjek pasif).' },
  { q:'Kaidah Kana wa Akhawatuha?', a:'Merafa\'kan isim (mubtada\') dan menashabkan khabar.' },
  { q:'Kaidah Inna wa Akhawatuha?', a:'Menashabkan isim (mubtada\') dan merafa\'kan khabar.' },
  { q:'Kaidah Zhanna wa Akhawatuha?', a:'Menashabkan mubtada\' dan khabar sebagai dua maf\'ul.' },
  { q:'Apa definisi Na\'at?', a:'Kata sifat yang mengikuti man\'ut pada i\'rab, ma\'rifat, dan nakirahnya.' },
  { q:'Apa definisi Badal?', a:'Kata pengganti yang mengikuti mubdal minhu pada seluruh i\'rabnya.' },
  { q:'Sebutkan 4 jenis Badal!', a:'Badal Syai\' min Syai\', Ba\'dh min Kull, Isytimal, dan Ghalath.' },
  { q:'Berapa jumlah isim manshub?', a:'15 jenis.' },
  { q:'Apa definisi Hal?', a:'Isim manshub penjelas keadaan yang samar. Selalu nakirah.' },
  { q:'Apa definisi Tamyiz?', a:'Isim manshub penjelas dzat yang samar. Selalu nakirah.' },
  { q:'Berapa huruf istitsna? Sebutkan!', a:'8 huruf: Illa, Ghairu, Siwa, Suwa, Sawaa, Khala, \'Ada, Hasha.' },
  { q:'Apa kaidah Laa Nafi lil-Jins?', a:'Menashabkan isim nakirah tanpa tanwin jika langsung bertemu dan tidak diulang.' },
  { q:'Berapa jenis Munada?', a:'5: Mufrad \'Alam, Nakirah Maqshudah, Nakirah Ghair Maqshudah, Mudhaf, Syabih bil-Mudhaf.' },
  { q:'Apa definisi Maf\'ul min Ajlih?', a:'Isim manshub penjelas sebab terjadinya perbuatan.' },
  { q:'Apa definisi Maf\'ul Ma\'ah?', a:'Isim manshub penjelas kebersamaan setelah Wawu Ma\'iyyah.' },
  { q:'Berapa jumlah Amil Nawasib?', a:'10 amil (An, Lan, Idzan, Kai, Lam Kai, Lam Juhud, Hatta, Jawab bil-Fa\', Wawu, Au).' },
  { q:'Berapa jumlah Amil Jawazim?', a:'18 amil (Lam, Lamma, Alam, Alamma, Lam Amr, Laa Nahyi, In, Maa, Man, Mahma, dll).' },
  { q:'Apa hukum fi\'il Madhi?', a:'Mabni fathah selamanya.' },
  { q:'Apa hukum fi\'il Amr?', a:'Majzum (mabni sukun) selamanya.' },
  { q:'Sebutkan Asma\'ul Khamsah!', a:'Abūka, Akhūka, Hamūka, Fūka, Dzū Māl.' },
  { q:'Apa itu Isim Ghairu Munsharif?', a:'Isim yang tidak menerima tanwin; di-jar dengan fathah.' },
  { q:'Apa definisi Mubtada\'?', a:'Isim marfu\' yang terbebas dari amil lafzhi.' },
  { q:'Apa definisi Khabar?', a:'Isim marfu\' yang disandarkan kepada mubtada\'.' },
  { q:'Berapa jumlah Maf\'ul Bih Dhamir Muttashil?', a:'12 dhamir (seperti ضَرَبَنِي، ضَرَبَكَ، ضَرَبَهُ...).' },
  { q:'Apa definisi Mashdar?', a:'Isim manshub yang menempati tempat ketiga dalam tashrif fi\'il.' },
  { q:'Sebutkan contoh Zharaf Zaman!', a:'الْيَوْمَ، اللَّيْلَةَ، غَدًا، صَبَاحًا، مَسَاءً، أَبَدًا.' }
];

const FLASHCARD_LEVELS = [
  {id:1, name:'Dasar', description:'Mengenali istilah dan definisi pokok.'},
  {id:2, name:'Pengenalan', description:'Mengenali tanda dan kelompok kaidah.'},
  {id:3, name:'Pemahaman', description:'Memahami istilah dan hubungan antarunsur nahwu.'},
  {id:4, name:'Tantangan', description:'Menerapkan dan menganalisis kaidah yang lebih khusus.'}
];
// Setiap kartu berada pada satu tingkat tetap; indeks pada daftar ini berbasis nol.
const FLASHCARD_LEVEL_MAP = [1,1,1,1,1,1,2,2,2,2,1,1,2,1,2,2,2,2,3,3,3,3,3,3,4,4,4,4,4,4,4,1,2,3,3,3,3,4,4,4];
FLASHCARD_DATA.forEach((card, index) => { card.level = FLASHCARD_LEVEL_MAP[index] || 1; });
const uniqueFlashcardPrompts = new Set(FLASHCARD_DATA.map(card => card.q.normalize('NFKC').toLocaleLowerCase('id-ID').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()));
if (uniqueFlashcardPrompts.size !== FLASHCARD_DATA.length) console.warn('Ada pertanyaan flashcard yang berulang.');

const QUIZ_BASE = [
  { q:'Menurut ahli nahwu, Kalām didefinisikan sebagai...', opts:['Setiap ucapan manusia, baik yang bermakna maupun yang tidak','Lafaz tersusun, memberi pemahaman sempurna, disengaja dalam bahasa Arab','Kumpulan kata panjang yang ditulis dengan huruf-huruf Arab','Satu kata yang menunjukkan makna tanpa terikat dengan waktu'], a:1, ex:'Kalām = lafaz murakkab mufīd bil-wadh\'i.', bab:'bab-02' },
  { q:'Kalām tersusun dari berapa pembagian kata?', opts:['Dua: Isim dan Fi\'il','Tiga: Isim, Fi\'il, Harf','Empat: Isim, Fi\'il, Harf, Dhamir','Lima: termasuk Zharf dan Dhamir'], a:1, ex:'Tiga: Isim, Fi\'il, dan Harf.', bab:'bab-02' },
  { q:'BUKAN tanda pengenal Isim adalah...', opts:['Tanwin','Kemasukan huruf jar','Kemasukan AL','Kemasukan qad'], a:3, ex:'Qad adalah tanda Fi\'il.', bab:'bab-02' },
  { q:'I\'rab secara istilah adalah...', opts:['Perubahan awal kata','Perubahan akhir kata karena amil','Penambahan harakat','Penulisan Arab'], a:1, ex:'Perubahan akhir kata karena perbedaan amil.', bab:'bab-03' },
  { q:'Isim TIDAK menerima i\'rab...', opts:['Rafa\'','Nashab','Khafadh','Jazam'], a:3, ex:'Isim tidak pernah di-jazam.', bab:'bab-03' },
  { q:'Fi\'il Mudhari\' TIDAK menerima i\'rab...', opts:['Rafa\'','Nashab','Jazam','Khafadh/Jar'], a:3, ex:'Fi\'il tidak pernah di-jar.', bab:'bab-03' },
  { q:'Berapa tanda Rafa\'?', opts:['3: Dhammah, Wawu, Alif','4: Dhammah, Wawu, Alif, Nun','5: Dhammah, Wawu, Alif, Nun, Ya\'','2: Dhammah dan Wawu'], a:1, ex:'4 tanda: Dhammah, Wawu, Alif, Nun.', bab:'bab-04' },
  { q:'Berapa tanda Nashab?', opts:['3','4','5','6'], a:2, ex:'5 tanda: Fathah, Alif, Kasrah, Ya\', Buang Nun.', bab:'bab-04' },
  { q:'Berapa tanda Khafadh?', opts:['2','3','4','5'], a:1, ex:'3 tanda: Kasrah, Ya\', Fathah.', bab:'bab-04' },
  { q:'Berapa tanda Jazam?', opts:['1','2','3','4'], a:1, ex:'2 tanda: Sukun dan Membuang.', bab:'bab-04' },
  { q:'Kelompok di-i\'rab dengan HURUF ada berapa?', opts:['2','3','4','5'], a:2, ex:'4: Tatsniyah, Jama\' Mudzakkar Salim, Asma\'ul Khamsah, Af\'alul Khamsah.', bab:'bab-05' },
  { q:'Fi\'il Madhi hukumnya...', opts:['Majzum selamanya','Marfu\' selamanya','Mabni fathah selamanya','Mabni sukun'], a:2, ex:'Al-Madhi maftūhul ākhiri abadan.', bab:'bab-06' },
  { q:'Fi\'il Amr hukumnya...', opts:['Marfu\'','Majzum/mabni sukun selamanya','Manshub','Mabni kasrah'], a:1, ex:'Al-Amr majzūmun abadan.', bab:'bab-06' },
  { q:'Jumlah Amil Nawasib...', opts:['5','10','14','18'], a:1, ex:'10 amil nawasib.', bab:'bab-06' },
  { q:'Jumlah Amil Jawazim...', opts:['10','14','18','20'], a:2, ex:'18 amil jawazim.', bab:'bab-06' },
  { q:'Kaidah Kaana wa Akhawatuha...', opts:['Nashab isim, rafa\' khabar','Rafa\' isim, nashab khabar','Nashab keduanya','Tidak mengubah'], a:1, ex:'Kaana: rafa\' isim, nashab khabar.', bab:'bab-11' },
  { q:'Kaidah Inna wa Akhawatuha...', opts:['Rafa\' isim, nashab khabar','Nashab isim, rafa\' khabar','Jazam fi\'il','Jar isim'], a:1, ex:'Inna: nashab isim, rafa\' khabar.', bab:'bab-11' },
  { q:'Jumlah huruf istitsna...', opts:['5','6','7','8'], a:3, ex:'8: Illa, Ghairu, Siwa, Suwa, Sawaa, Khala, \'Ada, Hasha.', bab:'bab-22' }
];

QUIZ_BASE.push(
  { q:"Syarat Hal yang benar adalah...", opts:["Selalu ma'rifat","Selalu nakirah","Selalu jama'","Selalu marfu'"], a:1, ex:"Hal selalu nakirah dan datang setelah kalam sempurna.", bab:'bab-20' },
  { q:"Fa'il selalu dibaca...", opts:["Marfu'","Manshub","Majrur","Majzum"], a:0, ex:"Fa'il adalah isim marfu' yang disebut setelah fi'ilnya.", bab:'bab-08' },
  { q:"Berapa jumlah huruf 'athaf?", opts:["8","9","10","12"], a:2, ex:"10 huruf: Wawu, Fa, Tsumma, Au, Am, Imma, Bal, La, Laakin, Hatta.", bab:'bab-13' },
  { q:"Munada mufrad 'alam dihukumi...", opts:["Manshub dengan fathah dan tanwin","Mabni dhammah tanpa tanwin","Majrur dengan kasrah tanpa tanwin","Marfu' dengan dhammah dan tanwin"], a:1, ex:"Mufrad 'alam dan nakirah maqshudah mabni dhammah.", bab:'bab-24' },
  { q:"Na'at mengikuti man'ut dalam...", opts:["Hanya rafa'","I'rab, ma'rifat dan nakirah","Hanya jumlah","Tidak mengikuti apa pun"], a:1, ex:"Na'at mengikuti man'ut pada i'rab serta ma'rifat/nakirahnya.", bab:'bab-12' },
  { q:"Asma'ul Khamsah dirafa' dengan tanda...", opts:["Dhammah","Alif","Wawu","Nun"], a:2, ex:"Rafa' dengan wawu, nashab dengan alif, jar dengan ya'.", bab:'bab-05' }
);
const fifthQuizOptions = [
  'Kata tunggal tanpa makna sempurna yang diucapkan tanpa sengaja', 'Enam', 'Kemasukan huruf jazm', 'Perubahan bentuk awal kata',
  'Tidak ada, semua diterima', 'Tidak ada, semua diterima', '6', '2', '1', '5', '1', 'Mabni dhammah selamanya',
  'Mabni fathah selamanya', '12', '16', 'Rafa\' keduanya', 'Nashab keduanya', '9',
  'Selalu mudhaf', 'Mabni selamanya', '11', 'Mabni sukun', 'Hanya nashab', 'Ya\''
];
QUIZ_BASE.forEach((question, index) => question.opts.push(fifthQuizOptions[index]));
QUIZ_BASE.push({
  q:'Isim setelah huruf jar dihukumi...',
  opts:['Marfu\'', 'Manshub', 'Majrur', 'Majzum', 'Mabni'],
  a:2, ex:'Isim yang didahului huruf jar menjadi majrur, misalnya pada contoh bi-Zayd.', bab:'bab-02'
});
/* Bank soal pilihan ganda per bab dan tingkat (dasar, menengah, lanjut).
   Setiap soal: q (pertanyaan), opts (5 pilihan), a (indeks jawaban benar),
   ex (penjelasan singkat), bab (id bab), level. */
const QUIZ_BANK = [
  // Bab 01 — Muqaddimah
  { bab:'bab-01', level:'dasar', q:"Pengarang Matn Al-Ajrumiyyah dikenal dengan nama...", opts:["Ibnu Ajurrum","Ibnu Malik","Sibawaih","Ibnu Hisyam","Al-Kisa'i"], a:0, ex:"Kitab ini disusun oleh Abu 'Abdillah Muhammad bin Muhammad bin Dawud Ash-Shanhaji, yang masyhur dengan nama Ibnu Ajurrum." },
  { bab:'bab-01', level:'menengah', q:"Ibnu Ajurrum wafat pada tahun...", opts:["180 H","672 H","723 H","761 H","911 H"], a:2, ex:"Ibnu Ajurrum wafat tahun 723 H di kota Fas (Fez), Maroko." },
  { bab:'bab-01', level:'dasar', q:"Tujuan utama mempelajari ilmu Nahwu adalah...", opts:["Menghafal kosakata bahasa Arab sebanyak-banyaknya dalam waktu singkat","Menjaga lisan dari kesalahan dan memahami susunan kalimat Arab","Mempelajari cara pembagian harta waris menurut syariat Islam","Memperindah bentuk tulisan dan kaligrafi huruf-huruf Arab","Mengetahui sejarah dan silsilah bangsa Arab sebelum Islam datang"], a:1, ex:"Nahwu menjaga dari lahn (kesalahan) dan menjadi kunci memahami Al-Qur'an, Hadits, dan kitab turats." },
  { bab:'bab-01', level:'menengah', q:"Nama lengkap Ibnu Ajurrum adalah Abu 'Abdillah Muhammad bin Muhammad bin Dawud...", opts:["Al-Andalusi","Ash-Shanhaji","Al-Baghdadi","Al-Mishri","Ad-Dimasyqi"], a:1, ex:"Ia dinisbatkan kepada kabilah Shanhajah di Maghrib, maka disebut Ash-Shanhaji." },
  { bab:'bab-01', level:'lanjut', q:"Kata آجُرُّوم dalam bahasa Barbar (Shanhajah) bermakna...", opts:["Orang yang fakir dan sufi","Orang yang alim dan zuhud","Orang yang kaya dan dermawan","Orang yang pandai berdagang","Orang yang pandai bersyair"], a:0, ex:"Para pensyarah Ajrumiyyah menyebut bahwa آجُرُّوم dalam bahasa Barbar bermakna al-faqir ash-shufi." },

  // Bab 02 — Al-Kalam
  { bab:'bab-02', level:'dasar', q:"Yang BUKAN tanda Fi'il adalah...", opts:["Qad","Sin","Saufa","Ta' ta'nits sakinah","Tanwin"], a:4, ex:"Tanwin adalah tanda Isim. Tanda Fi'il: qad, sin, saufa, dan ta' ta'nits sakinah." },
  { bab:'bab-02', level:'menengah', q:"Huruf qasam (sumpah) yang disebut sebagai tanda Isim adalah...", opts:["Wawu, Ba', Ta'","Min, Ila, 'An","Lam, Kaf, Ba'","Qad, Sin, Saufa","Inna, Anna, Laita"], a:0, ex:"Isim dikenali dengan masuknya huruf qasam: wawu, ba', dan ta', seperti wallahi, billahi, tallahi." },
  { bab:'bab-02', level:'menengah', q:"Harf dikenali dengan cara...", opts:["Menerima tanwin di akhir katanya seperti isim","Menerima alif-lam di awal katanya seperti isim","Tidak sah padanya tanda Isim maupun tanda Fi'il","Dapat diawali qad, sin, atau saufa seperti fi'il","Selalu berharakat fathah di akhir setiap katanya"], a:2, ex:"Al-harfu ma la yashluhu ma'ahu dalilul ismi wa la dalilul fi'li." },
  { bab:'bab-02', level:'lanjut', q:"Lafaz زَيْدٌ قَائِمٌ termasuk kalam karena...", opts:["Terdiri dari satu kata yang sudah memiliki makna","Tersusun, memberi faedah sempurna, dan dengan bahasa Arab","Mengandung fi'il yang menunjukkan salah satu waktu","Diawali huruf jar dan diakhiri dengan tanwin","Akhir kedua katanya berharakat sukun tanpa tanwin"], a:1, ex:"Kalam harus lafzh, murakkab, mufid, dan bil-wadh'. Zaidun qa'imun memenuhi semuanya walau tanpa fi'il." },

  // Bab 03 — Al-I'rab
  { bab:'bab-03', level:'dasar', q:"Pembagian i'rab ada empat, yaitu...", opts:["Rafa', Nashab, Khafadh, Jazm","Fathah, Kasrah, Dhammah, Sukun","Isim, Fi'il, Harf, Jumlah","Mufrad, Mutsanna, Jama', Taksir","Madhi, Mudhari', Amr, Nahi"], a:0, ex:"Aqsamul i'rabi arba'ah: raf'un, nashbun, khafdhun, jazmun." },
  { bab:'bab-03', level:'menengah', q:"Perubahan akhir kata dalam i'rab bisa terjadi secara...", opts:["Lafzhan saja, selalu tampak","Taqdiran saja, selalu tersembunyi","Lafzhan atau taqdiran","Di awal kata, bukan di akhir","Di tengah kata, pada huruf kedua"], a:2, ex:"I'rab adalah perubahan akhir kata karena perbedaan amil, baik lafzhan (tampak) maupun taqdiran (dikira-kirakan)." },
  { bab:'bab-03', level:'lanjut', q:"I'rab yang sama-sama dimiliki Isim dan Fi'il adalah...", opts:["Khafadh dan Jazm","Rafa' dan Nashab","Hanya Jazm","Hanya Khafadh","Nashab dan Jazm"], a:1, ex:"Isim menerima rafa', nashab, khafadh. Fi'il menerima rafa', nashab, jazm. Yang sama: rafa' dan nashab." },
  { bab:'bab-03', level:'menengah', q:"Pada جَاءَ زَيْدٌ lalu رَأَيْتُ زَيْدًا, akhir kata زَيْد berubah karena...", opts:["Perbedaan waktu pengucapannya","Perbedaan jumlah huruf katanya","Perbedaan amil yang masuk padanya","Pilihan bebas pembicara","Perbedaan jenis kelamin pelakunya"], a:2, ex:"I'rab adalah perubahan akhir kata karena perbedaan amil. جَاءَ menjadikan زَيْدٌ fa'il (rafa'), sedangkan رَأَيْتُ menjadikannya maf'ul bih (nashab)." },
  { bab:'bab-03', level:'lanjut', q:"Pada جَاءَ الْفَتَى, dhammah pada الْفَتَى tidak tampak. I'rab seperti ini disebut...", opts:["Lafzhi (tampak)","Taqdiri (dikira-kirakan)","Mabni (tetap)","Mahalli (menempati posisi)","Tashrifi (perubahan bentuk)"], a:1, ex:"Matan menyebut perubahan akhir kata terjadi lafzhan atau taqdiran. Alif pada isim maqshur tidak bisa berharakat, maka dhammahnya dikira-kirakan." },

  // Bab 04 — Tanda I'rab
  { bab:'bab-04', level:'dasar', q:"Tanda asli i'rab rafa' adalah...", opts:["Fathah","Kasrah","Dhammah","Sukun","Wawu"], a:2, ex:"Dhammah adalah tanda asli rafa'; wawu, alif, dan nun adalah tanda pengganti." },
  { bab:'bab-04', level:'menengah', q:"Alif menjadi tanda rafa' pada...", opts:["Jama' mudzakkar salim","Isim mutsanna (tatsniyah)","Asma'ul khamsah","Jama' taksir","Fi'il mudhari'"], a:1, ex:"Alif menjadi tanda rafa' khusus pada tatsniyah, seperti jā'a az-zaidāni." },
  { bab:'bab-04', level:'menengah', q:"Kasrah menjadi tanda nashab pada...", opts:["Isim mufrad","Jama' taksir","Jama' muannats salim","Isim ghairu munsharif","Asma'ul khamsah"], a:2, ex:"Jama' muannats salim dinashab dengan kasrah, seperti ra'aitu al-muslimāti." },
  { bab:'bab-04', level:'lanjut', q:"Fathah menjadi tanda khafadh pada...", opts:["Isim mufrad munsharif yang bertanwin","Isim yang tidak menerima tanwin (ghairu munsharif)","Jama' muannats salim yang memakai alif-lam","Isim tatsniyah yang sedang diidhafahkan","Fi'il mudhari' yang didahului amil nashab"], a:1, ex:"Isim ghairu munsharif dikhafadh dengan fathah, seperti marartu bi-ahmada." },
  { bab:'bab-04', level:'lanjut', q:"Membuang (hadzf) menjadi tanda jazm pada...", opts:["Fi'il mudhari' shahih akhir yang tidak bersambung apa pun","Fi'il mudhari' mu'tal akhir dan af'alul khamsah","Fi'il madhi yang bersambung dengan dhamir rafa'","Isim mufrad dan jama' taksir yang beralif-lam","Jama' mudzakkar salim dan mutsanna yang diidhafahkan"], a:1, ex:"Fi'il mudhari' mu'tal akhir dibuang huruf illatnya (lam yad'u), af'alul khamsah dibuang nunnya (lam yaf'alū)." },

  // Bab 05 — Fashl Al-Mu'rabat
  { bab:'bab-05', level:'dasar', q:"Yang di-i'rab dengan harakat ada empat, KECUALI...", opts:["Isim mufrad","Jama' taksir","Jama' muannats salim","Fi'il mudhari' yang tidak bersambung apa pun","Isim mutsanna"], a:4, ex:"Isim mutsanna di-i'rab dengan huruf (alif dan ya')." },
  { bab:'bab-05', level:'menengah', q:"Contoh af'alul khamsah adalah...", opts:["Yaf'alāni","Fa'ala","If'al","Maf'ūlun","Fā'ilun"], a:0, ex:"Af'alul khamsah: yaf'alāni, taf'alāni, yaf'alūna, taf'alūna, taf'alīna." },
  { bab:'bab-05', level:'lanjut', q:"Asma'ul khamsah dinashab dengan tanda...", opts:["Fathah","Wawu","Alif","Ya'","Kasrah"], a:2, ex:"Asma'ul khamsah: rafa' dengan wawu, nashab dengan alif, khafadh dengan ya', seperti ra'aitu abāka." },
  { bab:'bab-05', level:'menengah', q:"Jama' muannats salim dinashab dengan tanda...", opts:["Fathah","Ya'","Alif","Kasrah","Sukun"], a:3, ex:"Jama' muannats salim dinashab dengan kasrah sebagai ganti fathah, seperti رَأَيْتُ الْمُسْلِمَاتِ." },
  { bab:'bab-05', level:'lanjut', q:"Pada لَمْ يَكْتُبُوا, fi'il يَكْتُبُوا dijazam dengan tanda...", opts:["Membuang nun","Sukun","Membuang wawu","Fathah","Kasrah"], a:0, ex:"يَكْتُبُوا termasuk af'alul khamsah; asalnya يَكْتُبُونَ, lalu nunnya dibuang karena jazam." },

  // Bab 06 — Al-Af'al
  { bab:'bab-06', level:'dasar', q:"Fi'il dibagi menjadi tiga, yaitu...", opts:["Madhi, Mudhari', Amr","Lazim, Muta'addi, Naqish","Shahih, Mu'tal, Mahmuz","Mabni, Mu'rab, Majzum","Tsulatsi, Ruba'i, Khumasi"], a:0, ex:"Al-af'alu tsalatsah: madhin, wa mudhari'un, wa amrun." },
  { bab:'bab-06', level:'menengah', q:"Huruf tambahan di awal fi'il mudhari' terkumpul dalam lafaz...", opts:["أَنَيْتُ (anaitu)","سَأَلْتُمُونِيهَا","هَوِيتُ السَّمَانَ","قَدْ سَوْفَ","لَمْ لَمَّا"], a:0, ex:"Fi'il mudhari' diawali salah satu dari huruf zawaid yang terkumpul dalam ucapan anaitu: hamzah, nun, ya', ta'." },
  { bab:'bab-06', level:'menengah', q:"Yang termasuk amil nawashib adalah...", opts:["Lam","Lan","Lamma","In","Man"], a:1, ex:"Lan termasuk nawashib (penashab fi'il mudhari'). Lam, lamma, in, man termasuk jawazim." },
  { bab:'bab-06', level:'lanjut', q:"Yang termasuk amil jawazim adalah...", opts:["An","Kai","Idzan","Mahma","Hatta"], a:3, ex:"Mahma termasuk jawazim. An, kai, idzan, hatta termasuk nawashib." },
  { bab:'bab-06', level:'lanjut', q:"Fi'il mudhari' dihukumi marfu' selama...", opts:["Diawali qad atau huruf sin","Tidak kemasukan amil nashib maupun jazim","Bersambung dengan nun taukid","Didahului lam ta'lil atau lam juhud","Berada di akhir kalimat sebagai khabar"], a:1, ex:"Al-mudhari'u marfu'un abadan hatta yadkhula 'alaihi nashibun au jazimun." },

  // Bab 07 — Marfu'at Al-Asma'
  { bab:'bab-07', level:'dasar', q:"Jumlah isim yang dibaca rafa' (marfu'at) ada...", opts:["Lima","Enam","Tujuh","Delapan","Sepuluh"], a:2, ex:"Tujuh: fa'il, naib fa'il, mubtada', khabar, isim kana, khabar inna, dan tabi' bagi yang marfu'." },
  { bab:'bab-07', level:'menengah', q:"Yang BUKAN termasuk marfu'at adalah...", opts:["Fa'il","Mubtada'","Isim kana","Isim inna","Khabar inna"], a:3, ex:"Isim inna dibaca nashab. Yang marfu' adalah khabar inna." },
  { bab:'bab-07', level:'lanjut', q:"Tabi' (pengikut) bagi isim marfu' ada empat, yaitu...", opts:["Na't, 'athf, taukid, badal","Hal, tamyiz, zharf, mashdar","Fa'il, naib fa'il, mubtada', khabar","Inna, kana, zhanna, la","Mudhaf, mudhaf ilaih, jar, majrur"], a:0, ex:"At-tawabi' arba'ah: an-na'tu, al-'athfu, at-taukidu, wal-badalu." },
  { bab:'bab-07', level:'dasar', q:"Yang termasuk marfu'at (isim yang dibaca rafa') adalah...", opts:["Mubtada'","Maf'ul bih","Hal","Tamyiz","Mudhaf ilaih"], a:0, ex:"Marfu'at ada tujuh: fa'il, naib fa'il, mubtada', khabar, isim kana, khabar inna, dan tabi' bagi yang marfu'." },
  { bab:'bab-07', level:'menengah', q:"Dalam matan, naib fa'il disebut dengan istilah...", opts:["Al-maf'ul al-muthlaq yang menguatkan fi'ilnya","Al-maf'ul fihi yang menjadi zharaf bagi perbuatan","Al-maf'ul li-ajlih yang menjelaskan sebab perbuatan","Al-maf'ul ma'ahu yang datang sesudah wawu ma'iyyah","Al-maf'ul alladzi lam yusamma fa'iluhu"], a:4, ex:"Matan menyebutnya الْمَفْعُولُ الَّذِي لَمْ يُسَمَّ فَاعِلُهُ: maf'ul yang fa'ilnya tidak disebut." },
  { bab:'bab-07', level:'lanjut', q:"Pada جَاءَ زَيْدٌ الْعَاقِلُ, kata الْعَاقِلُ termasuk marfu'at sebagai...", opts:["Tabi' (na't) bagi yang marfu'","Fa'il kedua bagi جَاءَ","Khabar bagi زَيْدٌ","Mubtada' yang diakhirkan","Isim kana yang dibuang"], a:0, ex:"الْعَاقِلُ adalah na't yang mengikuti زَيْدٌ dalam rafa'. Tabi' bagi yang marfu' termasuk tujuh marfu'at." },

  // Bab 08 — Al-Fa'il
  { bab:'bab-08', level:'dasar', q:"Pada kalimat قَامَ زَيْدٌ, kata زَيْدٌ berkedudukan sebagai...", opts:["Mubtada'","Fa'il","Maf'ul bih","Khabar","Hal"], a:1, ex:"Zaidun adalah fa'il: isim marfu' yang disebut setelah fi'ilnya." },
  { bab:'bab-08', level:'menengah', q:"Fa'il terbagi menjadi dua, yaitu...", opts:["Zhahir dan mudhmar","Mufrad dan jama'","Ma'rifah dan nakirah","Mabni dan mu'rab","Lafzhi dan ma'nawi"], a:0, ex:"Fa'il ada yang zhahir (tampak) seperti qama zaidun, dan mudhmar (dhamir) seperti dharabtu." },
  { bab:'bab-08', level:'lanjut', q:"Pada lafaz ضَرَبْتُ, fa'ilnya adalah...", opts:["Ta' dhamir (tu)","Dharaba","Tidak ada fa'il","Dhamir tersembunyi huwa","Ba'"], a:0, ex:"Ta' pada dharabtu adalah dhamir muttashil yang menjadi fa'il, mabni dhammah dalam posisi rafa'." },
  { bab:'bab-08', level:'menengah', q:"Pada قَامَ الزَّيْدَانِ, fa'il dirafa' dengan tanda...", opts:["Dhammah","Wawu","Alif","Nun","Ya'"], a:2, ex:"الزَّيْدَانِ adalah isim mutsanna, dan mutsanna dirafa' dengan alif." },
  { bab:'bab-08', level:'lanjut', q:"Fa'il berupa dhamir untuk orang pertama tunggal (saya) terdapat pada...", opts:["ضَرَبْنَا","ضَرَبْتَ","ضَرَبَتْ","ضَرَبُوا","ضَرَبْتُ"], a:4, ex:"Ta' berharakat dhammah pada ضَرَبْتُ adalah dhamir mutakallim wahdah sebagai fa'il. ضَرَبْنَا untuk kami, ضَرَبْتَ untuk kamu (laki-laki)." },

  // Bab 09 — Na'ib Al-Fa'il
  { bab:'bab-09', level:'dasar', q:"Naib fa'il adalah...", opts:["Isim manshub yang dikenai perbuatan","Isim marfu' yang fa'ilnya tidak disebutkan","Isim majrur setelah huruf jar","Fi'il yang dibuang","Isim yang menjelaskan keadaan"], a:1, ex:"Naib fa'il: al-ismul marfu'ul ladzi lam yudzkar ma'ahu fa'iluhu." },
  { bab:'bab-09', level:'menengah', q:"Fi'il madhi majhul dibentuk dengan...", opts:["Mendhammahkan huruf awal dan mengkasrahkan huruf sebelum akhir","Memfathahkan huruf awal dan mendhammahkan huruf sebelum akhir","Mensukunkan huruf awal dan memfathahkan huruf sebelum akhir","Menambah alif di awal dan mengkasrahkan huruf akhir","Mendhammahkan huruf awal dan memfathahkan huruf sebelum akhir"], a:0, ex:"Fa in kana al-fi'lu madhiyan dhumma awwaluhu wa kusira ma qabla akhirihi, seperti dhuriba." },
  { bab:'bab-09', level:'lanjut', q:"Pada كُتِبَ الدَّرْسُ, kata الدَّرْسُ adalah...", opts:["Fa'il","Maf'ul bih","Naib fa'il","Mubtada'","Khabar"], a:2, ex:"Kutiba adalah fi'il majhul, sehingga ad-darsu menjadi naib fa'il yang marfu'." },
  { bab:'bab-09', level:'dasar', q:"Pada ضُرِبَ زَيْدٌ, kata زَيْدٌ dibaca...", opts:["Rafa' sebagai naib fa'il","Nashab sebagai maf'ul bih","Rafa' sebagai mubtada'","Jar karena idhafah","Nashab sebagai hal"], a:0, ex:"Fi'ilnya majhul, fa'ilnya tidak disebut, maka maf'ul bih menggantikannya sebagai naib fa'il yang marfu'." },
  { bab:'bab-09', level:'menengah', q:"Fi'il mudhari' majhul dibentuk dengan...", opts:["Mendhammahkan huruf awal dan mengkasrahkan huruf sebelum akhir","Memfathahkan huruf awal dan mengkasrahkan huruf sebelum akhir","Mensukunkan huruf awal dan memfathahkan huruf akhir","Mengkasrahkan huruf awal dan mendhammahkan huruf akhir","Mendhammahkan huruf awal dan memfathahkan huruf sebelum akhir"], a:4, ex:"Jika fi'ilnya mudhari', huruf awal didhammahkan dan huruf sebelum akhir difathahkan, seperti يُضْرَبُ." },
  { bab:'bab-09', level:'lanjut', q:"Pada ضُرِبْتُ (saya dipukul), naib fa'ilnya adalah...", opts:["Dhamir tersembunyi huwa","Ta' dhamir (tu)","Fi'il ضُرِبَ itu sendiri","Tidak ada naib fa'il","Isim zhahir yang dibuang"], a:1, ex:"Naib fa'il juga ada yang mudhmar. Matan mencontohkan ضُرِبْتُ: ta' dhamir menjadi naib fa'il." },

  // Bab 10 — Mubtada' wa Khabar
  { bab:'bab-10', level:'dasar', q:"Mubtada' adalah isim marfu' yang...", opts:["Didahului fi'il yang menjadi amilnya","Kosong dari amil-amil lafzhi","Selalu berupa isim nakirah","Didahului huruf jar atau zharf","Selalu berupa dhamir munfashil"], a:1, ex:"Al-mubtada'u huwal ismul marfu'ul 'ari 'anil 'awamilil lafzhiyyah." },
  { bab:'bab-10', level:'menengah', q:"Khabar ghairu mufrad ada empat. Yang BUKAN termasuk adalah...", opts:["Jar majrur","Zharf","Fi'il beserta fa'ilnya","Mubtada' beserta khabarnya","Isim mufrad nakirah"], a:4, ex:"Khabar ghairu mufrad: jar majrur, zharf, fi'il ma'a fa'ilihi, dan mubtada' ma'a khabarihi." },
  { bab:'bab-10', level:'lanjut', q:"Pada زَيْدٌ قَامَ أَبُوهُ, khabarnya berupa...", opts:["Isim mufrad yang marfu'","Jar dan majrur","Jumlah fi'liyyah (fi'il dan fa'il)","Zharf yang manshub","Jumlah ismiyyah (mubtada' dan khabar)"], a:2, ex:"Qama abuhu adalah fi'il dan fa'il, yaitu khabar berupa jumlah fi'liyyah." },
  { bab:'bab-10', level:'dasar', q:"Pada زَيْدٌ قَائِمٌ, kata قَائِمٌ berkedudukan sebagai...", opts:["Khabar","Mubtada'","Fa'il","Na't","Hal"], a:0, ex:"زَيْدٌ mubtada' dan قَائِمٌ khabar; keduanya marfu'." },
  { bab:'bab-10', level:'menengah', q:"Pada زَيْدٌ فِي الدَّارِ, khabarnya berupa...", opts:["Jar dan majrur","Isim mufrad","Zharf","Jumlah fi'liyyah","Jumlah ismiyyah"], a:0, ex:"فِي الدَّارِ adalah jar majrur, salah satu dari empat khabar ghairu mufrad." },
  { bab:'bab-10', level:'lanjut', q:"Contoh mubtada' berupa dhamir munfashil adalah...", opts:["زَيْدٌ قَائِمٌ","قَامَ زَيْدٌ","رَأَيْتُهُ قَائِمًا","أَنَا قَائِمٌ","إِنَّهُ قَائِمٌ"], a:3, ex:"Mubtada' mudhmar ada dua belas, seperti أَنَا، نَحْنُ، أَنْتَ. Pada إِنَّهُ, dhamir هُ adalah isim inna, bukan mubtada'." },

  // Bab 11 — Nawasikh
  { bab:'bab-11', level:'dasar', q:"Yang termasuk saudara Kana adalah...", opts:["Laita","La'alla","Ashbaha","Zhanantu","Lakinna"], a:2, ex:"Ashbaha termasuk akhawat kana. Laita, la'alla, lakinna termasuk akhawat inna; zhanantu termasuk akhawat zhanna." },
  { bab:'bab-11', level:'menengah', q:"Makna لَيْتَ adalah...", opts:["Taukid (penegasan)","Tasybih (penyerupaan)","Tamanni (berangan-angan)","Istidrak (meralat)","Tarajji (berharap)"], a:2, ex:"Laita untuk tamanni; ka-anna untuk tasybih; lakinna untuk istidrak; la'alla untuk tarajji." },
  { bab:'bab-11', level:'menengah', q:"Zhanna wa akhawatuha mengamalkan...", opts:["Rafa' mubtada' dan nashab khabar","Nashab mubtada' dan khabar sebagai dua maf'ul","Nashab mubtada' dan rafa' khabar","Jar mubtada' dan khabar dengan huruf jar","Tidak mengubah i'rab mubtada' dan khabar"], a:1, ex:"Zhanna dan saudaranya menashabkan mubtada' dan khabar, seperti zhanantu zaidan qa'iman." },
  { bab:'bab-11', level:'lanjut', q:"Pada كَانَ زَيْدٌ قَائِمًا, kata قَائِمًا adalah...", opts:["Isim kana","Khabar kana","Hal","Tamyiz","Maf'ul bih"], a:1, ex:"Kana merafa'kan isimnya (zaidun) dan menashabkan khabarnya (qa'iman)." },
  { bab:'bab-11', level:'lanjut', q:"Pada إِنَّ زَيْدًا قَائِمٌ, kata قَائِمٌ berkedudukan sebagai...", opts:["Isim inna","Hal","Na't","Khabar inna","Khabar kana"], a:3, ex:"Inna menashabkan isim (زَيْدًا) dan merafa'kan khabar (قَائِمٌ)." },

  // Bab 12 — An-Na't
  { bab:'bab-12', level:'dasar', q:"Na't disebut juga...", opts:["Sifat","Hal","Badal","Taukid","'Athf"], a:0, ex:"Na't adalah sifat yang mengikuti man'ut (yang disifati)." },
  { bab:'bab-12', level:'menengah', q:"Yang BUKAN termasuk isim ma'rifah dalam Ajrumiyyah adalah...", opts:["Isim dhamir, seperti أَنَا","Isim 'alam, seperti زَيْدٌ","Isim mubham, seperti هَذَا","Isim beralif-lam, seperti الرَّجُلُ","Isim jenis yang umum, seperti رَجُلٌ"], a:4, ex:"Ma'rifah ada lima: dhamir, 'alam, mubham, yang beralif-lam, dan yang diidhafahkan kepada salah satunya. رَجُلٌ berlaku umum untuk setiap laki-laki, jadi nakirah. Tanwin saja tidak menjadikan isim nakirah: زَيْدٌ bertanwin, tetapi tetap ma'rifah karena 'alam." },
  { bab:'bab-12', level:'lanjut', q:"Tanda mudah mengenali isim nakirah adalah...", opts:["Selalu berharakat kasrah","Sah dimasuki alif-lam","Diawali huruf jar","Berupa dhamir","Berupa nama orang"], a:1, ex:"Taqribnya: kullu ma shaluha dukhulul alif wal lam 'alaihi, seperti ar-rajul dan al-faras." },
  { bab:'bab-12', level:'menengah', q:"Pada رَأَيْتُ زَيْدًا الْعَاقِلَ, kata الْعَاقِلَ dibaca nashab karena...", opts:["Mengikuti man'utnya yang manshub","Menjadi maf'ul bih kedua bagi رَأَيْتُ","Menjadi hal yang menjelaskan keadaan Zaid","Menjadi tamyiz yang menjelaskan sisi Zaid","Didahului alif-lam sehingga wajib nashab"], a:0, ex:"Na't mengikuti man'ut dalam i'rabnya. زَيْدًا manshub, maka na'tnya juga manshub." },
  { bab:'bab-12', level:'lanjut', q:"Isim ma'rifah dalam Ajrumiyyah ada lima. Yang termasuk di dalamnya adalah...", opts:["Isim yang menerima tanwin di akhir katanya","Isim yang diidhafahkan kepada salah satu ma'rifah","Isim yang didahului salah satu huruf jar","Isim yang diakhiri ta' marbuthah","Isim yang berbentuk jama' taksir bertanwin"], a:1, ex:"Kelimanya: dhamir, 'alam, mubham, yang beralif-lam, dan yang diidhafahkan kepada salah satunya, seperti غُلَامُ زَيْدٍ." },

  // Bab 13 — Al-'Athf
  { bab:'bab-13', level:'dasar', q:"Yang termasuk huruf 'athaf adalah...", opts:["Tsumma","Lan","Qad","Inna","Ila"], a:0, ex:"Tsumma termasuk sepuluh huruf 'athaf." },
  { bab:'bab-13', level:'menengah', q:"Pada جَاءَ زَيْدٌ وَعَمْرٌو, kata عَمْرٌو dibaca rafa' karena...", opts:["Menjadi fa'il kedua secara mandiri","Di-'athafkan kepada yang marfu'","Menjadi mubtada'","Menjadi khabar","Didahului huruf jar"], a:1, ex:"Ma'thuf mengikuti ma'thuf 'alaih dalam i'rabnya." },
  { bab:'bab-13', level:'lanjut', q:"Huruf 'athaf yang hanya berlaku pada sebagian tempat adalah...", opts:["Wawu","Fa'","Hatta","Au","Bal"], a:2, ex:"Matn menyebut: wa hatta fi ba'dhil mawadhi'." },
  { bab:'bab-13', level:'menengah', q:"Pada رَأَيْتُ زَيْدًا وَعَمْرًا, kata عَمْرًا dibaca...", opts:["Nashab karena di-'athafkan kepada yang manshub","Rafa' karena menjadi mubtada' bagi kalimat baru","Jar karena didahului huruf wawu yang menjarkan","Nashab karena menjadi hal bagi kata sebelumnya","Rafa' karena menjadi fa'il kedua bagi رَأَيْتُ"], a:0, ex:"Jika di-'athafkan kepada yang manshub, ma'thuf ikut manshub. Matan: أَوْ عَلَى مَنْصُوبٍ نُصِبَتْ." },
  { bab:'bab-13', level:'lanjut', q:"Pada لَمْ يَقُمْ زَيْدٌ وَيَقْعُدْ, fi'il يَقْعُدْ dibaca jazam karena...", opts:["Didahului huruf wawu yang menjazamkan","Berada di akhir kalimat sehingga wajib sukun","Termasuk fi'il amr yang selalu mabni sukun","Didahului amil nashab yang tersembunyi","Di-'athafkan kepada fi'il yang majzum"], a:4, ex:"Matan: أَوْ عَلَى مَجْزُومٍ جُزِمَتْ. يَقْعُدْ ikut majzum karena di-'athafkan kepada يَقُمْ yang majzum oleh لَمْ." },

  // Bab 14 — At-Taukid
  { bab:'bab-14', level:'dasar', q:"Lafaz taukid yang disebut dalam Ajrumiyyah adalah...", opts:["An-nafs, al-'ain, kull, ajma'","Laita, la'alla, ka-anna","Min, ila, 'an","Qad, sin, saufa","Illa, ghairu, siwa"], a:0, ex:"Taukid dengan lafaz tertentu: an-nafs, al-'ain, kull, ajma', dan tawabi' ajma'." },
  { bab:'bab-14', level:'menengah', q:"Pada جَاءَ زَيْدٌ نَفْسُهُ, kata نَفْسُهُ berkedudukan sebagai...", opts:["Badal","Taukid","Na't","Fa'il","Hal"], a:1, ex:"Nafsuhu adalah taukid ma'nawi yang mengikuti zaidun dalam rafa'nya." },
  { bab:'bab-14', level:'lanjut', q:"Taukid mengikuti mu'akkad dalam i'rab dan juga dalam...", opts:["Ma'rifah (ta'rif)","Jumlah huruf","Jenis fi'il","Bentuk jama'","Harakat awal"], a:0, ex:"At-taukid tabi'un lil-mu'akkad fi raf'ihi wa nashbihi wa khafdhihi wa ta'rifihi." },
  { bab:'bab-14', level:'dasar', q:"Taukid termasuk jenis kata yang...", opts:["Selalu dibaca rafa' di mana pun letaknya","Selalu dibaca nashab sebagai pelengkap","Selalu berupa huruf yang tidak berubah","Mengikuti kata sebelumnya (tabi')","Selalu berupa fi'il yang menguatkan makna"], a:3, ex:"Tabi' ada empat: na't, 'athaf, taukid, dan badal. Semuanya mengikuti i'rab kata yang diikutinya." },
  { bab:'bab-14', level:'menengah', q:"Pada رَأَيْتُ الْقَوْمَ كُلَّهُمْ, kata كُلَّهُمْ dibaca nashab karena...", opts:["Menjadi taukid bagi yang manshub","Menjadi maf'ul bih kedua","Menjadi hal bagi الْقَوْمَ","Menjadi tamyiz","Menjadi badal ghalath"], a:0, ex:"كُلّ termasuk lafaz taukid; ia mengikuti الْقَوْمَ yang manshub sebagai maf'ul bih." },
  { bab:'bab-14', level:'lanjut', q:"Lafaz yang mengikuti أَجْمَع untuk menguatkan taukid adalah...", opts:["نَفْسُ، عَيْنُ، كُلُّ","إِنَّ، أَنَّ، لَكِنَّ","لَمْ، لَمَّا، أَلَمْ","كَانَ، أَمْسَى، أَصْبَحَ","أَكْتَعُ، أَبْتَعُ، أَبْصَعُ"], a:4, ex:"Matan: وَتَوَابِعُ أَجْمَعَ، وَهِيَ: أَكْتَعُ، وَأَبْتَعُ، وَأَبْصَعُ." },

  // Bab 15 — Al-Badal
  { bab:'bab-15', level:'dasar', q:"Badal terbagi menjadi berapa macam?", opts:["Dua","Tiga","Empat","Lima","Enam"], a:2, ex:"Empat: badal kull min kull, ba'dh min kull, isytimal, dan ghalath." },
  { bab:'bab-15', level:'menengah', q:"أَكَلْتُ الرَّغِيفَ ثُلُثَهُ adalah contoh badal...", opts:["Kull min kull","Ba'dh min kull","Isytimal","Ghalath","Taukid"], a:1, ex:"Tsulutsahu (sepertiganya) adalah sebagian dari roti, jadi badal ba'dh min kull." },
  { bab:'bab-15', level:'lanjut', q:"نَفَعَنِي زَيْدٌ عِلْمُهُ adalah contoh badal...", opts:["Kull min kull","Ba'dh min kull","Isytimal","Ghalath","Na't"], a:2, ex:"'Ilmuhu berkaitan dengan Zaid tetapi bukan bagian tubuhnya, sehingga badal isytimal." },
  { bab:'bab-15', level:'dasar', q:"Badal mengikuti mubdal minhu dalam...", opts:["Seluruh i'rabnya","Jumlah hurufnya saja","Ma'rifahnya saja","Harakat awal katanya","Tidak mengikuti apa pun"], a:0, ex:"Matan: إِذَا أُبْدِلَ اسْمٌ مِنِ اسْمٍ أَوْ فِعْلٌ مِنْ فِعْلٍ تَبِعَهُ فِي جَمِيعِ إِعْرَابِهِ." },
  { bab:'bab-15', level:'menengah', q:"قَامَ زَيْدٌ أَخُوكَ adalah contoh badal...", opts:["Ba'dh min kull (sebagian dari keseluruhan)","Syai' min syai' (kull min kull)","Isytimal (sesuatu yang dikandung)","Ghalath (karena salah ucap)","Bukan badal, tetapi na't bagi Zaid"], a:1, ex:"أَخُوكَ adalah Zaid itu sendiri, maka ia badal syai' min syai'. Pada badal ba'dh min kull, badalnya hanya sebagian, seperti ثُلُثَهُ pada أَكَلْتُ الرَّغِيفَ ثُلُثَهُ." },
  { bab:'bab-15', level:'lanjut', q:"رَأَيْتُ زَيْدًا الْفَرَسَ, ketika yang dimaksud kuda tetapi terucap Zaid, adalah contoh badal...", opts:["Isytimal","Ba'dh min kull","Kull min kull","Taukid lafzhi","Ghalath"], a:4, ex:"Matan: أَرَدْتَ أَنْ تَقُولَ: رَأَيْتُ الْفَرَسَ، فَغَلِطْتَ فَأَبْدَلْتَ زَيْدًا مِنْهُ." },

  // Bab 16 — Manshubat Al-Asma'
  { bab:'bab-16', level:'dasar', q:"Jumlah isim yang dibaca nashab (manshubat) dalam Ajrumiyyah ada...", opts:["Tujuh","Sepuluh","Dua belas","Lima belas","Delapan belas"], a:3, ex:"Lima belas, di antaranya maf'ul bih, mashdar, zharf, hal, tamyiz, mustatsna, isim la, munada, dan lainnya." },
  { bab:'bab-16', level:'menengah', q:"Yang termasuk manshubat adalah...", opts:["Fa'il","Khabar kana","Mubtada'","Naib fa'il","Khabar inna"], a:1, ex:"Khabar kana dibaca nashab; yang lain dibaca rafa'." },
  { bab:'bab-16', level:'dasar', q:"Yang termasuk manshubat (isim yang dibaca nashab) adalah...", opts:["Hal","Fa'il","Mubtada'","Khabar inna","Mudhaf ilaih"], a:0, ex:"Hal termasuk lima belas manshubat. Fa'il, mubtada', dan khabar inna termasuk marfu'at; mudhaf ilaih termasuk makhfudhat." },
  { bab:'bab-16', level:'menengah', q:"Yang BUKAN termasuk manshubat adalah...", opts:["Isim inna","Khabar kana","Isim la nafiyah lil-jins","Munada","Isim kana"], a:4, ex:"Isim kana dibaca rafa', maka termasuk marfu'at. Khabar kana, isim inna, isim la, dan munada termasuk manshubat." },
  { bab:'bab-16', level:'lanjut', q:"Menurut At-Tuhfah as-Saniyyah, hitungan lima belas manshubat didapat dengan...", opts:["Zharaf dihitung dua, khabar kana dan isim inna dua, tabi' satu","Kelima jenis munada dihitung sebagai lima tempat","Maf'ul muthlaq dan maf'ul fih ditambahkan","Isim kana dan khabar inna ikut dihitung","Zharaf dihitung satu, khabar kana dan isim inna satu, tabi' empat"], a:4, ex:"At-Tuhfah (hlm. 122–123): zharaf zaman dan makan dihitung satu, khabar kana dan isim inna satu, lalu tabi' dihitung empat (na't, 'athaf, taukid, badal). Jumlahnya lima belas." },
  { bab:'bab-16', level:'lanjut', q:"Pada لَا رَجُلَ فِي الدَّارِ, kata رَجُلَ termasuk manshubat sebagai...", opts:["Maf'ul bih bagi fi'il tersembunyi","Hal yang menjelaskan keadaan","Tamyiz yang menjelaskan jenis","Isim la nafiyah lil-jins","Munada yang dibuang hurufnya"], a:3, ex:"رَجُلَ adalah isim la yang mabni 'ala al-fath di tempat nashab. Isim la termasuk manshubat." },

  // Bab 17 — Al-Maf'ul Bih
  { bab:'bab-17', level:'dasar', q:"Pada ضَرَبْتُ زَيْدًا, kata زَيْدًا adalah...", opts:["Fa'il","Maf'ul bih","Hal","Tamyiz","Mubtada'"], a:1, ex:"Maf'ul bih adalah isim manshub yang dikenai perbuatan." },
  { bab:'bab-17', level:'menengah', q:"Maf'ul bih mudhmar munfashil contohnya adalah...", opts:["إِيَّاكَ","ضَرَبَنِي","زَيْدًا","هُوَ","نَحْنُ"], a:0, ex:"Iyyaka termasuk dhamir munfashil manshub, seperti dalam iyyaka na'budu." },
  { bab:'bab-17', level:'lanjut', q:"Pada ضَرَبَنِي, maf'ul bihnya adalah...", opts:["Ya' mutakallim","Nun wiqayah","Dhamir tersembunyi","Dharaba","Tidak ada"], a:0, ex:"Ya' adalah maf'ul bih mudhmar muttashil; nun sebelumnya adalah nun wiqayah." },
  { bab:'bab-17', level:'dasar', q:"Maf'ul bih adalah isim manshub yang...", opts:["Dikenai perbuatan","Menjadi pelaku perbuatan","Menjelaskan keadaan","Menjelaskan sebab perbuatan","Menjelaskan waktu perbuatan"], a:0, ex:"Matan: هُوَ الِاسْمُ الْمَنْصُوبُ الَّذِي يَقَعُ بِهِ الْفِعْلُ." },
  { bab:'bab-17', level:'menengah', q:"Maf'ul bih terbagi menjadi dua, yaitu...", opts:["Mufrad dan jama'","Zhahir dan mudhmar","Ma'rifah dan nakirah","Lafzhi dan ma'nawi","Mudzakkar dan muannats"], a:1, ex:"Matan: وَهُوَ قِسْمَانِ: ظَاهِرٌ، وَمُضْمَرٌ. Mudhmar lalu dibagi lagi menjadi muttashil dan munfashil." },
  { bab:'bab-17', level:'lanjut', q:"Menurut matan, dhamir maf'ul bih muttashil ada...", opts:["Dua belas","Sepuluh","Delapan","Enam","Empat belas"], a:0, ex:"Matan: فَالْمُتَّصِلُ اثْنَا عَشَرَ، seperti ضَرَبَنِي، ضَرَبَنَا، ضَرَبَكَ. Munfashil juga dua belas, seperti إِيَّايَ dan إِيَّاكَ." },

  // Bab 18 — Al-Mashdar
  { bab:'bab-18', level:'dasar', q:"Mashdar adalah isim manshub yang datang pada urutan ke... dalam tashrif fi'il.", opts:["Pertama","Kedua","Ketiga","Keempat","Kelima"], a:2, ex:"Seperti dharaba, yadhribu, dharban: dharban berada di urutan ketiga." },
  { bab:'bab-18', level:'menengah', q:"قَعَدْتُ جُلُوسًا adalah contoh mashdar...", opts:["Lafzhi","Ma'nawi","Mu'akkad lafzhi","Mubham","Majrur"], a:1, ex:"Julusan sesuai makna fi'il tetapi tidak sesuai lafaznya, maka disebut mashdar ma'nawi." },
  { bab:'bab-18', level:'lanjut', q:"قَتَلْتُهُ قَتْلًا adalah contoh mashdar...", opts:["Lafzhi","Ma'nawi","Isytimal","Zharf","Hal"], a:0, ex:"Qatlan sesuai lafaz dan makna fi'il qataltu, maka disebut mashdar lafzhi." },
  { bab:'bab-18', level:'dasar', q:"Pada ضَرَبْتُ ضَرْبًا, kata ضَرْبًا adalah...", opts:["Maf'ul bih (yang dikenai)","Hal (keterangan keadaan)","Tamyiz (penjelas samar)","Maf'ul li-ajlih (sebab)","Mashdar (maf'ul muthlaq)"], a:4, ex:"ضَرْبًا adalah mashdar dari fi'il ضَرَبَ yang disebut setelahnya untuk menguatkan." },
  { bab:'bab-18', level:'menengah', q:"Mashdar terbagi menjadi dua, yaitu...", opts:["Zhahir dan mudhmar","Lafzhi dan ma'nawi","Mufrad dan murakkab","Ma'rifah dan nakirah","Muttashil dan munfashil"], a:1, ex:"Matan: وَهُوَ قِسْمَانِ: لَفْظِيٌّ وَمَعْنَوِيٌّ." },
  { bab:'bab-18', level:'lanjut', q:"Mashdar disebut lafzhi apabila...", opts:["Maknanya sama tetapi lafaznya berbeda","Didahului salah satu huruf jar","Lafaznya sama dengan lafaz fi'ilnya","Berupa isim ma'rifah beralif-lam","Terletak sebelum fi'ilnya"], a:2, ex:"Matan: فَإِنْ وَافَقَ لَفْظُهُ لَفْظَ فِعْلِهِ فَهُوَ لَفْظِيٌّ، seperti قَتَلْتُهُ قَتْلًا." },

  // Bab 19 — Zharf Zaman & Makan
  { bab:'bab-19', level:'dasar', q:"Zharf dibaca nashab dengan memperkirakan makna huruf...", opts:["Min","Fi","Ila","'Ala","Ba'"], a:1, ex:"Zharf manshub bitaqdiri 'fi', seperti shumtu al-yauma (pada hari ini)." },
  { bab:'bab-19', level:'menengah', q:"Yang termasuk zharf makan adalah...", opts:["Al-yauma","Ghadan","Amama","Sahran","Abadan"], a:2, ex:"Amama (di depan) adalah zharf makan; yang lain zharf zaman." },
  { bab:'bab-19', level:'lanjut', q:"Pada جَلَسْتُ تَحْتَ الشَّجَرَةِ, kata تَحْتَ berkedudukan sebagai...", opts:["Zharf zaman","Zharf makan","Maf'ul bih","Hal","Huruf jar"], a:1, ex:"Tahta menunjukkan tempat, sehingga zharf makan yang manshub." },
  { bab:'bab-19', level:'dasar', q:"Contoh zharf zaman (keterangan waktu) adalah...", opts:["أَمَامَ","خَلْفَ","تَحْتَ","الْيَوْمَ","فَوْقَ"], a:3, ex:"الْيَوْمَ menunjukkan waktu. أَمَامَ، خَلْفَ، تَحْتَ، dan فَوْقَ adalah zharf makan." },
  { bab:'bab-19', level:'menengah', q:"Pada صُمْتُ يَوْمَ الْخَمِيسِ, kata يَوْمَ berkedudukan sebagai...", opts:["Zharf makan","Zharf zaman","Maf'ul bih","Mubtada'","Hal"], a:1, ex:"يَوْمَ adalah isim waktu yang manshub dengan memperkirakan makna فِي: saya berpuasa pada hari Kamis." },
  { bab:'bab-19', level:'lanjut', q:"Yang BUKAN zharf makan dalam daftar matan adalah...", opts:["قُدَّامَ","وَرَاءَ","حِذَاءَ","تِلْقَاءَ","غُدْوَةً"], a:4, ex:"غُدْوَةً (pagi hari) disebut matan sebagai zharf zaman. قُدَّامَ، وَرَاءَ، حِذَاءَ، dan تِلْقَاءَ adalah zharf makan." },

  // Bab 20 — Al-Hal
  { bab:'bab-20', level:'dasar', q:"Hal menjelaskan...", opts:["Keadaan yang samar","Zat yang samar","Sebab perbuatan","Tempat perbuatan","Waktu perbuatan"], a:0, ex:"Hal adalah isim manshub yang menafsirkan keadaan yang samar." },
  { bab:'bab-20', level:'menengah', q:"Pada جَاءَ زَيْدٌ رَاكِبًا, kata رَاكِبًا adalah...", opts:["Tamyiz","Hal","Maf'ul bih","Na't","Mashdar"], a:1, ex:"Rakiban menjelaskan keadaan Zaid ketika datang." },
  { bab:'bab-20', level:'lanjut', q:"Shahibul hal (yang diterangkan keadaannya) harus...", opts:["Nakirah","Ma'rifah","Majrur","Fi'il","Jama'"], a:1, ex:"Hal harus nakirah, sedangkan shahibul hal harus ma'rifah." },
  { bab:'bab-20', level:'menengah', q:"Pada رَكِبْتُ الْفَرَسَ مُسْرَجًا, kata مُسْرَجًا menjelaskan keadaan...", opts:["Maf'ul bih (الْفَرَسَ)","Fa'il (ta' pada رَكِبْتُ)","Fi'il رَكِبَ","Seluruh kalimat","Waktu perbuatan"], a:0, ex:"Yang berpelana adalah kudanya, maka shahibul halnya maf'ul bih الْفَرَسَ. Matan memakai contoh ini." },
  { bab:'bab-20', level:'lanjut', q:"Hal tidak datang kecuali...", opts:["Sebelum fi'il yang menjadi amilnya","Dalam bentuk isim ma'rifah","Setelah salah satu huruf jar","Di awal kalimat sebagai mubtada'","Setelah kalam yang sempurna"], a:4, ex:"Matan: وَلَا يَكُونُ إِلَّا نَكِرَةً، وَلَا يَكُونُ إِلَّا بَعْدَ تَمَامِ الْكَلَامِ." },

  // Bab 21 — At-Tamyiz
  { bab:'bab-21', level:'dasar', q:"Tamyiz menjelaskan...", opts:["Keadaan yang samar","Zat yang samar","Waktu perbuatan","Tempat perbuatan","Pelaku perbuatan"], a:1, ex:"Tamyiz adalah isim manshub yang menafsirkan zat yang samar." },
  { bab:'bab-21', level:'menengah', q:"Pada اشْتَرَيْتُ عِشْرِينَ كِتَابًا, kata كِتَابًا adalah...", opts:["Hal","Tamyiz","Maf'ul bih","Badal","Mashdar"], a:1, ex:"Kitaban menjelaskan zat dari bilangan dua puluh." },
  { bab:'bab-21', level:'lanjut', q:"Syarat tamyiz menurut Ajrumiyyah adalah...", opts:["Ma'rifah dan di awal kalimat","Nakirah dan setelah kalam sempurna","Selalu jama'","Selalu majrur","Selalu berupa fi'il"], a:1, ex:"Wa la yakunu illa nakiratan, wa la yakunu illa ba'da tamamil kalam." },
  { bab:'bab-21', level:'dasar', q:"Pada طَابَ زَيْدٌ نَفْسًا, kata نَفْسًا adalah...", opts:["Hal","Maf'ul bih","Tamyiz","Taukid","Badal"], a:2, ex:"نَفْسًا menjelaskan sisi yang samar dari kata طَابَ: Zaid baik jiwanya. Matan memakai contoh ini." },
  { bab:'bab-21', level:'menengah', q:"Tamyiz selalu berbentuk...", opts:["Ma'rifah","Dhamir","Fi'il","Jumlah","Nakirah"], a:4, ex:"Matan: وَلَا يَكُونُ إِلَّا نَكِرَةً، وَلَا يَكُونُ إِلَّا بَعْدَ تَمَامِ الْكَلَامِ." },
  { bab:'bab-21', level:'lanjut', q:"Pada زَيْدٌ أَكْرَمُ مِنْكَ أَبًا, kata أَبًا adalah...", opts:["Hal","Tamyiz","Badal","Na't","Maf'ul bih"], a:1, ex:"أَبًا menjelaskan sisi yang dibandingkan: Zaid lebih mulia darimu dari segi ayah. Matan memakai contoh ini." },

  // Bab 22 — Al-Istitsna'
  { bab:'bab-22', level:'dasar', q:"Mustatsna dengan إِلَّا pada kalam tam mujab (positif) dibaca...", opts:["Rafa'","Nashab","Jar","Jazm","Bebas"], a:1, ex:"Seperti qamal qaumu illa zaidan: mustatsna wajib manshub." },
  { bab:'bab-22', level:'menengah', q:"Mustatsna setelah غَيْرُ dan سِوَى dibaca...", opts:["Rafa'","Nashab","Jar (majrur)","Jazm","Mabni"], a:2, ex:"Mustatsna dengan ghairu, siwa, suwa, dan sawa' selalu majrur karena menjadi mudhaf ilaih." },
  { bab:'bab-22', level:'lanjut', q:"Pada مَا قَامَ إِلَّا زَيْدٌ (kalam naqish), kata زَيْدٌ dibaca rafa' karena...", opts:["Menjadi badal dari isim yang disebut sebelumnya","I'rabnya mengikuti amil sebelumnya (sebagai fa'il)","Menjadi mubtada' yang khabarnya wajib dibuang","Wajib dibaca nashab tetapi boleh juga dibaca rafa'","Menjadi khabar bagi مَا nafiyah yang beramal"], a:1, ex:"Pada kalam naqish, mustatsna di-i'rab sesuai amil: di sini zaidun menjadi fa'il." },
  { bab:'bab-22', level:'menengah', q:"Mustatsna dengan خَلَا، عَدَا، dan حَاشَا boleh dibaca...", opts:["Nashab atau jar","Rafa' saja","Jazam saja","Rafa' atau jazam","Jar saja"], a:0, ex:"Matan: وَالْمُسْتَثْنَى بِخَلَا، وَعَدَا، وَحَاشَا، يَجُوزُ نَصْبُهُ وَجَرُّهُ." },
  { bab:'bab-22', level:'lanjut', q:"Pada مَا قَامَ الْقَوْمُ إِلَّا زَيْدٌ (kalam tam manfi), kata sesudah إِلَّا boleh dibaca...", opts:["Nashab saja sebagai mustatsna, tidak boleh rafa'","Jar saja karena إِلَّا diidhafahkan kepadanya","Rafa' saja sebagai fa'il bagi fi'il قَامَ","Jazam karena kalimatnya didahului huruf مَا","Rafa' sebagai badal atau nashab sebagai mustatsna"], a:4, ex:"Matan: وَإِنْ كَانَ الْكَلَامُ مَنْفِيًّا تَامًّا جَازَ فِيهِ الْبَدَلُ وَالنَّصْبُ عَلَى الِاسْتِثْنَاءِ. Jadi boleh إِلَّا زَيْدٌ atau إِلَّا زَيْدًا." },

  // Bab 23 — La
  { bab:'bab-23', level:'dasar', q:"لَا nafiyah lil-jins menashabkan isim nakirah dengan syarat...", opts:["Isimnya ma'rifah dan la tidak diulang sesudahnya","Langsung bersambung dengan nakirah dan la tidak diulang","Didahului huruf jar dan isimnya berupa nakirah","Isimnya berupa dhamir yang bersambung dengan la","Selalu diulang dua kali dan isimnya ma'rifah"], a:1, ex:"Seperti la rajula fid-dari: isim la nakirah, bersambung langsung, tanpa tanwin." },
  { bab:'bab-23', level:'menengah', q:"Jika la tidak bersambung langsung dengan nakirah, maka...", opts:["Wajib nashab dan tidak perlu mengulang la","Wajib rafa' dan wajib mengulang la","Wajib jar dan la boleh dibuang","Boleh nashab atau rafa' tanpa mengulang la","Isimnya menjadi ma'rifah dan mabni"], a:1, ex:"Seperti la fid-dari rajulun wa la imra'atun." },
  { bab:'bab-23', level:'lanjut', q:"Jika la diulang, seperti لَا رَجُلَ فِي الدَّارِ وَلَا امْرَأَةَ, maka hukumnya...", opts:["Wajib nashab pada kedua isim tanpa kecuali","Wajib rafa' pada kedua isim tanpa kecuali","Boleh diamalkan (nashab) atau tidak diamalkan (rafa')","Wajib jar karena kedua isim didahului huruf jar","Tidak sah karena la tidak boleh diulang"], a:2, ex:"Jika la berulang, boleh i'mal (la rajula) atau ilgha' (la rajulun)." },
  { bab:'bab-23', level:'dasar', q:"Isim لَا nafiyah lil-jins harus berupa...", opts:["Ma'rifah","Dhamir","Fi'il","Jumlah","Nakirah"], a:4, ex:"Matan: لَا تَنْصِبُ النَّكِرَاتِ بِغَيْرِ تَنْوِينٍ إِذَا بَاشَرَتِ النَّكِرَةَ." },
  { bab:'bab-23', level:'menengah', q:"Pada لَا رَجُلَ فِي الدَّارِ, akhir kata رَجُلَ dibaca...", opts:["Dhammah dengan tanwin","Fathah tanpa tanwin","Kasrah tanpa tanwin","Fathah dengan tanwin","Sukun"], a:1, ex:"La menashabkan nakirah tanpa tanwin jika bersambung langsung dan la tidak diulang." },
  { bab:'bab-23', level:'lanjut', q:"Contoh لَا yang wajib tidak beramal (ilgha') karena tidak bersambung langsung dengan nakirah adalah...", opts:["لَا رَجُلَ فِي الدَّارِ","لَا طَالِبَ عِلْمٍ مَذْمُومٌ","لَا فِي الدَّارِ رَجُلٌ وَلَا امْرَأَةٌ","لَا إِلَهَ إِلَّا اللهُ وَحْدَهُ لَا شَرِيكَ لَهُ","لَا شَكَّ فِيهِ وَلَا رَيْبَ عِنْدَنَا"], a:2, ex:"Matan: فَإِنْ لَمْ تُبَاشِرْهَا وَجَبَ الرَّفْعُ وَوَجَبَ تَكْرَارُ لَا، seperti لَا فِي الدَّارِ رَجُلٌ وَلَا امْرَأَةٌ." },

  // Bab 24 — Al-Munada
  { bab:'bab-24', level:'dasar', q:"Munada terbagi menjadi...", opts:["Dua","Tiga","Empat","Lima","Enam"], a:3, ex:"Lima: mufrad 'alam, nakirah maqshudah, nakirah ghairu maqshudah, mudhaf, dan syabih bil mudhaf." },
  { bab:'bab-24', level:'menengah', q:"يَا رَجُلُ (memanggil laki-laki tertentu) termasuk munada...", opts:["Mufrad 'alam","Nakirah maqshudah","Nakirah ghairu maqshudah","Mudhaf","Syabih bil mudhaf"], a:1, ex:"Nakirah maqshudah dibaca mabni dhammah tanpa tanwin." },
  { bab:'bab-24', level:'lanjut', q:"Munada mudhaf seperti يَا عَبْدَ اللهِ dibaca...", opts:["Mabni dhammah","Manshub","Majrur","Marfu'","Majzum"], a:1, ex:"Nakirah ghairu maqshudah, mudhaf, dan syabih bil mudhaf dibaca manshub." },
  { bab:'bab-24', level:'menengah', q:"Jenis munada yang dibaca nashab adalah...", opts:["Nakirah ghairu maqshudah, mudhaf, dan syabih bil-mudhaf","Mufrad 'alam dan nakirah maqshudah saja","Mufrad 'alam, nakirah maqshudah, dan mudhaf","Nakirah maqshudah dan syabih bil-mudhaf saja","Semua jenis munada tanpa terkecuali"], a:0, ex:"Mufrad 'alam dan nakirah maqshudah mabni dhammah tanpa tanwin. Tiga jenis lainnya manshub." },
  { bab:'bab-24', level:'lanjut', q:"يَا طَالِعًا جَبَلًا (wahai orang yang mendaki gunung) termasuk munada...", opts:["Mufrad 'alam","Nakirah maqshudah","Mudhaf","Nakirah ghairu maqshudah","Syabih bil-mudhaf"], a:4, ex:"طَالِعًا bersambung dengan kata yang menyempurnakan maknanya (جَبَلًا) tanpa idhafah, maka ia syabih bil-mudhaf dan manshub." },

  // Bab 25 — Maf'ul min Ajlih
  { bab:'bab-25', level:'dasar', q:"Maf'ul min ajlih menjelaskan...", opts:["Sebab terjadinya perbuatan","Keadaan pelaku saat berbuat","Tempat terjadinya perbuatan","Teman yang menyertai perbuatan","Zat yang masih samar"], a:0, ex:"Maf'ul li-ajlih adalah isim manshub yang disebut untuk menjelaskan sebab terjadinya perbuatan." },
  { bab:'bab-25', level:'menengah', q:"Pada قَامَ زَيْدٌ إِجْلَالًا لِعَمْرٍو, kata إِجْلَالًا adalah...", opts:["Hal","Maf'ul min ajlih","Tamyiz","Maf'ul ma'ah","Mashdar lafzhi"], a:1, ex:"Ijlalan menjelaskan sebab Zaid berdiri, yaitu untuk menghormati 'Amr." },
  { bab:'bab-25', level:'dasar', q:"Maf'ul li-ajlih dibaca...", opts:["Manshub","Marfu'","Majrur","Majzum","Mabni sukun"], a:0, ex:"Matan: وَهُوَ الِاسْمُ الْمَنْصُوبُ الَّذِي يُذْكَرُ بَيَانًا لِسَبَبِ وُقُوعِ الْفِعْلِ." },
  { bab:'bab-25', level:'menengah', q:"Pada قَصَدْتُكَ ابْتِغَاءَ مَعْرُوفِكَ, kata ابْتِغَاءَ adalah...", opts:["Maf'ul bih","Hal","Tamyiz","Maf'ul ma'ah","Maf'ul li-ajlih"], a:4, ex:"ابْتِغَاءَ menjelaskan sebab: aku mendatangimu karena mengharap kebaikanmu. Matan memakai contoh ini." },
  { bab:'bab-25', level:'lanjut', q:"Maf'ul li-ajlih biasanya berupa...", opts:["Mashdar yang menjelaskan sebab perbuatan","Isim dzat yang menjadi pelaku","Isim tempat terjadinya perbuatan","Isim waktu terjadinya perbuatan","Dhamir yang bersambung dengan fi'il"], a:0, ex:"Contoh matan, إِجْلَالًا dan ابْتِغَاءَ, keduanya mashdar yang menjelaskan sebab perbuatan." },
  { bab:'bab-25', level:'lanjut', q:"Pada قَامَ زَيْدٌ إِجْلَالًا لِعَمْرٍو, kata إِجْلَالًا menjawab pertanyaan...", opts:["Kapan Zaid berdiri?","Di mana Zaid berdiri?","Bagaimana keadaan Zaid?","Siapa yang berdiri?","Mengapa Zaid berdiri?"], a:4, ex:"Maf'ul li-ajlih menjelaskan sebab: Zaid berdiri karena menghormati 'Amr." },

  // Bab 26 — Maf'ul Ma'ah
  { bab:'bab-26', level:'dasar', q:"Maf'ul ma'ah menjelaskan...", opts:["Sebab terjadinya suatu perbuatan oleh pelakunya","Siapa atau apa yang bersamanya perbuatan dilakukan","Waktu atau masa terjadinya perbuatan tersebut","Keadaan pelaku atau sasaran ketika perbuatan terjadi","Zat yang masih samar maknanya dalam kalimat"], a:1, ex:"Maf'ul ma'ah: isim manshub yang menjelaskan siapa yang bersama perbuatan itu dilakukan." },
  { bab:'bab-26', level:'menengah', q:"Pada اسْتَوَى الْمَاءُ وَالْخَشَبَةَ, kata الْخَشَبَةَ adalah...", opts:["Ma'thuf","Maf'ul ma'ah","Maf'ul bih","Hal","Badal"], a:1, ex:"Wawu di sini bermakna 'bersama', sehingga al-khasyabata menjadi maf'ul ma'ah yang manshub." },
  { bab:'bab-26', level:'dasar', q:"Maf'ul ma'ah didahului oleh huruf...", opts:["Fa' yang bermakna 'lalu'","Wawu yang bermakna 'bersama'","Ba' yang bermakna 'dengan'","Lam yang bermakna 'karena'","Illa yang bermakna 'kecuali'"], a:1, ex:"Maf'ul ma'ah datang setelah wawu ma'iyyah, seperti جَاءَ الْأَمِيرُ وَالْجَيْشَ." },
  { bab:'bab-26', level:'menengah', q:"Pada جَاءَ الْأَمِيرُ وَالْجَيْشَ, kata الْجَيْشَ dibaca...", opts:["Rafa' karena di-'athafkan","Jar karena didahului wawu","Nashab sebagai maf'ul bih","Nashab sebagai maf'ul ma'ah","Rafa' sebagai khabar"], a:3, ex:"Matan memakai contoh ini: الْجَيْشَ manshub sebagai maf'ul ma'ah, maknanya pemimpin datang bersama pasukan." },
  { bab:'bab-26', level:'lanjut', q:"Pada اسْتَوَى الْمَاءُ وَالْخَشَبَةَ, kata الْخَشَبَةَ tidak di-'athafkan karena...", opts:["Kayu adalah isim ma'rifah yang beralif-lam","Wawu di situ adalah wawu qasam (sumpah)","Fi'il اسْتَوَى tidak memerlukan fa'il sama sekali","Kata itu sebenarnya hal yang menjelaskan air","Kayu tidak ikut melakukan perbuatan naik"], a:4, ex:"Airlah yang naik sampai sejajar dengan kayu; kayu tidak ikut naik. Karena itu الْخَشَبَةَ manshub sebagai maf'ul ma'ah, bukan ma'thuf." },
  { bab:'bab-26', level:'lanjut', q:"Maf'ul ma'ah termasuk kelompok...", opts:["Marfu'at","Makhfudhat","Majzumat","Manshubat","Mabniyyat"], a:3, ex:"Maf'ul ma'ah termasuk lima belas manshubat." },

  // Bab 27 — Makhfudhat Al-Asma'
  { bab:'bab-27', level:'dasar', q:"Isim yang dibaca khafadh (makhfudhat) ada tiga, yaitu...", opts:["Karena huruf, idhafah, dan tabi'","Karena fi'il, harf, dan isim","Karena kana, inna, dan zhanna","Karena la, illa, dan ya","Karena hal, tamyiz, dan zharf"], a:0, ex:"Makhfudh bil-harf, makhfudh bil-idhafah, dan tabi' lil-makhfudh." },
  { bab:'bab-27', level:'menengah', q:"Pada غُلَامُ زَيْدٍ, kata زَيْدٍ dibaca khafadh karena...", opts:["Huruf jar","Idhafah","Tabi'","Zharf","Hal"], a:1, ex:"Zaidin adalah mudhaf ilaih; idhafah ini bermakna lam (budak milik Zaid)." },
  { bab:'bab-27', level:'lanjut', q:"Idhafah yang dikira-kirakan dengan مِنْ contohnya adalah...", opts:["غُلَامُ زَيْدٍ","ثَوْبُ خَزٍّ","كِتَابُ الطَّالِبِ","بَيْتُ اللهِ","يَدُ زَيْدٍ"], a:1, ex:"Tsaubu khazzin berarti pakaian dari sutra, maka idhafahnya bermakna min." },
  { bab:'bab-27', level:'dasar', q:"Pada مَرَرْتُ بِزَيْدٍ, kata زَيْدٍ dibaca khafadh karena...", opts:["Idhafah","Tabi'","Huruf jar","Wawu rubba","Huruf qasam"], a:2, ex:"بِ adalah huruf jar, maka isim sesudahnya majrur." },
  { bab:'bab-27', level:'menengah', q:"Yang termasuk huruf jar dalam matan adalah...", opts:["لَنْ","لَمْ","إِنَّ","رُبَّ","قَدْ"], a:3, ex:"رُبَّ termasuk huruf jar. لَنْ amil nashab, لَمْ amil jazam, إِنَّ amil nawasikh, dan قَدْ tanda fi'il." },
  { bab:'bab-27', level:'lanjut', q:"غُلَامُ زَيْدٍ adalah idhafah yang dikira-kirakan dengan huruf...", opts:["Min (terbuat dari)","Fi (di dalam)","Ba' (dengan)","Kaf (seperti)","Lam (budak milik Zaid)"], a:4, ex:"Matan: فَالَّذِي يُقَدَّرُ بِاللَّامِ نَحْوُ: غُلَامُ زَيْدٍ. Yang dikira-kirakan dengan مِنْ seperti ثَوْبُ خَزٍّ." },

  // Bab 28 — Lampiran: Matriks I'rab
  { bab:'bab-28', level:'menengah', q:"Jama' mudzakkar salim dinashab dan dijar dengan tanda...", opts:["Fathah dan kasrah","Ya'","Alif","Wawu","Kasrah saja"], a:1, ex:"Jama' mudzakkar salim: rafa' dengan wawu, nashab dan jar dengan ya'." },
  { bab:'bab-28', level:'lanjut', q:"Kelompok yang nashab dan jarnya sama-sama memakai kasrah adalah...", opts:["Isim mufrad","Jama' taksir","Jama' muannats salim","Isim mutsanna","Asma'ul khamsah"], a:2, ex:"Jama' muannats salim: rafa' dhammah, nashab kasrah, jar kasrah." },
  { bab:'bab-28', level:'dasar', q:"Isim mufrad dirafa' dengan tanda...", opts:["Wawu","Alif","Nun","Dhammah","Kasrah"], a:3, ex:"Dhammah adalah tanda asli rafa' pada isim mufrad, seperti جَاءَ زَيْدٌ." },
  { bab:'bab-28', level:'dasar', q:"Isim mutsanna dirafa' dengan tanda...", opts:["Dhammah","Wawu","Alif","Ya'","Nun"], a:2, ex:"Mutsanna dirafa' dengan alif dan dinashab serta dijar dengan ya', seperti جَاءَ الزَّيْدَانِ." },
  { bab:'bab-28', level:'menengah', q:"Af'alul khamsah dirafa' dengan tanda...", opts:["Dhammah","Wawu","Tetapnya nun","Alif","Sukun"], a:2, ex:"Af'alul khamsah dirafa' dengan nun, dinashab dan dijazam dengan membuang nun." },
  { bab:'bab-28', level:'lanjut', q:"Fi'il mudhari' mu'tal akhir dijazam dengan tanda...", opts:["Sukun di akhir","Membuang huruf akhirnya","Membuang nun di akhir","Fathah tanpa tanwin","Kasrah tanpa tanwin"], a:1, ex:"Seperti لَمْ يَدْعُ dan لَمْ يَرْمِ: huruf 'illat di akhir dibuang karena jazam." }
];

QUIZ_BASE.forEach(q => { if (!q.level) q.level = 'dasar'; });
const QUIZ_ALL = QUIZ_BASE.concat(QUIZ_BANK);
