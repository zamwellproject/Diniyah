// =========================================================================
// DAFTAR PELAJARAN (Cukup tambahkan objek baru di dalam array ini)
// =========================================================================
const DAFTAR_PELAJARAN = [
  {
    nama: "Aqidah",
    deskripsi: "Tauhid, rukun iman, dan pembahasan dalil pokok keyakinan.",
    url: "https://contoh-link-aqidah.github.io",
    warna: "#0A8491" // Toska
  },
  {
    nama: "Bahasa Arab",
    deskripsi: "Kosakata harian, hiwar, dan pemahaman teks bacaan.",
    url: "https://contoh-link-arabic.github.io",
    warna: "#0066CC" // Biru
  },
  {
    nama: "Nahwu",
    deskripsi: "Kaidah i'rab, susunan kalimat, dan kedudukan kata.",
    url: "https://contoh-link-nahwu.github.io",
    warna: "#5856D6" // Indigo
  },
  {
    nama: "Shorof",
    deskripsi: "Perubahan bentuk kata, wazan fi'il, dan tashrif.",
    url: "https://contoh-link-shorof.github.io",
    warna: "#FF9500" // Jingga
  }
];

// =========================================================================
// LOGIKA RENDER OTOMATIS (Tidak perlu diubah saat menambah pelajaran)
// =========================================================================
const gridContainer = document.getElementById("subjectGrid");

gridContainer.innerHTML = DAFTAR_PELAJARAN.map(item => `
  <a href="${item.url}" class="subject-btn" style="--card-accent: ${item.warna};">
    <div>
      <div class="subject-title">${item.nama}</div>
      <div class="subject-desc">${item.deskripsi}</div>
    </div>
    <span class="subject-action">Buka Pelajaran &rarr;</span>
  </a>
`).join("");
