const presetSentences = [
  "Sistem rekomendasi tugas akhir di perpustakaan kampus",
  "Petualangan astronot di luar angkasa dan planet baru",
  "Laptop gaming yang ringan untuk mahasiswa sistem informasi"
];

const stopWordsSlide3 = new Set(["di", "dan", "yang", "untuk", "ke", "dari", "pada", "ini", "itu", "dengan", "baru"]);

function runTextToVector() {
  const inputEl = document.getElementById('customSentenceInput');
  if (!inputEl) return;

  const rawText = inputEl.value.trim();
  const rawWords = rawText.toLowerCase().replace(/[^a-z0-9\s-]/g, '').split(/\s+/).filter(Boolean);

  if (rawWords.length === 0) return;

  // Tahap 1: Coret stop words
  document.getElementById('stage1Output').innerHTML = rawWords.map(function (w) {
    const isStop = stopWordsSlide3.has(w) || w.length <= 2;
    return '<span class="' + (isStop ? 'word-stop' : 'word-keep') + '">' + w + '</span>';
  }).join('');

  // Tahap 2: Hitung bobot simulasi TF-IDF berdasarkan panjang & keunikan kata
  const keptWords = rawWords.filter(function (w) {
    return !stopWordsSlide3.has(w) && w.length > 2;
  });

  const weighted = keptWords.map(function (w) {
    const simulatedIdf = Math.min(0.95, Number((0.35 + (w.length * 0.045)).toFixed(2)));
    return { word: w, weight: simulatedIdf };
  });

  let tableHTML = '<table class="tfidf-table"><tr><th>Kata Kunci</th><th>Bobot TF-IDF</th></tr>';
  weighted.forEach(function (item) {
    tableHTML += '<tr><td>' + item.word + '</td><td><strong>' + item.weight.toFixed(2) + '</strong></td></tr>';
  });
  tableHTML += '</table>';
  document.getElementById('stage2Output').innerHTML = tableHTML;

  // Tahap 3: Bentuk vektor
  const vecValues = weighted.map(function (item) { return item.weight.toFixed(2); }).join(', ');
  document.getElementById('stage3Output').innerHTML =
    '<div class="vector-bracket">V = [' + vecValues + ']</div>' +
    '<p style="font-size:0.84rem; color:var(--text-muted); margin-top:10px;">Kalimat ini resmi menjadi koordinat <strong>' + weighted.length + ' dimensi</strong>.</p>';
}

function initSlide3() {
  const inputEl = document.getElementById('customSentenceInput');

  document.querySelectorAll('[data-sentence]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const idx = Number(this.getAttribute('data-sentence'));
      document.querySelectorAll('[data-sentence]').forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');
      inputEl.value = presetSentences[idx];
      runTextToVector();
    });
  });

  document.getElementById('processVecBtn').addEventListener('click', runTextToVector);
  inputEl.addEventListener('keyup', function (e) {
    if (e.key === 'Enter') runTextToVector();
  });

  runTextToVector();
}
