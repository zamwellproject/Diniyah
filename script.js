// =========================================================================
// DAFTAR PELAJARAN (Cukup tambahkan objek baru di dalam array ini)
// =========================================================================
const DAFTAR_PELAJARAN = [
  {
    nama: "Aqidah",
    deskripsi: "Persiapan ASAS, materi dan latihan soal",
    url: "https://zamwellproject.github.io/Aqidah",
    warna: "#0A8491" // Toska
  },
  {
    nama: "Bahasa Arab",
    deskripsi: "Persiapan ASAS, materi dan latihan soal",
    url: "https://zamwellproject.github.io/Arabic",
    warna: "#0066CC" // Biru
  },
  {
    nama: "Nahwu",
    deskripsi: "Persiapan ASAS, materi dan latihan soal",
    url: "https://zamwellproject.github.io/Nahwu",
    warna: "#5856D6" // Indigo
  },
  {
    nama: "Shorof",
    deskripsi: "Persiapan ASAS, materi dan latihan soal",
    url: "https://zamwellproject.github.io/Shorf",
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
