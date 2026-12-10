function initSlide1And2() {
  const card1 = document.getElementById('cardProblem1');
  const card2 = document.getElementById('cardProblem2');

  if (card1) {
    card1.addEventListener('click', function () {
      this.classList.toggle('selected');
    });
  }
  if (card2) {
    card2.addEventListener('click', function () {
      this.classList.toggle('selected');
    });
  }
}
