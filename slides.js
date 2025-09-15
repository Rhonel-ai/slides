let currentIndex = 0;
let interval;
let currentSlider = null;
let currentMenu = null;

const defaultSliderId = 'default-slider';
const menuIds = ['nature', 'tech', 'art', 'ville'];
const delay = 5000; // 5 secondes

function toggleMenu(menuId) {
  if (currentMenu === menuId) {
    // Si on clique à nouveau sur le même menu : retour au slider par défaut
    showOnlySlider(defaultSliderId);
    startSlideshow(defaultSliderId);
    currentMenu = null;
    return;
  }

  currentMenu = menuId;
  showOnlySlider(menuId);
  startSlideshow(menuId);
}

function showOnlySlider(idToShow) {
  document.querySelectorAll('.slider-container').forEach(slider => {
    slider.classList.add('hidden');
  });

  const targetSlider = document.getElementById(idToShow);
  targetSlider.classList.remove('hidden');
  currentSlider = targetSlider;
}

function startSlideshow(sliderId) {
  clearInterval(interval);
  const slides = document.querySelectorAll(`#${sliderId} .slide`);
  let i = 0;

  slides.forEach(slide => {
    slide.classList.remove('active');
  });

  slides[i].classList.add('active');

  interval = setInterval(() => {
    slides[i].classList.remove('active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('active');

    // Quand toutes les slides du menu sont passées et que ce n’est pas le slider par défaut
    if (i === 0 && sliderId !== defaultSliderId) {
      setTimeout(() => {
        showOnlySlider(defaultSliderId);
        startSlideshow(defaultSliderId);
        currentMenu = null;
      }, delay);
    }
  }, delay);
}

// Lancement du slider par défaut au chargement
window.onload = () => {
  showOnlySlider(defaultSliderId);
  startSlideshow(defaultSliderId);
};

function toggleTheme() {
    document.body.classList.toggle('light-mode');
}  