/**
 * THEME CONTROLLER
 * Aishi Kushwaha Portfolio
 * Manages Dark Mode (Default) and Light Mode with localStorage persistence.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'aishi_portfolio_theme';
  const htmlElement = document.documentElement;

  // 1. Get initial theme (saved in localStorage or default to 'dark')
  function getPreferredTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (savedTheme) {
      return savedTheme;
    }
    // Default to dark theme for modern developer aesthetic
    return 'dark';
  }

  // 2. Apply theme to document
  function applyTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);

    // Update aria labels & icons if buttons are rendered
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach((btn) => {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    });

    // Notify particles canvas if available to update color palette
    if (window.updateParticlesTheme) {
      window.updateParticlesTheme(theme);
    }
  }

  // 3. Toggle between dark and light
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
