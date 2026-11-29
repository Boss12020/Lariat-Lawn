/* Lariat Lawn & Landscape: site interactions */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /*
   * CUSTOMER REVIEWS
   * Add each real Google review as an object below and the site renders a
   * formatted 5-star card for it automatically. Example shape:
   *   { name: 'Customer Name', meta: 'Commerce Township', text: 'Review text.' }
   * While this list is empty, the Reviews section shows the 5.0 Google
   * rating badge and the "Read Our Google Reviews" button only.
   */
  var REVIEWS = [];

  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Render reviews ---------- */
  var grid = document.getElementById('reviews-grid');
  var googleIcon = '<svg class="g-logo" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.6 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path fill="#FBBC05" d="M10.4 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.8-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.8-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.4 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  if (grid && REVIEWS.length) {
    REVIEWS.forEach(function (r, i) {
      var card = el('figure', 'review-card reveal');
      card.style.setProperty('--d', (i % 3) * 0.1 + 's');

      var top = el('div', 'review-top');
      var stars = el('span', 'stars', '★★★★★');
      stars.setAttribute('aria-label', '5 out of 5 stars');
      top.appendChild(stars);
      top.insertAdjacentHTML('beforeend', googleIcon);

      var quote = el('blockquote', null, '“' + r.text + '”');

      var author = el('figcaption', 'review-author');
      var initials = r.name.split(/\s+/).map(function (p) { return p.charAt(0); }).join('').slice(0, 2).toUpperCase();
      var avatar = el('span', 'review-avatar', initials);
      avatar.setAttribute('aria-hidden', 'true');
      var who = el('div');
      who.appendChild(el('span', 'review-name', r.name));
      who.appendChild(el('span', 'review-meta', r.meta || 'Google Review'));
      author.appendChild(avatar);
      author.appendChild(who);

      card.appendChild(top);
      card.appendChild(quote);
      card.appendChild(author);
      grid.appendChild(card);
    });
  }

  /* ---------- Sticky header shadow + mobile CTA ---------- */
  var header = document.querySelector('.site-header');
  var mobileCta = document.querySelector('.mobile-cta');
  var hero = document.querySelector('.hero');
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 8);
    if (mobileCta && hero) mobileCta.classList.toggle('show', y > hero.offsetHeight * 0.6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('open', open);
  }
  toggle.addEventListener('click', function () {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
  window.matchMedia('(min-width: 921px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* ---------- Smooth anchor scrolling ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id.length < 2 && id !== '#') return;
      var target = id === '#' || id === '#top' ? document.body : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var offset = id === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - header.offsetHeight - 8;
      window.scrollTo({ top: Math.max(0, offset), behavior: prefersReduced ? 'auto' : 'smooth' });
      if (id !== '#top' && target.id) {
        history.replaceState(null, '', id);
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    });
  });

  /* ---------- Active nav link ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.primary-nav ul a'));
  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    navLinks.forEach(function (a) {
      var s = document.querySelector(a.getAttribute('href'));
      if (s) sectionObserver.observe(s);
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  document.querySelectorAll('.services-grid, .band-grid').forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--d', (i % 3) * 0.1 + 's'); });
  });
  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach(function (r) { r.classList.add('visible'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (r) { revealObserver.observe(r); });
  }

  /* ---------- Form validation feedback ---------- */
  var form = document.querySelector('.quote-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      var firstInvalid = null;
      form.querySelectorAll('[required]').forEach(function (f) {
        var ok = f.checkValidity();
        f.classList.toggle('invalid', !ok);
        if (!ok && !firstInvalid) firstInvalid = f;
      });
      if (firstInvalid) { e.preventDefault(); firstInvalid.focus(); firstInvalid.reportValidity(); }
    });
    form.addEventListener('input', function (e) {
      if (e.target.classList.contains('invalid') && e.target.checkValidity()) e.target.classList.remove('invalid');
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
