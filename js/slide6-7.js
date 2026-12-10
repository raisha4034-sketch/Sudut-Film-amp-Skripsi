const movieDatabase = [
  { title: "Interstellar (2014)", genre: "Sci-Fi • Luar Angkasa", desc: "sci-fi luar angkasa astronot lubang cacing planet galaksi waktu penyelamatan manusia" },
  { title: "The Martian (2015)", genre: "Sci-Fi • Bertahan Hidup", desc: "sci-fi luar angkasa astronot terdampar planet mars misi penyelamatan sains" },
  { title: "Sherlock Holmes (2009)", genre: "Aksi • Detektif Misteri", desc: "aksi detektif misteri investigasi kejahatan london deduksi pertarungan" },
  { title: "The Batman (2022)", genre: "Aksi • Detektif Kriminal", desc: "aksi detektif misteri penyelidikan kejahatan kota gotham teka-teki malam" },
  { title: "How to Train Your Dragon", genre: "Animasi • Keluarga", desc: "animasi keluarga petualangan persahabatan naga desa viking terbang" },
  { title: "Spirited Away (2001)", genre: "Animasi • Fantasi Keluarga", desc: "animasi keluarga petualangan dunia roh fantasi keberanian anak" },
  { title: "Inception (2010)", genre: "Sci-Fi • Aksi Mimpi", desc: "sci-fi aksi mimpi pikiran bawah sadar pencurian ide realitas" },
  { title: "Coco (2017)", genre: "Animasi • Musik Keluarga", desc: "animasi keluarga musik tradisi leluhur petualangan gitar impian" }
];

const stopWordsMovie = new Set(["dan", "di", "ke", "dari", "yang", "untuk", "pada", "dengan", "film", "tentang"]);

function tokenizeMovie(text) {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(function (w) {
    return w.length > 1 && !stopWordsMovie.has(w);
  });
}

function computeCosineMovie(tokensA, tokensB) {
  const vocab = Array.from(new Set(tokensA.concat(tokensB)));
  if (vocab.length === 0) return 0;

  const vecA = vocab.map(function (word) { return tokensA.filter(function (w) { return w === word; }).length; });
  const vecB = vocab.map(function (word) { return tokensB.filter(function (w) { return w === word; }).length; });

  let dot = 0, magA = 0, magB = 0;
  for (let i = 0; i < vocab.length; i++) {
    dot += vecA[i] * vecB[i];
    magA += vecA[i] * vecA[i];
    magB += vecB[i] * vecB[i];
  }
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

function runMovieDemo() {
  const rawQuery = document.getElementById('movieQuery').value.trim();
  const queryTokens = tokenizeMovie(rawQuery);
  const previewEl = document.getElementById('queryVectorPreview');
  const resultsEl = document.getElementById('movieResults');

  if (queryTokens.length === 0) {
    previewEl.textContent = "Vektor Query: [0, 0, 0] (Masukkan kata kunci)";
    resultsEl.innerHTML = '<p style="color:var(--text-muted); margin-top:10px;">Ketik minimal satu kata kunci tema film.</p>';
    return;
  }

  const normVal = (1 / Math.sqrt(queryTokens.length)).toFixed(2);
  const sampleVec = queryTokens.map(function () { return normVal; }).join(', ');
  previewEl.textContent = 'Token: [' + queryTokens.join(', ') + '] → Vektor: [' + sampleVec + ']';

  const ranked = movieDatabase.map(function (movie) {
    const movieTokens = tokenizeMovie(movie.title + ' ' + movie.genre + ' ' + movie.desc);
    return { title: movie.title, genre: movie.genre, score: computeCosineMovie(queryTokens, movieTokens) };
  }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);

  resultsEl.innerHTML = ranked.map(function (m, idx) {
    const pct = Math.round(m.score * 100);
    return '<div class="movie-result"><div><div style="font-weight:700;">#' + (idx + 1) + ' ' + m.title + '</div><div style="font-size:0.84rem; color:var(--text-muted);">' + m.genre + '</div></div><div class="sim-pill">Kemiripan: ' + pct + '%</div></div>';
  }).join('');
}

function initSlide6And7() {
  document.getElementById('searchMovieBtn').addEventListener('click', runMovieDemo);
  document.getElementById('movieQuery').addEventListener('keyup', function (e) {
    if (e.key === 'Enter') runMovieDemo();
  });

  document.querySelectorAll('[data-movie]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.getElementById('movieQuery').value = this.getAttribute('data-movie');
      runMovieDemo();
    });
  });

  runMovieDemo();
}
