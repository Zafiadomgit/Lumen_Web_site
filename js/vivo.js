/* Lumen Studio — «Farol vivo»: scroll suave (Lenis), animaciones con el scroll (GSAP + ScrollTrigger),
   tipografía XXL que entra letra a letra, una cinta de servicios que corre con el scroll, imágenes con
   paralaje, botones magnéticos y las brasas del farol en 3D (js/brasas.js, WebGL), de día y de noche.
   Todo es mejora progresiva: sin JS, sin WebGL o con «reducir movimiento», la web se ve completa y quieta. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;
  var small = window.matchMedia('(max-width: 760px)').matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var BASE = doc.getAttribute('data-base') || '';
  var dark = function () { return doc.getAttribute('data-theme') !== 'light'; };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  doc.classList.add('vivo');
  // los paneles con scroll propio (el chat de Champi) se mueven con la rueda sin que el scroll suave los tape
  Array.prototype.forEach.call(document.querySelectorAll('#champiLog, .champi-chat'), function (el) { el.setAttribute('data-lenis-prevent', ''); });

  /* ---------- texto partido: palabras o letras envueltas para animarlas (el texto se lee igual) ---------- */
  var split = function (el, mode) {
    if (!el || el.dataset.split) return [];
    el.dataset.split = mode;
    el.setAttribute('aria-label', el.textContent.trim());
    // cada trozo conserva su clase (p. ej. .flame en la portada)
    var parts = [];
    Array.prototype.forEach.call(el.childNodes, function (nd) {
      var cls = nd.nodeType === 1 ? nd.className : '';
      (nd.textContent || '').split(/\s+/).forEach(function (w) { if (w) parts.push({ w: w, cls: cls }); });
    });
    var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    var html = parts.map(function (p) {
      var c = p.cls ? ' ' + p.cls : '';
      if (mode === 'chars') return '<span class="w' + c + '" aria-hidden="true">' + p.w.split('').map(function (ch) { return '<span class="ch"><span class="ci">' + esc(ch) + '</span></span>'; }).join('') + '</span>';
      return '<span class="w' + c + '" aria-hidden="true"><span class="wi">' + esc(p.w) + '</span></span>';
    }).join(' ');
    el.innerHTML = html;
    return $$(mode === 'chars' ? '.ci' : '.wi', el);
  };

  /* ---------- la cinta de servicios: sale de los mismos nombres de «Qué hacemos», en el idioma de la página ---------- */
  var words = $$('.svc-word').map(function (s) { return s.textContent.trim(); });
  var hero = document.querySelector('.hero');
  if (hero && words.length) {
    var band = document.createElement('div');
    band.className = 'cinta';
    band.setAttribute('aria-hidden', 'true');
    var row = words.map(function (w) { return '<span>' + w + '</span><i></i>'; }).join('');
    band.innerHTML = '<div class="cinta-track"><div class="cinta-row">' + row + '</div><div class="cinta-row">' + row + '</div></div>';
    hero.insertAdjacentElement('afterend', band);
  }

  /* ---------- en el título de la portada, el final se enciende ---------- */
  var lede = document.querySelector('.hero-lede');
  if (lede && !lede.querySelector('.flame')) {
    var t = lede.textContent.trim(), cut = t.search(/\s(para|for)\s/);
    if (cut > 0) lede.innerHTML = t.slice(0, cut) + ' <span class="flame">' + t.slice(cut + 1) + '</span>';
  }

  /* ---------- barra de avance del scroll ---------- */
  var prog = document.createElement('div');
  prog.className = 'avance'; prog.setAttribute('aria-hidden', 'true');
  document.body.appendChild(prog);

  /* ---------- brasas en 3D (WebGL), de día y de noche, cuando el navegador queda libre ---------- */
  var brasas = null, canvas = null, lamp = document.getElementById('lamp');
  var heroP = 0;
  var lampCenter = function () {
    if (!canvas) return [0, 0];
    var target = lamp && lamp.offsetWidth ? lamp : document.querySelector('.hero-shot');
    if (!target) return [0, 0];
    var c = canvas.getBoundingClientRect(), l = target.getBoundingClientRect();
    var x = l.left + l.width / 2 - c.left, y = l.top + l.height * 0.55 - c.top;
    return [x / c.width * 2 - 1, -(y / c.height * 2 - 1)];
  };
  var startBrasas = function () {
    if (brasas || !hero || saveData) return;
    var go = function () {
      if (brasas || !window.LumenBrasas) return;
      canvas = document.createElement('canvas');
      canvas.className = 'brasas'; canvas.setAttribute('aria-hidden', 'true');
      hero.insertBefore(canvas, hero.firstChild);
      try {
        brasas = window.LumenBrasas.start(canvas, { count: small ? 380 : 900, maxDpr: small ? 1 : 1.5, size: small ? 3.6 : 3.2, still: reduce, center: lampCenter, light: !dark() });
      } catch (e) { brasas = null; note('error ' + (e && e.message || e).toString().slice(0, 80)); }
      if (!brasas) { note('sin webgl'); canvas.remove(); canvas = null; return; }
      note('on ' + canvas.width + 'x' + canvas.height);
      requestAnimationFrame(function () { canvas.classList.add('is-on'); });
    };
    if (window.LumenBrasas) { go(); return; }
    var s = document.createElement('script');
    s.src = BASE + 'js/brasas.js?v=20261211-v3'; s.async = true; s.onload = go; s.onerror = function () { note('no carga'); };
    document.head.appendChild(s);
  };
  var debug = /[?&]brasas=debug/.test(location.search);
  var note = function (m) { if (debug) document.title = '[brasas: ' + m + '] ' + document.title.replace(/^\[brasas:[^\]]*\] /, ''); };
  var stopBrasas = function () { if (brasas) { brasas.stop(); brasas = null; } if (canvas) { canvas.remove(); canvas = null; } };
  var idle = window.requestIdleCallback || function (f) { return setTimeout(f, 600); };
  var later = function () { idle(startBrasas, { timeout: 2500 }); };
  if (document.readyState === 'complete') later(); else window.addEventListener('load', later);
  // si cambian de tema, las brasas cambian de luz: de día, brasas sobre papel; de noche, luz que se suma
  new MutationObserver(function () { stopBrasas(); later(); }).observe(doc, { attributes: true, attributeFilter: ['data-theme'] });
  if (lamp) lamp.addEventListener('click', function () { if (brasas) brasas.burst(); });
  if (fine) {
    window.addEventListener('pointermove', function (e) {
      if (brasas) brasas.setPointer(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1);
    }, { passive: true });
  }

  /* ---------- sin GSAP o con «reducir movimiento»: todo visible y quieto ---------- */
  if (reduce || !window.gsap || !window.ScrollTrigger) {
    var onScrollPlain = function () {
      var max = doc.scrollHeight - innerHeight;
      prog.style.transform = 'scaleX(' + (max > 0 ? scrollY / max : 0) + ')';
    };
    addEventListener('scroll', onScrollPlain, { passive: true }); onScrollPlain();
    return;
  }

  var gsap = window.gsap, ST = window.ScrollTrigger;
  gsap.registerPlugin(ST);

  /* ---------- scroll suave (solo rueda del mouse y trackpad; en el celular manda el dedo) ---------- */
  var lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: { offset: -80 } });
    doc.classList.add('lenis');
    lenis.on('scroll', ST.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* avance del scroll */
  gsap.to(prog, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  /* ---------- portada: el título entra palabra a palabra y se va con el scroll ---------- */
  // el título de la portada no entra animado: ya está pintado cuando llegan los scripts y desaparecería un momento
  if (hero) {
    ST.create({
      trigger: hero, start: 'top top', end: 'bottom top', scrub: true,
      onUpdate: function (s) { heroP = s.progress; if (brasas) brasas.setScroll(heroP); }
    });
    gsap.to('.hero-copy', { yPercent: -18, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-stage', { yPercent: -30, scale: 0.88, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------- la cinta corre sola y acelera con el scroll ---------- */
  var track = document.querySelector('.cinta-track');
  if (track) {
    var x = 0, dir = -1, extra = 0;
    if (lenis) lenis.on('scroll', function (e) { extra = Math.min(Math.abs(e.velocity) * 0.35, 9); if (e.direction) dir = e.direction > 0 ? -1 : 1; });
    gsap.ticker.add(function () {
      var half = track.scrollWidth / 2;
      if (!half) return;
      x += dir * (0.6 + extra); extra *= 0.92;
      if (x <= -half) x += half; if (x > 0) x -= half;
      track.style.transform = 'translate3d(' + x + 'px,0,0)';
    });
  }

  /* ---------- títulos de sección XXL: letra a letra al entrar ---------- */
  $$('main .h-xl, main .h-l').forEach(function (h) {
    h.removeAttribute('data-reveal'); h.classList.add('xxl');
    var chars = split(h, 'chars');
    gsap.from(chars, { yPercent: 110, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.025, scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
  });

  /* ---------- «Qué hacemos»: cada servicio sube desde su línea ---------- */
  $$('.svc-list > li').forEach(function (li) {
    li.removeAttribute('data-reveal');
    var w = li.querySelector('.svc-word'), f = li.querySelector('.svc-fact');
    gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 90%', once: true } })
      .from(li, { '--line-x': 0, duration: 1, ease: 'expo.out' })
      .from(w, { yPercent: 100, opacity: 0, duration: 0.9, ease: 'expo.out' }, 0.05)
      .from(f, { y: 14, opacity: 0, duration: 0.8, ease: 'expo.out' }, 0.2);
  });

  /* ---------- proyectos: la captura se acerca con el scroll ---------- */
  $$('.project-main img').forEach(function (img) {
    gsap.fromTo(img, { scale: 1.14, yPercent: -4 }, { scale: 1, yPercent: 4, ease: 'none', scrollTrigger: { trigger: img.closest('.project') || img, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* ---------- opiniones: la cita crece al centro de la pantalla ---------- */
  $$('.voice').forEach(function (v) {
    gsap.fromTo(v, { scale: 0.94 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: v, start: 'top bottom', end: 'center 55%', scrub: true } });
  });

  /* ---------- proceso: una línea de luz baja mientras lees ---------- */
  var proc = document.querySelector('.process');
  if (proc) {
    var line = document.createElement('div');
    line.className = 'mecha'; line.setAttribute('aria-hidden', 'true');
    proc.appendChild(line);
    gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: proc, start: 'top 70%', end: 'bottom 70%', scrub: true } });
  }

  /* ---------- botones magnéticos (solo con mouse) ---------- */
  if (fine) {
    $$('.hero .btn, .calc .btn, .contact .btn, .bar .btn').forEach(function (b) {
      var qx = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3.out' }), qy = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3.out' });
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        qx((e.clientX - r.left - r.width / 2) * 0.25); qy((e.clientY - r.top - r.height / 2) * 0.35);
      });
      b.addEventListener('pointerleave', function () { qx(0); qy(0); });
    });
  }

  /* las imágenes que cargan tarde cambian las alturas: se recalcula */
  window.addEventListener('load', function () { ST.refresh(); });
})();
