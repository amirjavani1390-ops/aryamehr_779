(function () {
  if (document.getElementById('backToTop')) return;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'backToTop';
  btn.className = 'back-to-top';
  btn.setAttribute('aria-label', 'بازگشت به بالا');
  btn.innerText = '↑ بازگشت به بالا';
  document.body.appendChild(btn);

  function checkScroll() {
    if (window.scrollY > 200) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  }

  window.addEventListener('scroll', checkScroll, { passive: true });
  checkScroll();

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();