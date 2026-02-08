/**
 * Real Estate App - Main JavaScript
 * Handles banner slider, mobile menu, and shared functionality
 */

document.addEventListener('DOMContentLoaded', () => {
  initBannerSlider();
  initMobileMenu();
});

/**
 * Banner Slider / Carousel
 * Auto-rotates every 5 seconds with manual controls
 */
function initBannerSlider() {
  const slides = document.querySelectorAll('.banner-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  // Skip if not on index page (no carousel)
  if (!slides.length) return;

  let currentSlide = 0;
  const totalSlides = slides.length;

  /**
   * Show a specific slide by index
   * @param {number} index - Slide index to display
   */
  function showSlide(index) {
    currentSlide = ((index % totalSlides) + totalSlides) % totalSlides;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  /**
   * Advance to next slide
   */
  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  /**
   * Go to previous slide
   */
  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  // Show first slide on load
  showSlide(0);

  // Auto-advance every 5 seconds
  let autoSlide = setInterval(nextSlide, 5000);

  // Reset auto-slide timer on user interaction
  function resetAutoSlide() {
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, 5000);
  }

  // Event listeners
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      resetAutoSlide();
    });
  });
}

/**
 * Mobile Menu Toggle
 * Handles hamburger menu on small screens
 */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Close menu when clicking a link (for single-page navigation)
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}
