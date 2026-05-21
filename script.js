/**
 * ChrisFitness — Premium Fitness Website
 * Vanilla JavaScript — Modular & Clean
 */

(function () {
  'use strict';

  /* ============================================
     DOM References
     ============================================ */
  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navOverlay = document.getElementById('nav-overlay');
  const navLinks = document.querySelectorAll('.nav__link');
  const revealElements = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('.counter');
  const bmiForm = document.getElementById('bmi-form');
  const membershipForm = document.getElementById('membership-form');
  const popup = document.getElementById('popup');
  const popupOverlay = document.getElementById('popup-overlay');
  const popupClose = document.getElementById('popup-close');
  const heroParallax = document.getElementById('hero-parallax');
  const progressBars = document.querySelectorAll('.progress-bar__fill');
  const testimonialTrack = document.getElementById('testimonial-track');
  const testimonialDots = document.getElementById('testimonial-dots');

  /* ============================================
     Mobile Navigation
     ============================================ */
  function toggleMobileMenu() {
    const isOpen = navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    navOverlay.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    navOverlay.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileMenu);
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', closeMobileMenu);
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* ============================================
     Navbar Scroll Effect
     ============================================ */
  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ============================================
     Active Navigation Highlighting
     ============================================ */
  const sections = document.querySelectorAll('section[id]');

  function highlightActiveNav() {
    const scrollY = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveNav, { passive: true });

  /* ============================================
     Smooth Scrolling
     ============================================ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ============================================
     Scroll Reveal Animations
     ============================================ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ============================================
     Animated Counters
     ============================================ */
  function animateCounter(element) {
    const target = parseInt(element.dataset.target, 10);
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      element.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target.toLocaleString();
      }
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));

  /* ============================================
     Progress Bars Animation
     ============================================ */
  const progressObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target;
          const progress = fill.dataset.progress || 0;
          setTimeout(() => {
            fill.style.width = `${progress}%`;
          }, 200);
          progressObserver.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );

  progressBars.forEach((bar) => progressObserver.observe(bar));

  /* ============================================
     Hero Parallax
     ============================================ */
  if (heroParallax) {
    document.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const moveX = (clientX - centerX) / centerX;
      const moveY = (clientY - centerY) / centerY;

      heroParallax.style.transform = `translate(${moveX * 12}px, ${moveY * 12}px)`;
    });
  }

  /* ============================================
     BMI Calculator
     ============================================ */
  function getBMICategory(bmi) {
    if (bmi < 18.5) return { label: 'Underweight', class: 'underweight' };
    if (bmi < 25) return { label: 'Normal', class: 'normal' };
    if (bmi < 30) return { label: 'Overweight', class: 'overweight' };
    return { label: 'Obese', class: 'obese' };
  }

  if (bmiForm) {
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const height = parseFloat(document.getElementById('height').value);
      const weight = parseFloat(document.getElementById('weight').value);
      const resultEl = document.getElementById('bmi-result');
      const valueEl = document.getElementById('bmi-value');
      const categoryEl = document.getElementById('bmi-category');

      if (!height || !weight || height <= 0 || weight <= 0) {
        valueEl.textContent = '—';
        categoryEl.textContent = 'Please enter valid values';
        categoryEl.className = 'bmi__result-category';
        return;
      }

      const heightM = height / 100;
      const bmi = (weight / (heightM * heightM)).toFixed(1);
      const category = getBMICategory(parseFloat(bmi));

      valueEl.textContent = bmi;
      categoryEl.textContent = category.label;
      categoryEl.className = `bmi__result-category ${category.class}`;
      resultEl.classList.add('active');
    });
  }

  /* ============================================
     Membership Form Validation
     ============================================ */
  const validators = {
    fullname: (val) => val.trim().length >= 2 || 'Name must be at least 2 characters',
    email: (val) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || 'Please enter a valid email',
    phone: (val) =>
      /^[\d\s\-+()]{7,20}$/.test(val) || 'Please enter a valid phone number',
    goal: (val) => val !== '' || 'Please select a fitness goal',
    plan: (val) => val !== '' || 'Please select a membership plan',
  };

  function validateField(name, value) {
    const validator = validators[name];
    if (!validator) return '';
    const result = validator(value);
    return result === true ? '' : result;
  }

  function showFieldError(fieldId, message) {
    const errorEl = document.getElementById(`error-${fieldId}`);
    const input = document.getElementById(fieldId);
    if (errorEl) errorEl.textContent = message;
    if (input) {
      input.style.borderColor = message ? '#ef5350' : '';
    }
  }

  function validateForm() {
    let isValid = true;
    const fields = ['fullname', 'email', 'phone', 'goal', 'plan'];

    fields.forEach((field) => {
      const input = document.getElementById(field);
      const value = input.value;
      const error = validateField(field, value);
      showFieldError(field, error);
      if (error) isValid = false;
    });

    return isValid;
  }

  if (membershipForm) {
    const formInputs = membershipForm.querySelectorAll('input, select');

    formInputs.forEach((input) => {
      input.addEventListener('blur', () => {
        const error = validateField(input.id, input.value);
        showFieldError(input.id, error);
      });

      input.addEventListener('input', () => {
        if (input.value) {
          const error = validateField(input.id, input.value);
          if (!error) showFieldError(input.id, '');
        }
      });
    });

    membershipForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      openPopup();
      membershipForm.reset();
      formInputs.forEach((input) => {
        showFieldError(input.id, '');
        input.style.borderColor = '';
      });
    });

    document.getElementById('form-reset')?.addEventListener('click', () => {
      setTimeout(() => {
        formInputs.forEach((input) => {
          showFieldError(input.id, '');
          input.style.borderColor = '';
        });
      }, 0);
    });
  }

  /* ============================================
     Success Popup
     ============================================ */
  function openPopup() {
    popup.classList.add('active');
    popup.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closePopup() {
    popup.classList.remove('active');
    popup.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (popupClose) popupClose.addEventListener('click', closePopup);
  if (popupOverlay) popupOverlay.addEventListener('click', closePopup);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('active')) {
      closePopup();
    }
  });

  /* ============================================
     Testimonial Slider
     ============================================ */
  const TestimonialSlider = {
    slides: [],
    dots: [],
    current: 0,
    interval: null,
    autoDelay: 5000,

    init() {
      if (!testimonialTrack) return;

      this.slides = testimonialTrack.querySelectorAll('.testimonial-slide');
      if (this.slides.length === 0) return;

      this.createDots();
      this.goTo(0);
      this.startAutoSlide();

      testimonialTrack.addEventListener('mouseenter', () => this.stopAutoSlide());
      testimonialTrack.addEventListener('mouseleave', () => this.startAutoSlide());
    },

    createDots() {
      if (!testimonialDots) return;

      this.slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.classList.add('testimonial-dot');
        dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
        dot.addEventListener('click', () => {
          this.goTo(i);
          this.resetAutoSlide();
        });
        testimonialDots.appendChild(dot);
        this.dots.push(dot);
      });
    },

    goTo(index) {
      this.slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
      });

      this.dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });

      this.current = index;
    },

    next() {
      const nextIndex = (this.current + 1) % this.slides.length;
      this.goTo(nextIndex);
    },

    startAutoSlide() {
      this.interval = setInterval(() => this.next(), this.autoDelay);
    },

    stopAutoSlide() {
      clearInterval(this.interval);
    },

    resetAutoSlide() {
      this.stopAutoSlide();
      this.startAutoSlide();
    },
  };

  TestimonialSlider.init();

  /* ============================================
     Newsletter Form (prevent default)
     ============================================ */
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterForm.reset();
    });
  }

})();
