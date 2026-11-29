/* Lariat Lawn & Landscape: site interactions */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /*
   * CUSTOMER REVIEWS (from Google)
   * Each entry renders as a 5-star card. To add one, copy a line and edit it:
   *   { name: 'Customer Name', meta: 'Service', text: 'Review text.' }
   * The first INITIAL_REVIEWS show right away; the rest appear with "Show More Reviews".
   */
  var REVIEWS = [
    { name: 'Ron Dooley', meta: 'Mowing, Landscaping & Plowing', text: 'I use Lariat for my lawn mowing, landscaping and winter plowing services. Matthew is extremely reliable & does great work. Highly recommend.' },
    { name: 'Ryan Christopher', meta: 'Fall Cleanup', text: 'Matthew did a fantastic job on my entire property for our fall cleanup! We have a massive amount of leaves to cleanup yearly and he came in one day and did what takes me a month.' },
    { name: 'Nicole M', meta: 'Commercial Snow Plowing', text: 'Matthew plowed snow for us at our business. He was on time for our initial meet and greet, he was open minded for the specific job we needed done and never once let us down.' },
    { name: 'Saint Roof', meta: 'Fall Cleanup & Leaf Removal', text: 'Matt and Lariat did a great job with our fall cleanup/leaf removal. Communication is perfect, fair pricing, and punctual! Thanks Matt!' },
    { name: 'Raven Sadler', meta: 'Landscaping', text: 'When I say quality is not just about the work they do but also their customer service, I mean it! The communication is outstanding. The work is astounding. I couldn\u2019t ask for a better company to take care of my landscape needs.' },
    { name: 'Becky McQueen', meta: 'Landscaping', text: 'Highly recommend this company! They are extremely responsive, well priced and did an amazing job on our landscaping! It was not an easy task and they nailed it. Price was very reasonable as well! Thank you for all you do!' },
    { name: 'Jarod DuVan', meta: 'Front Yard Redesign', text: 'Matthew was reasonable and meticulous with everything we went forward with in our plan to redesign our front yard landscaping. Couldn\u2019t be happier with the work and so glad we chose Lariat!' },
    { name: 'D Litwin', meta: 'Lawn Mowing', text: 'Matthew conscientious, professional and personable \u2014 three things you want in someone that you\u2019re doing business with. First cut of the season and my yard looks amazing and it was looking pretty sad from all the leaves of the Fall and the heavy winds. I would not hesitate to recommend Matthew and his lawn and landscaping company.' },
    { name: 'Deborah Doyle', meta: 'Lawn Care', text: 'The Lariat team always showed up on time and did a meticulous job on my lawn. I\u2019m happy to be their customer.' },
    { name: 'Russell Courville', meta: 'Garden Landscaping', text: 'Landscaping of garden was exceptional. The crews including yourself are extremely courteous and knowledgeable.' },
    { name: 'Amanda Vanfleteren', meta: 'Fall Cleanup', text: 'We hired Lariat Lawn for a last minute fall cleanup. He was able to schedule us promptly and did a fantastic job at a very fair price. Would definitely recommend!' },
    { name: 'Tom Susalla', meta: 'Landscaping', text: 'Great Co.! Would highly recommend Lariat Lawn and Landscape for any of your landscape needs. You won\u2019t be disappointed!' },
    { name: 'C. London', meta: 'Google Review', text: 'Love Matthew\u2019s work! Very trusting, professional and kind :)' },
    { name: 'Tammy Miller', meta: 'Yard Maintenance', text: 'Amazing job! Quick and efficient! I would recommend Lariat to anyone needing yard maintenance.' },
    { name: 'Lorri', meta: 'Google Review', text: 'Responsible, respectful and reliable. Excellent company!' },
    { name: 'Tjader Gerdom', meta: 'Google Review', text: 'These guys do great work and are on schedule.' },
    { name: 'Stacy Rovin', meta: 'Google Review', text: 'Very responsive to requests, dependable and responsible.' }
  ];
  var INITIAL_REVIEWS = 6;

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
      var card = el('figure', 'review-card reveal' + (i >= INITIAL_REVIEWS ? ' review-extra' : ''));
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

  var moreBtn = document.getElementById('more-reviews');
  if (moreBtn) {
    if (REVIEWS.length > INITIAL_REVIEWS) {
      moreBtn.hidden = false;
      moreBtn.textContent = 'Show ' + (REVIEWS.length - INITIAL_REVIEWS) + ' More Reviews';
      moreBtn.addEventListener('click', function () {
        var extras = grid.querySelectorAll('.review-extra');
        extras.forEach(function (c) { c.classList.remove('review-extra'); c.classList.add('visible'); });
        moreBtn.hidden = true;
        if (extras[0]) { extras[0].setAttribute('tabindex', '-1'); extras[0].focus({ preventScroll: true }); }
      });
    }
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
