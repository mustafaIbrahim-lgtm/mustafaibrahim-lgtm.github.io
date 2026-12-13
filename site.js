// Light interactions: reveal on scroll + current year.
(function () {
  var items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }


  // Platform link in the header nav (desktop) and footer links (all sizes).
  var nav = document.querySelector('.nav');
  if (nav && !nav.querySelector('a[href="academy.html"]')) {
    var nl = document.createElement('a');
    nl.href = 'academy.html';
    nl.textContent = 'الكورسات';
    nav.insertBefore(nl, nav.firstChild);
  }
  var fl = document.querySelector('.foot-links');
  if (fl && !fl.querySelector('a[href="academy.html"]')) {
    var fa = document.createElement('a');
    fa.href = 'academy.html';
    fa.textContent = 'المنصة التعليمية';
    fl.insertBefore(fa, fl.firstChild);
  }

  var y = document.querySelectorAll('[data-year]');
  y.forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
