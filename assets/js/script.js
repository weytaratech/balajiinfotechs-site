/* Balaji Infotech – All IT Solutions. Landing page interactions. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- sticky header shadow ---- */
  var header = document.getElementById('header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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
  if (!reduceMotion && 'WeakMap' in window) {
    var revealCounts = new WeakMap();
    revealEls.forEach(function (el) {
      var parent = el.parentElement;
      if (!parent) return;
      var count = revealCounts.get(parent) || 0;
      if (count < 6) el.style.setProperty('--reveal-delay', (count * 70) + 'ms');
      revealCounts.set(parent, count + 1);
    });
  }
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

  /* ---- brand partner logo chain ---- */
  var brandCarousel = document.querySelector('.brand-carousel');
  if (brandCarousel) {
    var brandViewport = brandCarousel.querySelector('[data-brand-viewport]');
    var brandTrack = document.getElementById('brandTrack');

    if (brandViewport && brandTrack) {
      var brandRunner = document.createElement('div');
      brandRunner.className = 'brand-track-runner';
      brandTrack.parentNode.insertBefore(brandRunner, brandTrack);
      brandRunner.appendChild(brandTrack);
      brandCarousel.classList.add('is-ready');

      var brandDuplicate = null;
      var brandCards = [];
      var brandCardMetrics = [];
      var activeBrandCard = null;
      var brandFrame = 0;
      var brandOffset = 0;
      var brandLastTime = 0;
      var brandSpeed = 90;
      var motionPreference = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)');
      var reduceBrandMotion = !!(motionPreference && motionPreference.matches);

      function isBrandMotionPaused() {
        return reduceBrandMotion || document.hidden;
      }

      function clearActiveBrand() {
        if (activeBrandCard) activeBrandCard.removeAttribute('data-brand-active');
        activeBrandCard = null;
      }

      function cacheBrandCards() {
        brandCards = brandRunner.querySelectorAll('.brand-card');
        brandCardMetrics = [];
        for (var i = 0; i < brandCards.length; i += 1) {
          brandCardMetrics.push({
            el: brandCards[i],
            center: brandCards[i].offsetLeft + brandCards[i].offsetWidth / 2,
            focus: 0,
            lastValue: null
          });
        }
      }

      function updateActiveBrand(dt) {
        if (!brandCardMetrics.length || reduceBrandMotion) return;

        var viewportRect = brandViewport.getBoundingClientRect();
        var centerX = viewportRect.left + viewportRect.width / 2;
        var runnerLeft = brandRunner.getBoundingClientRect().left;
        var influence = Math.max(240, Math.min(viewportRect.width * 0.4, 420));
        var ease = 1 - Math.exp(-dt * 12);

        var closestItem = null;
        var closestDistance = Infinity;
        var activeDistance = Infinity;

        for (var i = 0; i < brandCardMetrics.length; i += 1) {
          var item = brandCardMetrics[i];
          var distance = Math.abs(runnerLeft + item.center - centerX);
          var raw = Math.max(0, 1 - distance / influence);
          var targetFocus = raw * raw * (3 - 2 * raw);
          item.focus += (targetFocus - item.focus) * ease;
          if (item.focus < 0.001) item.focus = 0;

          var value = item.focus.toFixed(3);
          if (item.lastValue !== value) {
            item.el.style.setProperty('--brand-focus', value);
            item.lastValue = value;
          }
          if (distance < closestDistance) {
            closestDistance = distance;
            closestItem = item;
          }
          if (item.el === activeBrandCard) activeDistance = distance;
        }

        if (closestItem && (!activeBrandCard || closestDistance + 18 < activeDistance)) {
          clearActiveBrand();
          activeBrandCard = closestItem.el;
          activeBrandCard.setAttribute('data-brand-active', 'true');
        }
      }

      function stopBrandFrame() {
        if (brandFrame) {
          window.cancelAnimationFrame(brandFrame);
          brandFrame = 0;
        }
        brandLastTime = 0;
      }

      function updateBrandFrame(now) {
        brandFrame = 0;
        if (isBrandMotionPaused()) {
          brandLastTime = 0;
          return;
        }
        var elapsed = brandLastTime ? Math.min((now - brandLastTime) / 1000, 0.1) : 0;
        if (elapsed && !reduceBrandMotion) {
          var trackWidth = brandTrack.getBoundingClientRect().width;
          if (trackWidth > 0) {
            brandOffset = (brandOffset + brandSpeed * elapsed) % trackWidth;
            brandRunner.style.transform = 'translate3d(' + (-brandOffset) + 'px, 0, 0)';
          }
        }
        brandLastTime = now;
        updateActiveBrand(Math.max(elapsed, 0.016));
        brandFrame = window.requestAnimationFrame(updateBrandFrame);
      }

      function syncBrandMotion() {
        var paused = isBrandMotionPaused();
        brandCarousel.setAttribute('data-paused', paused ? 'true' : 'false');

        if (paused) {
          stopBrandFrame();
        } else if (!brandFrame) {
          brandLastTime = 0;
          updateActiveBrand(0.25);
          brandFrame = window.requestAnimationFrame(updateBrandFrame);
        }
      }

      function setBrandMotionMode() {
        stopBrandFrame();
        clearActiveBrand();

        if (reduceBrandMotion) {
          brandOffset = 0;
          brandRunner.style.transform = '';
          for (var i = 0; i < brandCards.length; i += 1) {
            brandCards[i].style.removeProperty('--brand-focus');
          }
          if (brandDuplicate) {
            brandDuplicate.remove();
            brandDuplicate = null;
          }
          brandCarousel.classList.add('is-static');
        } else {
          brandCarousel.classList.remove('is-static');
          if (!brandDuplicate) {
            brandDuplicate = brandTrack.cloneNode(true);
            brandDuplicate.removeAttribute('id');
            brandDuplicate.removeAttribute('aria-label');
            brandDuplicate.setAttribute('aria-hidden', 'true');
            brandDuplicate.setAttribute('inert', '');
            brandDuplicate.classList.add('brand-track-duplicate');
            brandDuplicate.querySelectorAll('[id]').forEach(function (element) {
              element.removeAttribute('id');
            });
            brandRunner.appendChild(brandDuplicate);
          }
        }

        cacheBrandCards();
        syncBrandMotion();
      }

      document.addEventListener('visibilitychange', syncBrandMotion);
      window.addEventListener('resize', function () {
        cacheBrandCards();
        updateActiveBrand(0.25);
      }, { passive: true });

      if (motionPreference) {
        var onBrandMotionPreferenceChange = function (event) {
          reduceBrandMotion = event.matches;
          setBrandMotionMode();
        };
        if (motionPreference.addEventListener) {
          motionPreference.addEventListener('change', onBrandMotionPreferenceChange);
        } else if (motionPreference.addListener) {
          motionPreference.addListener(onBrandMotionPreferenceChange);
        }
      }

      setBrandMotionMode();
    }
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

  /* ---- contact form -> WhatsApp enquiry ---- */
  var form = document.getElementById('quoteForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var d = new FormData(form);
      var name = (d.get('name') || '').toString().trim();
      var phone = (d.get('phone') || '').toString().trim();
      var email = (d.get('email') || '').toString().trim();
      var city = (d.get('city') || '').toString().trim();
      var service = (d.get('service') || '').toString().trim();
      var message = (d.get('message') || '').toString().trim();

      var text =
        'Hello Balaji Infotech,\n\n' +
        'I would like to enquire about ' + (service || 'your IT, security & communication services') + '.\n\n' +
        'Name: ' + name + '\n' +
        'Phone: ' + phone + '\n' +
        (email ? 'Email: ' + email + '\n' : '') +
        (city ? 'City: ' + city + '\n' : '') +
        '\nRequirement:\n' + message + '\n\n' +
        'Sent from the Balaji Infotech website.';

      var whatsappUrl = 'https://wa.me/919623007657?text=' + encodeURIComponent(text);
      var whatsappWindow = window.open(whatsappUrl, '_blank');
      if (!whatsappWindow) window.location.href = whatsappUrl;

      var ok = document.getElementById('formSuccess');
      if (ok) ok.style.display = 'block';
    });
  }

  /* ---- current year ---- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---- marquee safety: if reduced motion, no-op (CSS handles) ---- */
})();
