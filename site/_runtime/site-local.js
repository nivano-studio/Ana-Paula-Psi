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
      if (link) { window.location.href = link.href; return; }
      const container = whatsapp.closest('.joinchat');
      try {
        const settings = JSON.parse(container.dataset.settings);
        if (settings.telephone) {
          window.location.href = `https://wa.me/${encodeURIComponent(settings.telephone)}?text=${encodeURIComponent(settings.message_send || '')}`;
        }
      } catch (_) { /* Sem configuração de contato válida. */ }
    };
    whatsapp.addEventListener('click', openWhatsapp);
    whatsapp.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openWhatsapp(); }
    });
  }

  const search = document.querySelector('.elementor-search-form');
  if (search) {
    const input = search.querySelector('input[type="search"]');
    const results = document.createElement('div');
    results.setAttribute('role', 'status');
    results.className = 'local-search-results';
    search.insertAdjacentElement('afterend', results);
    const pages = [
      ['Ansiedade e Depressão como tratar?', '../ansiedade-e-depressao-como-tratar/index.html'],
      ['Dificuldade com relacionamentos?', '../dificuldade-com-relaciomentos/index.html'],
      ['Se sente cansado mentalmente?', '../se-sente-cansado-mentalmente/index.html']
    ];
    const normalize = (value) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    search.addEventListener('submit', (event) => {
      event.preventDefault();
      results.replaceChildren();
      const term = normalize(input.value.trim());
      if (!term) { results.textContent = 'Digite uma palavra para pesquisar.'; return; }
      const matches = pages.filter(([title]) => normalize(title).includes(term));
      if (!matches.length) { results.textContent = 'Nenhum artigo encontrado.'; return; }
      const list = document.createElement('ul');
      matches.forEach(([title, href]) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = href;
        link.textContent = title;
        item.appendChild(link);
        list.appendChild(item);
      });
      results.appendChild(list);
    });
  }

  document.querySelectorAll('.elementor-share-btn').forEach((button) => {
    const share = () => {
      if (!/^https?:$/.test(location.protocol)) {
        window.alert('O compartilhamento estará disponível após a publicação do site.');
        return;
      }
      const url = encodeURIComponent(location.href);
      const title = encodeURIComponent(document.title);
      const destinations = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
        twitter: `https://twitter.com/intent/tweet?url=${url}&text=${title}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
        whatsapp: `https://wa.me/?text=${title}%20${url}`,
        telegram: `https://t.me/share/url?url=${url}&text=${title}`
      };
      const network = Object.keys(destinations).find((name) => button.classList.contains(`elementor-share-btn_${name}`));
      if (network) window.open(destinations[network], '_blank', 'noopener,noreferrer');
    };
    button.addEventListener('click', share);
    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); share(); }
    });
  });
})();
