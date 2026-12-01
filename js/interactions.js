/* State, penyimpanan sesi, dan komponen interaktif bersama. */
(function (RP) {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  /* ---------- Tanggal ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  const isoDate = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const parseDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
  const formatDate = (iso) => parseDate(iso).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const refNumber = (prefix) => prefix + '-' + isoDate(new Date()).replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, 'X');

  /* ---------- Penyimpanan: HANYA status simulasi non-sensitif ---------- */
  const STORE_KEY = 'rp-sim-v1';

  function seed() {
    const day = (offset) => { const d = new Date(); d.setDate(d.getDate() + offset); return d; };
    let upcoming = day(3);
    const mentor = RP.data.mentors[0];
    while (!mentor.days.includes(upcoming.getDay())) upcoming.setDate(upcoming.getDate() + 1);
    return {
      stories: [{ ref: 'RP-CONTOH-01', date: isoDate(day(-4)), status: 'Selesai disimulasikan', example: true }],
      bookings: [{ ref: 'SS-CONTOH-01', mentorId: mentor.id, date: isoDate(upcoming), time: mentor.times[0], method: mentor.methods[0], status: 'Menunggu Konfirmasi (Simulasi)', created: isoDate(day(-2)), example: true }],
      activity: [
        { text: 'Pengajuan pendampingan (contoh)', date: isoDate(day(-2)), status: 'Menunggu (Simulasi)' },
        { text: 'Cerita simulasi (contoh)', date: isoDate(day(-4)), status: 'Selesai' }
      ],
      settings: { preference: 'Chat', notifSession: true, notifArticle: false }
    };
  }

  function load() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE_KEY));
      if (saved && Array.isArray(saved.stories) && Array.isArray(saved.bookings) && Array.isArray(saved.activity) && saved.settings) return saved;
    } catch (e) { /* penyimpanan diblokir atau rusak: pakai data awal */ }
    return seed();
  }

  const store = {
    data: load(),
    save() { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(this.data)); } catch (e) { /* tetap jalan di memori */ } },
    log(text, status) {
      this.data.activity.unshift({ text, status, date: isoDate(new Date()) });
      this.data.activity = this.data.activity.slice(0, 12);
      this.save();
    },
    clear() {
      this.data = { stories: [], bookings: [], activity: [], settings: { preference: 'Chat', notifSession: false, notifArticle: false } };
      this.save();
    }
  };

  /* ---------- Toast ---------- */
  function toast(message, type) {
    const el = document.createElement('div');
    el.className = 'toast' + (type === 'error' ? ' is-error' : '');
    el.innerHTML = RP.icon(type === 'error' ? 'triangle-alert' : 'circle-check') + '<span>' + esc(message) + '</span>';
    const region = $('#toasts');
    region.appendChild(el);
    while (region.children.length > 2) region.firstChild.remove();
    setTimeout(() => { el.classList.add('is-leaving'); setTimeout(() => el.remove(), 220); }, 3800);
  }

  /* ---------- Modal ---------- */
  const dialog = () => $('#modal');

  /* actions: [{ label, variant, onClick, href }] */
  function openModal({ title, body, actions = [] }) {
    const el = dialog();
    el.innerHTML =
      '<div class="modal-head"><h2 id="modalTitle">' + esc(title) + '</h2><div class="modal-tools">' +
      '<button type="button" class="btn btn-exit btn-sm" data-quick-exit>' + RP.icon('log-out') + '<span>Keluar Cepat</span></button>' +
      '<button type="button" class="icon-btn" data-close aria-label="Tutup">' + RP.icon('x') + '</button></div></div>' +
      '<div class="modal-body">' + body + '</div>' +
      (actions.length ? '<div class="modal-foot"><div class="btn-row"></div></div>' : '');
    actions.forEach((action) => {
      const node = document.createElement(action.href ? 'a' : 'button');
      node.className = 'btn ' + (action.variant || 'btn-secondary');
      node.textContent = action.label;
      if (action.href) node.href = action.href; else node.type = 'button';
      node.addEventListener('click', () => { closeModal(); if (action.onClick) action.onClick(); });
      $('.modal-foot .btn-row', el).appendChild(node);
    });
    $('[data-close]', el).addEventListener('click', closeModal);
    if (!el.open) el.showModal();
    $('.modal-body', el).scrollTop = 0;
  }

  function closeModal() { const el = dialog(); if (el.open) el.close(); }

  function confirmModal({ title, text, confirmLabel, cancelLabel = 'Kembali', danger, onConfirm }) {
    openModal({ title, body: '<p>' + esc(text) + '</p>', actions: [
      { label: cancelLabel, variant: 'btn-secondary' },
      { label: confirmLabel, variant: danger ? 'btn-danger' : 'btn-primary', onClick: onConfirm }
    ] });
  }

  /* ---------- Komponen markup ---------- */
  function emptyState({ icon = 'inbox', title, text, action = '', error }) {
    return '<div class="state' + (error ? ' state-error' : '') + '"' + (error ? ' role="alert"' : '') + '><span class="icon-badge">' + RP.icon(icon) + '</span><h2>' + esc(title) + '</h2><p>' + esc(text) + '</p>' + action + '</div>';
  }

  function progress(step, label) {
    return '<div class="progress"><div class="progress-label"><span>' + esc(label) + '</span><span>Langkah ' + step + ' dari 3</span></div>' +
      '<div class="progress-track" role="progressbar" aria-label="Kemajuan" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + step + '"><div class="progress-fill" style="width:' + Math.round(step / 3 * 100) + '%"></div></div></div>';
  }

  function notice(html, type, icon) {
    return '<div class="notice' + (type ? ' notice-' + type : '') + '">' + RP.icon(icon || (type ? 'triangle-alert' : 'info')) + '<div>' + html + '</div></div>';
  }

  function setLoading(button, label) {
    button.classList.add('is-loading');
    button.disabled = true;
    button.innerHTML = RP.icon('loader-circle', 'spin') + '<span>' + esc(label) + '</span>';
  }

  /* Pilihan tunggal bergaya radio, termasuk navigasi tombol panah. */
  function radioGroup(group, onSelect) {
    const items = $$('[role="radio"]', group);
    const select = (item) => {
      items.forEach((i) => { i.setAttribute('aria-checked', String(i === item)); i.tabIndex = i === item ? 0 : -1; });
      onSelect(item.dataset.value);
    };
    const current = items.find((i) => i.getAttribute('aria-checked') === 'true');
    items.forEach((item, index) => {
      item.tabIndex = (current ? item === current : index === 0) ? 0 : -1;
      item.addEventListener('click', () => select(item));
      item.addEventListener('keydown', (e) => {
        const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!move) return;
        e.preventDefault();
        const next = items[(index + move + items.length) % items.length];
        next.focus();
        select(next);
      });
    });
  }

  /* ---------- Accordion ---------- */
  function accordion(items) {
    return '<div class="accordion">' + items.map(([q, a], i) =>
      '<div class="acc-item"><h3><button type="button" class="acc-btn" id="acc-b' + i + '" aria-expanded="false" aria-controls="acc-p' + i + '"><span>' + esc(q) + '</span>' + RP.icon('chevron-down') + '</button></h3>' +
      '<div class="acc-panel" id="acc-p' + i + '" role="region" aria-labelledby="acc-b' + i + '"><div><p>' + esc(a) + '</p></div></div></div>').join('') + '</div>';
  }

  /* ---------- Quick Exit ---------- */
  const exitHooks = [];
  function quickExit() {
    /* Kosongkan tampilan dan memori sebelum pindah. Riwayat peramban tidak dihapus. */
    document.documentElement.style.visibility = 'hidden';
    exitHooks.forEach((hook) => { try { hook(); } catch (e) { /* tetap keluar */ } });
    closeModal();
    $('#main').innerHTML = '';
    window.location.replace('https://www.google.com/');
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-quick-exit]')) { quickExit(); return; }

    const acc = e.target.closest('.acc-btn');
    if (acc) acc.setAttribute('aria-expanded', String(acc.closest('.acc-item').classList.toggle('is-open')));

    const scroller = e.target.closest('[data-scroll]');
    if (scroller) {
      const target = document.getElementById(scroller.dataset.scroll);
      if (target) { target.scrollIntoView({ block: 'start' }); target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
    }

    /* Klik pada latar gelap menutup modal. */
    if (e.target === dialog()) closeModal();
  });

  /* Jika peramban memulihkan halaman dari cache setelah keluar, muat ulang bersih. */
  window.addEventListener('pageshow', (e) => { if (e.persisted) window.location.reload(); });

  RP.ui = { $, $$, esc, delay, isoDate, parseDate, formatDate, refNumber, toast, openModal, closeModal, confirmModal, emptyState, progress, notice, setLoading, radioGroup, accordion, onExit: (fn) => exitHooks.push(fn) };
  RP.store = store;
  RP.pages = {};
})(window.RP);
