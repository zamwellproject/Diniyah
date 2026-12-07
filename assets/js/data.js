const SUBJECTS_DATA = {
  arabic: {
    id: 'arabic',
    name: 'Al-Lughah Al-\'Arabiyyah',
    subtitle: 'Bahasa Arab Dasar',
    accentColor: '#9A3412',
    themeClass: 'theme-arabic',
    description: 'Mempelajari kaidah percakapan, adawatul istifham, al-mutsanna, bina fi\'il amr, i\'rab fi\'il mudhari\', dan ismu maushul.',
    chapters: [
      { id: 'ar_c1', title: 'Adawatul Istifham (أدوات الاستفهام)', desc: 'Penggunaan kata tanya (man, aina, limadza, kam, mata, kaifah, hal, ayyu).' },
      { id: 'ar_c2', title: 'Al-Mutsanna (المثنى)', desc: 'Pengertian kata benda ganda serta tanda i\'rabnya (رفعا بالألف، نصبا وجرا بالياء).' },
      { id: 'ar_c3', title: 'Bina Fi\'il Amr (بناء فعل الأمر)', desc: 'Keadaan mabni fi\'il amr untuk mufrad mudzakkar, muannats, dan jamak.' },
      { id: 'ar_c4', title: 'I\'rab Fi\'il Mudhari\' (إعراب الفعل المضارع)', desc: 'Keadaan marfu\', manshub (dengan an, lan), dan majzum (dengan lam, la nahiyah).' },
      { id: 'ar_c5', title: 'Ismu Maushul (الاسم الموصول)', desc: 'Kata sambung untuk mufrad, mutsanna, dan jamak (alladzi, allati, alladzani, alladhina).' }
    ],
    questions: [
      { id: 1, q: 'أَيُّ أَدَاةِ اسْتِفْهَامٍ تُسْتَخْدَمُ لِلسُّؤَالِ عَنِ الْعَاقِلِ؟', options: { a: 'مَا', b: 'مَنْ', c: 'أَيْنَ', d: 'كَيْفَ' }, answer: 'b', explanation: 'Man (مَنْ) digunakan khusus untuk menanyakan makhluk berakal (عاقل).' },
      { id: 2, q: 'بِمَاذَا يُرْفَعُ الْمُثَنَّى فِي اللُّغَةِ الْعَرَبِيَّةِ؟', options: { a: 'بِالضَّمَّةِ', b: 'بِالْفَتْحَةِ', c: 'بِالْأَلِفِ', d: 'بِالْيَاءِ' }, answer: 'c', explanation: 'Mutsanna marfu\' ditandai dengan huruf alif (مثل: الطالبان).' },
      { id: 3, q: 'مَا حُكْمُ فِعْلِ الْأَمْرِ مِنْ حَيْثُ الْبِنَاءِ وَالْإِعْرَابِ؟', options: { a: 'مُعْرَبٌ دَائِمًا', b: 'مَبْنِيٌّ دَائِمًا', c: 'مَرْفُوعٌ دَائِمًا', d: 'مَنْصُوبٌ دَائِمًا' }, answer: 'b', explanation: 'Fi\'il amr dihukumkan mabni (tetap) dalam seluruh bentuk perubahannya.' },
      { id: 4, q: 'مَا إِعْرَابُ الْفِعْلِ الْمُضَارِعِ فِي الْجُمْلَةِ: (لَنْ أُهْمِلَ دَرْسِي)؟', options: { a: 'مَرْفُوعٌ', b: 'مَنْصُوبٌ', c: 'مَجْزُومٌ', d: 'مَبْنِيٌّ' }, answer: 'b', explanation: 'Fi\'il mudhari\' menjadi manshub karena didahului huruf nashab (لن).' },
      { id: 5, q: 'مَا الِاسْمُ الْمَوْصُولُ الَّذِي يُسْتَخْدَمُ لِلْمُفْرَدِ الْمُذَكَّرِ؟', options: { a: 'الَّتِي', b: 'الَّذِي', c: 'الَّذِينَ', d: 'اللَّاتِي' }, answer: 'b', explanation: 'Alladzi (الَّذِي) adalah isim maushul untuk mufrad mudzakkar.' }
    ]
  },
  nahwu: {
    id: 'nahwu',
    name: 'Ilmu Nahwu',
    subtitle: 'Sintaksis Bahasa Arab',
    accentColor: '#1E3A8A',
    themeClass: 'theme-nahwu',
    description: 'Mempelajari pembagian kalimat (isim, fi\'il, harf), dalalatul isim, jenis fi\'il, fungsi harf, serta pembagian jumlah ismiyyah dan fi\'liyyah.',
    chapters: [
      { id: 'nh_c1', title: 'Aqsamul Kalam (أقسام الكلام)', desc: 'Pembagian kata dalam bahasa arab: Isim, Fi\'il, dan Harf.' },
      { id: 'nh_c2', title: 'Dalalatul Isim (دلالات الاسم)', desc: 'Pengelompokan isim berdasar makna: manusia, hewan, tumbuhan, benda mati, sifat, dan makna.' },
      { id: 'nh_c3', title: 'Aqsamul Fi\'il (أقسام الفعل)', desc: 'Karakteristik fi\'il madhi, fi\'il mudhari\', dan fi\'il amr.' },
      { id: 'nh_c4', title: 'Aqsamul Harf (أقسام الحرف)', desc: 'Harf yang masuk pada isim saja, fi\'il saja, atau keduanya.' },
      { id: 'nh_c5', title: 'Anwa\'ul Jumlah (أنواع الجملة)', desc: 'Pembeda struktural antara Jumlah Ismiyyah dan Jumlah Fi\'liyyah.' },
      { id: 'nh_c6', title: 'Mudzakkar & Mu\'annats (المذكر والمؤنث)', desc: 'Klasifikasi kata benda berdasar jenis kelamin dan tanda ta\'nits.' }
    ],
    questions: [
      { id: 1, q: 'كَمْ نَوْعًا لِلْكَلِمَةِ فِي اللُّغَةِ الْعَرَبِيَّةِ؟', options: { a: 'نَوْعَانِ', b: 'ثَلَاثَةُ أَنْوَاعٍ', c: 'أَرْبَعَةُ أَنْوَاعٍ', d: 'خَمْسَةُ أَنْوَاعٍ' }, answer: 'b', explanation: 'Kalimat dalam bahasa Arab terbagi menjadi 3 jenis: Isim, Fi\'il, dan Harf.' },
      { id: 2, q: 'فِي الْجُمْلَةِ (ذَهَبَ سَعِيدٌ إِلَى الْبَيْتِ)، مَا نَوْعُ كَلِمَةِ (إِلَى)؟', options: { a: 'اسْمٌ', b: 'فِعْلٌ مَاضٍ', c: 'فِعْلٌ مُضَارِعٌ', d: 'حَرْفٌ' }, answer: 'd', explanation: 'Kata (إِلَى) adalah harf jarr.' },
      { id: 3, q: 'مَا الْجُمْلَةُ الَّتِي تَبْدَأُ بِفِعْلٍ؟', options: { a: 'الْجُمْلَةُ الِاسْمِيَّةُ', b: 'الْجُمْلَةُ الْفِعْلِيَّةُ', c: 'شِبْهُ الْجُمْلَةِ', d: 'الْجُمْلَةُ الْمُرَكَّبَةُ' }, answer: 'b', explanation: 'Jumlah fi\'liyyah didefinisikan sebagai kalimat yang diawali oleh fi\'il.' },
      { id: 4, q: 'مَا عَلَامَاتُ التَّأْنِيثِ فِي الْأَسْمَاءِ؟', options: { a: 'التَّاءُ الْمَرْبُوطَةُ، وَالْأَلِفُ الْمَمْدُودَةُ، وَالْأَلِفُ الْمَقْصُورَةُ', b: 'الْوَاوُ وَالْيَاءُ وَالنُّونُ', c: 'الْفَتْحَةُ وَالضَّمَّةُ وَالْكَسْرَةُ', d: 'الْهَمْزَةُ وَالسُّكُونُ' }, answer: 'a', explanation: 'Tanda تأنيث terdiri dari ta\' marbuthah, alif mamdudah, dan alif maqshurah.' },
      { id: 5, q: 'أَيُّ الْحُرُوفِ الْآتِيَةِ يَدْخُلُ عَلَى الْفِعْلِ فَقَطْ؟', options: { a: 'فِي', b: 'عَلَى', c: 'لَنْ', d: 'مِنْ' }, answer: 'c', explanation: 'Huruf (لَنْ) adalah nashib yang khusus masuk pada fi\'il mudhari\'.' }
    ]
  },
  shorof: {
    id: 'shorof',
    name: 'Ilmu Shorof',
    subtitle: 'Morfologi & Tashrif',
    accentColor: '#065F46',
    themeClass: 'theme-shorof',
    description: 'Mempelajari wazan fi\'il madhi tsulatsi, dhamir rafa\' dan maf\'ul bih muttasil, serta kaidah perubahan bentuk ke fi\'il mudhari\'.',
    chapters: [
      { id: 'sh_c1', title: 'Awzanul Madhi Ats-Tsulatsi (أوزان الفعل الماضي الثلاثي)', desc: 'Tiga wazan utama fi\'il madhi mujarrad: fa\'ala, fa\'ila, fa\'ula.' },
      { id: 'sh_c2', title: 'Damairur Raf\'il Muttasilah (ضمائر الرفع المتصلة)', desc: 'Penggunaan dhamir bariz dan mustatir sebagai pelaku (fa\'il).' },
      { id: 'sh_c3', title: 'Damairul Maf\'ul Bih (ضمائر المفعول به المتصلة)', desc: 'Penyambungan dhamir objek pada fi\'il muta\'addid beserta nun wiqayah.' },
      { id: 'sh_c4', title: 'Tahwilul Madhi ilal Mudhari\' (تحويل الفعل الماضي إلى المضارع)', desc: 'Penerapan huruf mudhara\'ah (anaytu) dan penyukunan fa\' al-fi\'il.' }
    ],
    questions: [
      { id: 1, q: 'مَاذَا يُسَمَّى الْحَرْفُ الْأَوَّلُ مِنَ الْفِعْلِ الْمَاضِي الثَّلَاثِي فِي التَّصْرِيفِ؟', options: { a: 'عَيْنَ الْفِعْلِ', b: 'فَاءَ الْفِعْلِ', c: 'لَامَ الْفِعْلِ', d: 'حَرْفَ الْمُضَارَعَةِ' }, answer: 'b', explanation: 'Huruf pertama dinamakan fa\' al-fi\'il (فَاءَ الْفِعْلِ).' },
      { id: 2, q: 'كَمْ عَدَدُ أَوْزَانِ الْفِعْلِ الْمَاضِي الثَّلَاثِي الْمُجَرَّدِ؟', options: { a: 'وَزْنَانِ', b: 'أَرْبَعَةُ أَوْزَانٍ', c: 'خَمْسَةُ أَوْزَانٍ', d: 'ثَلَاثَةُ أَوْزَانٍ' }, answer: 'd', explanation: 'Wazan fi\'il madhi tsulatsi ada 3: fa\'ala, fa\'ila, fa\'ula.' },
      { id: 3, q: 'مَا الضَّمِيرُ الْمُتَّصِلُ الَّذِي يَدُلُّ عَلَى جَمَاعَةِ الذُّكُورِ الْغَائِبِينَ فِي الْمَاضِي؟', options: { a: 'أَلِفُ الْإِثْنَيْنِ', b: 'وَاوُ الْجَمَاعَةِ', c: 'نُونُ النِّسْوَةِ', d: 'تَاءُ الْفَاعِلِ' }, answer: 'b', explanation: 'Wawu jama\'ah (و) digunakan untuk menunjukkan subjek jamak مذکر غائب.' },
      { id: 4, q: 'مَا الْغَرَضُ مِنْ زِيَادَةِ النُّونِ (نُونُ الْوِقَايَةِ) فِي مِثْلِ (شَكَرَنِي)؟', options: { a: 'لِاتِّصَالِ الْفِعْلِ بِضَمِيرِ الْمَفْعُولِ بِهِ (ي)', b: 'لِلدَّلَالَةِ عَلَى التَّثْنِيَةِ', c: 'لِلدَّلَالَةِ عَلَى التَّأْنِيثِ', d: 'لِلتَّوْكِيدِ' }, answer: 'a', explanation: 'Nun wiqayah ditambahkan untuk menjaga fi\'il agar tidak berharakat kasrah ketika bersambung dengan ya\' mutakallim.' },
      { id: 5, q: 'مَا أَحْرُفُ الْمُضَارَعَةِ الْمَجْمُوعَةُ فِي كَلِمَةٍ وَاحِدَةٍ؟', options: { a: 'حُرُوفُ الْجَرِّ', b: 'أَنَيْتُ', c: 'حُرُوفُ الْعَطْفِ', d: 'حُرُوفُ الْقَسَمِ' }, answer: 'b', explanation: 'Huruf mudhara\'ah disingkat dalam rumus أَنَيْتُ (Hamzah, Nun, Ya, Ta).' }
    ]
  },
  aqidah: {
    id: 'aqidah',
    name: 'Ilmu Aqidah',
    subtitle: 'Tauhid & Pemikiran Islam',
    accentColor: '#581C87',
    themeClass: 'theme-aqidah',
    description: 'Mempelajari upaya mujaddid dalam menjaga akidah, rincian tauhid (rububiyyah, uluhiyyah, asma wa sifat), serta konsep ketundukan alam.',
    chapters: [
      { id: 'aq_c1', title: 'Juhudul Mushlihin (جهود المصلحين في الدفاع عن العقيدة)', desc: 'Konsep tajdid ad-din dan perlawanan para ulama terhadap berbagai bentuk bid\'ah.' },
      { id: 'aq_c2', title: 'Anwa\'ut Tauhid (أنواع التوحيد)', desc: 'Klasifikasi tauhid: Rububiyyah, Uluhiyyah, serta Asma\' wa Sifat.' },
      { id: 'aq_c3', title: 'Mafhum Kalimatir Rabb (مفهوم كلمة الرب)', desc: 'Makna rabb dalam Al-Quran dan Sunnah serta penyimpangan keyakinan bangsa terdahulu.' },
      { id: 'aq_c4', title: 'Fitratul Kaun (فطرة الكون في الخضوع لله)', desc: 'Kesaksian seluruh makhluk dan benda alam dalam ketundukan mutlak kepada Allah.' }
    ],
    questions: [
      { id: 1, q: 'مَا مَعْنَى تَجْدِيدِ الدِّينِ فِي اصْطِلَاحِ الْعُلَمَاءِ؟', options: { a: 'إِحْيَاءُ السُّنَنِ وَإِمَاتَةُ الْبِدَعِ', b: 'تَرْكُ الصَّلَاةِ', c: 'تَرْكُ الْعِلْمِ', d: 'نَشْرُ الْخرافات' }, answer: 'a', explanation: 'Tajdid ad-din berarti menghidupkan kembali sunnah Rasulullah dan membersihkan agama dari bid\'ah.' },
      { id: 2, q: 'مَا ههي أَنْوَاعُ التَّوْحِيدِ الثَّلَاثَةُ؟', options: { a: 'الصَّلَاةُ وَالصِّيَامُ وَالزَّكَاةُ', b: 'الرُّبُوبِيَّةُ وَالْأُلُوهِيَّةُ وَالْأَسْمَاءُ وَالصِّفَاتُ', c: 'الْإِسْلَامُ وَالْإِيمَانُ وَالْإِحْسَانُ', d: 'الْخَوْفُ وَالرَّجَاءُ وَالْمَحَبَّةُ' }, answer: 'b', explanation: 'Tauhid terbagi menjadi Tauhid Rububiyyah, Uluhiyyah, dan Asma\' wa Sifat.' },
      { id: 3, q: 'مَنْ هُوَ الْمُتَفَرِّدُ بِالْخَلْقِ وَالرِّزْقِ وَالتَّدْبِيرِ؟', options: { a: 'الْمَلَائِكَةُ', b: 'الْأَنْبِيَاءُ', c: 'اللَّهُ تَعَالَى', d: 'الطَّبِيعَةُ' }, answer: 'c', explanation: 'Hanya Allah Ta\'ala yang Maha Pencipta dan penguasa mutlak alam semesta.' },
      { id: 4, q: 'كَيْفَ تَكُونُ جَمِيعُ كَائِنَاتِ السَّمَاوَاتِ وَالْأَرْضِ تجاه الله؟', options: { a: 'مُنْقَادَةً خَاضِعَةً', b: 'مُسْتَغْنِيَةً عَنْهُ', c: 'مُعَانِدَةً', d: 'لَا تُبَالِي' }, answer: 'a', explanation: 'Seluruh makhluk langit dan bumi tunduk patuh (قَانِتُونَ) kepada kehendak Allah.' },
      { id: 5, q: 'مَا الْمَقْصُودُ بِالسُّجُودِ الْكَوْنِيِّ لِجَمِيعِ الْمَخْلُوقَاتِ؟', options: { a: 'النَّوْمُ', b: 'الْخُضُوعُ التَّامُّ لِأَمْرِ الرَّبِّ', c: 'الْمَشْيُ عَلَى الْأَرْضِ', d: 'الْجُلُوسُ' }, answer: 'b', explanation: 'Sujud seluruh makhluk bermakna ketundukan mutlak terhadap hukum ketetapan Allah.' }
    ]
  }
};
