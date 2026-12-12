/**
 * ==========================================================================
 * PERSONAL DIGITAL CV - NOVAL RIZKI BAHTIAR
 * JavaScript: Core Logic, Interactivity, Modals, & State Management
 * Vanilla JavaScript (ES6+) - Clean, Modular, and Robust
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ==========================================================================
  // 1. Theme Toggle (Dark / Light Mode)
  // ==========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;

  // Retrieve stored theme or default to system preference / dark
  const getInitialTheme = () => {
    const savedTheme = localStorage.getItem('theme-preference');
    if (savedTheme) {
      return savedTheme;
    }
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  };

  const applyTheme = (theme) => {
    htmlRoot.setAttribute('data-theme', theme);
    localStorage.setItem('theme-preference', theme);
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('title', theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap');
    }
  };

  applyTheme(getInitialTheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlRoot.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
    });
  }

  // ==========================================================================
  // 2. Mobile Navigation Toggle (Hamburger)
  // ==========================================================================
  const navToggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggleBtn && navMenu) {
    const toggleMobileMenu = () => {
      const isOpen = navMenu.classList.contains('open');
      navMenu.classList.toggle('open');
      navToggleBtn.classList.toggle('active');
      navToggleBtn.setAttribute('aria-expanded', !isOpen);
    };

    const closeMobileMenu = () => {
      navMenu.classList.remove('open');
      navToggleBtn.classList.remove('active');
      navToggleBtn.setAttribute('aria-expanded', 'false');
    };

    navToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });

    // Close mobile menu on clicking any nav link
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Close when clicking outside of nav menu
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !navToggleBtn.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    });
  }

  // ==========================================================================
  // 3. Typing Animation (Hero Section)
  // ==========================================================================
  const typedTextEl = document.getElementById('typed-text');
  const wordsToType = [
    'D4 Teknik Telekomunikasi',
    'Internet of Things & Embedded Systems',
    'Perancangan Antena Mikrostrip & RF',
    'Jaringan Komputer & Transmisi FTTH',
    'Analisis Kualitas Sinyal Seluler'
  ];

  if (typedTextEl) {
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 80;
    const eraseSpeed = 40;
    const delayBetweenWords = 1800;

    const typeLoop = () => {
      const currentWord = wordsToType[wordIndex];

      if (!isDeleting) {
        typedTextEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentWord.length) {
          isDeleting = true;
          setTimeout(typeLoop, delayBetweenWords);
          return;
        }
        setTimeout(typeLoop, typeSpeed);
      } else {
        typedTextEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % wordsToType.length;
          setTimeout(typeLoop, 400);
          return;
        }
        setTimeout(typeLoop, eraseSpeed);
      }
    };

    typeLoop();
  }

  // ==========================================================================
  // 4. Smooth Scrolling & Active Section Spy
  // ==========================================================================
  const sections = document.querySelectorAll('section[id]');

  const highlightNavOnScroll = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href*="${sectionId}"]`);

      if (matchingLink) {
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
          matchingLink.classList.add('active');
        } else {
          matchingLink.classList.remove('active');
        }
      }
    });
  };

  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  // ==========================================================================
  // 5. Scroll Reveal Animation (IntersectionObserver)
  // ==========================================================================
  const revealElements = document.querySelectorAll(
    '.glass-panel, .timeline-item, .project-card, .cert-card, .experience-card, .skill-category-card'
  );

  revealElements.forEach((el) => {
    el.classList.add('reveal');
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  revealElements.forEach((el) => {
    revealObserver.observe(el);
  });

  // ==========================================================================
  // 6. Floating Back to Top Button
  // ==========================================================================
  const backToTopBtn = document.getElementById('back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ==========================================================================
  // 7. Projects Dataset & Category Filtering
  // ==========================================================================
  const projectDatabase = {
    p1: {
      title: 'Sistem Telemonitoring dan Pengendalian Inkubator Penetas Telur Ayam Berbasis IoT',
      categoryTag: 'IoT & Automation',
      desc: 'Sistem otomasi penetas telur ayam yang menjaga stabilitas temperatur dan kelembaban udara ruang inkubasi secara otomatis menggunakan mikrokontroler ESP32, sensor presisi DHT22, dan sistem kontrol aktuator pemanas & kipas sirkulasi.',
      methodology: 'Data sensor dibaca tiap interval tertentu lalu diproses melalui algoritma kontrol ambang batas (thresholding) pada mikrokontroler. Jika suhu di bawah batas referensi (37.5°C), aktuator pemanas aktif, dan jika melebihi (38.5°C), sistem menyalakan kipas sirkulasi. Parameter telemetri dikirimkan secara nirkabel melalui protokol MQTT/HTTP ke dashboard cloud untuk pemantauan jarak jauh.',
      techStack: ['ESP32', 'Sensor DHT22', 'Relay Module', 'MQTT Protocol', 'C/C++ (Arduino IDE)', 'Cloud Dashboard']
    },
    p2: {
      title: 'Sistem Monitoring Kualitas Air Berbasis IoT pada Budidaya Udang Vaname',
      categoryTag: 'IoT & Telemetry',
      desc: 'Solusi monitoring kualitas air tambak udang Vaname secara berkesinambungan (*continuous telemetry*) untuk memantau fluktuasi derajat keasaman (pH) dan suhu air yang sangat berpengaruh terhadap kesehatan dan kelangsungan hidup udang.',
      methodology: 'Node akuisisi data memanfaatkan sensor probe pH analog dan sensor suhu digital DS18B20 terenkapsulasi anti-air. Sinyal sensor dikalibrasi dan difilter dari derau sebelum dikirimkan ke gateway stasiun pangkalan. Sistem memberikan peringatan dini bila parameter lingkungan berada di luar batas toleransi budidaya.',
      techStack: ['ESP32 / NodeMCU', 'Sensor pH Analog', 'Sensor Suhu DS18B20 Waterproof', 'Komunikasi Nirkabel', 'Telemetry Log', 'IoT Web Interface']
    },
    p3: {
      title: 'Perancangan Antena Mikrostrip menggunakan CST',
      categoryTag: 'Telecommunications & RF',
      desc: 'Perancangan dan simulasi elektromagnetik antena mikrostrip patch dengan pencatu saluran mikrostrip (microstrip line feed) untuk aplikasi sistem komunikasi radio nirkabel pada frekuensi kerja terarah.',
      methodology: 'Tahapan dimulai dari perancangan dimensi patch geometris berdasarkan spesifikasi permitivitas dielektrik substrat (FR-4 atau sejenisnya) dan ketebalan substrat. Dilanjutkan dengan permodelan 3D dan simulasi parameter Return Loss (S11), rasio tegangan gelombang berdiri (VSWR ≤ 2), impedansi input 50 Ohm, gain antena, serta bentuk diagram radiasi medan jauh (far-field radiation pattern) menggunakan CST Studio Suite.',
      techStack: ['CST Studio Suite', 'Substrat Dielektrik (FR-4)', 'Analisis S-Parameter (S11)', 'VSWR Calculation', 'Radiation Pattern 3D']
    },
    p4: {
      title: 'Perancangan Jaringan FTTH menggunakan OptiSystem',
      categoryTag: 'Telecommunications & Networking',
      desc: 'Simulasi dan perancangan jaringan akses serat optik Fiber to the Home (FTTH) berarsitektur Gigabit-capable Passive Optical Network (GPON) dari Optical Line Terminal (OLT) di sentral hingga Optical Network Terminal (ONT) di sisi pelanggan.',
      methodology: 'Memodelkan komponen Optical Transmitter (Laser DFB), Optical Splitter pasif (1:4, 1:8, hingga 1:16), media transmisi kabel Single Mode Fiber (SMF) dengan koefisien redaman 0.2 dB/km, dan Optical Receiver. Melakukan perhitungan Power Budget (redaman total jaringan) serta evaluasi kualitas sinyal melalui nilai Q-Factor, Bit Error Rate (BER), dan visualisasi Eye Diagram.',
      techStack: ['OptiSystem', 'GPON Architecture', 'Optical Power Budget Analysis', 'Rise-Time Budget', 'BER & Eye Diagram Analyzer']
    },
    p5: {
      title: 'Analisis Drive Test LTE',
      categoryTag: 'Telecommunications & Mobile Cellular',
      desc: 'Pengukuran dan evaluasi performa kualitas radio jaringan seluler 4G LTE di sepanjang jalur uji untuk mendeteksi *bad coverage*, *pilot pollution*, interferensi, serta kestabilan prosedur handover antar cell tower.',
      methodology: 'Melakukan perekaman log sinyal radio seluler selama perjalanan menggunakan perangkat uji bergerak. Data dianalisis secara statistik dan spasial berdasarkan parameter utama: Reference Signal Received Power (RSRP), Reference Signal Received Quality (RSRQ), Signal to Interference-plus-Noise Ratio (SINR), dan throughput data downlink/uplink untuk memberikan rekomendasi optimasi jaringan.',
      techStack: ['LTE 4G Cellular System', 'Drive Test Software', 'RSRP / RSRQ Analysis', 'SINR Evaluation', 'Coverage Optimization']
    }
  };

  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.classList.remove('hidden');
          // re-trigger animation
          setTimeout(() => {
            card.classList.add('active');
          }, 50);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // ==========================================================================
  // 8. Project Detail Modal
  // ==========================================================================
  const projectModal = document.getElementById('project-modal');
  const modalProjectTitle = document.getElementById('modal-project-title');
  const modalProjectCat = document.getElementById('modal-project-cat');
  const modalProjectDesc = document.getElementById('modal-project-desc');
  const modalProjectMethod = document.getElementById('modal-project-method');
  const modalProjectTech = document.getElementById('modal-project-tech');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCloseAction = document.getElementById('modal-close-action');

  const openProjectModal = (projectId) => {
    const data = projectDatabase[projectId];
    if (!data || !projectModal) return;

    modalProjectTitle.textContent = data.title;
    modalProjectCat.textContent = data.categoryTag;
    modalProjectDesc.textContent = data.desc;
    modalProjectMethod.textContent = data.methodology;

    // Populate tech stack tags
    modalProjectTech.innerHTML = '';
    data.techStack.forEach((tech) => {
      const tagSpan = document.createElement('span');
      tagSpan.className = 'tag';
      tagSpan.textContent = tech;
      modalProjectTech.appendChild(tagSpan);
    });

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.btn-view-project').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const projectId = e.currentTarget.getAttribute('data-project');
      openProjectModal(projectId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalCloseAction) modalCloseAction.addEventListener('click', closeProjectModal);

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  // ==========================================================================
  // 9. Certificate Preview Modal
  // ==========================================================================
  const certModal = document.getElementById('cert-modal');
  const modalCertTitle = document.getElementById('modal-cert-title');
  const modalCertClose = document.getElementById('modal-cert-close');
  const modalCertBtnClose = document.getElementById('modal-cert-btn-close');

  const certData = {
    cert1: {
      title: 'Enterprise Networking, Security, and Automation',
      info: 'Program sertifikasi Cisco Networking Academy yang mencakup penguasaan routing tingkat lanjut, keamanan jaringan enterprise, serta otomatisasi jaringan.',
      image: 'assets/certificate-placeholder.svg'
    },
    cert2: {
      title: 'Switching, Routing, and Wireless Essentials',
      info: 'Sertifikasi kompetensi konfigurasi perangkat switching, VLAN, routing statis/dinamis, serta dasar-dasar jaringan nirkabel (wireless).',
      image: 'assets/certificate-placeholder.svg'
    },
    cert3: {
      title: 'Sertifikasi Linux Unhatched',
      info: 'Pelatihan dan sertifikasi dasar penggunaan sistem operasi Linux, manajemen command line interface (CLI), dan pengelolaan berkas sistem.',
      image: 'assets/certificate-placeholder.svg'
    }
  };

  const openCertModal = (certKey) => {
    if (!certModal) return;
    const cert = certData[certKey];
    if (cert && modalCertTitle) {
      modalCertTitle.textContent = cert.title;
      const modalImg = certModal.querySelector('.cert-modal-img');
      if (modalImg && cert.image) {
        modalImg.src = cert.image;
      }
    }
    certModal.classList.add('active');
    certModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeCertModal = () => {
    if (!certModal) return;
    certModal.classList.remove('active');
    certModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.btn-cert-preview').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const certKey = e.currentTarget.getAttribute('data-cert');
      openCertModal(certKey);
    });
  });

  if (modalCertClose) modalCertClose.addEventListener('click', closeCertModal);
  if (modalCertBtnClose) modalCertBtnClose.addEventListener('click', closeCertModal);

  if (certModal) {
    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) {
        closeCertModal();
      }
    });
  }

  // ==========================================================================
  // 10. Download CV Modal & Actions
  // ==========================================================================
  const cvModal = document.getElementById('cv-modal');
  const btnOpenCvModal = document.getElementById('btn-open-cv-modal');
  const modalCvClose = document.getElementById('modal-cv-close');
  const modalCvBtnClose = document.getElementById('modal-cv-btn-close');
  const btnPrintCv = document.getElementById('btn-print-cv');
  const btnDownloadPlaceholderCv = document.getElementById('btn-download-placeholder-cv');

  const openCvModal = () => {
    if (!cvModal) return;
    cvModal.classList.add('active');
    cvModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeCvModal = () => {
    if (!cvModal) return;
    cvModal.classList.remove('active');
    cvModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (btnOpenCvModal) {
    btnOpenCvModal.addEventListener('click', openCvModal);
  }

  if (modalCvClose) modalCvClose.addEventListener('click', closeCvModal);
  if (modalCvBtnClose) modalCvBtnClose.addEventListener('click', closeCvModal);

  if (cvModal) {
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) {
        closeCvModal();
      }
    });
  }

  // Print CV action
  if (btnPrintCv) {
    btnPrintCv.addEventListener('click', () => {
      closeCvModal();
      setTimeout(() => {
        window.print();
      }, 300);
    });
  }

  // Download CV document action (Generates a clean professional text document)
  if (btnDownloadPlaceholderCv) {
    btnDownloadPlaceholderCv.addEventListener('click', () => {
      const cvContent = `================================================================================
CURRICULUM VITAE - NOVAL RIZKI BAHTIAR
D4 Teknik Telekomunikasi | Spesialisasi Jaringan & Internet of Things (IoT)
================================================================================

KONTAK:
- Email: novalrizki.placeholder@student.ac.id
- LinkedIn: linkedin.com/in/noval-rizki-bahtiar
- GitHub: github.com/novalrizkibahtiar
- Lokasi: Indonesia

PROFIL RINGKAS:
Mahasiswa D4 Teknik Telekomunikasi dengan minat dan kompetensi pada perancangan 
jaringan komputer, simulasi sistem transmisi telekomunikasi (FTTH & Antena Mikrostrip), 
serta pengembangan perangkat berbasis Internet of Things (IoT) untuk otomasi dan 
telemonitoring.

PENDIDIKAN:
- [Nama Perguruan Tinggi / Politeknik Negeri]
  D4 Teknik Telekomunikasi (Sedang Berlangsung)
- [Nama SMA / SMK / Sederajat]
  [Jurusan]

KEAHLIAN TEKNIS:
1. Networking: TCP/IP, Routing & Switching, VLAN, Subnetting, Wireshark, Cisco Packet Tracer.
2. Telekomunikasi: Perancangan Antena Mikrostrip (CST Studio Suite), Transmisi Serat Optik FTTH (OptiSystem), Analisis Drive Test LTE.
3. Internet of Things: ESP32/Arduino, Sensor & Actuator Interfacing, MQTT/HTTP Protocols, Telemetri.
4. Software & Tools: MATLAB, C/C++ (Embedded), Git/GitHub, Linux/CLI, VS Code.

PORTOFOLIO PROYEK:
1. Sistem Telemonitoring dan Pengendalian Inkubator Penetas Telur Ayam Berbasis IoT
2. Sistem Monitoring Kualitas Air Berbasis IoT pada Budidaya Udang Vaname
3. Perancangan Antena Mikrostrip menggunakan CST
4. Perancangan Jaringan FTTH menggunakan OptiSystem
5. Analisis Drive Test LTE

================================================================================
Dokumen ini dihasilkan secara otomatis dari Personal Digital CV Noval Rizki Bahtiar.
================================================================================`;

      const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
      const downloadLink = document.createElement('a');
      downloadLink.href = URL.createObjectURL(blob);
      downloadLink.download = 'CV_Noval_Rizki_Bahtiar_Telekomunikasi.txt';
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(downloadLink.href);

      closeCvModal();
    });
  }

  // Global ESC key to close any active modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeCertModal();
      closeCvModal();
    }
  });

  // ==========================================================================
  // 11. Contact Form Validation & Mailto Action
  // ==========================================================================
  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const subjectInput = document.getElementById('contact-subject');
  const messageInput = document.getElementById('contact-message');
  const formFeedback = document.getElementById('form-feedback');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const subjectError = document.getElementById('subject-error');
  const messageError = document.getElementById('message-error');

  const isValidEmail = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  const validateInput = (input, errorEl, condition) => {
    if (condition) {
      input.classList.remove('is-invalid');
      if (errorEl) errorEl.classList.remove('visible');
      return true;
    } else {
      input.classList.add('is-invalid');
      if (errorEl) errorEl.classList.add('visible');
      return false;
    }
  };

  // Real-time validation listeners
  if (nameInput) {
    nameInput.addEventListener('input', () => {
      validateInput(nameInput, nameError, nameInput.value.trim().length > 0);
    });
  }

  if (emailInput) {
    emailInput.addEventListener('input', () => {
      validateInput(emailInput, emailError, isValidEmail(emailInput.value.trim()));
    });
  }

  if (subjectInput) {
    subjectInput.addEventListener('input', () => {
      validateInput(subjectInput, subjectError, subjectInput.value.trim().length > 0);
    });
  }

  if (messageInput) {
    messageInput.addEventListener('input', () => {
      validateInput(messageInput, messageError, messageInput.value.trim().length >= 10);
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateInput(nameInput, nameError, nameInput.value.trim().length > 0);
      const isEmailValid = validateInput(emailInput, emailError, isValidEmail(emailInput.value.trim()));
      const isSubjectValid = validateInput(subjectInput, subjectError, subjectInput.value.trim().length > 0);
      const isMessageValid = validateInput(messageInput, messageError, messageInput.value.trim().length >= 10);

      if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
        const recipient = 'novalrizki.placeholder@student.ac.id';
        const subject = encodeURIComponent(`[CV Kontak] ${subjectInput.value.trim()}`);
        const bodyContent = `Halo Noval Rizki Bahtiar,

Nama Pengirim: ${nameInput.value.trim()}
Email Pengirim: ${emailInput.value.trim()}

Pesan:
${messageInput.value.trim()}

---
Dikirim melalui Personal Digital CV Website`;

        const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${encodeURIComponent(bodyContent)}`;

        // Display feedback
        formFeedback.className = 'form-feedback success';
        formFeedback.textContent = 'Membuka klien email Anda untuk mengirim pesan... Terima kasih telah menghubungi!';

        // Trigger native email client
        window.location.href = mailtoLink;

        // Reset form
        contactForm.reset();

        setTimeout(() => {
          formFeedback.style.display = 'none';
        }, 8000);
      } else {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Mohon periksa kembali formulir. Pastikan semua kolom yang berbintang terisi dengan benar.';
      }
    });
  }

});
