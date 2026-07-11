/* ==========================================================================
   PORTOFOLIO KEBUDAYAAN MELAYU RIAU — SCRIPT UTAMA
   Fitur: loading screen, sticky navbar, hamburger menu, smooth scroll,
   typing effect, scroll reveal, render kartu budaya & galeri, filter,
   lightbox (zoom + next/prev), validasi form, back to top.
   Seluruh gambar diambil dari Wikimedia Commons (bebas hak cipta / CC)
   melalui endpoint Special:FilePath sehingga selalu memuat file asli.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Helper: URL gambar Wikimedia Commons ---------- */
  function wcommons(filename, width) {
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=${width}`;
  }

  /* ======================================================================
     1. LOADING SCREEN
     ====================================================================== */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('is-hidden'), 500);
  });
  // Jaga-jaga apabila event 'load' lambat / gambar besar
  setTimeout(() => loader.classList.add('is-hidden'), 3500);

  /* ======================================================================
     2. STICKY NAVBAR (berubah warna saat discroll)
     ====================================================================== */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop'); // dideklarasikan lebih awal
  // agar tidak terjadi error "Cannot access before initialization" saat onScroll()
  // dipanggil langsung di bawah, karena toggleBackToTop() bergantung pada elemen ini.
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
    toggleBackToTop();
    highlightActiveNav();
  };
  window.addEventListener('scroll', onScroll);
  // Catatan: onScroll() TIDAK dipanggil langsung di sini, karena bergantung
  // pada elemen (sections, navLinks) yang baru dideklarasikan di bagian
  // bawah file. Panggilan pertama dilakukan di akhir script (lihat baris
  // paling bawah) setelah semua deklarasi selesai, agar tidak terjadi
  // error "Cannot access before initialization".

  /* ======================================================================
     3. HAMBURGER MENU (mobile)
     ====================================================================== */
  const hamburger = document.getElementById('hamburger');
  const navbar = document.getElementById('navbar');
  hamburger.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('is-open');
    hamburger.classList.toggle('is-active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('is-open');
      hamburger.classList.remove('is-active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ======================================================================
     4. NAV LINK AKTIF SESUAI SCROLL (smooth scroll ditangani via CSS
        scroll-behavior pada elemen <html>)
     ====================================================================== */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  function highlightActiveNav() {
    let current = 'beranda';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active-link', link.getAttribute('href') === `#${current}`);
    });
  }

  /* ======================================================================
     5. TYPING EFFECT PADA JUDUL HERO
     ====================================================================== */
  const typedTitleEl = document.getElementById('typedTitle');
  const fullTitle = 'Portofolio Kebudayaan Melayu Riau';
  let typeIndex = 0;
  function typeWriter() {
    if (typeIndex <= fullTitle.length) {
      typedTitleEl.textContent = fullTitle.slice(0, typeIndex);
      typeIndex++;
      setTimeout(typeWriter, 55);
    }
  }
  typeWriter();

  /* ======================================================================
     6. SCROLL REVEAL ANIMATION (IntersectionObserver)
     ====================================================================== */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  function observeReveals(scope = document) {
    scope.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));
  }

  /* ======================================================================
     7. DATA BUDAYA MELAYU RIAU
        (sumber gambar: Wikimedia Commons, lisensi bebas / CC — lihat README)
     ====================================================================== */
  const budayaData = [
    {
      kategori: 'makanan', tagLabel: 'Makanan',
      judul: 'Gulai Ikan Patin',
      deskripsi: 'Olahan ikan patin bersantan dengan bumbu rempah dan nanas muda yang memberi rasa asam segar — hidangan khas yang jamak ditemui di rumah makan Melayu Riau, terutama di sepanjang Sungai Kampar dan Sungai Siak.',
      gambar: wcommons('Tempoyak Ikan Patin 1.JPG', 800),
      alt: 'Olahan ikan patin khas Sumatra'
    },
    {
      kategori: 'makanan', tagLabel: 'Makanan',
      judul: 'Mie Sagu',
      deskripsi: 'Mi berbahan pati sagu, kuliner khas Selatpanjang dan pesisir Riau yang disajikan dengan taoge, telur, dan taburan bawang goreng. Teksturnya kenyal, mencerminkan sagu sebagai bahan pangan pokok masyarakat pesisir sejak dahulu.',
      illustration: 'fa-bowl-food'
    },
    {
      kategori: 'makanan', tagLabel: 'Makanan',
      judul: 'Bolu Kemojo',
      deskripsi: 'Kue bolu berwarna hijau alami dari daun pandan atau suji, bertekstur lembut dan legit, kerap hadir sebagai hidangan wajib saat Ramadan dan acara adat masyarakat Melayu Riau.',
      gambar: wcommons('Bolu Kemojo.jpg', 800),
      alt: 'Bolu Kemojo, kue khas Riau'
    },
    {
      kategori: 'makanan', tagLabel: 'Makanan',
      judul: 'Asam Pedas',
      deskripsi: 'Masakan ikan berkuah asam dan pedas dari perpaduan asam kandis, cabai, dan rempah nusantara. Setiap daerah di Riau memiliki racikan khasnya sendiri, umumnya disajikan bersama nasi hangat.',
      gambar: wcommons('ASAM PEDAS IKAN PARI SEDAP.jpg', 800),
      alt: 'Asam pedas ikan, hidangan berkuah asam pedas khas Melayu'
    },
    {
      kategori: 'pakaian', tagLabel: 'Pakaian',
      judul: 'Baju Kurung',
      deskripsi: 'Busana tradisional perempuan Melayu berupa atasan longgar sepinggang dipadu kain sarung atau songket, melambangkan kesopanan dan keanggunan perempuan Melayu Riau.',
      gambar: wcommons('Baju kurung Melayu.JPG', 800),
      alt: 'Baju Kurung Melayu'
    },
    {
      kategori: 'pakaian', tagLabel: 'Pakaian',
      judul: 'Teluk Belanga',
      deskripsi: 'Setelan baju Melayu laki-laki dengan kerah bundar khas tanpa kancing tegak, biasa dipadukan dengan kain samping dan songkok, dikenakan dalam acara resmi maupun keseharian.',
      gambar: wcommons('Baju melayu teluk belanga.jpg', 800),
      alt: 'Baju Melayu Teluk Belanga'
    },
    {
      kategori: 'rumah', tagLabel: 'Rumah Adat',
      judul: 'Rumah Selaso Jatuh Kembar',
      deskripsi: 'Rumah panggung khas Melayu Riau dengan serambi (selaso) di kedua sisi yang lantainya lebih rendah dari ruang induk. Ukiran bermotif pucuk rebung dan itik pulang petang menghiasi bagian atap dan dinding, difungsikan sebagai tempat tinggal sekaligus balai musyawarah adat.',
      gambar: wcommons('Rumah Melayu Bangkinang.JPG', 800),
      alt: 'Rumah adat Melayu di Bangkinang, Riau'
    },
    {
      kategori: 'tarian', tagLabel: 'Tarian',
      judul: 'Tari Zapin',
      deskripsi: 'Tarian berkelompok berakar dari budaya Arab-Melayu, diiringi gambus dan marwas. Pola langkah kaki yang rampak menjadi ciri khas utamanya, kerap ditampilkan dalam pernikahan dan perayaan hari besar.',
      gambar: wcommons('Zapin.jpg', 800),
      alt: 'Pertunjukan Tari Zapin'
    },
    {
      kategori: 'tarian', tagLabel: 'Tarian',
      judul: 'Tari Persembahan',
      deskripsi: 'Tarian penyambutan tamu kehormatan yang dibawakan penari perempuan sambil menyuguhkan sekapur sirih, melambangkan keramahan dan penghormatan tuan rumah kepada tamu yang datang.',
      gambar: wcommons('Tari Persembahan Melayu, Riau.jpg', 800),
      alt: 'Tari Persembahan Melayu Riau'
    },
    {
      kategori: 'musik', tagLabel: 'Alat Musik',
      judul: 'Gambus',
      deskripsi: 'Alat musik petik berdawai mirip oud, membawa nuansa Arab yang berpadu dengan melodi Melayu. Gambus menjadi pengiring utama tarian Zapin dan lagu-lagu berzanji.',
      gambar: wcommons('Gambus Kutai.jpg', 800),
      alt: 'Alat musik gambus'
    },
    {
      kategori: 'musik', tagLabel: 'Alat Musik',
      judul: 'Kompang',
      deskripsi: 'Alat musik pukul berbentuk bundar pipih bermembran kulit, dimainkan beramai-ramai untuk mengiringi arak-arakan pengantin, khitanan, hingga penyambutan tamu besar.',
      illustration: 'fa-drum'
    },
    {
      kategori: 'senjata', tagLabel: 'Senjata',
      judul: 'Keris Melayu',
      deskripsi: 'Senjata tikam berlekuk yang sarat nilai filosofis dan spiritual, dahulu menjadi kelengkapan busana adat kaum lelaki serta simbol kehormatan dan keberanian.',
      gambar: wcommons('Keris Melayu.jpg', 800),
      alt: 'Keris Melayu'
    }
  ];

  /* ---------- Render kartu budaya ---------- */
  const budayaGrid = document.getElementById('budayaGrid');
  budayaData.forEach((item, idx) => {
    const card = document.createElement('article');
    card.className = 'culture-card';
    card.dataset.kategori = item.kategori;
    card.setAttribute('data-reveal', '');

    const mediaHTML = item.gambar
      ? `<img src="${item.gambar}" alt="${item.alt}" loading="lazy">`
      : `<i class="fa-solid ${item.illustration}" aria-hidden="true"></i>`;

    card.innerHTML = `
      <div class="culture-card__media ${item.gambar ? '' : 'is-illustration'}">
        <span class="culture-card__tag">${item.tagLabel}</span>
        ${mediaHTML}
      </div>
      <div class="culture-card__body">
        <h3>${item.judul}</h3>
        <p>${item.deskripsi}</p>
        <button type="button" class="culture-card__more" data-detail="${idx}">
          Selengkapnya <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    `;
    budayaGrid.appendChild(card);
  });
  observeReveals(budayaGrid);

  // Tombol "Selengkapnya" menampilkan alert ringkas (tanpa backend/database)
  budayaGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.culture-card__more');
    if (!btn) return;
    const item = budayaData[Number(btn.dataset.detail)];
    alert(`${item.judul}\n\n${item.deskripsi}`);
  });

  /* ---------- Filter kategori budaya ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.culture-card').forEach(card => {
        const match = filter === 'all' || card.dataset.kategori === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ======================================================================
     8. DATA GALERI (min. 8 gambar sesuai brief)
     ====================================================================== */
  const galeriData = [
    { judul: 'Istana Siak', gambar: wcommons('Istana Siak.jpg', 700), alt: 'Istana Siak Sri Indrapura' },
    { judul: 'Tari Zapin', gambar: wcommons('Zapin.jpg', 700), alt: 'Tari Zapin' },
    { judul: 'Rumah Melayu', gambar: wcommons('Rumah Melayu Bangkinang.JPG', 700), alt: 'Rumah adat Melayu Riau' },
    { judul: 'Baju Kurung', gambar: wcommons('Baju kurung Melayu.JPG', 700), alt: 'Baju Kurung Melayu' },
    { judul: 'Gulai Ikan Patin', gambar: wcommons('Tempoyak Ikan Patin 1.JPG', 700), alt: 'Olahan ikan patin khas Sumatra' },
    { judul: 'Gambus Melayu', gambar: wcommons('Gambus Kutai.jpg', 700), alt: 'Alat musik gambus' },
    { judul: 'Motif Songket Melayu', gambar: wcommons('Kain batik motif sekar jagad.jpg', 700), alt: 'Motif kain tenun tradisional' },
    { judul: 'Festival Pacu Jalur', gambar: wcommons('Pacu Jalur 3.jpg', 700), alt: 'Festival Pacu Jalur, Kuantan Singingi' }
  ];

  const galleryGrid = document.getElementById('galleryGrid');
  galeriData.forEach((item, idx) => {
    const el = document.createElement('div');
    el.className = 'gallery-item';
    el.setAttribute('data-reveal', '');
    el.dataset.index = idx;
    el.innerHTML = `
      <img src="${item.gambar}" alt="${item.alt}" loading="lazy">
      <div class="gallery-item__overlay"><span>${item.judul}</span></div>
    `;
    galleryGrid.appendChild(el);
  });
  observeReveals(galleryGrid);

  /* ======================================================================
     9. LIGHTBOX GALERI (zoom, next, previous)
     ====================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function updateLightbox() {
    const item = galeriData[currentIndex];
    lightboxImg.src = item.gambar.replace(/width=\d+/, 'width=1200');
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.judul;
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  galleryGrid.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (item) openLightbox(Number(item.dataset.index));
  });
  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxNext').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % galeriData.length;
    updateLightbox();
  });
  document.getElementById('lightboxPrev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + galeriData.length) % galeriData.length;
    updateLightbox();
  });
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') document.getElementById('lightboxNext').click();
    if (e.key === 'ArrowLeft') document.getElementById('lightboxPrev').click();
  });

  /* ======================================================================
     10. VALIDASI FORM KONTAK
     ====================================================================== */
  const form = document.getElementById('kontakForm');
  const formSuccess = document.getElementById('formSuccess');

  function setError(inputId, errId, message) {
    document.getElementById(errId).textContent = message;
    document.getElementById(inputId).closest('.form-group').classList.toggle('has-error', Boolean(message));
  }

  function validateForm() {
    let valid = true;
    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const pesan = document.getElementById('pesan').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nama.length < 3) {
      setError('nama', 'errNama', 'Nama minimal 3 karakter.');
      valid = false;
    } else setError('nama', 'errNama', '');

    if (!emailRegex.test(email)) {
      setError('email', 'errEmail', 'Masukkan alamat email yang valid.');
      valid = false;
    } else setError('email', 'errEmail', '');

    if (pesan.length < 10) {
      setError('pesan', 'errPesan', 'Pesan minimal 10 karakter.');
      valid = false;
    } else setError('pesan', 'errPesan', '');

    return valid;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formSuccess.textContent = '';
    if (validateForm()) {
      formSuccess.textContent = `Terima kasih! Pesan Anda telah kami terima. Kami akan segera menghubungi Anda.`;
      form.reset();
    }
  });
  // Validasi realtime saat pengguna mengetik
  ['nama', 'email', 'pesan'].forEach(id => {
    document.getElementById(id).addEventListener('input', validateForm);
  });

  /* ======================================================================
     11. BACK TO TOP
     ====================================================================== */
  function toggleBackToTop() {
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
  }
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Observasi elemen data-reveal yang sudah ada di HTML awal ---------- */
  observeReveals();

  /* ---------- Panggilan pertama onScroll(), setelah SEMUA deklarasi di atas selesai ---------- */
  onScroll();

});
