/* Router berbasis hash dan menu seluler. */
(function (RP) {
  'use strict';
  const { $, $$, emptyState, closeModal } = RP.ui;
  let cleanup = null;

  const go = (hash) => { if (window.location.hash === hash) render(); else window.location.hash = hash; };

  function render() {
    const parts = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    const name = parts[0] || 'beranda';
    const page = Object.prototype.hasOwnProperty.call(RP.pages, name) ? RP.pages[name] : null;

    if (cleanup) { cleanup(); cleanup = null; }
    closeModal();
    closeDrawer();

    const main = $('#main');
    const view = document.createElement('div');
    view.className = 'page';
    main.replaceChildren(view);

    let title = 'Halaman tidak ditemukan';
    try {
      if (!page) {
        view.innerHTML = '<div class="container section narrow">' + emptyState({ icon: 'compass', error: true, title: title, text: 'Alamat yang kamu buka tidak tersedia.', action: '<a class="btn btn-primary" href="#/">Kembali ke Beranda</a>' }) + '</div>';
      } else {
        title = page.title;
        const result = page.render(view, parts.slice(1)) || {};
        cleanup = result.cleanup || null;
        window.scrollTo({ top: 0, behavior: 'instant' });
        if (result.scrollTo) {
          const target = document.getElementById(result.scrollTo);
          if (target) requestAnimationFrame(() => target.scrollIntoView());
        }
      }
    } catch (err) {
      console.error(err);
      view.innerHTML = '<div class="container section narrow">' + emptyState({ icon: 'triangle-alert', error: true, title: 'Ada yang tidak berjalan semestinya', text: 'Halaman ini gagal dimuat. Coba muat ulang, atau buka Pusat Bantuan.', action: '<a class="btn btn-primary" href="#/bantuan">Pusat Bantuan</a>' }) + '</div>';
    }

    document.title = (name === 'beranda' ? '' : title + ' — ') + 'Ruang Pulih · Kelompok 1 Pancasila MAL A';
    const navKey = { dukungan: 'cerita', mood: 'cerita', konfirmasi: 'cerita', booking: 'pendamping' }[name] || name;
    $$('[data-nav]').forEach((link) => {
      if (link.dataset.nav === navKey) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
  }

  function closeDrawer() {
    const drawer = $('#drawer');
    if (drawer.open) drawer.close();
    $('#menuToggle').setAttribute('aria-expanded', 'false');
  }

  function initNavigation() {
    const drawer = $('#drawer');
    $('#menuToggle').addEventListener('click', () => { drawer.showModal(); $('#menuToggle').setAttribute('aria-expanded', 'true'); });
    $('#menuClose').addEventListener('click', closeDrawer);
    drawer.addEventListener('close', () => $('#menuToggle').setAttribute('aria-expanded', 'false'));
    drawer.addEventListener('click', (e) => { if (e.target === drawer || e.target.closest('a')) closeDrawer(); });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) closeDrawer(); });

    /* Klik tautan ke halaman yang sedang terbuka tetap memuat ulang tampilan. */
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#/"]');
      if (link && link.getAttribute('href') === (window.location.hash || '#/')) { e.preventDefault(); render(); }
    });

    const header = $('#siteHeader');
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    $('#skipLink').addEventListener('click', () => $('#main').focus());
    window.addEventListener('hashchange', () => { render(); $('#main').focus({ preventScroll: true }); });
  }

  RP.nav = { go, render, init: initNavigation };
})(window.RP);
