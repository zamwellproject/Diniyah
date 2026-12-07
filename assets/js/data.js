const SUBJECTS = {
  aqidah: {
    name: "Aqidah ASAS 1",
    shortName: "AQIDAH ASAS 1",
    watermark: "العقيدة",
    colorTheme: {
      primaryBg: "bg-emerald-800",
      heroBg: "from-emerald-950 via-emerald-900 to-emerald-800",
      accentColor: "#065F46",
      btnColor: "bg-emerald-800 text-white hover:bg-emerald-700",
      tabActive: "bg-emerald-800 text-white shadow-sm",
      logoChar: "ع"
    },
    chapters: [
      {
        id: "bab1", title: "Usaha Para Reformis dalam Membela Aqidah & Tajdid Ad-Din",
        arabicTitle: "جُهُودُ الْمُصْلِحِينَ فِي الدِّفَاعِ عَنِ الْعَقِيدَةِ",
        desc: "Usaha para reformis dalam membela akidah & tajdid ad-din serta pemberantasan bid'ah.",
        summary: "Tajdid ad-din berarti menghidupkan kembali sunnah-sunnah Nabi dan memberantas bid'ah yang mencemari kemurnian akidah Islam.",
        points: [
          "Abu Bakar Ash-Shiddiq memerangi kaum riddah dan penolak zakat.",
          "Ali bin Abi Thalib dan Ibnu Abbas menghadapi kelompok Khawarij.",
          "Imam Ahmad bin Hanbal bertahan menghadapi fitnah penciptaan Al-Quran (Al-Ma'mun)."
        ],
        table: {
          headers: ["Tokoh / Mujaddid", "Perjuangan / Bid'ah yang Dihadapi", "Keterangan"],
          rows: [
            ["Abu Bakar (أبو بكر)", "مُحَارَبَةُ بِدْعَةِ الرِّدَّةِ وَالْإِمْتِنَاعِ عَنْ الزَّكَاةِ", "Menegakkan kembali pilar zakat"],
            ["Ali & Ibnu Abbas", "مُحَارَبَةُ بِدْعَةِ الْخَوَارِجِ", "Meluruskan pemahaman ekstrem"],
            ["Imam Ahmad", "مُحَارَبَةُ فِتْنَةِ الْمَأْمُونِ (خَلْقِ الْقُرْآنِ)", "Keteguhan membela Ahlus Sunnah"],
            ["Ulama Salaf", "مُحَارَبَةُ بِدْعَةِ الْجَهْمِيَّةِ وَالْمُعْتَزِلَةِ", "Menjaga kemurnian asma wa sifat"]
          ]
        }
      },
      {
        id: "bab2", title: "Tauhid dan Pembagiannya (Rububiyyah, Uluhiyyah, Asma wa Sifat)",
        arabicTitle: "التَّوْحِيدُ وَأَنْوَاعُهُ",
        desc: "Tauhid adalah keyakinan tulus bahwa Allah Ta'ala Maha Esa dalam rububiyyah, uluhiyyah, dan sifat-sifat-Nya.",
        summary: "Tauhid dibagi menjadi tiga jenis utama yang mencakup pengesaan Allah dalam perbuatan, ibadah, dan nama/sifat.",
        points: [
          "Tauhid Rububiyyah: Mengesakan Allah dalam perbuatan-Nya (Pencipta, Pemberi Rezeki).",
          "Tauhid Uluhiyyah: Mengesakan Allah dalam ibadah hamba.",
          "Tauhid Asma wa Sifat: Menetapkan nama dan sifat Allah sesuai keagungan-Nya tanpa tahrif."
        ],
        table: {
          headers: ["Jenis Tauhid", "Fokus Utama", "Dalil / Keterangan"],
          rows: [
            ["Rububiyyah", "Penciptaan & Pengaturan Alam", "وَمَا مِنْ دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا"],
            ["Uluhiyyah", "Pengesaan Ibadah", "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ"],
            ["Asma wa Sifat", "Nama dan Sifat Sempurna", "لَيْسَ كَمِثْلِهِ شَيْءٌ وَهُوَ السَّمِيعُ الْبَصِيرُ"]
          ]
        }
      },
      {
        id: "bab3", title: "Konsep Kata 'Ar-Rabb' dan Penyimpangan Umat Terdahulu",
        arabicTitle: "مَفْهُومُ كَلِمَةِ الرَّبِّ وَتَصَوُّرَاتُ الْأُمَمِ الضَّالَّةِ",
        desc: "Secara bahasa, kata 'Ar-Rabb' bermaksud pertumbuhan dan perkembangan sesuatu menuju kesempurnaan.",
        summary: "Pengertian rabb mutlak hanya kepada Allah, sementara penambahan (idhafah) dapat digunakan untuk selain Allah seperti rabbu ad-dar.",
        points: [
          "Penyebab penyimpangan: pendidikan menyimpang, lingkungan ملحدة, dan salah persepsi.",
          "Allah membantah para penyembah berhala, matahari, bulan, dan bintang."
        ],
        table: {
          headers: ["Bentuk Penggunaan", "Obyek", "Keterangan"],
          rows: [
            ["Mutlak", "Allah Ta'ala", "Rabbul 'Alamin"],
            ["Idhafah", "Selain Allah", "Rabbu ad-Dar (Pemilik Rumah)"],
            ["Bantahan", "Penyembah Matahari/Bintang", "وَالشَّمْسَ وَالْقَمَرَ وَالنُّجُومَ مُسَخَّرَاتٍ"]
          ]
        }
      },
      {
        id: "bab4", title: "Kepatuhan dan Fitrah Alam Semesta Tunduk kepada Allah",
        arabicTitle: "خَوْضُ الْكَوْنِ وَفِطْرَتُهُ فِي الْخُضُوعِ لِلَّهِ",
        desc: "Seluruh makhluk di langit dan di bumi berada dalam kepatuhan total dan senantiasa bertasbih.",
        summary: "Seluruh alam semesta baik yang hidup, mati, nathiq, maupun samit, tunduk patuh (qanitun) kepada kehendak Allah.",
        points: [
          "Langit dan bumi bertasbih memuji Allah.",
          "Makna sujud makhluk adalah kepatuhan mutlak terhadap sunnatullah di alam.",
          "Semua makhluk tunduk طَوْعًا وَكَرْهًا."
        ],
        table: {
          headers: ["Kategori Makhluk", "Bentuk Kepatuhan", "Keterangan"],
          rows: [
            ["Langit & Bumi", "Bertasbih memuji Allah", "تُسَبِّحُ لَهُ السَّمَاوَاتُ السَّبْعُ"],
            ["Seluruh Makhluk", "Sujud dan tunduk", "وَجَدْتُهَا وَقَوْمَهَا يَسْجُدُونَ لِلَّهِ"],
            ["Sifat Kepatuhan", "Tho'an wa Karhan", "طَوْعًا وَكَرْهًا وَإِلَيْهِ يُرْجَعُونَ"]
          ]
        }
      }
    ],
    questions: [
      // Contoh soal untuk Bab 1 - 4 Aqidah (60 soal total dapat diisi lengkap sesuai bank soal)
      { id: 1, bab: "bab1", q: "مَا مَعْنَى تَجْدِيدِ الدِّينِ؟", options: { a: "إِحْيَاءُ السُّنَنِ", b: "تَرْكُ الصَّلَاةِ", c: "تَرْكُ الْعِلْمِ", d: "نَشْرُ الْبِدَعِ" }, answer: "a", explanation: "Tajdid ad-din berarti menghidupkan kembali sunnah dan memberantas bid'ah." },
      { id: 2, bab: "bab1", q: "مَنْ يَقُومُ بِتَجْدِيدِ الدِّينِ؟", options: { a: "التَّجَّارُ", b: "الْمُجَدِّدُونَ مِنَ الْعُلَمَاءِ", c: "الْجُنُودُ", d: "الْأَطْفَالُ" }, answer: "b", explanation: "Para mujaddid dari kalangan ulama yang istiqamah." },
      { id: 3, bab: "bab1", q: "مَاذَا يُحَارِبُ الْمُجَدِّدُونَ؟", options: { a: "السُّنَنَ", b: "الْعُلَمَاءَ", c: "الْبِدَعَ", d: "الصَّحَابَةَ" }, answer: "c", explanation: "Mujaddid fokus memerangi bid'ah dan penyimpangan." },
      { id: 4, bab: "bab1", q: "لِمَاذَا لَمْ يَتَنَازَعِ الصَّحَابَةُ فِي الْاعْتِقَادِ؟", options: { a: "لِأَنَّهُمْ كَانُوا عَلَى عَقِيدَةٍ وَاحِدَةٍ", b: "لِأَنَّهُمْ كَانُوا تِجَارًا", c: "لِأَنَّهُمْ كَانُوا أَغْنِيَاءَ", d: "لِأَنَّهُمْ كَانُوا قَلِيلِينَ" }, answer: "a", explanation: "Mereka merujuk pada akidah yang satu dari Rasulullah SAW." },
      { id: 5, bab: "bab1", q: "مَنْ حَارَبَ بِدْعَةَ الْخَوَارِجِ؟", options: { a: "أَبُو بَكْرٍ", b: "عَلِيٌّ وَابْنُ عَبَّاسٍ", c: "عُمَرُ بْنُ عَبْدِ الْعَزِيزِ", d: "الْإِمَامُ أَحْمَدُ" }, answer: "b", explanation: "Ali bin Abi Thalib dan Ibnu Abbas menghadapi Khawarij." },
      // ... (lanjutan soal bab 1-4 aqidah, nahwu, shorof, arabic)
    ]
  },
  nahwu: {
    name: "Ilmu Nahwu ASAS 1",
    shortName: "NAHWU ASAS 1",
    watermark: "النحو",
    colorTheme: {
      primaryBg: "bg-blue-900",
      heroBg: "from-blue-950 via-blue-900 to-indigo-900",
      accentColor: "#1E3A8A",
      btnColor: "bg-blue-900 text-white hover:bg-blue-800",
      tabActive: "bg-blue-900 text-white shadow-sm",
      logoChar: "ن"
    },
    chapters: [
      { id: "bab1", title: "Aqsamul Kalam (أقسام الكلام)", arabicTitle: "أَقْسَامُ الْكَلَامِ", desc: "Pembagian kata dalam bahasa arab: Isim, Fi'il, dan Harf.", summary: "Kalam adalah lafaz yang tersusun, berfaedah, dan disandarkan.", points: ["Isim menunjukkan makna mandiri tanpa terikat waktu.", "Fi'il terikat dengan waktu (Madhi, Mudhari, Amr).", "Harf tidak sempurna maknanya kecuali bersama kata lain."], table: { headers: ["Jenis", "Ciri Utama", "Contoh"], rows: [["Isim", "Menerima tanwin/alif lam", "سَعِيدٌ"], ["Fi'il", "Menunjukkan waktu", "خَرَجَ"], ["Harf", "Makna bersama kata lain", "إِلَى"]] } },
      // Bab 2-4 Nahwu...
    ],
    questions: [
      { id: 1, bab: "bab1", q: "كَمْ نَوْعًا لِلْكَلِمَةِ فِي اللُّغَةِ الْعَرَبِيَّةِ؟", options: { a: "نَوْعَانِ", b: "ثَلَاثَةُ أَنْوَاعٍ", c: "أَرْبَعَةُ أَنْوَاعٍ", d: "خَمْسَةُ أَنْوَاعٍ" }, answer: "b", explanation: "Kalimat terbagi menjadi 3: Isim, Fi'il, dan Harf." }
    ]
  },
  shorof: {
    name: "Ilmu Shorof ASAS 1",
    shortName: "SHOROF ASAS 1",
    watermark: "الصرف",
    colorTheme: {
      primaryBg: "bg-teal-900",
      heroBg: "from-teal-950 via-teal-900 to-emerald-900",
      accentColor: "#0F766E",
      btnColor: "bg-teal-900 text-white hover:bg-teal-800",
      tabActive: "bg-teal-900 text-white shadow-sm",
      logoChar: "ص"
    },
    chapters: [
      { id: "bab1", title: "Awzanul Madhi Ats-Tsulatsi (أوزان الفعل الماضي الثلاثي)", arabicTitle: "أَوْزَانُ الْفِعْلِ الْمَاضِي الثَّلَاثِي", desc: "Tiga wazan utama fi'il madhi mujarrad: fa'ala, fa'ila, fa'ula.", summary: "Fi'il madhi tsulatsi mujarrad memiliki tiga wazan berdasarkan harakat 'ain fi'il.", points: ["Wazan فَعَلَ (Fathah).", "Wazan فَعِلَ (Kasrah).", "Wazan فَعُلَ (Dhammah)."], table: { headers: ["Wazan", "Harakat 'Ain", "Contoh"], rows: [["فَعَلَ", "Fathah", "خَرَجَ"], ["فَعِلَ", "Kasrah", "سَمِعَ"], ["فَعُلَ", "Dhammah", "قَرُبَ"]] } }
    ],
    questions: [
      { id: 1, bab: "bab1", q: "مَاذَا يُسَمَّى الْحَرْفُ الْأَوَّلُ مِنَ الْفِعْلِ الْمَاضِي الثَّلَاثِي؟", options: { a: "عَيْنَ الْفِعْلِ", b: "فَاءَ الْفِعْلِ", c: "لَامَ الْفِعْلِ", d: "حَرْفَ الْمُضَارَعَةِ" }, answer: "b", explanation: "Huruf pertama dinamakan fa' al-fi'il." }
    ]
  },
  arabic: {
    name: "Al-Lughah Al-'Arabiyyah",
    shortName: "ARABIC ASAS 1",
    watermark: "العربية",
    colorTheme: {
      primaryBg: "bg-amber-900",
      heroBg: "from-amber-950 via-amber-900 to-orange-900",
      accentColor: "#B45309",
      btnColor: "bg-amber-900 text-white hover:bg-amber-800",
      tabActive: "bg-amber-900 text-white shadow-sm",
      logoChar: "ل"
    },
    chapters: [
      { id: "bab1", title: "Adawatul Istifham (أدوات الاستفهام)", arabicTitle: "أَدَوَاتُ الِاسْتِفْهَامِ", desc: "Penggunaan kata tanya dalam percakapan bahasa Arab.", summary: "Adawatul istifham digunakan untuk menanyakan sesuatu seperti orang, tempat, waktu, dan alasan.", points: ["Man (مَنْ) untuk berakal.", "Aina (أَيْنَ) untuk tempat.", "Mata (مَتَى) untuk waktu."], table: { headers: ["Kata Tanya", "Fungsi", "Contoh"], rows: [["مَنْ", "Menanyakan orang (berakal)", "مَنْ هَذَا؟"], ["أَيْنَ", "Menanyakan tempat", "أَيْنَ تَسْكُنُ؟"], ["مَتَى", "Menanyakan waktu", "مَتَى السَّفَرُ؟"]] } }
    ],
    questions: [
      { id: 1, bab: "bab1", q: "أَيُّ أَدَاةِ اسْتِفْهَامٍ تُسْتَخْدَمُ لِلسُّؤَالِ عَنِ الْعَاقِلِ؟", options: { a: "مَا", b: "مَنْ", c: "أَيْنَ", d: "كَيْفَ" }, answer: "b", explanation: "Man (مَنْ) digunakan untuk menanyakan subjek berakal." }
    ]
  }
};
