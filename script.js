document.addEventListener('DOMContentLoaded', () => {
  // 1. Hero Banner Carousel
  const slides = Array.from(document.querySelectorAll('.home-slide'));
  const dots = Array.from(document.querySelectorAll('.home-dot'));
  const prevBtn = document.getElementById('homePrev');
  const nextBtn = document.getElementById('homeNext');
  const slider = document.querySelector('.home-slider');

  let currentSlide = 0;
  let slideTimer = null;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  function startAutoSlide() {
    stopAutoSlide();
    slideTimer = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 5000);
  }

  function stopAutoSlide() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      showSlide(currentSlide - 1);
      startAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      showSlide(currentSlide + 1);
      startAutoSlide();
    });
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide || 0);
      showSlide(idx);
      startAutoSlide();
    });
  });

  if (slider) {
    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);
  }

  startAutoSlide();

  // 2. Impact Counter Animation (Indian numbering format: 1,58,566)
  const counters = document.querySelectorAll('.impact-box .counter');
  let countersStarted = false;

  function formatIndianNumber(num) {
    return Number(num).toLocaleString('en-IN');
  }

  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;

    counters.forEach((counter) => {
      const target = Number(counter.dataset.target || 0);
      const duration = 1800;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(target * eased);
        counter.textContent = formatIndianNumber(currentValue);

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          counter.textContent = formatIndianNumber(target);
        }
      }

      requestAnimationFrame(tick);
    });
  }

  const impactBox = document.getElementById('impactBox');
  if (impactBox && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    observer.observe(impactBox);
  } else {
    animateCounters();
  }

  // 3. Mobile Drawer & Accordion Submenus
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navClose = document.getElementById('navClose');
  const navBackdrop = document.getElementById('navBackdrop');

  function openDrawer() {
    navMenu.classList.add('open');
    navBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    navMenu.classList.remove('open');
    navBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (navClose) navClose.addEventListener('click', closeDrawer);
  if (navBackdrop) navBackdrop.addEventListener('click', closeDrawer);

  // Mobile dropdown toggle behavior
  const dropdownToggles = document.querySelectorAll('.dropdown-toggle-link, .sub-toggle-link');
  dropdownToggles.forEach((link) => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 991) {
        const parent = link.parentElement;
        if (parent && (parent.classList.contains('dropdown') || parent.classList.contains('sub-dropdown'))) {
          e.preventDefault();
          parent.classList.toggle('open');
        }
      }
    });
  });

  // 4. Back-to-Top Floating Button
  const backTop = document.getElementById('backTop');
  function toggleBackTop() {
    if (!backTop) return;
    if (window.scrollY > 240) {
      backTop.classList.add('visible');
    } else {
      backTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', toggleBackTop, { passive: true });
  toggleBackTop();

  if (backTop) {
    backTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. Frontend-Only Form Handling (no backend/API submission)
  const forms = document.querySelectorAll('form');
  forms.forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let msg = form.querySelector('.frontend-form-notice');
      if (!msg) {
        msg = document.createElement('div');
        msg.className = 'frontend-form-notice';
        msg.style.cssText =
          'margin-top:14px;padding:12px 16px;border-radius:8px;background:#e8f5e9;color:#1b5e20;font-weight:600;font-size:14px;border:1px solid #a5d6a7;';
        form.appendChild(msg);
      }
      msg.textContent = 'Thank you! Your submission has been recorded (frontend preview mode).';
    });
  });
});
