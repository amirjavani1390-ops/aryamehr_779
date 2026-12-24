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
  // اضافه کردن دکمه درباره ما به نوار پایین همه صفحات
var allNavItems = document.querySelectorAll('nav.bottom-nav .nav-item');
var hasAbout = false;
allNavItems.forEach(function (item) {
  if (item.textContent.indexOf('درباره ما') !== -1) hasAbout = true;
});

if (!hasAbout) {
  var nav = document.querySelector('nav.bottom-nav');
  if (nav) {
    var aboutLink = document.createElement('a');
    aboutLink.href = 'about.html';
    aboutLink.className = 'nav-item';
    aboutLink.innerHTML =
      '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">' +
      '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>' +
      '<circle cx="12" cy="7" r="4"></circle>' +
      '</svg>' +
      '<span>درباره ما</span>';

    // قرار دادن قبل از دکمه تماس (آخرین آیتم)
    var lastItem = nav.querySelector('.nav-item:last-child');
    if (lastItem) {
      nav.insertBefore(aboutLink, lastItem);
    } else {
      nav.appendChild(aboutLink);
    }
  }
}
})();