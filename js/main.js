/**
 * MAIN INTERACTION CONTROLLER
 * Aishi Kushwaha Portfolio
 * Navigation, ScrollSpy, Progressive Observer reveals, Mobile Drawer, and Fallbacks.
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // Mark JS as loaded for animations
  try {
    document.documentElement.classList.add('js-ready');
  } catch (e) {}

  // ==========================================================================
  // 1. STICKY NAVBAR & SCROLL SPY
  // ==========================================================================
  const header = document.getElementById('siteHeader');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('backToTopBtn');

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset || 0;

    // Header blur styling
    if (header) {
      if (scrollY > 25) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // ScrollSpy active link update
    const scrollPosition = scrollY + 120;
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ==========================================================================
  // 2. MOBILE DRAWER NAVIGATION
  // ==========================================================================
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileNavDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function toggleMobileMenu() {
    if (!mobileDrawer) return;
    const isOpen = mobileDrawer.classList.contains('open');
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  function openMobileMenu() {
    if (mobileDrawer) mobileDrawer.classList.add('open');
    if (mobileToggle) {
      mobileToggle.classList.add('active');
      mobileToggle.setAttribute('aria-expanded', 'true');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (mobileDrawer) mobileDrawer.classList.remove('open');
    if (mobileToggle) {
      mobileToggle.classList.remove('active');
      mobileToggle.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', toggleMobileMenu);

    mobileLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('open')) {
        closeMobileMenu();
      }
    });
  }

  // ==========================================================================
  // 3. BACK TO TOP BUTTON
  // ==========================================================================
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================================================
  // 4. PROGRESSIVE SCROLL REVEALS
  // ==========================================================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  function activateAllReveals() {
    revealElements.forEach((el) => el.classList.add('active'));
  }

  if ('IntersectionObserver' in window) {
    try {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.02,
          rootMargin: '0px 0px 80px 0px'
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));
    } catch (e) {
      activateAllReveals();
    }
  } else {
    activateAllReveals();
  }

  // Safety fallback: Reveal above-fold and all elements within 350ms
  setTimeout(activateAllReveals, 350);

  // ==========================================================================
  // 5. PROFILE PICTURE FALLBACK HANDLING
  // ==========================================================================
  const profileImg = document.getElementById('profileImage');
  const profileFallback = document.getElementById('profileFallback');

  if (profileImg && profileFallback) {
    if (profileImg.complete) {
      if (profileImg.naturalWidth === 0) {
        profileImg.style.display = 'none';
        profileFallback.style.display = 'flex';
      }
    }

    profileImg.addEventListener('error', () => {
      profileImg.style.display = 'none';
      profileFallback.style.display = 'flex';
    });

    profileImg.addEventListener('load', () => {
      if (profileImg.naturalWidth > 0) {
        profileImg.style.display = 'block';
        profileFallback.style.display = 'none';
      }
    });
  }
});
