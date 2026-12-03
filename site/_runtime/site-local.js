/* Interações da captura estática, sem dependência do WordPress. */
(() => {
  'use strict';

  document.querySelectorAll('.elementor-tab-title').forEach((title) => {
    const panel = document.getElementById(title.getAttribute('aria-controls'));
    if (!panel) return;
    title.tabIndex = 0;
    const nestedTitle = title.querySelector('.elementor-toggle-title');
    if (nestedTitle) nestedTitle.removeAttribute('tabindex');
    const setOpen = (open) => {
      title.setAttribute('aria-expanded', String(open));
      title.classList.toggle('elementor-active', open);
      panel.classList.toggle('elementor-active', open);
      panel.hidden = !open;
      panel.style.display = open ? 'block' : 'none';
    };
    setOpen(false);
    const toggle = () => setOpen(title.getAttribute('aria-expanded') !== 'true');
    title.addEventListener('click', toggle);
    title.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggle();
      }
    });
  });

  document.querySelectorAll('.elementor-widget-premium-nav-menu').forEach((menu) => {
    const button = menu.querySelector('.premium-hamburger-toggle');
    const panel = menu.querySelector('.premium-mobile-menu-outer-container');
    const overlay = menu.querySelector('.premium-nav-slide-overlay');
    const close = menu.querySelector('.premium-mobile-menu-close');
    if (!button || !panel || !overlay || !close) return;
    button.tabIndex = 0;
    button.setAttribute('aria-label', 'Abrir menu');
    close.tabIndex = 0;
    close.setAttribute('aria-label', 'Fechar menu');
    const setOpen = (open) => {
      panel.classList.toggle('premium-vertical-toggle-open', open);
      overlay.classList.toggle('premium-vertical-toggle-open', open);
      button.classList.toggle('premium-toggle-opened', open);
      button.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
    };
    const updateLayout = () => {
      const mobile = window.matchMedia('(max-width: 1024px)').matches;
      menu.classList.toggle('premium-hamburger-menu', mobile);
      setOpen(false);
    };
    const keyboardClick = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        event.currentTarget.click();
      }
    };
    button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
    button.addEventListener('keydown', keyboardClick);
    close.addEventListener('click', () => setOpen(false));
    close.addEventListener('keydown', keyboardClick);
    overlay.addEventListener('click', () => setOpen(false));
    panel.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', updateLayout);
    updateLayout();
  });

  const whatsapp = document.querySelector('.joinchat__button');
  if (whatsapp) {
    const openWhatsapp = () => {
      const link = document.querySelector('a[href^="https://wa.me/"]');
      if (link) window.location.href = link.href;
    };
    whatsapp.addEventListener('click', openWhatsapp);
    whatsapp.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openWhatsapp(); }
    });
  }
})();
