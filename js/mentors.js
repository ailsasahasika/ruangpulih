/* Halaman 06: direktori pendamping, filter, dan detail profil. */
(function (RP) {
  'use strict';
  const { $, $$, esc, openModal, emptyState, notice } = RP.ui;
  const D = RP.data;
  const blank = () => ({ q: '', availability: '', interest: '', day: '', method: '' });
  let filters = blank();
  let loaded = false;

  const dayList = (m) => m.days.map((d) => D.dayNames[d]).join(', ');
  const timeRange = (m) => m.times.length > 1 ? m.times[0] + '–' + m.times[m.times.length - 1] + ' WIB (pilihan jam)' : m.times[0] + ' WIB';
  const status = (m) => '<span class="tag ' + D.availability[m.availability].cls + '">' + D.availability[m.availability].label + '</span>';
  const avatar = (m, extra = '') => '<span class="avatar avatar-' + (D.mentors.indexOf(m) % 4) + ' ' + extra + '" aria-hidden="true">' + m.initials + '</span>';

  const matches = (m) =>
    m.name.toLowerCase().includes(filters.q.trim().toLowerCase()) &&
    (!filters.availability || m.availability === filters.availability) &&
    (!filters.interest || m.interests.includes(filters.interest)) &&
    (filters.day === '' || m.days.includes(Number(filters.day))) &&
    (!filters.method || m.methods.includes(filters.method));

  const card = (m) =>
    '<article class="card card-hover mentor-card"><div class="mentor-top">' + avatar(m) + '<div><h3>' + m.name + '</h3><p class="muted small">' + m.faculty + '</p></div></div>' +
    '<div class="tags">' + status(m) + '<span class="tag tag-blue">Data simulasi</span></div><div class="tags">' + m.interests.map((i) => '<span class="tag">' + i + '</span>').join('') + '</div>' +
    '<p class="meta">' + RP.icon('calendar') + '<span>' + dayList(m) + '<br>' + timeRange(m) + '</span></p>' +
    '<button type="button" class="btn btn-secondary btn-block" data-profile="' + m.id + '">Lihat Profil</button></article>';

  function showProfile(id) {
    const m = D.mentors.find((x) => x.id === id);
    const off = m.availability === 'unavailable';
    openModal({
      title: 'Profil Pendamping',
      body: '<div class="profile-head">' + avatar(m, 'avatar-lg') + '<div><h3 style="margin:0">' + m.name + '</h3><p class="muted small">' + m.faculty + '</p><div class="tags">' + status(m) + '<span class="tag tag-blue">Data simulasi</span></div></div></div>' +
        '<h3>Tentang</h3><p><strong>' + esc(m.short) + '</strong> ' + esc(m.bio) + '</p>' +
        '<h3>Bidang minat</h3><div class="tags">' + m.interests.map((i) => '<span class="tag">' + i + '</span>').join('') + '</div>' +
        '<h3>Jadwal (dummy)</h3><p>' + dayList(m) + ' · ' + m.times.join(', ') + ' WIB</p>' +
        '<h3>Metode komunikasi</h3><p>' + m.methods.join(', ') + '</p>' +
        '<h3>Batas peran pendamping</h3>' + notice('<ul>' + D.mentorLimits.map((l) => '<li>' + l + '</li>').join('') + '</ul>', '', 'shield-check') +
        (off ? '<p class="field-error" role="status">Pendamping ini sedang tidak menerima pengajuan sesi.</p>' : ''),
      actions: [
        { label: 'Tutup' },
        off ? { label: 'Lihat pendamping lain', variant: 'btn-primary' } : { label: 'Ajukan Sesi', variant: 'btn-primary', href: '#/booking/' + m.id }
      ]
    });
  }

  RP.pages.pendamping = {
    title: 'Temui Pendamping',
    render(view) {
      const unique = (key) => Array.from(new Set(D.mentors.flatMap((m) => m[key]))).sort();
      const select = (key, label, all, options) => '<div class="field"><label for="f-' + key + '">' + label + '</label><select class="select" id="f-' + key + '" data-filter="' + key + '"><option value="">' + all + '</option>' +
        options.map(([v, t]) => '<option value="' + v + '"' + (String(filters[key]) === String(v) ? ' selected' : '') + '>' + t + '</option>').join('') + '</select></div>';
      view.innerHTML =
        '<section class="container page-head"><span class="eyebrow">Pendamping sebaya</span><h1>Kamu tidak harus menghadapi semuanya sendiri.</h1><p class="lead">Temukan pendamping sebaya untuk mendapatkan dukungan awal dalam suasana yang nyaman.</p>' +
        notice('<p><strong>Semua profil di halaman ini adalah data simulasi.</strong> Pendamping sebaya bukan psikolog atau tenaga profesional. Kamu bebas memilih sendiri; tidak ada pencocokan otomatis. Dalam keadaan darurat, buka <a href="#/bantuan/segera">Bantuan Segera</a>.</p>') + '</section>' +
        '<div class="container"><form class="card filters" id="filters" role="search"><div class="field filter-search"><label for="f-q">Cari nama pendamping</label><div class="input-icon">' + RP.icon('search') + '<input class="input" type="search" id="f-q" data-filter="q" placeholder="Ketik nama…" autocomplete="off" value="' + esc(filters.q) + '"></div></div>' +
        select('availability', 'Ketersediaan', 'Semua status', Object.entries(D.availability).map(([k, v]) => [k, v.label])) +
        select('interest', 'Bidang minat', 'Semua bidang', unique('interests').map((i) => [i, i])) +
        select('day', 'Jadwal', 'Semua hari', [1, 2, 3, 4, 5, 6].map((d) => [d, D.dayNames[d]])) +
        select('method', 'Metode komunikasi', 'Semua metode', unique('methods').map((i) => [i, i])) +
        '</form><div class="result-row"><p class="muted" id="resultCount" role="status"></p><button type="button" class="btn btn-ghost btn-sm" id="resetFilters">Atur ulang filter</button></div><div id="mentorList"></div></div>';

      const list = $('#mentorList', view);
      let timer = null;
      const update = () => {
        const found = D.mentors.filter(matches);
        $('#resultCount', view).textContent = found.length + ' pendamping ditemukan';
        list.innerHTML = found.length
          ? '<div class="grid cols-3">' + found.map(card).join('') + '</div>'
          : emptyState({ icon: 'search-x', title: 'Belum ada yang cocok', text: 'Coba kurangi filter atau gunakan nama lain.', action: '<button type="button" class="btn btn-primary" data-reset>Tampilkan semua</button>' });
      };
      const reset = () => { filters = blank(); $('#filters', view).reset(); $$('[data-filter]', view).forEach((f) => { f.value = ''; }); if (loaded) update(); };

      $('#filters', view).addEventListener('submit', (e) => e.preventDefault());
      $$('[data-filter]', view).forEach((f) => f.addEventListener('input', () => { filters[f.dataset.filter] = f.value; if (loaded) update(); }));
      $('#resetFilters', view).addEventListener('click', reset);
      list.addEventListener('click', (e) => {
        const profile = e.target.closest('[data-profile]');
        if (profile) showProfile(profile.dataset.profile);
        if (e.target.closest('[data-reset]')) reset();
      });

      if (loaded) update();
      else {
        /* Simulasi pemuatan data pada kunjungan pertama. */
        list.innerHTML = '<div class="grid cols-3" aria-busy="true"><span class="sr-only">Memuat data pendamping</span><div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div></div>';
        timer = setTimeout(() => { loaded = true; update(); }, 450);
      }
      return { cleanup: () => clearTimeout(timer) };
    }
  };

  RP.mentors = { find: (id) => D.mentors.find((m) => m.id === id), avatar, dayList };
})(window.RP);
