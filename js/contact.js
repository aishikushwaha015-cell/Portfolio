/**
 * CONTACT & TOAST HANDLER
 * Aishi Kushwaha Portfolio
 * Form submission handling, feedback toaster, and copy actions.
 */

(function () {
  'use strict';

  // Create or get toast container
  function getToastContainer() {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  // Show Toast Notification
  function showToast(message, type = 'info') {
    const container = getToastContainer();
    const toast = document.createElement('div');
    toast.className = 'toast';

    let iconSvg = `
      <svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
        <polyline points="22 4 12 14.01 9 11.01"></polyline>
      </svg>
    `;

    if (type === 'error') {
      iconSvg = `
        <svg class="toast-icon" style="color: #ef4444;" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      `;
    }

    toast.innerHTML = `${iconSvg}<span>${message}</span>`;
    container.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.classList.add('show');
    });

    // Remove after 3.5 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3500);
  }

  // Bind contact form and copy buttons on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const copyEmailBtns = document.querySelectorAll('.copy-email-btn');

    // Handle Contact Form Submit
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('senderName');
        const emailInput = document.getElementById('senderEmail');
        const messageInput = document.getElementById('senderMessage');
        const submitBtn = contactForm.querySelector('button[type="submit"]');

        const name = nameInput ? nameInput.value.trim() : '';
        const email = emailInput ? emailInput.value.trim() : '';
        const message = messageInput ? messageInput.value.trim() : '';

        // Validation
        if (!name || !email || !message) {
          if (formStatus) {
            formStatus.textContent = 'Please fill in all fields before sending.';
            formStatus.className = 'form-status-message error';
          }
          showToast('Please fill in all fields.', 'error');
          return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          if (formStatus) {
            formStatus.textContent = 'Please enter a valid email address.';
            formStatus.className = 'form-status-message error';
          }
          showToast('Please enter a valid email address.', 'error');
          return;
        }

        // Simulated sending state
        const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Send Message';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `
            <svg class="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" stroke-opacity="0.25"></circle>
              <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"></path>
            </svg>
            <span>Sending...</span>
          `;
        }

        setTimeout(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
          }

          if (formStatus) {
            formStatus.textContent = `Thank you, ${name}! Your message has been prepared.`;
            formStatus.className = 'form-status-message success';
          }

          showToast(`Thank you, ${name}! Message sent successfully.`, 'success');
          contactForm.reset();

          setTimeout(() => {
            if (formStatus) {
              formStatus.className = 'form-status-message';
              formStatus.textContent = '';
            }
          }, 6000);
        }, 800);
      });
    }

    // Handle Copy Email Helper
    copyEmailBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const emailText = btn.getAttribute('data-email') || 'aishikushwaha015@gmail.com';
        if (navigator.clipboard) {
          navigator.clipboard.writeText(emailText).then(() => {
            showToast(`Email copied: ${emailText}`, 'success');
          }).catch(() => {
            showToast(`Email: ${emailText}`, 'info');
          });
        } else {
          showToast(`Email: ${emailText}`, 'info');
        }
      });
    });

    // Handle Resume download feedback
    const resumeDownloadBtns = document.querySelectorAll('a[download]');
    resumeDownloadBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        showToast('Downloading resume.pdf...', 'info');
      });
    });
  });

  // Global helper
  window.showToast = showToast;
})();
