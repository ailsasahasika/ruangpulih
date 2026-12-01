/* Halaman 07: pengajuan jadwal pendampingan (simulasi). Catatan tidak disimpan. */
(function (RP) {
  'use strict';
  const { $, $$, esc, delay, isoDate, formatDate, refNumber, toast, confirmModal, emptyState, notice, setLoading } = RP.ui;
  const HORIZON_DAYS = 45;

  RP.pages.booking = {
    title: 'Ajukan Sesi',
    render(view, [id]) {
      const mentor = RP.mentors.find(id);
      if (!mentor || mentor.availability === 'unavailable') {
        view.innerHTML = '<div class="container narrow section">' + emptyState({
          icon: 'calendar', error: Boolean(id) && !mentor,
          title: !id ? 'Pilih pendamping terlebih dahulu' : mentor ? 'Pendamping sedang tidak tersedia' : 'Pendamping tidak ditemukan',
          text: 'Buka direktori untuk memilih pendamping yang menerima pengajuan sesi.',
          action: '<a class="btn btn-primary" href="#/pendamping">Lihat Pendamping</a>' }) + '</div>';
        return;
      }

      const today = new Date(); today.setHours(0, 0, 0, 0);
      const last = new Date(today); last.setDate(last.getDate() + HORIZON_DAYS);
      const firstMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      const lastMonth = new Date(last.getFullYear(), last.getMonth(), 1);
      let month = new Date(firstMonth);
      const preferred = RP.store.data.settings.preference;
      const pick = { date: '', time: '', method: mentor.methods.includes(preferred) ? preferred : '' };
      let alive = true;

      const isOpen = (d) => d > today && d <= last && mentor.days.includes(d.getDay());
      const taken = (date, time) => RP.store.data.bookings.some((b) => b.date === date && b.time === time && b.status !== 'Dibatalkan');

      view.innerHTML =
        '<div class="container section-tight" id="bookingBox"><a class="back-link" href="#/pendamping">' + RP.icon('arrow-left') + 'Direktori pendamping</a><h1>Ajukan jadwal pendampingan</h1><p class="lead">Semua jadwal adalah data dummy. Pengajuan tidak benar-benar memesan waktu siapa pun.</p>' +
        '<div class="booking-layout"><aside class="card booking-aside" aria-label="Pendamping terpilih"><div class="profile-head">' + RP.mentors.avatar(mentor, 'avatar-lg') + '<div><h2 style="font-size:19px;margin:0">' + mentor.name + '</h2><p class="muted small">' + mentor.faculty + '</p></div></div><div class="tags" style="margin:14px 0"><span class="tag tag-blue">Data simulasi</span><span class="tag">Pendamping sebaya</span></div><p class="meta">' + RP.icon('calendar') + RP.mentors.dayList(mentor) + '</p><p class="meta">' + RP.icon('message-circle') + mentor.methods.join(', ') + '</p><p class="small muted" style="margin:14px 0 0">' + esc(mentor.short) + '</p></aside>' +
        '<form class="stack" id="bookingForm" novalidate>' +
        '<fieldset class="card"><legend>1. Pilih tanggal</legend><div class="calendar-head"><button type="button" class="icon-btn" id="prevMonth" aria-label="Bulan sebelumnya">' + RP.icon('chevron-left') + '</button><strong id="monthLabel" aria-live="polite"></strong><button type="button" class="icon-btn" id="nextMonth" aria-label="Bulan berikutnya">' + RP.icon('chevron-right') + '</button></div><div class="calendar" id="calendar"></div><p class="small muted" style="margin:12px 0 0">Tanggal berlatar hijau dapat dipilih.</p></fieldset>' +
        '<fieldset class="card"><legend>2. Pilih jam (WIB)</legend><div class="slots" id="slots"></div></fieldset>' +
        '<fieldset class="card"><legend>3. Metode komunikasi</legend><div class="slots">' + mentor.methods.map((m) => '<button type="button" class="chip" aria-pressed="' + (pick.method === m) + '" data-method="' + m + '">' + RP.icon('check') + m + '</button>').join('') + '</div></fieldset>' +
        '<div class="card field"><label for="note">Catatan (opsional)</label><textarea class="textarea textarea-sm" id="note" maxlength="300" autocomplete="off" spellcheck="false" placeholder="Misalnya: aku lebih nyaman mulai lewat teks."></textarea><span class="muted small">Catatan tidak disimpan atau dikirim. Hindari identitas pribadi.</span></div>' +
        '<label class="check"><input type="checkbox" id="consent"><span>Saya memahami bahwa ini simulasi, pendamping bukan tenaga profesional, dan jadwal tidak benar-benar dipesan.</span></label>' +
        '<p class="field-error" id="bookingError" role="alert"></p>' +
        '<div class="btn-row"><a class="btn btn-ghost" href="#/pendamping">' + RP.icon('arrow-left') + 'Kembali</a><button type="button" class="btn btn-secondary push" id="cancelBooking">Batalkan</button><button type="submit" class="btn btn-primary" id="submitBooking">Ajukan Sesi</button></div></form></div></div>';

      const error = $('#bookingError', view);

      function paintCalendar() {
        const y = month.getFullYear(), m = month.getMonth();
        $('#monthLabel', view).textContent = month.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
        $('#prevMonth', view).disabled = month <= firstMonth;
        $('#nextMonth', view).disabled = month >= lastMonth;
        let html = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d) => '<span class="cal-dow">' + d + '</span>').join('');
        html += '<span></span>'.repeat((new Date(y, m, 1).getDay() + 6) % 7);
        const count = new Date(y, m + 1, 0).getDate();
        for (let n = 1; n <= count; n++) {
          const d = new Date(y, m, n), iso = isoDate(d);
          html += '<button type="button" class="cal-day' + (d.getTime() === today.getTime() ? ' is-today' : '') + '" data-date="' + iso + '" aria-label="' + formatDate(iso) + '" aria-pressed="' + (pick.date === iso) + '"' + (isOpen(d) ? '' : ' disabled') + '>' + n + '</button>';
        }
        $('#calendar', view).innerHTML = html;
      }

      function paintSlots() {
        $('#slots', view).innerHTML = pick.date
          ? mentor.times.map((t) => {
              const used = taken(pick.date, t);
              return '<button type="button" class="chip" data-time="' + t + '" aria-pressed="' + (pick.time === t) + '"' + (used ? ' disabled title="Sudah ada pengajuanmu pada jam ini"' : '') + '>' + RP.icon('check') + t + (used ? ' (sudah diajukan)' : '') + '</button>';
            }).join('')
          : '<p class="muted small" style="margin:0">Pilih tanggal untuk melihat jam yang tersedia.</p>';
      }

      paintCalendar();
      paintSlots();
      $('#prevMonth', view).addEventListener('click', () => { month = new Date(month.getFullYear(), month.getMonth() - 1, 1); paintCalendar(); });
      $('#nextMonth', view).addEventListener('click', () => { month = new Date(month.getFullYear(), month.getMonth() + 1, 1); paintCalendar(); });

      const form = $('#bookingForm', view);
      form.addEventListener('click', (e) => {
        const day = e.target.closest('[data-date]');
        const time = e.target.closest('[data-time]');
        const method = e.target.closest('[data-method]');
        if (day) { pick.date = day.dataset.date; pick.time = ''; paintCalendar(); paintSlots(); $('[data-date="' + pick.date + '"]', view).focus(); }
        if (time) { pick.time = time.dataset.time; $$('[data-time]', view).forEach((b) => b.setAttribute('aria-pressed', String(b === time))); }
        if (method) { pick.method = method.dataset.method; $$('[data-method]', view).forEach((b) => b.setAttribute('aria-pressed', String(b === method))); }
        if (day || time || method) error.textContent = '';
      });
      $('#consent', view).addEventListener('change', () => { error.textContent = ''; });

      $('#cancelBooking', view).addEventListener('click', () => confirmModal({ title: 'Batalkan pengajuan?', text: 'Pilihan jadwalmu akan dikosongkan.', confirmLabel: 'Ya, batalkan', danger: true, onConfirm: () => { toast('Pengajuan dibatalkan.'); RP.nav.go('#/pendamping'); } }));

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const missing = [];
        if (!pick.date) missing.push('tanggal');
        if (!pick.time) missing.push('jam');
        if (!pick.method) missing.push('metode komunikasi');
        if (!$('#consent', view).checked) missing.push('persetujuan');
        if (missing.length) { error.textContent = 'Lengkapi dulu: ' + missing.join(', ') + '.'; return; }

        confirmModal({
          title: 'Ajukan sesi (simulasi)?', text: mentor.name + ' · ' + formatDate(pick.date) + ' · ' + pick.time + ' WIB · ' + pick.method, confirmLabel: 'Ya, ajukan',
          onConfirm: async () => {
            setLoading($('#submitBooking', view), 'Memproses…');
            await delay(800);
            if (!alive) return;
            const ref = refNumber('SS');
            RP.store.data.bookings.unshift({ ref, mentorId: mentor.id, date: pick.date, time: pick.time, method: pick.method, status: 'Menunggu Konfirmasi (Simulasi)', created: isoDate(new Date()) });
            RP.store.log('Pengajuan sesi dengan ' + mentor.name, 'Menunggu (Simulasi)');
            $('#bookingBox', view).innerHTML =
              '<div class="card success page" role="status"><div class="success-icon">' + RP.icon('circle-check') + '</div><h1 id="successTitle" tabindex="-1">Pengajuan berhasil disimulasikan.</h1><p>Status: <span class="tag tag-warn">Menunggu Konfirmasi (Simulasi)</span></p><div class="ref">' + ref + '</div>' +
              '<p><strong>' + mentor.name + '</strong><br>' + formatDate(pick.date) + ' · ' + pick.time + ' WIB · ' + pick.method + '</p>' +
              notice('<p>Jadwal ini <strong>tidak benar-benar dipesan</strong> dan tidak ada pendamping yang menerima pengajuanmu.</p>') +
              '<div class="actions btn-row center-row"><a class="btn btn-secondary" href="#/pendamping">Direktori Pendamping</a><a class="btn btn-primary" href="#/dashboard/jadwal">Lihat Jadwal Saya</a></div></div>';
            window.scrollTo({ top: 0 });
            $('#successTitle', view).focus({ preventScroll: true });
            toast('Pengajuan sesi disimulasikan.');
          }
        });
      });
      return { cleanup: () => { alive = false; } };
    }
  };
})(window.RP);
