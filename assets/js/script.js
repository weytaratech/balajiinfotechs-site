/* Balaji Infotech – All IT Solutions. Landing page interactions. */
(function () {
  'use strict';

  /* Remove no-js so reveal animations run; content stays visible if JS never loads */
  document.documentElement.classList.remove('no-js');

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- sticky header shadow ---- */
  var header = document.getElementById('header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- back to top button ---- */
  var backToTop = document.getElementById('backToTop');
  function toggleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > 300) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
  if (backToTop) {
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---- mobile menu ---- */
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('navLinks');
  function closeMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) closeMenu();
    });
  }

  /* ---- smooth in-page scrolling ---- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href') || '';
      if (href.length <= 1) return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        closeMenu();
      }
    });
  });

  /* ---- scroll reveal ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- active nav highlight ---- */
  var sections = document.querySelectorAll('main section[id], section[id]');
  var navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var id = en.target.getAttribute('id');
          navLinks.forEach(function (l) {
            var match = l.getAttribute('href') === '#' + id;
            if (match) l.classList.add('active'); else l.classList.remove('active');
          });
        }
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---- per-category "Request a Quote" preselects service ---- */
  var serviceSelect = document.getElementById('fService');
  document.querySelectorAll('[data-service]').forEach(function (el) {
    el.addEventListener('click', function () {
      var service = el.getAttribute('data-service');
      if (serviceSelect && service) {
        var found = Array.prototype.slice.call(serviceSelect.options).some(function (o) {
          return o.value === service;
        });
        if (found) serviceSelect.value = service;
      }
    });
  });

  /* ---- contact form -> mailto ---- */
  var form = document.getElementById('quoteForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var d = new FormData(form);
      var name = (d.get('name') || '').toString();
      var phone = (d.get('phone') || '').toString();
      var email = (d.get('email') || '').toString();
      var city = (d.get('city') || '').toString();
      var service = (d.get('service') || '').toString();
      var message = (d.get('message') || '').toString();

      var subject = 'Requirement' + (service ? ' – ' + service : '') + (name ? ' – ' + name : '');
      var body =
        'Name: ' + name + '\n' +
        'Phone: ' + phone + '\n' +
        'Email: ' + email + '\n' +
        'City: ' + city + '\n' +
        'Service Required: ' + service + '\n\n' +
        'Requirement:\n' + message + '\n\n' +
        'Sent from the Balaji Infotech website.';

      var mailto = 'mailto:balajiinfotech45@gmail.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      window.location.href = mailto;
      var ok = document.getElementById('formSuccess');
      if (ok) ok.style.display = 'block';
    });
  }

  /* ---- current year ---- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---- marquee safety: if reduced motion, no-op (CSS handles) ---- */
})();
