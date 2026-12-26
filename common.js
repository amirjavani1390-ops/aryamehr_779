(function () {
  function init() {
    // ===== ۱. دکمه بازگشت به بالا =====
    if (!document.getElementById('backToTop')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'backToTop';
      btn.className = 'back-to-top';
      btn.setAttribute('aria-label', 'بازگشت به بالا');
      btn.innerText = '↑ بازگشت به بالا';
      document.body.appendChild(btn);

      function checkScroll() {
        if (window.scrollY > 200) btn.classList.add('show');
        else btn.classList.remove('show');
      }
      window.addEventListener('scroll', checkScroll, { passive: true });
      checkScroll();

      btn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // ===== ۲. هدر سه‌بخشی (منو چپ، عنوان وسط، رنگ و زبان راست) =====
   var header = document.querySelector('.top-bar');
if (header) {
  header.innerHTML =
    '<button type="button" class="icon-btn" id="menuBtn" aria-label="منو">☰</button>' +
    '<a href="index.html" class="brand-title" style="position:absolute; left:50%; top:50%; transform:translate(-50%, -50%); white-space:nowrap; margin:0; padding:0; line-height:1; display:inline-flex; align-items:center;">طراحی سایت آریامهر<span class="dot">•</span></a>' +
    '<div class="header-controls">' +
      '<button type="button" id="themeBtn" class="icon-btn" aria-label="تغییر رنگ">🎨</button>' +
      '<button type="button" id="langBtn" class="icon-btn" aria-label="تغییر زبان">🌐</button>' +
    '</div>';
}

  // ===== ۳. اتصال منوی کشویی =====
var drawer = document.getElementById('sideDrawer');
var backdrop = document.getElementById('menuBackdrop');

function setMenuState(open) {
  if (!drawer) return;
  drawer.classList.toggle('is-open', open);
  drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
  drawer.style.setProperty('display', open ? 'flex' : 'none', 'important');
  if (backdrop) backdrop.hidden = !open;
}

document.addEventListener('click', function (e) {
  if (e.target.closest('#menuBtn')) {
    e.preventDefault();
    setMenuState(!(drawer && drawer.classList.contains('is-open')));
    return;
  }
  if (e.target.closest('#menuClose') || (backdrop && e.target === backdrop)) {
    e.preventDefault();
    setMenuState(false);
  }
});

setMenuState(false);
    // ===== ۴. نوار پایین ۵ آیتمی (اگر نبود بساز / اگر ناقص بود کامل کن) =====
    var bottomNav = document.querySelector('nav.bottom-nav');
    if (!bottomNav) {
      bottomNav = document.createElement('nav');
      bottomNav.className = 'bottom-nav';
      bottomNav.setAttribute('aria-label', 'ناوبری پایین');
      document.body.appendChild(bottomNav);
    }

    bottomNav.innerHTML =
      '<a href="index.html" class="nav-item">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5L12 3l9 7.5"></path><path d="M5 10v10h14V10"></path></svg>' +
      '<span>صفحه اصلی</span></a>' +
      '<a href="packages.html" class="nav-item">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>' +
      '<span>پکیج‌ها</span></a>' +
      '<a href="process.html" class="nav-item">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>' +
      '<span>مراحل کار</span></a>' +
      '<a href="about.html" class="nav-item">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>' +
      '<span>درباره ما</span></a>' +
      '<a href="contact.html" class="nav-item">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72"></path></svg>' +
      '<span>تماس</span></a>';

    // فعال کردن آیتم درست بر اساس نام صفحه فعلی
    var page = location.pathname.split('/').pop() || 'index.html';
    bottomNav.querySelectorAll('.nav-item').forEach(function (item) {
      var href = item.getAttribute('href') || '';
      if (href === page) {
        item.classList.add('active', 'is-active');
        item.setAttribute('aria-current', 'page');
      } else {
        item.classList.remove('active', 'is-active');
        item.removeAttribute('aria-current');
      }
    });

    // ===== ۵. توابع رنگ =====
    function hexToRgba(hex, alpha) {
      hex = hex.replace('#', '');
      if (hex.length === 3) {
        hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
      }
      var r = parseInt(hex.substring(0, 2), 16);
      var g = parseInt(hex.substring(2, 4), 16);
      var b = parseInt(hex.substring(4, 6), 16);
      return 'rgba(' + r + ',' + g + ',' + b + ',' + alpha + ')';
    }

    function applyBottomNavColors() {
      var nav = document.querySelector('nav.bottom-nav');
      if (!nav) return;
      var brand =
        getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() ||
        localStorage.getItem('siteColor') ||
        '#ff5100';

      nav.style.setProperty('background', 'rgba(255,255,255,0.45)', 'important');
      nav.style.setProperty('background-image', 'none', 'important');
      nav.style.setProperty('border', '1px solid rgba(255,255,255,0.6)', 'important');
      nav.style.setProperty('box-shadow', '0 10px 30px rgba(15,23,42,0.14)', 'important');

      nav.querySelectorAll('.nav-item').forEach(function (item) {
        var isActive =
          item.classList.contains('active') ||
          item.classList.contains('is-active') ||
          item.getAttribute('aria-current') === 'page';

        item.style.setProperty('background-image', 'none', 'important');
        item.style.setProperty('box-shadow', 'none', 'important');
        item.style.setProperty(
          'background',
          isActive ? hexToRgba(brand, 0.14) : 'transparent',
          'important'
        );
        item.style.setProperty('color', isActive ? brand : '#4b5563', 'important');

        var span = item.querySelector('span');
        if (span) span.style.setProperty('color', isActive ? brand : '#4b5563', 'important');

        item.querySelectorAll('svg, svg *').forEach(function (node) {
          node.style.setProperty('stroke', isActive ? brand : '#4b5563', 'important');
        });
      });
    }

    function setBrandColor(color) {
      document.documentElement.style.setProperty('--brand', color);
      document.documentElement.style.setProperty('--orange-1', color);
      document.documentElement.style.setProperty('--orange-2', color);

      var r = parseInt(color.slice(1, 3), 16);
      var g = parseInt(color.slice(3, 5), 16);
      var b = parseInt(color.slice(5, 7), 16);
      document.documentElement.style.setProperty('--orange-shadow', 'rgba(' + r + ',' + g + ',' + b + ',0.28)');
      localStorage.setItem('siteColor', color);

      applyBottomNavColors();
    }

    setBrandColor(localStorage.getItem('siteColor') || '#ff5100');

    // ===== ۶. منوی انتخاب رنگ =====
    var themeBtn = document.getElementById('themeBtn');
    if (themeBtn && !document.getElementById('colorPalette')) {
      var palette = document.createElement('div');
      palette.className = 'color-palette';
      palette.id = 'colorPalette';
      palette.innerHTML =
        '<button data-color="#ff5100" style="background:#ff5100"></button>' +
        '<button data-color="#2563eb" style="background:#2563eb"></button>' +
        '<button data-color="#16a34a" style="background:#16a34a"></button>' +
        '<button data-color="#7c3aed" style="background:#7c3aed"></button>' +
        '<button data-color="#db2777" style="background:#db2777"></button>' +
        '<button data-color="#f59e0b" style="background:#f59e0b"></button>';
      document.body.appendChild(palette);

      themeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        palette.classList.toggle('is-open');
      });

      palette.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () {
          setBrandColor(b.getAttribute('data-color'));
          palette.classList.remove('is-open');
        });
      });

      document.addEventListener('click', function (e) {
        if (!e.target.closest('#colorPalette') && !e.target.closest('#themeBtn')) {
          palette.classList.remove('is-open');
        }
      });
    }

    // ===== ۷. تغییر زبان =====
    var translations = {
      fa: {
        home: 'صفحه اصلی', packages: 'پکیج‌ها', process: 'مراحل کار',
        about: 'درباره ما', contact: 'تماس',
        brand: 'طراحی سایت آریامهر',
        heroTitle: 'سایت موبایل‌محور، سریع و جذاب',
        heroDesc: 'طراحی اختصاصی برای معرفی خدمات و جذب مشتری واقعی',
        btnPackages: 'مشاهده پکیج‌ها',
        btnConsult: 'مشاوره رایگان',
        contactTitle: 'ارتباط مستقیم و مشاوره فوری',
        callDirect: 'تماس مستقیم', eitaa: 'ایتا', telegram: 'تلگرام', rubika: 'روبیکا',
        footerCta: 'ثبت سفارش و مشاوره رایگان'
      },
      en: {
        home: 'Home', packages: 'Packages', process: 'Process',
        about: 'About Us', contact: 'Contact',
        brand: 'Aryamehr Web Design',
        heroTitle: 'Fast, Mobile-First & Attractive Website',
        heroDesc: 'Custom design to present services & attract real customers',
        btnPackages: 'View Packages',
        btnConsult: 'Free Consultation',
        contactTitle: 'Direct Contact & Fast Consultation',
        callDirect: 'Direct Call', eitaa: 'Eitaa', telegram: 'Telegram', rubika: 'Rubika',
        footerCta: 'Order & Free Consultation'
      }
    };

    var lang = localStorage.getItem('siteLang') || 'fa';

    function applyLanguage(l) {
      var t = translations[l] || translations.fa;

      document.documentElement.lang = l;
      document.documentElement.dir = (l === 'fa') ? 'rtl' : 'ltr';
      document.body.classList.toggle('lang-en', l === 'en');

      document.querySelectorAll('.brand-title').forEach(function (el) {
        el.innerHTML = t.brand + '<span class="dot">•</span>';
      });

      document.querySelectorAll('nav.bottom-nav .nav-item').forEach(function (item) {
        var href = item.getAttribute('href') || '';
        var span = item.querySelector('span');
        if (!span) return;
        if (href.indexOf('index') !== -1) span.textContent = t.home;
        if (href.indexOf('packages') !== -1) span.textContent = t.packages;
        if (href.indexOf('process') !== -1) span.textContent = t.process;
        if (href.indexOf('about') !== -1) span.textContent = t.about;
        if (href.indexOf('contact') !== -1) span.textContent = t.contact;
      });

      var slide1 = document.querySelector('.slide-1');
      if (slide1) {
        var h2 = slide1.querySelector('h2');
        var p = slide1.querySelector('p');
        var a = slide1.querySelector('.slide-btn');
        if (h2) h2.textContent = t.heroTitle;
        if (p) p.textContent = t.heroDesc;
        if (a) a.textContent = t.btnPackages;
      }

      var slide2 = document.querySelector('.slide-2');
      if (slide2) {
        var h2b = slide2.querySelector('h2');
        var pb = slide2.querySelector('p');
        var ab = slide2.querySelector('.slide-btn');
        if (h2b) h2b.textContent = 'Fast Delivery, from 10M Tomans';
        if (pb) pb.textContent = 'Light website with direct call & messaging buttons';
        if (ab) ab.textContent = t.btnConsult;
      }

      var contactBox = document.getElementById('contact-box');
      if (contactBox) {
        var h3 = contactBox.querySelector('h3');
        if (h3) h3.textContent = t.contactTitle;
        contactBox.querySelectorAll('a.btn-orange').forEach(function (a) {
          var txt = a.textContent.trim();
          if (txt.indexOf('تماس') !== -1) a.textContent = t.callDirect;
          if (txt.indexOf('ایتا') !== -1) a.textContent = t.eitaa;
          if (txt.indexOf('تلگرام') !== -1) a.textContent = t.telegram;
          if (txt.indexOf('روبیکا') !== -1) a.textContent = t.rubika;
        });
      }

      var footerCta = document.querySelector('.footer-cta');
      if (footerCta) footerCta.textContent = t.footerCta;
    }

    var langBtn = document.getElementById('langBtn');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        lang = (lang === 'fa') ? 'en' : 'fa';
        localStorage.setItem('siteLang', lang);
        applyLanguage(lang);
      });
    }
    applyLanguage(lang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();