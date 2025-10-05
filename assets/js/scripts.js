  // Mobile menu toggle
  document.getElementById('menu-btn').addEventListener('click', () => {
    const menu = document.getElementById('menu');
    menu.classList.toggle('hidden');
    menu.classList.toggle('flex');
    menu.classList.toggle('flex-col');
    menu.classList.toggle('absolute');
    menu.classList.toggle('top-16');
    menu.classList.toggle('right-4');
    menu.classList.toggle('bg-white');
    menu.classList.toggle('shadow-lg');
    menu.classList.toggle('rounded-xl');
    menu.classList.toggle('p-4');
  });

const carousel = document.getElementById("carousel");
const slides = carousel.children;
let currentSlide = 0;

// Función para mover el carrusel
function updateCarousel() {
  const slideWidth = carousel.offsetWidth;
  const offset = -currentSlide * slideWidth;
  carousel.style.transform = `translateX(${offset}px)`;
}

// Botón siguiente
document.getElementById("nextBtn").addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  updateCarousel();
});

// Botón anterior
document.getElementById("prevBtn").addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  updateCarousel();
});

// Avance automático
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  updateCarousel();
}, 5000); // cada 5 segundos

// Reajuste en resize
window.addEventListener("resize", updateCarousel);
