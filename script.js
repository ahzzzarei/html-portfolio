(function () {
  function getSystemPrefersDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function getStoredTheme() {
    try {
      return localStorage.getItem('zk-theme') || null;
    } catch (e) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem('zk-theme', theme);
    } catch (e) {
      /* ignore */
    }
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  function initializeTheme() {
    const saved = getStoredTheme();
    const theme = saved || (getSystemPrefersDark() ? 'dark' : 'light');
    applyTheme(theme);

    const toggle = document.getElementById('theme-toggle');
    if (toggle) {
      toggle.addEventListener('click', function () {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const next = isDark ? 'light' : 'dark';
        applyTheme(next);
        storeTheme(next);
      });
    }
  }

  function initializeMobileNav() {
    const button = document.querySelector('.nav-toggle');
    const menu = document.getElementById('nav-menu');
    if (!button || !menu) return;

    function toggleMenu() {
      const isOpen = menu.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    }

    button.addEventListener('click', toggleMenu);
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (menu.classList.contains('open')) {
          menu.classList.remove('open');
          button.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  function initializeContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form) return;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const formData = new FormData(form);
      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const message = String(formData.get('message') || '').trim();

      const subject = encodeURIComponent('Website inquiry');
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      const mailto = `mailto:zahed.khatooni@research.example?subject=${subject}&body=${body}`;

      if (status) {
        status.textContent = 'Opening your email application…';
      }

      window.location.href = mailto;
    });
  }

  function initializeDynamicYear() {
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initializeEmailLink() {
    const link = document.querySelector('[data-email]');
    if (!link) return;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      window.location.href = 'mailto:zahed.khatooni@research.example';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initializeTheme();
    initializeMobileNav();
    initializeContactForm();
    initializeDynamicYear();
    initializeEmailLink();
  });
})();