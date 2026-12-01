/* Beranda, Pusat Bantuan, Eksplorasi, Privasi & FAQ, dan inisialisasi aplikasi. */
(function (RP) {
  'use strict';
  const { $, $$, esc, delay, openModal, emptyState, notice, accordion, setLoading, toast } = RP.ui;
  const D = RP.data;

  const articleCard = (a) =>
    '<a class="card card-hover article-card" href="#/eksplorasi/' + a.id + '"><img src="' + D.photos[a.img - 1] + '" alt="" width="480" height="300" loading="lazy"><div class="body"><div><span class="tag">' + a.category + '</span></div><h3>' + a.title + '</h3><p>' + a.excerpt + '</p><div class="foot"><span>' + a.minutes + ' menit baca</span><span class="text-link">Baca ' + RP.icon('arrow-right') + '</span></div></div></a>';

  /* ================= Halaman 01: Beranda ================= */
  RP.pages.beranda = {
    title: 'Beranda',
    render(view) {
      view.innerHTML =
        '<section class="hero desk"><div class="container"><p class="hero-tag">Prototype <b>Kelompok 1</b> · Pancasila · <b>MAL A</b></p><h1 class="hero-title"><span class="script">ruang aman,</span> <span class="big">ruang pulih</span></h1><div class="desk-grid"><figure class="polaroid p1"><img src="https://images.unsplash.com/photo-1542644499-f82093e97d34?auto=format&fit=crop&w=600&q=75" alt="Dua perempuan mengobrol di tepi danau di Semarang"><figcaption>teman cerita</figcaption></figure><div class="window"><div class="window-bar" aria-hidden="true"><i></i><i></i><i></i><span>selamat datang</span></div><div class="window-body"><p class="window-lead">Setiap cerita layak didengar. <mark>Setiap perasaan layak dihargai.</mark></p><p>Ruang Pulih hadir sebagai ruang aman bagi mahasiswa untuk bercerita, menemukan dukungan, dan memahami pilihan bantuan yang tersedia.</p><div class="btn-row center-row"><a class="btn btn-primary" href="#/dukungan">Mulai Bercerita ' + RP.icon('arrow-right', 'icon-move') + '</a><button type="button" class="btn btn-secondary" data-scroll="kenali">Kenali Ruang Pulih</button></div></div></div><figure class="polaroid p2"><img src="https://images.unsplash.com/photo-1760623681430-9224e69d9683?auto=format&fit=crop&w=600&q=75" alt="Dua perempuan muda berbincang di meja kafe"><figcaption>didengar</figcaption></figure></div><div class="folders"><a class="folder " href="#/cerita"><span aria-hidden="true"></span>ruang cerita</a><a class="folder " href="#/pendamping"><span aria-hidden="true"></span>pendamping</a><a class="folder " href="#/bantuan"><span aria-hidden="true"></span>pusat bantuan</a><a class="folder " href="#/eksplorasi"><span aria-hidden="true"></span>eksplorasi</a></div><p class="year">(2026)</p></div></section>' +

        '<section class="section section-alt anchor" id="kenali"><div class="container"><div class="center" style="margin-bottom:28px"><span class="eyebrow">Kenali Ruang Pulih</span><h2>Mulai dari yang kamu butuhkan</h2><p class="lead">Pendampingan sebaya untuk mahasiswa Universitas Diponegoro yang terdampak perundungan, senioritas tidak sehat, pengucilan, tekanan akademik, atau hal lain yang mengganggu kenyamanan.</p></div><div class="grid cols-3">' +
        D.services.map((s) => '<a class="card card-hover service-card" href="' + s.href + '"><span class="icon-badge">' + RP.icon(s.icon) + '</span><span class="pillar">' + s.pillar + '</span><h3>' + s.title + '</h3><p class="muted">' + s.desc + '</p><span class="text-link">' + s.cta + ' ' + RP.icon('arrow-right') + '</span></a>').join('') + '</div>' +
        '<div style="margin-top:20px">' + notice('<p><strong>Batas layanan:</strong> RUANG PULIH bukan layanan psikologi profesional, bukan pengganti psikolog, dan bukan kanal pengaduan resmi kampus. <a href="#/privasi/disclaimer">Baca disclaimer</a></p>') + '</div></div></section>' +

        '<section class="section"><div class="container emotional"><div><h2>Kamu tidak harus menghadapi semuanya sendirian.</h2><p class="lead">Merasa lelah, bingung, atau ragu itu manusiawi. Tidak perlu menunggu punya cerita yang rapi. Satu kalimat pun cukup untuk memulai.</p><a class="btn btn-primary" href="#/mood">Cek perasaanku</a></div><figure class="polaroid wide"><img src="https://images.unsplash.com/photo-1758274252296-a63b1d7d4bb8?auto=format&fit=crop&w=900&q=75" alt="Dua perempuan berbincang di meja kafe luar ruangan" loading="lazy"><figcaption>kamu tidak sendiri</figcaption></figure></div></section>' +

        '<section class="section section-alt"><div class="container"><div class="center"><span class="eyebrow">Cara kerja</span><h2>Empat langkah, sesuai kecepatanmu</h2></div><ol class="steps">' +
        D.steps.map(([t, d], i) => '<li><span class="step-num" aria-hidden="true">' + (i + 1) + '</span><div><h3>' + t + '</h3><p>' + d + '</p></div></li>').join('') + '</ol></div></section>' +

        '<section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow">Eksplorasi</span><h2>Artikel pilihan</h2></div><a class="text-link" href="#/eksplorasi">Semua artikel ' + RP.icon('arrow-right') + '</a></div><div class="grid cols-3">' + [0, 1, 3].map((i) => articleCard(D.articles[i])).join('') + '</div></div></section>' +

        '<section class="container"><div class="banner"><div><h2>Sedang membutuhkan bantuan lebih lanjut?</h2><p>Lihat layanan konseling, kanal pelaporan, dan langkah saat keadaan mendesak.</p></div><a class="btn" href="#/bantuan">Temukan Bantuan ' + RP.icon('arrow-right', 'icon-move') + '</a></div></section>';
    }
  };

  /* ================= Halaman 08: Pusat Bantuan ================= */
  const allServices = () => D.helpGroups.flatMap((g) => g.services);

  const contactList = (s) => s.contacts.length ? '<ul class="contact-list">' + s.contacts.map((c) =>
    '<li>' + RP.icon(c.icon) + (c.href ? '<a href="' + c.href + '"' + (c.href.startsWith('http') ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + c.text + '</a>' : '<span>' + c.text + '</span>') + '</li>').join('') + '</ul>' : '';

  const verifyTag = (s) => s.verified === undefined ? '' : s.verified ? '<span class="tag tag-ok">Dicek dari sumber publik</span>' : '<span class="tag tag-warn">Informasi perlu diverifikasi</span>';

  const serviceCard = (s) =>
    '<article class="card card-hover service-card"><span class="icon-badge">' + RP.icon(s.icon) + '</span><div class="tags" style="margin-bottom:12px"><span class="tag tag-blue">' + s.category + '</span>' + verifyTag(s) + '</div><h3>' + s.name + '</h3><p>' + s.desc + '</p>' + contactList(s) +
    '<div class="card-actions"><button type="button" class="btn btn-secondary btn-sm" data-service="' + s.id + '">Detail Layanan</button>' +
    (s.url ? '<a class="btn btn-primary btn-sm" href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + (s.urlLabel || 'Kunjungi Website') + RP.icon('external-link') + '</a>' : '') + '</div></article>';

  function showService(id) {
    const s = allServices().find((x) => x.id === id);
    openModal({
      title: s.name,
      body: '<div class="tags" style="margin-bottom:12px"><span class="tag tag-blue">' + s.category + '</span>' + verifyTag(s) + '</div><p>' + s.desc + '</p>' + (s.contacts.length ? '<h3>Kontak</h3>' + contactList(s) : '') +
        '<h3>' + (s.verified === undefined ? 'Yang bisa dilakukan' : 'Prosedur') + '</h3><ol>' + s.steps.map((x) => '<li>' + x + '</li>').join('') + '</ol>' + (s.note ? notice('<p>' + s.note + '</p>', 'warn') : ''),
      actions: [{ label: 'Tutup', variant: 'btn-primary' }]
    });
  }

  RP.pages.bantuan = {
    title: 'Pusat Bantuan',
    render(view, [section]) {
      const fromStory = section === 'dari-cerita';
      view.innerHTML =
        '<section class="container page-head"><span class="eyebrow">Pusat Bantuan</span><h1>Meminta bantuan adalah salah satu bentuk keberanian.</h1><p class="lead">Pilih jenis bantuan yang kamu perlukan. Tidak perlu login.</p>' +
        (fromStory ? '<div style="margin-bottom:16px">' + notice('<p>Ceritamu masih ada di tab ini. Setelah melihat informasi bantuan, kamu bebas melanjutkan atau tidak.</p><div class="mini-actions"><a class="btn btn-secondary btn-sm" href="#/cerita">Kembali ke Ruang Cerita</a></div>', '', 'pen-line') + '</div>' : '') +
        '<div class="card urgent" style="margin-bottom:18px"><h2 style="font-size:19px">Dalam bahaya sekarang?</h2><p>Jangan menunggu pendamping sebaya. Cari tempat aman dan hubungi layanan darurat.</p><div class="emergency-numbers"><a class="btn btn-danger btn-sm" href="tel:112">' + RP.icon('phone-call') + 'Hubungi 112</a><a class="btn btn-secondary btn-sm" href="tel:110">Polisi 110</a><a class="btn btn-secondary btn-sm" href="tel:119">119 ext. 8</a></div></div>' +
        '<div class="help-jump" role="group" aria-label="Loncat ke kategori">' + D.helpGroups.map((g) => '<button type="button" class="chip" data-scroll="help-' + g.id + '">' + g.title + '</button>').join('') + '</div></section>' +
        D.helpGroups.map((g, i) => '<section class="container section-tight help-group" id="help-' + g.id + '"><h2>' + String.fromCharCode(65 + i) + '. ' + g.title + '</h2><p class="muted">' + g.intro + '</p><div class="grid cols-2">' + g.services.map(serviceCard).join('') + '</div></section>').join('') +
        '<div class="container">' + notice('<p>Informasi diperiksa dari sumber publik pada ' + D.helpCheckedOn + ' dan dapat berubah. Label "Dicek dari sumber publik" bukan berarti dikonfirmasi langsung oleh penyedia layanan. RUANG PULIH tidak berafiliasi resmi dengan layanan tersebut.</p>') + '</div>';
      view.addEventListener('click', (e) => { const b = e.target.closest('[data-service]'); if (b) showService(b.dataset.service); });
      if (D.helpGroups.some((g) => g.id === section)) return { scrollTo: 'help-' + section };
    }
  };

  /* ================= Halaman 09: Eksplorasi ================= */
  let articleQuery = '';
  let articleFilter = 'Semua';

  function articleDetail(view, id) {
    const a = D.articles.find((x) => x.id === id);
    if (!a) {
      view.innerHTML = '<div class="container narrow section">' + emptyState({ icon: 'search-x', error: true, title: 'Artikel tidak ditemukan', text: 'Artikel yang kamu cari tidak tersedia.', action: '<a class="btn btn-primary" href="#/eksplorasi">Lihat semua artikel</a>' }) + '</div>';
      return;
    }
    const body = a.body.map(([type, value]) => type === 'h' ? '<h2>' + value + '</h2>' : type === 'ul' ? '<ul>' + value.map((v) => '<li>' + v + '</li>').join('') + '</ul>' : '<p>' + value + '</p>').join('');
    const related = D.articles.filter((x) => x !== a).sort((x, y) => (y.category === a.category) - (x.category === a.category)).slice(0, 3);
    view.innerHTML =
      '<article class="container article-detail section-tight"><a class="back-link" href="#/eksplorasi">' + RP.icon('arrow-left') + 'Kembali ke Eksplorasi</a><div class="tags" style="margin-bottom:12px"><span class="tag">' + a.category + '</span><span class="tag tag-blue">' + a.minutes + ' menit baca</span></div><h1>' + a.title + '</h1><p class="lead">' + a.excerpt + '</p><img src="' + D.photos[a.img - 1] + '" alt="" width="480" height="300"><div class="article-body">' + body + '</div>' +
      notice('<p>Artikel contoh untuk edukasi umum, bukan diagnosis atau saran terapi. Butuh dukungan? <a href="#/bantuan">Buka Pusat Bantuan</a>.</p>') +
      '<div class="actions"><a class="btn btn-secondary" href="#/eksplorasi">' + RP.icon('arrow-left') + 'Kembali</a></div></article><section class="container section-tight"><h2>Bacaan lainnya</h2><div class="grid cols-3">' + related.map(articleCard).join('') + '</div></section>';
  }

  RP.pages.eksplorasi = {
    title: 'Eksplorasi',
    render(view, [id]) {
      if (id) { articleDetail(view, id); return; }
      view.innerHTML =
        '<section class="container page-head"><span class="eyebrow">Learning Corner</span><h1>Memahami adalah langkah awal untuk berubah.</h1><p class="lead">Bacaan singkat tentang perundungan, senioritas, batasan, dan cara saling mendukung.</p></section>' +
        '<div class="container"><div class="field" style="max-width:460px;margin-bottom:14px"><label for="articleSearch" class="sr-only">Cari artikel</label><div class="input-icon">' + RP.icon('search') + '<input class="input" type="search" id="articleSearch" placeholder="Cari artikel…" autocomplete="off" value="' + esc(articleQuery) + '"></div></div>' +
        '<div class="chips" role="group" aria-label="Filter kategori" style="margin-bottom:18px">' + ['Semua'].concat(D.articleCategories).map((c) => '<button type="button" class="chip" aria-pressed="' + (c === articleFilter) + '" data-cat="' + c + '">' + c + '</button>').join('') + '</div>' +
        '<p class="muted" id="articleCount" role="status"></p><div id="articleList"></div></div>';

      const update = () => {
        const q = articleQuery.trim().toLowerCase();
        const found = D.articles.filter((a) => (articleFilter === 'Semua' || a.category === articleFilter) && (a.title + ' ' + a.excerpt + ' ' + a.category).toLowerCase().includes(q));
        $('#articleCount', view).textContent = found.length + ' artikel';
        $('#articleList', view).innerHTML = found.length ? '<div class="grid cols-3">' + found.map(articleCard).join('') + '</div>'
          : emptyState({ icon: 'search-x', title: 'Artikel tidak ditemukan', text: 'Coba kata kunci lain atau pilih semua kategori.', action: '<button type="button" class="btn btn-primary" data-reset-articles>Tampilkan semua</button>' });
        $$('[data-cat]', view).forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.cat === articleFilter)));
      };
      $('#articleSearch', view).addEventListener('input', (e) => { articleQuery = e.target.value; update(); });
      view.addEventListener('click', (e) => {
        const cat = e.target.closest('[data-cat]');
        if (cat) { articleFilter = cat.dataset.cat; update(); }
        if (e.target.closest('[data-reset-articles]')) { articleQuery = ''; articleFilter = 'Semua'; $('#articleSearch', view).value = ''; update(); }
      });
      update();
    }
  };

  /* ================= Halaman 11: Privasi & FAQ ================= */
  RP.pages.privasi = {
    title: 'Privasi & FAQ',
    render(view, [section]) {
      view.innerHTML =
        '<section class="container page-head"><span class="eyebrow">Privasi &amp; FAQ</span><h1>Kamu berhak tahu apa yang terjadi pada datamu.</h1><p class="lead">Ditulis sejelas mungkin. Prototype ini <strong>tidak mengirim cerita ke server atau pendamping mana pun</strong>.</p><div class="help-jump"><button type="button" class="chip" data-scroll="privacy">Privacy Policy</button><button type="button" class="chip" data-scroll="faq">FAQ</button><button type="button" class="chip" data-scroll="disclaimer">Disclaimer</button><button type="button" class="chip" data-scroll="masukan">Beri Masukan</button></div></section>' +
        '<section class="container section-tight anchor" id="privacy"><h2>Privacy Policy</h2><div class="grid privacy-grid">' + D.privacy.map(([t, d]) => '<div class="card"><h3>' + t + '</h3><p>' + d + '</p></div>').join('') + '</div></section>' +
        '<section class="container narrow section-tight anchor" id="faq"><h2>Pertanyaan yang sering diajukan</h2>' + accordion(D.faqs) + '</section>' +
        '<section class="container narrow section-tight anchor" id="disclaimer"><h2>Disclaimer</h2>' + notice('<ul><li>RUANG PULIH adalah platform pendampingan sebaya, <strong>bukan layanan psikologi profesional</strong> dan bukan pengganti psikolog.</li><li>Bukan kanal pengaduan resmi kampus dan bukan layanan darurat.</li><li>Ini prototype: pengiriman cerita, jadwal, profil pendamping, dan notifikasi adalah simulasi.</li><li>Tidak berafiliasi resmi dengan Universitas Diponegoro. Informasi layanan perlu dipastikan kepada penyedianya.</li></ul>', 'warn') + '</section>' +
        '<section class="container narrow section-tight anchor" id="masukan"><h2>Beri masukan</h2><form class="card stack" id="feedbackForm" novalidate><p class="muted" style="margin:0">Bantu kami memperbaiki prototype. Masukan ini disimulasikan: tidak dikirim dan tidak disimpan. Jangan tulis cerita pribadi di sini.</p>' +
        '<fieldset><legend style="font-size:15px">Seberapa nyaman website ini digunakan?</legend><div class="chips">' + ['Nyaman', 'Cukup', 'Perlu diperbaiki'].map((r) => '<button type="button" class="chip" aria-pressed="false" data-rating="' + r + '">' + RP.icon('check') + r + '</button>').join('') + '</div></fieldset>' +
        '<div class="field"><label for="feedback">Saran</label><textarea class="textarea textarea-sm" id="feedback" maxlength="500" autocomplete="off" spellcheck="false" placeholder="Apa yang bisa dibuat lebih baik?"></textarea></div><p class="field-error" id="feedbackError" role="alert"></p><div class="btn-row start-row"><button type="submit" class="btn btn-primary" id="feedbackSend">Kirim masukan (simulasi)</button></div></form></section>';

      let rating = '';
      let alive = true;
      const form = $('#feedbackForm', view);
      $$('[data-rating]', view).forEach((b) => b.addEventListener('click', () => {
        rating = b.dataset.rating;
        $$('[data-rating]', view).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        $('#feedbackError', view).textContent = '';
      }));
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!rating) { $('#feedbackError', view).textContent = 'Pilih salah satu penilaian terlebih dahulu.'; $('[data-rating]', view).focus(); return; }
        const button = $('#feedbackSend', view);
        const original = button.innerHTML;
        setLoading(button, 'Memproses…');
        await delay(600);
        if (!alive) return;
        button.innerHTML = original; button.disabled = false; button.classList.remove('is-loading');
        form.reset(); rating = '';
        $$('[data-rating]', view).forEach((x) => x.setAttribute('aria-pressed', 'false'));
        toast('Terima kasih! Masukan berhasil disimulasikan.');
      });

      if (section === 'faq' || section === 'disclaimer' || section === 'masukan') return { scrollTo: section, cleanup: () => { alive = false; } };
      return { cleanup: () => { alive = false; } };
    }
  };

  /* ---------- Inisialisasi ---------- */
  $$('[data-icon]').forEach((el) => { el.outerHTML = RP.icon(el.dataset.icon); });
  $('#year').textContent = new Date().getFullYear();
  RP.nav.init();
  RP.nav.render();
})(window.RP);
