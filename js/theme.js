/**
 * THEME CONTROLLER
 * Aishi Kushwaha Portfolio
 * Manages Dark Mode (Default) and Light Mode with safe storage fallback.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'aishi_portfolio_theme';
  const htmlElement = document.documentElement;

  // Safe localStorage getter
  function getPreferredTheme() {
    try {
      const savedTheme = localStorage.getItem(STORAGE_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    } catch (e) {
      // Storage access may be restricted in some iframe / private browsing contexts
    }
    // Default to dark theme for modern developer aesthetic
    return 'dark';
  }

  // Safe theme applier
  function applyTheme(theme) {
    try {
      htmlElement.setAttribute('data-theme', theme);
    } catch (e) {}

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {}

    // Update aria labels & icons if buttons are rendered
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach((btn) => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    });

    // Notify particles canvas if available to update color palette
    if (window.updateParticlesTheme) {
      try {
        window.updateParticlesTheme(theme);
      } catch (e) {}
    }
  }

  // Toggle between dark and light
  function toggleTheme() {
    const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
  }

  // Initialize immediately
  const initialTheme = getPreferredTheme();
  applyTheme(initialTheme);

  // Bind events when DOM is ready
  document.addEventListener('DOMContentLoaded', () => {
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach((btn) => {
      btn.addEventListener('click', toggleTheme);
    });
  });

  // Export helper
  window.toggleTheme = toggleTheme;
})();
