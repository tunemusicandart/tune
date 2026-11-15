/* =========================================================
   Tune Music & Art Centre: animation pack (behaviour)
   Pair with animations.css. Skips everything when the visitor
   has "reduce motion" switched on.
   ========================================================= */
(function () {
  'use strict';
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var doc = document, root = doc.documentElement;
  function $(s, c) { return (c || doc).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  var SVG = {
    note: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M9 3v11.6A3.5 3.5 0 1 0 11 18V8l8-1.6v6.2A3.5 3.5 0 1 0 21 16V3z"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>',
    circle: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="currentColor"/></svg>',
    ring: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="3"/></svg>',
    brush: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 4c-6 1-10 5-12 11l-1 4 4-1c6-2 10-6 11-12z"/><path d="M8 15l3 3"/></svg>',
    squiggle: '<svg viewBox="0 0 48 24"><path d="M2 12c6-12 10-12 16 0s10 12 16 0 8-8 12-4" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'
  };

  var layers = [];

  function layerFor(host) {
    if (host._fx) return host._fx;
    host.classList.add('fx-host');
    var l = doc.createElement('div');
    l.className = 'fx-layer';
    l.setAttribute('aria-hidden', 'true');
    host.insertBefore(l, host.firstChild);
    host._fx = l;
    layers.push(l);
    return l;
  }
  function sizeLayers() {
    layers.forEach(function (l) { l.style.setProperty('--h', (l.offsetHeight + 140) + 'px'); });
  }

  /* Shapes that float upward behind the content */
  function floaters(host, o) {
    var l = layerFor(host), n = o.count;
    if (window.innerWidth < 700) n = Math.ceil(n * 0.55);
    for (var i = 0; i < n; i++) {
      var s = doc.createElement('span'), t = rnd(o.dur[0], o.dur[1]);
      s.className = 'fx';
      s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--x', rnd(2, 96).toFixed(1) + '%');
      s.style.setProperty('--s', Math.round(rnd(o.size[0], o.size[1])) + 'px');
      s.style.setProperty('--c', pick(o.colors));
      s.style.setProperty('--o', rnd(o.op[0], o.op[1]).toFixed(2));
      s.style.setProperty('--t', t.toFixed(1) + 's');
      s.style.setProperty('--dl', (-rnd(0, t)).toFixed(1) + 's');
      s.style.setProperty('--sw', Math.round(rnd(-60, 60)) + 'px');
      s.style.setProperty('--r', Math.round(rnd(-200, 200)) + 'deg');
      s.innerHTML = SVG[pick(o.types)];
      l.appendChild(s);
    }
  }

  /* Soft colour blobs that slowly drift */
  function blobs(host, list) {
    var l = layerFor(host);
    list.forEach(function (b) {
      var d = doc.createElement('span');
      d.className = 'fx-blob';
      d.setAttribute('aria-hidden', 'true');
      d.style.setProperty('--x', b.x);
      d.style.setProperty('--y', b.y);
      d.style.setProperty('--s', b.s + 'px');
      d.style.setProperty('--c', b.c);
      d.style.setProperty('--t', b.t + 's');
      d.style.setProperty('--dl', (-b.t * Math.random()).toFixed(1) + 's');
      d.style.setProperty('--dx', b.dx + 'px');
      d.style.setProperty('--dy', b.dy + 'px');
      l.appendChild(d);
    });
  }

  var HERO_COLORS = ['var(--sun)', 'var(--teal)', 'var(--coral)', '#7c88ff', 'var(--sun-deep)'];
  var DARK_COLORS = ['rgba(255,200,61,.9)', 'rgba(255,255,255,.7)', 'rgba(123,224,166,.8)'];

  /* ---------- Hero ---------- */
  var hero = $('.hero');
  if (hero) {
    floaters(hero, { count: 16, size: [18, 46], dur: [16, 30], op: [0.22, 0.42], colors: HERO_COLORS,
      types: ['note', 'star', 'brush', 'circle', 'squiggle', 'ring', 'note'] });

    /* Headline: words rise one after another */
    var h1 = $('h1', hero);
    if (h1) {
      var kids = Array.prototype.slice.call(h1.childNodes), idx = 0;
      h1.textContent = '';
      kids.forEach(function (n) {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { h1.appendChild(doc.createTextNode(' ')); return; }
            var w = doc.createElement('span');
            w.className = 'fx-word';
            w.style.setProperty('--i', idx++);
            w.textContent = part;
            h1.appendChild(w);
          });
        } else {
          n.classList.add('fx-word');
          n.style.setProperty('--i', idx++);
          h1.appendChild(n);
        }
      });
    }

    /* Equalizer bars on the tag */
    var tag = $('.hero-tag', hero);
    if (tag) {
      var eq = doc.createElement('span');
      eq.className = 'fx-eq';
      eq.setAttribute('aria-hidden', 'true');
      eq.innerHTML = '<i></i><i></i><i></i><i></i>';
      tag.appendChild(eq);
    }

    /* Mouse parallax and photo-frame tilt (desktop only) */
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var raf = 0, px = 0, py = 0;
      hero.addEventListener('mousemove', function (e) {
        var r = hero.getBoundingClientRect();
        px = ((e.clientX - r.left) / r.width - 0.5) * 2;
        py = ((e.clientY - r.top) / r.height - 0.5) * 2;
        if (!raf) raf = requestAnimationFrame(function () {
          hero.style.setProperty('--mx', px.toFixed(3));
          hero.style.setProperty('--my', py.toFixed(3));
          raf = 0;
        });
      });
      hero.addEventListener('mouseleave', function () {
        hero.style.setProperty('--mx', 0);
        hero.style.setProperty('--my', 0);
      });
    }

    /* Scrolling ribbon of programmes under the hero */
    var words = ['Classical Piano', 'Contemporary Piano','Vocals','Electric Guitar', 'Acoustic Guitar', 'Ukulele', 'Violin', 'Drums', 'Drawing', 'Painting', 'Daycare', 'Tuition', 'Workshops', 'Exam prep'];
    var set = words.map(function (w) { return '<span class="fx-item">' + w + SVG.star + '</span>'; }).join('');
    var m = doc.createElement('div');
    m.className = 'fx-marquee';
    m.setAttribute('aria-hidden', 'true');
    m.innerHTML = '<div class="fx-track">' + set + set + '</div>';
    hero.parentNode.insertBefore(m, hero.nextSibling);
  }

  /* ---------- Other sections ---------- */
  var about = $('#about');
  if (about) {
    blobs(about, [
      { x: '-8%', y: '10%', s: 360, c: 'rgba(255,200,61,.35)', t: 20, dx: 60, dy: 40 },
      { x: '78%', y: '45%', s: 420, c: 'rgba(14,124,112,.18)', t: 26, dx: -70, dy: -30 }
    ]);
    /* Music staff with notes gliding along it */
    var staff = doc.createElement('div');
    staff.className = 'fx-staff';
    staff.setAttribute('aria-hidden', 'true');
    var ys = [-4, 14, 28, 6, 36];
    for (var i = 0; i < 5; i++) {
      var nn = doc.createElement('span');
      nn.className = 'fx-n';
      nn.style.setProperty('--y', ys[i] + 'px');
      nn.style.setProperty('--c', pick(['var(--ink)', 'var(--coral)', 'var(--teal)']));
      nn.style.setProperty('--t', (rnd(20, 28)).toFixed(1) + 's');
      nn.style.setProperty('--dl', (-i * 5).toFixed(1) + 's');
      nn.innerHTML = SVG.note;
      staff.appendChild(nn);
    }
    layerFor(about).appendChild(staff);
  }

  var gallery = $('.gallery');
  if (gallery) {
    blobs(gallery, [
      { x: '70%', y: '-6%', s: 420, c: 'rgba(255,200,61,.45)', t: 22, dx: -60, dy: 50 },
      { x: '-10%', y: '55%', s: 400, c: 'rgba(14,124,112,.22)', t: 28, dx: 70, dy: -40 },
      { x: '40%', y: '80%', s: 320, c: 'rgba(207,59,39,.14)', t: 24, dx: -40, dy: -30 }
    ]);
  }

  var contact = $('.contact');
  if (contact) {
    floaters(contact, { count: 12, size: [16, 36], dur: [18, 32], op: [0.18, 0.34], colors: DARK_COLORS,
      types: ['note', 'star', 'circle', 'ring', 'squiggle'] });
  }

  sizeLayers();
  window.addEventListener('resize', sizeLayers);

  /* ---------- Scroll reveal ---------- */
  var targets = '.section-head, .card, .workshops, .why, .tabs, #galleryGrid .ph, .trust-photo, .trust .claim, .widget-card, ' +
                '.trust-reviews-head, .faq details, .faq .wrap > div:first-child, .form, .contact .wrap > div:first-child, .gallery-note';
  var els = $$(targets).filter(function (el) { return !hero || !hero.contains(el); });

  if ('IntersectionObserver' in window && els.length) {
    root.classList.add('fx-on');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (el) {
      var sibs = el.parentNode ? Array.prototype.slice.call(el.parentNode.children) : [el];
      el.style.setProperty('--d', ((sibs.indexOf(el) % 6) * 90) + 'ms');
      el.classList.add('fx-reveal');
      io.observe(el);
    });
  }

  /* ---------- Scroll progress bar + nav shadow ---------- */
  var bar = doc.createElement('div');
  bar.className = 'fx-progress';
  bar.setAttribute('aria-hidden', 'true');
  doc.body.appendChild(bar);
  var nav = $('.nav'), ticking = false;
  function onScroll() {
    var h = root.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0).toFixed(4) + ')';
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 8);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- Click sparkles ---------- */
  var BURST = ['#ffc83d', '#0e7c70', '#cf3b27', '#7c88ff', '#f5b000'];
  doc.addEventListener('click', function (e) {
    for (var i = 0; i < 9; i++) {
      var p = doc.createElement('span'), a = (Math.PI * 2 * i) / 9 + rnd(-0.3, 0.3), d = rnd(40, 95);
      p.className = 'fx-p';
      p.setAttribute('aria-hidden', 'true');
      p.style.left = e.clientX + 'px';
      p.style.top = e.clientY + 'px';
      p.style.setProperty('--s', Math.round(rnd(12, 20)) + 'px');
      p.style.setProperty('--c', pick(BURST));
      p.style.setProperty('--dx', Math.round(Math.cos(a) * d) + 'px');
      p.style.setProperty('--dy', Math.round(Math.sin(a) * d) + 'px');
      p.style.setProperty('--r', Math.round(rnd(-180, 180)) + 'deg');
      p.innerHTML = SVG[pick(['note', 'star', 'circle', 'note'])];
      p.addEventListener('animationend', function () { this.remove(); });
      doc.body.appendChild(p);
    }
  });
})();
