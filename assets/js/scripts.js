let index = 0;
function changeSlide(n) {
  const slides = document.querySelectorAll('.slide');
  slides[index].classList.remove('active');
  index = (index + n + slides.length) % slides.length;
  slides[index].classList.add('active');
}