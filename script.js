// =========================================================================
// 1. DAFTAR PELAJARAN (Tinggal tambah objek baru di sini)
// =========================================================================
const DAFTAR_PELAJARAN = [
  {
    nama: "Aqidah",
    deskripsi: "Persiapan ASAS, materi ringkas dan latihan soal.",
    url: "https://zamwellproject.github.io/Aqidah",
    warna: "#0A8491"
  },
  {
    nama: "Bahasa Arab",
    deskripsi: "Persiapan ASAS, materi ringkas dan latihan soal.",
    url: "https://zamwellproject.github.io/Arabic",
    warna: "#0066CC"
  },
  {
    nama: "Nahwu",
    deskripsi: "Persiapan ASAS, materi ringkas dan latihan soal.",
    url: "https://zamwellproject.github.io/Nahwu",
    warna: "#5856D6"
  },
  {
    nama: "Shorof",
    deskripsi: "Persiapan ASAS, materi ringkas dan latihan soal.",
    url: "https://zamwellproject.github.io/Shorf",
    warna: "#FF9500"
  },
  {
    nama: "Tafsir",
    deskripsi: "Persiapan ASAS, materi ringkas dan latihan soal.",
    url: "https://zamwellproject.github.io/Tafsir",
    warna: "#2E7D32"
  }
];

// =========================================================================
// 2. DAFTAR MINI GAMES (Tinggal tambah objek baru di sini)
// =========================================================================
const DAFTAR_MINI_GAMES = [
  {
    nama: "Tebak Wazan Shorof Hehe...",
    deskripsi: "Latihan cepat menebak perubahan bentuk kata dan wazan.",
    url: "https://www.crazygames.com/",
    warna: "#FF9500"
  },
  {
    nama: "Susun Kalimat Nahwu",
    deskripsi: "Permainan menyusun mubtada-khabar dan fi'il-fa'il.",
    url: "https://contoh-game-nahwu.github.io",
    warna: "#5856D6"
  }
];

// =========================================================================
// 3. RENDER & NAVIGASI TOMBOL
// =========================================================================
const subjectGrid = document.getElementById("subjectGrid");
const minigamesGrid = document.getElementById("minigamesGrid");
const btnToggleView = document.getElementById("btnToggleView");
const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");

function buatKartu(item, labelAksi) {
  return `
    <a href="${item.url}" class="subject-btn" style="--card-accent: ${item.warna};">
      <div>
        <div class="subject-title">${item.nama}</div>
        <div class="subject-desc">${item.deskripsi}</div>
      </div>
      <span class="subject-action">${labelAksi} &rarr;</span>
    </a>
  `;
}

if (subjectGrid) {
  subjectGrid.innerHTML = DAFTAR_PELAJARAN.map(item => buatKartu(item, "Buka Pelajaran")).join("");
}

if (minigamesGrid) {
  minigamesGrid.innerHTML = DAFTAR_MINI_GAMES.map(item => buatKartu(item, "Mainkan")).join("");
}

let sedangDiGames = false;

if (btnToggleView) {
  btnToggleView.addEventListener("click", () => {
    sedangDiGames = !sedangDiGames;

    if (sedangDiGames) {
      subjectGrid?.classList.add("hidden");
      minigamesGrid?.classList.remove("hidden");
      btnToggleView.textContent = "Kembali ke Beranda Pelajaran";
      btnToggleView.classList.add("is-games");
      if (pageTitle) pageTitle.textContent = "Mini Games Diniyah";
      if (pageSubtitle) pageSubtitle.textContent = "Pilih permainan edukatif di bawah ini untuk menguji hafalan dan kaidah.";
    } else {
      minigamesGrid?.classList.add("hidden");
      subjectGrid?.classList.remove("hidden");
      btnToggleView.textContent = "Portal Materi & Latihan";
      btnToggleView.classList.remove("is-games");
      if (pageTitle) pageTitle.textContent = "Belajar Diniyah Aja";
      if (pageSubtitle) pageSubtitle.textContent = "Pilih mata pelajaran di bawah ini untuk langsung membuka materi dan evaluasi.";
    }
  });
}
