(function () {
  // ۱. دکمه بازگشت به بالا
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

  // ۲. اصلاح نوار پایین در همه صفحات
  var navItems = document.querySelectorAll('nav.bottom-nav .nav-item');
  if (navItems.length >= 4) {
    // آیتم اول: صفحه اصلی با آیکون خانه
    navItems[0].setAttribute('href', 'index.html');
    navItems[0].innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M3 10.5L12 3l9 7.5"></path>' +
      '<path d="M5 10v10h14V10"></path>' +
      '</svg>' +
      '<span>صفحه اصلی</span>';

    // آیتم آخر: تماس با آیکون تلفن
    navItems[3].setAttribute('href', 'contact.html');
    navItems[3].innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72"></path>' +
      '</svg>' +
      '<span>تماس</span>';
  }
 // اضافه کردن دکمه درباره ما در صورت نبودن
var nav = document.querySelector('nav.bottom-nav');
if (nav) {
  var hasAbout = false;
  nav.querySelectorAll('.nav-item').forEach(function (item) {
    if (item.textContent.indexOf('درباره ما') !== -1) hasAbout = true;
  });

  if (!hasAbout) {
    var aboutLink = document.createElement('a');
    aboutLink.href = 'about.html';
    aboutLink.className = 'nav-item';
    aboutLink.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>' +
      '<circle cx="12" cy="7" r="4"></circle></svg>' +
      '<span>درباره ما</span>';
    var contactItem = nav.querySelector('a[href="contact.html"]');
    if (contactItem) nav.insertBefore(aboutLink, contactItem);
    else nav.appendChild(aboutLink);
  }
}
// ساخت نوار پایین ۵ آیتمی در صورت نبودن
var nav = document.querySelector('nav.bottom-nav');
if (!nav) {
  nav = document.createElement('nav');
  nav.className = 'bottom-nav';
  nav.setAttribute('aria-label', 'ناوبری پایین');
  nav.innerHTML =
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
  document.body.appendChild(nav);
}

// فعال کردن آیتم درست بر اساس نام صفحه فعلی
var page = location.pathname.split('/').pop() || 'index.html';
var linkMap = {
  'index.html': 'index.html',
  'services.html': 'services.html',
  'packages.html': 'packages.html',
  'process.html': 'process.html',
  'about.html': 'about.html',
  'contact.html': 'contact.html'
};
var activeHref = linkMap[page] || 'index.html';
document.querySelectorAll('nav.bottom-nav .nav-item').forEach(function (item) {
  var href = item.getAttribute('href') || '';
  if (href === activeHref) {
    item.classList.add('active', 'is-active');
  } else {
    item.classList.remove('active', 'is-active');
  }
});
var currentPage = location.pathname.split('/').pop() || 'index.html';
if (currentPage !== 'index.html') {

  // ۱. یکدست کردن هدر مثل صفحه پکیج
  var header = document.querySelector('.top-bar');
  if (header) {
    header.innerHTML =
      '<a href="index.html" class="brand-title">طراحی سایت آریامهر<span class="dot">•</span></a>' +
      '<button type="button" class="icon-btn" id="menuBtn" aria-label="منو">☰</button>';
  }

  // ۲. اتصال دکمه منو
  var menuBtn = document.getElementById('menuBtn');
  var drawer = document.getElementById('sideDrawer');
  var backdrop = document.getElementById('menuBackdrop');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var isOpen = drawer.classList.toggle('is-open');
      drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      if (backdrop) backdrop.hidden = !isOpen;
    });
  }

  if (backdrop && drawer) {
    backdrop.addEventListener('click', function () {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      backdrop.hidden = true;
    });
  }

  var menuClose = document.getElementById('menuClose');
  if (menuClose && drawer) {
    menuClose.addEventListener('click', function () {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (backdrop) backdrop.hidden = true;
    });
  }
}
})();