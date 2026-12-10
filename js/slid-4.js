let currentAngle = 10;

function drawVectorCanvas() {
  const canvas = document.getElementById('vectorCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const ox = 46;
  const oy = 245;
  const len = 205;

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(ox, 20);
  ctx.lineTo(ox, oy);
  ctx.lineTo(290, oy);
  ctx.stroke();

  const baseRad = (15 * Math.PI) / 180;
  const vecBRad = baseRad + ((currentAngle * Math.PI) / 180);

  ctx.fillStyle = "rgba(79, 70, 229, 0.14)";
  ctx.beginPath();
  ctx.moveTo(ox, oy);
  ctx.arc(ox, oy, 62, -vecBRad, -baseRad);
  ctx.closePath();
  ctx.fill();

  function drawArrow(angleRad, color, label) {
    const ex = ox + len * Math.cos(angleRad);
    const ey = oy - len * Math.sin(angleRad);

    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    const headLen = 11;
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(ex - headLen * Math.cos(angleRad - Math.PI / 6), ey + headLen * Math.sin(angleRad - Math.PI / 6));
    ctx.lineTo(ex - headLen * Math.cos(angleRad + Math.PI / 6), ey + headLen * Math.sin(angleRad + Math.PI / 6));
    ctx.closePath();
    ctx.fill();

    ctx.font = "bold 13px Segoe UI, sans-serif";
    ctx.fillText(label, ex - 25, ey - 10);
  }

  drawArrow(baseRad, "#2563eb", "Vektor A (Input)");
  drawArrow(vecBRad, "#4f46e5", "Vektor B (Item)");

  ctx.fillStyle = "#1e293b";
  ctx.font = "bold 13px Segoe UI, sans-serif";
  ctx.fillText("θ = " + currentAngle + "°", ox + 68, oy - 30);
}

function updateVectorAngle(deg) {
  currentAngle = Number(deg);
  document.getElementById('angleSlider').value = currentAngle;
  document.getElementById('angleDisplay').textContent = currentAngle + '°';

  const rad = (currentAngle * Math.PI) / 180;
  const cosVal = Math.cos(rad);
  const pct = Math.round(cosVal * 100);
  document.getElementById('similarityScore').textContent = pct + '%';

  const labelEl = document.getElementById('similarityLabel');
  if (pct >= 80) {
    labelEl.textContent = "Sangat Mirip (Arah Hampir Berimpit)";
    labelEl.style.color = "#059669";
  } else if (pct >= 45) {
    labelEl.textContent = "Cukup Mirip (Ada Beberapa Kata Sama)";
    labelEl.style.color = "#d97706";
  } else {
    labelEl.textContent = "Beda Jauh (Topik Tidak Berhubungan)";
    labelEl.style.color = "#dc2626";
  }

  document.getElementById('mathDetailBox').innerHTML =
    '<strong>Hitungan di balik layar:</strong> cos(' + currentAngle + '°) = <strong>' + cosVal.toFixed(3) + '</strong> (' + pct + '%). Didapat dari <strong>Dot Product (A · B)</strong> dibagi perkalian panjang vektor <strong>(||A|| × ||B||)</strong>.';

  drawVectorCanvas();
}

function initSlide4() {
  document.getElementById('angleSlider').addEventListener('input', function () {
    updateVectorAngle(this.value);
  });

  document.querySelectorAll('[data-angle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      updateVectorAngle(this.getAttribute('data-angle'));
    });
  });

  updateVectorAngle(10);
}
