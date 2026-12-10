const flowDescriptions = [
  {
    title: "1. Panen Metadata Otomatis lewat Protokol OAI-PMH",
    body: "Sistem menarik judul, kata kunci, dan abstrak ribuan dokumen tugas akhir dari server repositori kampus secara otomatis menggunakan standar <em>Open Archives Initiative Protocol for Metadata Harvesting</em> (OAI-PMH)."
  },
  {
    title: "2. Penghapusan Stop Words Bahasa Indonesia",
    body: "Kata hubung umum bahasa Indonesia (seperti <em>yang, dan, di, dari, pada, penelitian</em>) dibuang agar sistem hanya berfokus pada kata-kata teknis yang menggambarkan topik skripsi."
  },
  {
    title: "3. Pembentukan Matriks TF-IDF",
    body: "Setiap kata kunci diberi bobot numerik berdasarkan frekuensi kemunculannya di dokumen tersebut (TF) dibandingkan kelangkaannya di seluruh repositori (IDF) hingga membentuk matriks vektor."
  },
  {
    title: "4. Perhitungan Cosine Similarity untuk Hasil Rekomendasi",
    body: "Topik minat mahasiswa diubah menjadi vektor lalu dibandingkan sudutnya dengan seluruh dokumen di repositori. Sistem langsung mengurutkan skor tertinggi untuk rekomendasi yang relevan dan cepat."
  }
];

function selectFlow(idx) {
  document.querySelectorAll('[data-flow]').forEach(function (b, i) {
    b.classList.toggle('active', i === idx);
  });
  document.getElementById('flowDetailPanel').innerHTML =
    '<h3 style="color:var(--primary-dark); margin-bottom:8px;">' + flowDescriptions[idx].title + '</h3>' +
    '<p>' + flowDescriptions[idx].body + '</p>';
}

function initSlide5() {
  document.querySelectorAll('[data-flow]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      selectFlow(Number(this.getAttribute('data-flow')));
    });
  });
  selectFlow(0);
}
