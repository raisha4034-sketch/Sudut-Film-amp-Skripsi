document.addEventListener('DOMContentLoaded', function () {
  let currentSlide = 1;
  const totalSlides = 7;

  const speakerMap = {
    1: "Pembicara 1 — Judul & Tim",
    2: "Pembicara 1 — Latar Belakang Masalah",
    3: "Pembicara 2 — Teks Menjadi Vektor",
    4: "Pembicara 3 — Intuisi Cosine Similarity",
    5: "Pembicara 4 — Studi Kasus Tugas Akhir",
    6: "Pembicara 5 — Studi Kasus & Live Demo Film",
    7: "Pembicara 5 — Kesimpulan & Tanya Jawab"
  };

  function goToSlide(num) {
    if (num < 1 || num > totalSlides) return;
    currentSlide = num;

    document.querySelectorAll('.slide').forEach(function (el, idx) {
      el.classList.toggle('active', idx + 1 === currentSlide);
    });

    document.getElementById('slideCounter').textContent = 'Slide ' + currentSlide + ' / ' + totalSlides;
    document.getElementById('speakerBadge').textContent = speakerMap[currentSlide];
    document.getElementById('progressBar').style.width = ((currentSlide / totalSlides) * 100) + '%';

    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    prevBtn.disabled = (currentSlide === 1);
    nextBtn.disabled = (currentSlide === totalSlides);
    nextBtn.textContent = (currentSlide === totalSlides) ? 'Selesai ✓' : 'Selanjutnya →';

    if (currentSlide === 4 && typeof drawVectorCanvas === 'function') drawVectorCanvas();
    if (currentSlide === 6 && typeof runMovieDemo === 'function') runMovieDemo();
  }

  document.getElementById('startBtn').addEventListener('click', function () { goToSlide(2); });
  document.getElementById('prevBtn').addEventListener('click', function () { goToSlide(currentSlide - 1); });
  document.getElementById('nextBtn').addEventListener('click', function () { goToSlide(currentSlide + 1); });
  document.getElementById('backToDemoBtn').addEventListener('click', function () { goToSlide(6); });

  document.addEventListener('keydown', function (e) {
    if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
    if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
  });

  // Jalankan inisialisasi setiap slide
  if (typeof initSlide1And2 === 'function') initSlide1And2();
  if (typeof initSlide3 === 'function') initSlide3();
  if (typeof initSlide4 === 'function') initSlide4();
  if (typeof initSlide5 === 'function') initSlide5();
  if (typeof initSlide6And7 === 'function') initSlide6And7();

  goToSlide(1);
});
