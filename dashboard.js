/* Halaman 10: dashboard dari data dummy dan data sementara di peramban. */
(function (RP) {
  'use strict';
  const { $, $$, esc, isoDate, formatDate, toast, openModal, confirmModal, emptyState, notice } = RP.ui;

  const SECTIONS = [['overview', 'Overview', 'layout-dashboard'], ['cerita', 'Cerita Saya', 'file-text'], ['jadwal', 'Jadwal Pendampingan', 'calendar'], ['pengaturan', 'Pengaturan', 'settings']];
  const tag = (status) => '<span class="tag ' + (status.startsWith('Menunggu') ? 'tag-warn' : status === 'Dibatalkan' ? 'tag-off' : 'tag-ok') + '">' + esc(status) + '</span>';
  const mentorName = (id) => (RP.mentors.find(id) || { name: 'Pendamping' }).name;
  const example = (item) => item.example ? ' <span class="tag tag-blue">Contoh</span>' : '';
  const active = () => RP.store.data.bookings.filter((b) => b.status !== 'Dibatalkan');

  const bookingItem = (b) =>
    '<li><div><p><strong>' + mentorName(b.mentorId) + '</strong>' + example(b) + '</p><p class="muted small">' + formatDate(b.date) + ' · ' + b.time + ' WIB · ' + esc(b.method) + '</p></div><div class="mini-actions">' + tag(b.status) +
    (b.status !== 'Dibatalkan' ? '<button type="button" class="btn btn-ghost btn-sm" data-cancel="' + esc(b.ref) + '">Batalkan sesi</button>' : '') + '</div></li>';

  function overview() {
    const data = RP.store.data;
    const latest = data.activity[0];
    const today = isoDate(new Date());
    const next = active().filter((b) => b.date >= today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))[0];
    const stat = (value, label, cls = '') => '<div class="card stat"><span>' + label + '</span><strong class="' + cls + '">' + esc(value) + '</strong></div>';
    return '<div class="grid stats">' + stat(data.stories.length, 'Total cerita simulasi') + stat(active().length, 'Pengajuan pendampingan') + stat(latest ? latest.text : 'Belum ada', 'Aktivitas terbaru', 'stat-text') + '</div>' +
      '<section class="card"><h2 style="font-size:20px">Aktivitas terakhir</h2>' + (data.activity.length
        ? '<ul class="list">' + data.activity.slice(0, 6).map((a) => '<li><div><p><strong>' + esc(a.text) + '</strong></p><p class="muted small">' + formatDate(a.date) + '</p></div>' + tag(a.status) + '</li>').join('') + '</ul>'
        : emptyState({ icon: 'activity', title: 'Belum ada aktivitas', text: 'Aktivitas simulasimu akan muncul di sini.', action: '<a class="btn btn-primary" href="#/dukungan">Mulai Bercerita</a>' })) + '</section>' +
      '<section class="card"><h2 style="font-size:20px">Sesi mendatang</h2>' + (next
        ? '<ul class="list">' + bookingItem(next) + '</ul>'
        : emptyState({ icon: 'calendar', title: 'Belum ada sesi mendatang', text: 'Kamu bisa melihat pendamping kapan pun siap.', action: '<a class="btn btn-secondary" href="#/pendamping">Lihat Pendamping</a>' })) + '</section>';
  }

  function stories() {
    const list = RP.store.data.stories;
    return (RP.story.hasDraft() ? notice('<p>Ada draft di tab ini yang belum dikirim. <a href="#/cerita">Lanjutkan draft</a></p>', '', 'pen-line') : '') +
      notice('<p>Hanya nomor, tanggal, dan status yang dicatat. <strong>Isi cerita tidak pernah disimpan.</strong></p>', '', 'lock') +
      '<section class="card">' + (list.length
        ? '<ul class="list">' + list.map((s) => '<li><div><p><strong>' + esc(s.ref) + '</strong>' + example(s) + '</p><p class="muted small">' + formatDate(s.date) + '</p></div><div class="mini-actions">' + tag(s.status) + '<button type="button" class="btn btn-ghost btn-sm" data-remove="' + esc(s.ref) + '" aria-label="Hapus catatan ' + esc(s.ref) + '">' + RP.icon('trash-2') + 'Hapus</button></div></li>').join('') + '</ul>'
        : emptyState({ icon: 'file-text', title: 'Belum ada cerita simulasi', text: 'Mulailah ketika kamu merasa siap.', action: '<a class="btn btn-primary" href="#/cerita">Tulis cerita</a>' })) + '</section>';
  }

  function schedule() {
    const list = RP.store.data.bookings;
    return notice('<p>Semua jadwal adalah simulasi dan tidak benar-benar dipesan.</p>') +
      '<section class="card">' + (list.length
        ? '<ul class="list">' + list.map(bookingItem).join('') + '</ul>'
        : emptyState({ icon: 'calendar', title: 'Belum ada pengajuan', text: 'Pengajuan sesi simulasimu akan tampil di sini.', action: '<a class="btn btn-primary" href="#/pendamping">Cari Pendamping</a>' })) + '</section>';
  }

  function settings() {
    const s = RP.store.data.settings;
    const toggle = (key, title, hint) => '<label class="check"><input type="checkbox" data-setting="' + key + '"' + (s[key] ? ' checked' : '') + '><span>' + title + '<small>' + hint + '</small></span></label>';
    return '<form class="card stack" id="settingsForm"><div class="field"><label for="nick">Nama samaran</label><input class="input" id="nick" maxlength="30" autocomplete="off" spellcheck="false" placeholder="Contoh: Daun Pagi" value="' + esc(RP.story.alias()) + '"><span class="muted small">Dipakai di Ruang Cerita. Hanya di memori tab, hilang jika halaman dimuat ulang.</span></div>' +
      '<div class="field"><label for="pref">Preferensi metode komunikasi</label><select class="select" id="pref">' + ['Chat', 'Panggilan suara', 'Panggilan video', 'Tatap muka'].map((m) => '<option' + (s.preference === m ? ' selected' : '') + '>' + m + '</option>').join('') + '</select></div>' +
      '<fieldset class="stack"><legend>Notifikasi (simulasi)</legend>' + toggle('notifSession', 'Pengingat sesi', 'Tidak ada notifikasi sungguhan yang dikirim.') + toggle('notifArticle', 'Artikel baru', 'Hanya memperagakan pengaturan.') + '</fieldset>' +
      '<div class="btn-row start-row"><button type="submit" class="btn btn-primary">Simpan pengaturan</button></div></form>' +
      '<section class="card"><h2 style="font-size:20px">Hapus data simulasi</h2><p class="muted">Menghapus catatan cerita, jadwal, aktivitas, preferensi, serta draft di tab ini. Riwayat peramban tidak ikut terhapus.</p><button type="button" class="btn btn-danger" data-wipe>' + RP.icon('trash-2') + 'Hapus data simulasi</button></section>';
  }

  const VIEWS = { overview, cerita: stories, jadwal: schedule, pengaturan: settings };

  function wipe() { RP.store.clear(); RP.story.reset(); }

  RP.pages.dashboard = {
    title: 'Dashboard',
    render(view, [requested]) {
      const key = Object.prototype.hasOwnProperty.call(VIEWS, requested) ? requested : 'overview';
      const label = SECTIONS.find((s) => s[0] === key)[1];

      const draw = () => {
        const alias = RP.story.alias().trim();
        view.innerHTML = '<div class="container dash"><aside class="card sidebar" aria-label="Menu dashboard">' +
          SECTIONS.map(([id, text, icon]) => '<a href="#/dashboard/' + id + '"' + (id === key ? ' aria-current="page"' : '') + '>' + RP.icon(icon) + text + '</a>').join('') +
          '<button type="button" data-logout>' + RP.icon('log-out') + 'Keluar</button></aside><div class="stack"><div><span class="eyebrow">' + label + ' · Data simulasi</span><h1 style="margin-bottom:6px">Halo, Teman Pulih.</h1><p class="muted" style="margin:0">' +
          (alias ? 'Nama samaranmu: <strong>' + esc(alias) + '</strong>. ' : '') + 'Data di halaman ini bersifat dummy atau sementara di perambanmu.</p></div>' + VIEWS[key]() + '</div></div>';
        bind();
      };

      const bind = () => {
        $('[data-logout]', view).addEventListener('click', () => openModal({
          title: 'Keluar dari dashboard?', body: '<p>Prototype ini tidak memakai akun. Kamu bisa kembali ke Beranda, sekaligus menghapus data simulasi bila perangkat ini dipakai bersama.</p>',
          actions: [
            { label: 'Hapus data & keluar', variant: 'btn-danger', onClick: () => { wipe(); toast('Data simulasi dihapus.'); RP.nav.go('#/'); } },
            { label: 'Keluar saja', variant: 'btn-primary', onClick: () => RP.nav.go('#/') }
          ]
        }));
        $$('[data-cancel]', view).forEach((b) => b.addEventListener('click', () => confirmModal({
          title: 'Batalkan sesi ini?', text: 'Status pengajuan simulasi akan menjadi "Dibatalkan".', confirmLabel: 'Ya, batalkan sesi', danger: true,
          onConfirm: () => {
            const booking = RP.store.data.bookings.find((x) => x.ref === b.dataset.cancel);
            booking.status = 'Dibatalkan';
            RP.store.log('Sesi dengan ' + mentorName(booking.mentorId) + ' dibatalkan', 'Dibatalkan');
            draw();
            toast('Sesi simulasi dibatalkan.');
          }
        })));
        $$('[data-remove]', view).forEach((b) => b.addEventListener('click', () => confirmModal({
          title: 'Hapus catatan cerita?', text: 'Catatan ' + b.dataset.remove + ' akan dihapus dari daftar.', confirmLabel: 'Hapus', danger: true,
          onConfirm: () => {
            const data = RP.store.data;
            data.stories = data.stories.filter((s) => s.ref !== b.dataset.remove);
            data.activity = data.activity.filter((a) => !a.text.includes(b.dataset.remove));
            RP.store.save();
            draw();
            toast('Catatan dihapus.');
          }
        })));
        const form = $('#settingsForm', view);
        if (form) form.addEventListener('submit', (e) => {
          e.preventDefault();
          const s = RP.store.data.settings;
          s.preference = $('#pref', view).value;
          $$('[data-setting]', view).forEach((c) => { s[c.dataset.setting] = c.checked; });
          RP.story.setAlias($('#nick', view).value.trim());
          RP.store.save();
          draw();
          toast('Pengaturan disimpan (simulasi).');
        });
        const wipeButton = $('[data-wipe]', view);
        if (wipeButton) wipeButton.addEventListener('click', () => confirmModal({
          title: 'Hapus semua data simulasi?', text: 'Tindakan ini tidak dapat dibatalkan.', confirmLabel: 'Ya, hapus semua', danger: true,
          onConfirm: () => { wipe(); draw(); toast('Semua data simulasi dihapus.'); }
        }));
      };

      draw();
    }
  };
})(window.RP);
