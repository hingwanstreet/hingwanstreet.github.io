(function () {
  'use strict';

  /* ---------- Compact header ---------- */
  var header = document.querySelector('.site-header');
  var headerHover = false;
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 10);
    header.classList.toggle('is-compact', window.scrollY > 88 && !headerHover && !header.matches(':focus-within') && toggle.getAttribute('aria-expanded') !== 'true');
  }
  header.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') { headerHover = true; onScroll(); } });
  header.addEventListener('pointerleave', function () { headerHover = false; onScroll(); });
  header.addEventListener('focusin', onScroll);
  header.addEventListener('focusout', function () { requestAnimationFrame(onScroll); });
  window.addEventListener('scroll', onScroll, { passive: true });


  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  var page = document.documentElement;
  var lenis = window.Lenis ? new Lenis({
    autoRaf: true,
    lerp: .085,
    syncTouch: false,
    anchors: { offset: -parseFloat(getComputedStyle(header).height) }
  }) : null;
  var scrollLocked;
  function syncScrollLock() {
    if (!lenis) return;
    var locked = page.classList.contains('locked') || page.classList.contains('is-intro') || !menu.hidden;
    // Lenis updates its own classes while scrolling; only react to a change in the site's lock state.
    if (locked === scrollLocked) return;
    scrollLocked = locked;
    if (locked) lenis.stop();
    else lenis.start();
  }
  if (lenis) {
    new MutationObserver(syncScrollLock).observe(page, { attributes: true, attributeFilter: ['class'] });
    syncScrollLock();
  }
  onScroll();
  document.querySelectorAll('a[href="#top"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    syncScrollLock();
    onScroll();
  }
  toggle.addEventListener('click', function () { setMenu(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* ---------- Floating CTA: hide when enquiry form is on screen ---------- */
  var cta = document.querySelector('.cta-leasing');
  var enq = document.getElementById('enquiries');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      cta.classList.toggle('is-hidden', entries[0].isIntersecting);
    }, { threshold: 0.15 }).observe(enq);
  }

  /* Phone: tuck the round CTA away while scrolling down, bring it back on scroll-up / pause */
  var phone = window.matchMedia('(max-width: 640px)');
  var lastY = window.scrollY, idle;
  window.addEventListener('scroll', function () {
    if (!phone.matches) { cta.classList.remove('is-tucked'); return; }
    var y = window.scrollY;
    if (y > lastY + 4) cta.classList.add('is-tucked');
    else if (y < lastY - 4) cta.classList.remove('is-tucked');
    lastY = y;
    clearTimeout(idle);
    idle = setTimeout(function () { cta.classList.remove('is-tucked'); }, 1200);
  }, { passive: true });

  var reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  var galleryInterval = 5500;
  var galleryTravel = 1050;
  var reserveInterval = 6000;
  var reserveFade = 1400;

  /* ---------- Horizontal galleries ---------- */
  function scroller(track, prev, next, onUpdate, autoplay) {
    var photos = Array.from(track.children);
    var targetIndex = null;
    var frameId = 0;
    var autoDirection = 1;
    var visible = false;
    var timer;
    var pointerDown = false;
    var featureTrack = track.classList.contains('features__track');

    function position(index) {
      return featureTrack ? photos[index].offsetLeft - photos[0].offsetLeft : index * track.clientWidth;
    }
    function nearest() {
      return photos.reduce(function (best, photo, index) {
        return Math.abs(position(index) - track.scrollLeft) < Math.abs(position(best) - track.scrollLeft) ? index : best;
      }, 0);
    }
    function update() {
      var max = Math.max(0, track.scrollWidth - track.clientWidth);
      var current = targetIndex === null ? nearest() : targetIndex;
      prev.disabled = current === 0 && track.scrollLeft <= 2;
      next.disabled = current === photos.length - 1 && track.scrollLeft >= max - 2;
      if (onUpdate) onUpdate(max);
    }
    function measure() {
      if (featureTrack) {
        var last = photos[photos.length - 1];
        track.style.setProperty('--gallery-tail', Math.max(0, track.clientWidth - last.getBoundingClientRect().width + 1) + 'px');
      }
      update();
    }
    function cancelTravel() {
      cancelAnimationFrame(frameId);
      frameId = 0;
      targetIndex = null;
      track.classList.remove('is-sliding');
    }
    function goTo(index) {
      cancelTravel();
      if (reducedMotion.matches) {
        track.scrollLeft = position(index);
        update();
        return;
      }
      targetIndex = index;
      track.classList.add('is-sliding');
      var origin = track.scrollLeft;
      var start = performance.now();
      function advance(now) {
        var fraction = Math.min(1, (now - start) / galleryTravel);
        var eased = (1 - Math.cos(Math.PI * fraction)) / 2;
        track.scrollLeft = origin + (position(index) - origin) * eased;
        if (fraction < 1) frameId = requestAnimationFrame(advance);
        else { cancelTravel(); update(); }
      }
      frameId = requestAnimationFrame(advance);
    }
    function step(direction) {
      var current = targetIndex === null ? nearest() : targetIndex;
      if (featureTrack && targetIndex === null) {
        var left = track.scrollLeft;
        var nextIndex = direction > 0
          ? photos.findIndex(function (photo, index) { return position(index) > left + 2; })
          : photos.findLastIndex(function (photo, index) { return position(index) < left - 2; });
        if (nextIndex !== -1) goTo(nextIndex);
      } else {
        var index = Math.max(0, Math.min(photos.length - 1, current + direction));
        if (index !== current) goTo(index);
      }
      schedule();
    }
    function schedule() {
      clearTimeout(timer);
      if (!autoplay || !visible || document.hidden || reducedMotion.matches || pointerDown) return;
      timer = setTimeout(function () {
        if (!autoplay.querySelector(':focus-visible')) {
          var current = nearest();
          if (current === photos.length - 1) autoDirection = -1;
          else if (current === 0) autoDirection = 1;
          goTo(current + autoDirection);
        }
        schedule();
      }, galleryInterval);
    }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    track.addEventListener('scroll', update, { passive: true });
    track.addEventListener('wheel', function (event) {
      if (event.deltaX || event.shiftKey) { cancelTravel(); schedule(); }
    }, { passive: true });
    track.addEventListener('pointerdown', function () { cancelTravel(); pointerDown = true; schedule(); });
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    function release() {
      if (!pointerDown) return;
      pointerDown = false;
      schedule();
    }
    track.addEventListener('gallerydragstart', function () { cancelTravel(); pointerDown = true; schedule(); });
    track.addEventListener('gallerydragend', release);
    if ('ResizeObserver' in window) {
      var sizes = new ResizeObserver(measure);
      sizes.observe(track);
      if (featureTrack) sizes.observe(photos[photos.length - 1]);
    } else window.addEventListener('resize', measure);
    if (autoplay && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].intersectionRatio >= 0.25;
        schedule();
      }, { threshold: 0.25 }).observe(track);
      document.addEventListener('visibilitychange', schedule);
      reducedMotion.addEventListener('change', schedule);
    }
    measure();
    return measure;
  }

  var galleryUpdaters = [];
  document.querySelectorAll('[data-gallery]').forEach(function (g) {
    var track = g.querySelector('.suite__track');
    var cur = g.querySelector('[data-current]');
    galleryUpdaters.push(scroller(track, g.querySelector('.arrow--prev'), g.querySelector('.arrow--next'), function () {
      cur.textContent = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)) + 1;
    }, g));
  });

  /* Features carousel (progress bar) */
  document.querySelectorAll('[data-carousel]').forEach(function (c) {
    var track = c.querySelector('.features__track');
    var bar = c.querySelector('.progress__bar');
    var progress = c.querySelector('.progress');
    var dragging = false, grabOffset = 0;
    progress.tabIndex = 0;
    progress.setAttribute('role', 'scrollbar');
    progress.setAttribute('aria-label', 'Features photo gallery');
    progress.setAttribute('aria-orientation', 'horizontal');
    progress.setAttribute('aria-valuemin', '0');
    progress.setAttribute('aria-valuemax', '100');
    track.id = track.id || 'features-photo-track';
    progress.setAttribute('aria-controls', track.id);
    function movePointer(e) {
      var rect = progress.getBoundingClientRect();
      var travel = Math.max(1, rect.width - bar.getBoundingClientRect().width);
      var position = Math.max(0, Math.min(1, (e.clientX - rect.left - grabOffset) / travel));
      track.scrollLeft = position * (track.scrollWidth - track.clientWidth);
    }
    progress.addEventListener('pointerdown', function (e) {
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault();
      var thumb = bar.getBoundingClientRect();
      grabOffset = e.clientX >= thumb.left && e.clientX <= thumb.right ? e.clientX - thumb.left : thumb.width / 2;
      dragging = true;
      progress.classList.add('is-dragging');
      track.classList.add('is-dragging');
      progress.setPointerCapture(e.pointerId);
      track.dispatchEvent(new Event('gallerydragstart'));
      progress.focus({ preventScroll: true });
      movePointer(e);
    });
    progress.addEventListener('pointermove', function (e) { if (dragging) movePointer(e); });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      progress.classList.remove('is-dragging');
      track.classList.remove('is-dragging');
      track.dispatchEvent(new Event('gallerydragend'));
    }
    progress.addEventListener('pointerup', endDrag);
    progress.addEventListener('pointercancel', endDrag);
    progress.addEventListener('lostpointercapture', endDrag);
    progress.addEventListener('keydown', function (e) {
      var max = track.scrollWidth - track.clientWidth;
      var target;
      if (e.key === 'Home') target = 0;
      else if (e.key === 'End') target = max;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') target = track.scrollLeft + (e.key === 'ArrowRight' ? 1 : -1) * track.clientWidth * .25;
      else return;
      e.preventDefault();
      track.dispatchEvent(new Event('gallerydragstart'));
      track.dispatchEvent(new Event('gallerydragend'));
      track.scrollTo({ left: target, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    });
    scroller(track, c.querySelector('.arrow--prev'), c.querySelector('.arrow--next'), function (max) {
      var ratio = track.clientWidth / Math.max(track.scrollWidth, 1);
      var w = Math.max(ratio * 100, 12);
      var pos = max > 0 ? track.scrollLeft / max : 0;
      progress.setAttribute('aria-valuenow', String(Math.round(pos * 100)));
      bar.style.width = w + '%';
      bar.style.left = (pos * (100 - w)) + '%';
    }, c);
  });

  /* ---------- Suite tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs__btn'));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (on && panel.hidden) {
        panel.classList.remove('is-switching'); void panel.offsetWidth; panel.classList.add('is-switching');
      }
      panel.hidden = !on;
    });
    if (focus) tab.focus();
    galleryUpdaters.forEach(function (u) { u(); });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); selectTab(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });

  /* ---------- Reserve slideshow and caption ---------- */
  var reserve = document.querySelector('.reserve__media');
  if (reserve && 'IntersectionObserver' in window) {
    var slides = Array.from(reserve.querySelectorAll('img'));
    var caption = reserve.querySelector('figcaption');
    var captionText = caption.textContent.trim();
    var readableCaption = document.createElement('span');
    readableCaption.className = 'reserve__accessible';
    readableCaption.textContent = captionText;
    var animatedCaption = document.createElement('span');
    animatedCaption.setAttribute('aria-hidden', 'true');
    var letterIndex = 0;
    captionText.split(/\s+/).forEach(function (word, wordIndex) {
      if (wordIndex) animatedCaption.append(' ');
      var group = document.createElement('span');
      group.className = 'reserve__word';
      Array.from(word).forEach(function (character) {
        var letter = document.createElement('span');
        letter.className = 'reserve__letter';
        letter.style.setProperty('--letter', letterIndex++);
        letter.textContent = character;
        group.append(letter);
      });
      animatedCaption.append(group);
    });
    caption.replaceChildren(readableCaption, animatedCaption);

    var active = 0;
    var reserveVisible = false;
    var reserveTimer;
    function scheduleReserve() {
      clearTimeout(reserveTimer);
      if (!reserveVisible || document.hidden || reducedMotion.matches) return;
      reserveTimer = setTimeout(function () {
        var following = (active + 1) % slides.length;
        if (slides[following].complete && slides[following].naturalWidth) {
          var outgoing = slides[active];
          outgoing.classList.replace('is-current', 'is-leaving');
          slides[following].classList.add('is-current');
          setTimeout(function () { outgoing.classList.remove('is-leaving'); }, reserveFade + 50);
          active = following;
        }
        scheduleReserve();
      }, reserveInterval);
    }
    new IntersectionObserver(function (entries) {
      reserveVisible = entries[0].intersectionRatio >= 0.25;
      if (reserveVisible) {
        reserve.classList.add('has-started');
        slides.forEach(function (slide) { slide.loading = 'eager'; });
      }
      scheduleReserve();
    }, { threshold: 0.25 }).observe(reserve);
    document.addEventListener('visibilitychange', scheduleReserve);
    reducedMotion.addEventListener('change', scheduleReserve);
  }

  /* =========================================================
     Motion: scroll reveals, banner parallax, hero dim
     ========================================================= */
  var root = document.documentElement;
  if (root.classList.contains('anim')) {

    // [selector, reveal type, stagger ms, group-size for stagger reset]
    var plan = [
      ['.intro__title', ''],
      ['.intro__body p', '', 140],
      ['.reserve__media', 'fade'],
      ['.reserve__text', '', 0, 0, 500],
      ['.suites > .label', ''],
      ['.tabs', '', 0, 0, 150],
      ['#panel-standard .suite__gallery', 'img'],
      ['#panel-standard .suite__info > *', '', 90, 0, 250],
      ['#panel-standard .suite__count', '', 0, 0, 900],
      ['.features', 'line'],
      ['.features__title', ''],
      ['.features__lead', '', 0, 0, 100],
      ['.features .dash-list li, .features__note, .features__sub', '', 45],
      ['.features__track img', 'right', 130],
      ['.progress', 'fade', 0, 0, 500],
      ['.amenities > .label', ''],
      ['.amenities__lead', '', 0, 0, 120],
      ['.amenities__grid li', '', 140, 3],
      ['.locations > .label', ''],
      ['.locations__address', '', 0, 0, 120],
      ['.locations__map', '', 0, 0, 200],
      ['.enquiries > .label', ''],
      ['.enquiries__contact', '', 0, 0, 120],
      ['.form .field, .form .btn--send', '', 110],
      ['.site-footer > *', '', 100]
    ];
    var targets = [];
    plan.forEach(function (p) {
      var els = document.querySelectorAll(p[0]);
      Array.prototype.forEach.call(els, function (el, i) {
        if (p[1] === 'line') { targets.push(el); el.dataset.line = ''; return; }
        el.setAttribute('data-reveal', p[1] || '');
        var idx = p[3] ? i % p[3] : i;
        el.style.setProperty('--d', ((p[4] || 0) + idx * (p[2] || 0)) + 'ms');
        targets.push(el);
      });
    });

    function reveal(el) { el.classList.add('is-in'); io.unobserve(el); }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) reveal(e.target); });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });

    // Safety sweep: anything on screen that hasn't animated in yet gets revealed
    // (covers the footer at page end, very tall screens, fast jumps, missed IO callbacks).
    var sweeping = false, observing = false;
    function sweep() {
      if (!observing) return;
      var vh = window.innerHeight;
      var atEnd = vh + window.scrollY >= document.documentElement.scrollHeight - 4;
      targets.forEach(function (el) {
        if (el.classList.contains('is-in')) return;
        var r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < (atEnd ? vh : vh * 0.92)) reveal(el);
      });
    }
    function onSweep() { if (!sweeping) { sweeping = true; setTimeout(function () { sweeping = false; sweep(); }, 120); } }
    window.addEventListener('scroll', onSweep, { passive: true });
    window.addEventListener('resize', onSweep);

    /* ---------- Landing intro sequence ---------- */
    var short = root.classList.contains('intro-short');
    var T = short
      ? { logoIn: 0, logoOut: 0, image: 50, menu: 350, cta: 800, done: 1400 }
      : { logoIn: 150, logoOut: 1700, image: 2400, menu: 2900, cta: 3600, done: 4200 };
    function step(cls, at, fn) { setTimeout(function () { if (cls) root.classList.add(cls); if (fn) fn(); }, at); }
    function startIntro() {
      if (!short) step('st-logo-in', T.logoIn);
      if (!short) step('st-logo-out', T.logoOut);
      step('st-image', T.image, function () { root.classList.remove('is-intro'); });
      // content reveals start once the image is up, so the intro text animates in after it
      step('st-menu', T.menu, function () {
        observing = true;
        targets.forEach(function (el) { io.observe(el); });
        setTimeout(sweep, 400);
      });
      step('st-cta', T.cta);
      step(null, T.done, function () {
        var l = document.querySelector('.loader'); if (l) l.remove();
        try { sessionStorage.setItem('hws-intro', '1'); } catch (e) {}
      });
    }
    // wait for the hero photo + fonts (max 2.5s) so nothing pops in half-loaded
    var heroImg = document.querySelector('.hero img');
    var ready = [document.fonts ? document.fonts.ready : Promise.resolve()];
    if (heroImg && !heroImg.complete) ready.push(new Promise(function (r) { heroImg.addEventListener('load', r); heroImg.addEventListener('error', r); }));
    var started = false;
    function go() { if (!started) { started = true; startIntro(); } }
    function whenUnlocked(fn) {
      if (!root.classList.contains('locked')) return fn();
      document.addEventListener('hws:unlocked', fn, { once: true });
    }
    whenUnlocked(function () {
      Promise.all(ready).then(go);
      setTimeout(go, 2500);
    });

    // Hero dim, rAF-throttled (the Reserve banner pin is pure CSS)
    var hero = document.querySelector('.hero');
    var ticking = false;
    function frame() {
      ticking = false;
      var vh = window.innerHeight;
      if (hero) {
        var h = hero.offsetHeight || 1;
        hero.style.setProperty('--hero-dim', Math.min(window.scrollY / h, 1) * 0.35);
      }
    }
    function onTick() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
    window.addEventListener('scroll', onTick, { passive: true });
    window.addEventListener('resize', onTick);
    frame();
  }

  /* ---------- Enquiry form (opens mail client; swap for a backend endpoint later) ---------- */
  var form = document.getElementById('enquiry-form');
  var status = form.querySelector('.form__status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    form.querySelectorAll('input, textarea').forEach(function (el) {
      var valid = el.value.trim() !== '' && el.checkValidity();
      el.closest('.field').classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) { status.textContent = 'Please complete all fields with a valid email.'; return; }
    var d = new FormData(form);
    var body = 'Name: ' + d.get('name') + '\nEmail: ' + d.get('email') + '\n\n' + d.get('message');
    window.location.href = 'mailto:enquiry@7hingwan.com?subject=' +
      encodeURIComponent('Leasing enquiry – ' + d.get('name')) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Thank you – your email app should now open to send the enquiry.';
  });
})();
