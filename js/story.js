/* Pilih dukungan, mood check-in, Ruang Cerita, dan konfirmasi.
   Isi cerita dan audio HANYA ada di memori: tidak disimpan dan tidak dikirim. */
(function (RP) {
  'use strict';
  const { $, $$, esc, delay, isoDate, refNumber, toast, openModal, confirmModal, emptyState, progress, notice, setLoading, radioGroup, onExit } = RP.ui;
  const D = RP.data;
  const MAX_CHARS = 3000;
  const MAX_SECONDS = 300;

  const blank = () => ({ anonymous: true, alias: '', categories: [], tab: 'text', text: '', audio: null, followUp: '', draftSaved: false });
  let draft = blank();
  let mood = '';

  function discardAudio() {
    if (draft.audio && draft.audio.url) URL.revokeObjectURL(draft.audio.url);
    draft.audio = null;
  }
  function resetStory() { discardAudio(); draft = blank(); mood = ''; }

  const hasText = () => draft.text.trim().length > 0;
  const hasContent = () => hasText() || Boolean(draft.audio);
  const clock = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const displayName = () => draft.anonymous || !draft.alias.trim() ? 'Anonim' : draft.alias.trim();
  const methodLabel = () => {
    if (hasText() && draft.audio) return 'Tulisan dan voice note';
    if (hasText()) return 'Tulisan (' + draft.text.trim().length + ' karakter)';
    if (draft.audio) return 'Voice note ' + clock(draft.audio.seconds) + (draft.audio.url ? '' : ' (simulasi)');
    return 'Tanpa isi cerita';
  };

  const emergency =
    '<div class="emergency-numbers"><a class="btn btn-danger btn-sm" href="tel:112">' + RP.icon('phone-call') + 'Hubungi 112</a>' +
    '<a class="btn btn-secondary btn-sm" href="tel:110">Polisi 110</a><a class="btn btn-secondary btn-sm" href="#/bantuan/segera">Lihat bantuan segera</a></div>';

  /* ================= Halaman 02: Pilih dukungan ================= */
  RP.pages.dukungan = {
    title: 'Pilih Dukungan',
    render(view) {
      let selected = null;
      view.innerHTML =
        '<section class="container page-head center"><h1>Apa yang sedang kamu butuhkan hari ini?</h1><p class="lead">Tidak ada cara yang salah untuk memulai. Pilih yang paling nyaman untukmu.</p></section>' +
        '<div class="container"><div class="grid cols-3" role="radiogroup" aria-label="Pilihan dukungan">' +
        D.choices.map((c) => '<button type="button" class="card card-hover choice" role="radio" aria-checked="false" data-value="' + c.value + '"><span class="choice-mark">' + RP.icon('check') + '</span><span class="icon-badge">' + RP.icon(c.icon) + '</span><h2>' + c.title + '</h2><span class="choice-desc">' + c.desc + '</span></button>').join('') +
        '</div><div class="actions center"><button type="button" class="btn btn-primary" id="goChoice" disabled>Lanjutkan ' + RP.icon('arrow-right', 'icon-move') + '</button><p class="muted small" style="margin-top:14px">Tidak perlu login atau membuat akun.</p></div></div>';
      radioGroup($('[role="radiogroup"]', view), (value) => {
        selected = D.choices.find((c) => c.value === value);
        $('#goChoice', view).disabled = false;
      });
      $('#goChoice', view).addEventListener('click', () => { if (selected) RP.nav.go(selected.href); });
    }
  };

  /* ================= Halaman 03: Mood check-in ================= */
  RP.pages.mood = {
    title: 'Mood Check-in',
    render(view) {
      view.innerHTML =
        '<div class="container section-tight" style="max-width:960px">' + progress(1, 'Mood check-in') +
        '<div id="moodAsk"><div class="center"><h1>Bagaimana perasaanmu saat ini?</h1><p class="lead">Pilih satu yang paling mendekati. Ini bukan diagnosis, dan kamu boleh melewatinya.</p></div>' +
        '<div class="mood-grid" role="radiogroup" aria-label="Perasaan saat ini">' +
        D.moods.map((m) => '<button type="button" class="card card-hover choice mood" role="radio" aria-checked="' + (mood === m.value) + '" data-value="' + m.value + '"><span class="choice-mark">' + RP.icon('check') + '</span><span class="icon-badge">' + RP.icon(m.icon) + '</span><strong>' + m.label + '</strong></button>').join('') +
        '</div><div id="unsafeInfo" aria-live="polite"></div>' +
        '<div class="actions btn-row center-row"><button type="button" class="btn btn-secondary" id="skipMood">Lewati</button><button type="button" class="btn btn-primary" id="nextMood"' + (mood ? '' : ' disabled') + '>Lanjutkan ' + RP.icon('arrow-right', 'icon-move') + '</button></div></div></div>';

      const showUnsafe = () => {
        $('#unsafeInfo', view).innerHTML = mood === 'unsafe'
          ? '<div style="margin-top:20px">' + notice('<h3>Keselamatanmu yang utama</h3><p>Jika kamu sedang dalam bahaya, jangan menunggu pendamping. Pergi ke tempat yang aman, hubungi orang tepercaya, atau hubungi layanan darurat.</p>' + emergency, 'danger') + '</div>'
          : '';
      };
      showUnsafe();
      radioGroup($('[role="radiogroup"]', view), (value) => { mood = value; $('#nextMood', view).disabled = false; showUnsafe(); });
      $('#skipMood', view).addEventListener('click', () => { mood = ''; RP.nav.go('#/cerita'); });
      $('#nextMood', view).addEventListener('click', () => {
        $('#moodAsk', view).innerHTML =
          '<div class="card success page"><div class="success-icon">' + RP.icon('heart-handshake') + '</div><h1>Terima kasih sudah berbagi.</h1><p class="lead">Kamu tidak perlu menghadapi semuanya sendirian. Kita bisa mulai perlahan.</p>' +
          (mood === 'unsafe' ? notice('<p><strong>Merasa tidak aman?</strong> Dahulukan bantuan segera.</p>' + emergency, 'danger') : '') +
          '<div class="actions btn-row center-row"><a class="btn btn-secondary" href="#/pendamping">Lihat pendamping</a><a class="btn btn-primary" href="#/cerita">Masuk ke Ruang Cerita ' + RP.icon('arrow-right', 'icon-move') + '</a></div></div>';
        window.scrollTo({ top: 0 });
      });
    }
  };

  /* ================= Halaman 04: Ruang Cerita ================= */
  RP.pages.cerita = {
    title: 'Ruang Cerita',
    render(view) {
      const tabBtn = (id, icon, label) => '<button type="button" class="tab" role="tab" id="tab-' + id + '" data-tab="' + id + '" aria-controls="panel-' + id + '" aria-selected="' + (draft.tab === id) + '" tabindex="' + (draft.tab === id ? 0 : -1) + '">' + RP.icon(icon) + label + '</button>';
      view.innerHTML =
        '<div class="container narrow section-tight">' + progress(2, 'Ruang Cerita') +
        '<h1>Ceritakan apa yang ingin kamu sampaikan.</h1><p class="lead">Kamu tidak harus menceritakan semuanya sekaligus. Mulailah dari bagian yang paling nyaman untukmu.</p>' +
        '<div class="journal">' +
        notice('<p><strong>Ini simulasi.</strong> Gunakan cerita fiktif. Isi cerita dan audio tidak dikirim atau disimpan, dan akan hilang saat halaman dimuat ulang. <a href="#/bantuan">Buka Pusat Bantuan</a></p>', '', 'lock') +

        '<fieldset class="card journal-card"><legend>Identitas</legend><div class="stack">' +
        '<label class="check"><input type="checkbox" id="anon"' + (draft.anonymous ? ' checked' : '') + '><span>Tetap anonim<small>Hilangkan centang untuk memakai nama panggilan.</small></span></label>' +
        '<div class="field"><label for="alias">Nama samaran (opsional)</label><input class="input" id="alias" maxlength="30" autocomplete="off" spellcheck="false" placeholder="Contoh: Daun Pagi" value="' + esc(draft.alias) + '"' + (draft.anonymous ? ' disabled' : '') + '><span class="muted small">Jangan gunakan nama lengkap atau NIM.</span></div></div></fieldset>' +

        '<fieldset class="card journal-card"><legend>Kategori cerita</legend><p class="muted small">Opsional, boleh lebih dari satu.</p><div class="chips" id="categories">' +
        D.categories.map((c) => '<button type="button" class="chip" aria-pressed="' + draft.categories.includes(c) + '" data-category="' + c + '">' + RP.icon('check') + c + '</button>').join('') + '</div></fieldset>' +

        '<section class="card journal-card" id="storyBox" aria-label="Cara bercerita"><div class="tabs" role="tablist" aria-label="Cara bercerita">' + tabBtn('text', 'pen-line', 'Tulis Cerita') + tabBtn('voice', 'mic', 'Voice Note') + '</div>' +
        '<div role="tabpanel" id="panel-text" aria-labelledby="tab-text"' + (draft.tab !== 'text' ? ' hidden' : '') + '><label class="sr-only" for="story">Ceritamu</label>' +
        '<textarea class="textarea" id="story" maxlength="' + MAX_CHARS + '" placeholder="Aku ingin bercerita tentang..." autocomplete="off" spellcheck="false">' + esc(draft.text) + '</textarea>' +
        '<div class="counter-row"><span class="counter" id="counter"></span><div class="mini-actions"><button type="button" class="btn btn-ghost btn-sm" id="clearText">' + RP.icon('eraser') + 'Bersihkan</button><button type="button" class="btn btn-secondary btn-sm" data-save-draft>' + RP.icon('save') + 'Draft</button></div></div></div>' +
        '<div role="tabpanel" id="panel-voice" aria-labelledby="tab-voice"' + (draft.tab !== 'voice' ? ' hidden' : '') + '><div class="recorder" id="recorder"><div class="mic-orb">' + RP.icon('mic') + '</div><p class="duration" id="duration" aria-label="Durasi audio">00:00</p><p class="rec-status" id="recStatus" role="status"></p><div class="play-track" aria-hidden="true"><span id="playBar"></span></div>' +
        '<div class="rec-buttons"><button type="button" class="btn btn-primary" id="recStart">' + RP.icon('mic') + 'Mulai rekam</button><button type="button" class="btn btn-secondary" id="recStop">' + RP.icon('square') + 'Stop</button><button type="button" class="btn btn-secondary" id="recPlay"></button><button type="button" class="btn btn-secondary" id="recDelete">' + RP.icon('trash-2') + 'Hapus</button></div>' +
        '<label class="check" style="text-align:left"><input type="checkbox" id="simulate"><span>Gunakan rekaman simulasi (tanpa mikrofon)<small>Jika tidak dicentang, peramban akan meminta izin mikrofon. Audio tetap di perangkatmu, maksimal 5 menit.</small></span></label><div id="micError"></div></div></div></section>' +

        '<fieldset class="card journal-card" id="followBox"><legend>Tindak lanjut yang kamu inginkan</legend><div class="stack">' +
        D.followUps.map((f) => '<label class="check"><input type="radio" name="follow" value="' + f.value + '"' + (draft.followUp === f.value ? ' checked' : '') + '><span>' + f.label + '<small>' + f.hint + '</small></span></label>').join('') +
        '</div><p class="field-error" id="followError" role="alert"></p></fieldset>' +

        '<p class="field-error" id="formError" role="alert"></p>' +
        '<div class="btn-row"><button type="button" class="btn btn-ghost" id="backStory">' + RP.icon('arrow-left') + 'Kembali</button><button type="button" class="btn btn-secondary push" data-save-draft>' + RP.icon('save') + 'Simpan Draft</button><button type="button" class="btn btn-primary" id="nextStory">Lanjutkan ' + RP.icon('arrow-right', 'icon-move') + '</button></div>' +
        '<p class="center small"><a class="text-link" href="#/bantuan">' + RP.icon('life-buoy') + 'Butuh bantuan sekarang? Buka Pusat Bantuan</a></p></div></div>';

      const textarea = $('#story', view);
      const clearErrors = () => { $('#formError', view).textContent = ''; $('#followError', view).textContent = ''; $('#storyBox', view).classList.remove('has-error'); };
      const updateCounter = () => {
        const counter = $('#counter', view);
        counter.textContent = textarea.value.length + ' / ' + MAX_CHARS + ' karakter';
        counter.classList.toggle('is-near', textarea.value.length >= MAX_CHARS * .9);
      };
      updateCounter();

      $('#anon', view).addEventListener('change', (e) => { draft.anonymous = e.target.checked; $('#alias', view).disabled = draft.anonymous; if (!draft.anonymous) $('#alias', view).focus(); });
      $('#alias', view).addEventListener('input', (e) => { draft.alias = e.target.value; });
      textarea.addEventListener('input', () => { draft.text = textarea.value; updateCounter(); clearErrors(); });
      $('#categories', view).addEventListener('click', (e) => {
        const chip = e.target.closest('[data-category]');
        if (!chip) return;
        const name = chip.dataset.category;
        const on = !draft.categories.includes(name);
        /* "Belum tahu" tidak digabung dengan kategori lain. */
        if (on && name === 'Belum tahu') draft.categories = [name];
        else if (on) draft.categories = draft.categories.filter((c) => c !== 'Belum tahu').concat(name);
        else draft.categories = draft.categories.filter((c) => c !== name);
        $$('[data-category]', view).forEach((c) => c.setAttribute('aria-pressed', String(draft.categories.includes(c.dataset.category))));
      });
      $$('input[name="follow"]', view).forEach((r) => r.addEventListener('change', () => { draft.followUp = r.value; clearErrors(); }));

      $('#clearText', view).addEventListener('click', () => {
        if (!textarea.value) { toast('Kolom cerita sudah kosong.'); return; }
        confirmModal({ title: 'Bersihkan tulisan?', text: 'Tulisan di kolom cerita akan dihapus.', confirmLabel: 'Ya, bersihkan', danger: true, onConfirm: () => { draft.text = ''; textarea.value = ''; updateCounter(); toast('Tulisan dibersihkan.'); } });
      });
      $$('[data-save-draft]', view).forEach((b) => b.addEventListener('click', () => {
        if (!hasContent() && !draft.categories.length) { toast('Belum ada yang bisa disimpan sebagai draft.', 'error'); return; }
        draft.draftSaved = true;
        toast('Draft disimpan sementara di tab ini. Hilang jika halaman dimuat ulang.');
      }));

      /* ---------- Tab ---------- */
      const tabs = $$('[role="tab"]', view);
      const selectTab = (id) => {
        if (draft.tab !== id) recorder.halt();
        draft.tab = id;
        tabs.forEach((t) => { const on = t.dataset.tab === id; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; $('#panel-' + t.dataset.tab, view).hidden = !on; });
      };
      tabs.forEach((t, i) => {
        t.addEventListener('click', () => selectTab(t.dataset.tab));
        t.addEventListener('keydown', (e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          const next = tabs[(i + 1) % tabs.length]; next.focus(); selectTab(next.dataset.tab);
        });
      });

      const recorder = createRecorder(view, clearErrors);

      $('#backStory', view).addEventListener('click', () => { if (window.history.length > 1) window.history.back(); else RP.nav.go('#/dukungan'); });
      $('#nextStory', view).addEventListener('click', () => {
        clearErrors();
        if (recorder.isBusy()) { $('#formError', view).textContent = 'Rekaman masih berjalan. Tekan Stop terlebih dahulu.'; return; }
        if (!draft.followUp) {
          $('#followError', view).textContent = 'Pilih salah satu tindak lanjut agar kami tahu langkah berikutnya.';
          $('input[name="follow"]', view).focus();
          return;
        }
        if (draft.followUp === 'info') { RP.nav.go('#/bantuan/dari-cerita'); return; }
        if (draft.followUp === 'share' && !hasContent()) {
          $('#storyBox', view).classList.add('has-error');
          $('#formError', view).textContent = 'Untuk menyampaikan cerita, tulis beberapa kata atau rekam voice note. Sesingkat apa pun boleh.';
          if (draft.tab === 'text') textarea.focus(); else $('#recStart', view).focus();
          return;
        }
        RP.nav.go('#/konfirmasi');
      });

      return { cleanup: () => recorder.halt() };
    }
  };

  /* ---------- Perekam suara (MediaRecorder atau simulasi) ---------- */
  let activeRecorder = null;

  function createRecorder(view, onChange) {
    const el = (id) => $('#' + id, view);
    let state = 'idle'; /* idle | asking | recording | playing */
    let media = null, stream = null, timer = null, player = null, seconds = 0, position = 0, token = 0;

    function paint(message) {
      const audio = draft.audio;
      el('recorder').classList.toggle('is-recording', state === 'recording');
      el('duration').textContent = state === 'recording' ? clock(seconds) : state === 'playing' ? clock(position) + ' / ' + clock(audio.seconds) : clock(audio ? audio.seconds : 0);
      el('recStart').disabled = state !== 'idle' || Boolean(audio);
      el('recStop').disabled = state !== 'recording' && state !== 'playing';
      el('recPlay').disabled = !audio || (state !== 'idle' && state !== 'playing');
      el('recPlay').innerHTML = state === 'playing' ? RP.icon('pause') + 'Jeda' : RP.icon('play') + 'Putar';
      el('recDelete').disabled = !audio || state === 'recording';
      el('simulate').disabled = state !== 'idle';
      el('playBar').style.width = state === 'playing' && audio ? Math.min(100, position / audio.seconds * 100) + '%' : '0';
      if (message !== undefined) el('recStatus').textContent = message;
    }

    const releaseMic = () => { if (stream) stream.getTracks().forEach((t) => t.stop()); stream = null; };
    const stopTimer = () => { clearInterval(timer); timer = null; };

    function beginTimer() {
      seconds = 0;
      const started = Date.now();
      timer = setInterval(() => { seconds = Math.floor((Date.now() - started) / 1000); paint(); if (seconds >= MAX_SECONDS) stopRecording(); }, 250);
    }

    async function start() {
      el('micError').innerHTML = '';
      onChange();
      if (el('simulate').checked) { state = 'recording'; beginTimer(); paint('Merekam (simulasi). Tidak ada suara yang ditangkap.'); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { micFailed('Perekaman tidak didukung di peramban atau alamat ini.'); return; }
      state = 'asking';
      paint('Menunggu izin mikrofon…');
      const mine = ++token;
      try {
        const granted = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (mine !== token) { granted.getTracks().forEach((t) => t.stop()); return; }
        stream = granted;
        const chunks = [];
        media = new MediaRecorder(stream);
        media.addEventListener('dataavailable', (e) => { if (e.data.size) chunks.push(e.data); });
        media.addEventListener('stop', () => {
          releaseMic();
          if (mine !== token) return;
          const blob = new Blob(chunks, { type: media.mimeType });
          draft.audio = { url: URL.createObjectURL(blob), seconds: Math.max(1, seconds) };
          state = 'idle';
          paint('Rekaman siap. Hanya tersimpan sementara di tab ini.');
        });
        media.start();
        state = 'recording';
        beginTimer();
        paint('Sedang merekam…');
      } catch (err) {
        if (mine !== token) return;
        releaseMic();
        micFailed(err && err.name === 'NotAllowedError' ? 'Izin mikrofon tidak diberikan.' : 'Mikrofon tidak dapat digunakan.');
      }
    }

    function micFailed(reason) {
      state = 'idle';
      paint('');
      el('micError').innerHTML = '<div style="margin-top:12px;text-align:left">' + notice('<p><strong>' + esc(reason) + '</strong> Kamu bisa menulis cerita, atau mencentang opsi rekaman simulasi.</p>', 'warn') + '</div>';
    }

    function stopRecording() {
      stopTimer();
      if (media && media.state === 'recording') { media.stop(); return; }
      draft.audio = { url: null, seconds: Math.max(1, seconds) };
      state = 'idle';
      paint('Rekaman simulasi selesai.');
    }

    function stopPlayback(message) {
      stopTimer();
      if (player) { player.pause(); player = null; }
      state = 'idle';
      position = 0;
      paint(message);
    }

    function play() {
      if (state === 'playing') { stopPlayback('Pemutaran dijeda.'); return; }
      const audio = draft.audio;
      state = 'playing';
      position = 0;
      if (audio.url) {
        player = new Audio(audio.url);
        player.addEventListener('ended', () => stopPlayback('Selesai diputar.'));
        player.play().catch(() => { stopPlayback(''); toast('Audio tidak dapat diputar di peramban ini.', 'error'); });
      }
      const started = Date.now();
      timer = setInterval(() => {
        position = (Date.now() - started) / 1000;
        if (!audio.url && position >= audio.seconds) { stopPlayback('Selesai diputar (simulasi).'); return; }
        position = Math.min(position, audio.seconds);
        paint();
      }, 200);
      paint(audio.url ? 'Memutar rekaman…' : 'Memutar simulasi (tanpa suara)…');
    }

    el('recStart').addEventListener('click', start);
    el('recStop').addEventListener('click', () => { if (state === 'playing') stopPlayback('Pemutaran dihentikan.'); else stopRecording(); });
    el('recPlay').addEventListener('click', play);
    el('recDelete').addEventListener('click', () => { if (state === 'playing') stopPlayback(); discardAudio(); paint('Rekaman dihapus.'); });
    paint(draft.audio ? 'Rekaman tersedia di tab ini.' : 'Belum ada rekaman.');

    activeRecorder = {
      isBusy: () => state === 'recording' || state === 'asking',
      /* Hentikan apa pun yang berjalan; rekaman yang sedang berlangsung disimpan sebagai selesai. */
      halt() {
        if (state === 'asking') { token++; state = 'idle'; paint('Belum ada rekaman.'); }
        else if (state === 'recording') stopRecording();
        else if (state === 'playing') stopPlayback('');
      },
      kill() { token++; stopTimer(); if (player) player.pause(); releaseMic(); }
    };
    return activeRecorder;
  }

  onExit(() => { if (activeRecorder) activeRecorder.kill(); resetStory(); });

  /* ================= Halaman 05: Konfirmasi ================= */
  RP.pages.konfirmasi = {
    title: 'Konfirmasi Cerita',
    render(view) {
      const ready = draft.followUp && draft.followUp !== 'info' && (draft.followUp !== 'share' || hasContent());
      if (!ready) {
        view.innerHTML = '<div class="container narrow section">' + emptyState({ icon: 'file-text', title: 'Belum ada cerita untuk dikonfirmasi', text: 'Isi cerita tidak disimpan setelah halaman dimuat ulang atau setelah dikirim. Mulai dari Ruang Cerita bila kamu siap.', action: '<a class="btn btn-primary" href="#/cerita">Ke Ruang Cerita</a>' }) + '</div>';
        return;
      }
      const follow = D.followUps.find((f) => f.value === draft.followUp).label;
      const row = (k, v) => '<div><dt>' + k + '</dt><dd>' + esc(v) + '</dd></div>';
      const agreements = [
        'Saya memahami bahwa RUANG PULIH merupakan platform pendampingan sebaya, bukan layanan konseling profesional.',
        'Saya memahami informasi mengenai privasi dan batas kerahasiaan.',
        'Saya memahami bahwa pengiriman cerita pada website ini hanya merupakan simulasi prototype.'
      ];
      view.innerHTML =
        '<div class="container narrow section-tight" id="confirmBox">' + progress(3, 'Konfirmasi') +
        '<h1>Periksa kembali sebelum mengirim</h1><p class="lead">Kamu memegang kendali. Ubah atau batalkan kapan saja sebelum mengirim.</p><div class="stack">' +
        '<div class="card"><h2 class="sr-only">Ringkasan</h2><dl class="summary">' + row('Nama samaran', displayName()) + row('Kategori', draft.categories.join(', ') || 'Tidak dipilih') + row('Metode bercerita', methodLabel()) + row('Tindak lanjut', follow) + '</dl></div>' +
        notice('<h3>Privasi dan batas layanan</h3><ul><li>Cerita tidak dikirim ke server, pendamping, atau kampus.</li><li>Isi cerita dan audio hanya ada di memori tab ini.</li><li>Kerahasiaan tidak bersifat mutlak. Orang yang mengakses perangkatmu bisa melihatnya.</li><li>Ini bukan layanan darurat, konseling profesional, atau pelaporan resmi.</li></ul><p><a href="#/privasi">Baca kebijakan privasi</a></p>', '', 'shield-check') +
        '<fieldset class="stack"><legend>Persetujuan</legend>' + agreements.map((a) => '<label class="check"><input type="checkbox" data-agree><span>' + a + '</span></label>').join('') + '</fieldset>' +
        '<p class="field-error" id="agreeError" role="alert"></p>' +
        '<div class="btn-row"><button type="button" class="btn btn-ghost" id="cancelStory">Batalkan</button><a class="btn btn-secondary push" href="#/cerita">' + RP.icon('pen-line') + 'Edit Cerita</a><button type="button" class="btn btn-primary" id="sendStory">' + RP.icon('send') + 'Kirim Cerita</button></div></div></div>';

      let alive = true;
      const send = $('#sendStory', view);
      $$('[data-agree]', view).forEach((box) => box.addEventListener('change', () => { $('#agreeError', view).textContent = ''; }));
      $('#cancelStory', view).addEventListener('click', () => confirmModal({
        title: 'Batalkan cerita ini?', text: 'Cerita, rekaman, dan pilihanmu akan dihapus dari memori tab ini.', confirmLabel: 'Ya, batalkan', danger: true,
        onConfirm: () => { resetStory(); toast('Cerita dibatalkan dan dihapus dari tab ini.'); RP.nav.go('#/'); }
      }));
      send.addEventListener('click', () => {
        const missing = $$('[data-agree]', view).find((b) => !b.checked);
        if (missing) { $('#agreeError', view).textContent = 'Centang ketiga persetujuan untuk melanjutkan simulasi.'; missing.focus(); return; }
        openModal({ title: 'Kirim cerita (simulasi)?', body: '<p>Tidak ada pendamping atau pihak mana pun yang akan menerima cerita ini. Setelah disimulasikan, isi cerita langsung dihapus dari memori.</p>', actions: [
          { label: 'Periksa lagi' },
          { label: 'Ya, kirim simulasi', variant: 'btn-primary', onClick: async () => {
            setLoading(send, 'Memproses simulasi…');
            await delay(900);
            if (!alive) return;
            const ref = refNumber('RP');
            RP.store.data.stories.unshift({ ref, date: isoDate(new Date()), status: 'Selesai disimulasikan' });
            RP.store.log('Cerita simulasi ' + ref, 'Selesai');
            resetStory();
            $('#confirmBox', view).innerHTML =
              '<div class="card success page" role="status"><div class="success-icon">' + RP.icon('circle-check') + '</div><h1 tabindex="-1" id="successTitle">Cerita berhasil disimulasikan!</h1><p class="lead">Terima kasih telah memberikan ruang bagi dirimu untuk bercerita. Kamu berhak mendapatkan dukungan.</p>' +
              '<p class="small muted" style="margin-bottom:0">Nomor simulasi (dibuat di perangkatmu)</p><div class="ref">' + ref + '</div><p class="small muted">Cerita ini tidak diterima oleh pendamping atau siapa pun. Jika ingin dukungan nyata, lihat <a href="#/bantuan">Pusat Bantuan</a>.</p>' +
              '<div class="btn-row center-row"><a class="btn btn-secondary" href="#/">Kembali ke Beranda</a><a class="btn btn-primary" href="#/dashboard">Lihat Dashboard</a></div></div>';
            window.scrollTo({ top: 0 });
            $('#successTitle', view).focus({ preventScroll: true });
            toast('Simulasi pengiriman berhasil.');
          } }
        ] });
      });
      return { cleanup: () => { alive = false; } };
    }
  };

  RP.story = { reset: resetStory, hasDraft: () => hasContent() || draft.categories.length > 0 || Boolean(draft.alias), alias: () => draft.alias, setAlias(value) { draft.alias = value; draft.anonymous = !value; } };
})(window.RP);
