/* Lumen Studio — interacción («Vitrina de cristal», dic 2026). Movimiento mínimo: solo al cambiar de sección.
   1) estadísticas y origen de la visita   2) modo claro/oscuro (cambio instantáneo)
   3) barra con el nombre de la sección actual, menú de abajo y WhatsApp flotante
   4) entradas suaves por sección, fotos que toman color y filtros de trabajos
   5) demo del sistema de pedidos (demos/tpv, se carga al tocar)
   6) héroes de Fendaria (/fendaria/)      7) cotiza: calculadora que rellena WhatsApp y el formulario
   8) formulario (api/contact.js, con correo de respaldo)
   9) Champi: quieto abajo a la izquierda; un toque abre el chat (preguntas guardadas, y si no, api/champi.mjs) */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduce = function () { return reduceMq.matches; };
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var $ = function (id) { return document.getElementById(id); };
  var LANG = doc.lang === 'en' ? 'en' : 'es';
  var T = function (es, en) { return LANG === 'en' ? en : es; };
  var L = function (v) { return Array.isArray(v) ? (LANG === 'en' ? v[1] : v[0]) : v; };

  /* ---------- 1. estadísticas ---------- */
  // Vercel Web Analytics: eventos anónimos, sin cookies; si el script no carga, no pasa nada
  var track = function (name, data) { try { if (window.va) window.va('event', { name: name, data: data || {} }); } catch (e) {} };
  // Google Analytics 4: solo si la persona aceptó las cookies (js/consent.js decide)
  var ga = function (name, params) { try { if (window.lumenConsent) window.lumenConsent.event(name, params); } catch (e) {} };
  var where = function (el) { var sec = el.closest('section[id], footer, header, #champi'); return sec ? (sec.id || sec.tagName.toLowerCase()) : 'otro'; };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/wa\.me\//.test(h)) { var lugar = a.id === 'calcWa' ? 'calculadora' : where(a); track('whatsapp', { lugar: lugar }); ga('contact_whatsapp', { lugar: lugar }); }
    else if (/^mailto:/.test(h)) track('email', { lugar: where(a) });
    else if (/share\.google|g\.page/.test(h)) track('resena_google', { lugar: where(a) });
    else if (/instagram\.com|tiktok\.com/.test(h)) track('redes', { red: /tiktok/.test(h) ? 'tiktok' : 'instagram', lugar: where(a) });
    else if (/archivum\.es|vitralesperafan\.com|althaya\.com\.au|amievacleaning\.com|easyclase(app)?\.com/.test(h)) track('visita_proyecto', { web: a.hostname });
  }, true);
  // origen de la visita: se guarda solo durante esta pestaña (utm_source, utm_campaign o el dominio que la trajo)
  // y el formulario lo manda con el mensaje. Nada personal: valores cortos y limpios.
  var origen = (function () {
    var KEY = 'lumen-origen';
    var clean = function (v) { return String(v || '').toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60); };
    try {
      var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (saved && typeof saved === 'object') return saved;
    } catch (e) {}
    var q = new URLSearchParams(location.search), ref = '';
    try { var rh = document.referrer ? new URL(document.referrer).hostname : ''; rh = rh.replace(/^www\./, ''); if (rh && rh !== location.hostname.replace(/^www\./, '')) ref = clean(rh); } catch (e) {}
    var o = { fuente: clean(q.get('utm_source')), campana: clean(q.get('utm_campaign')), referer: ref };
    try { sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {}
    return o;
  })();

  /* ---------- 2. modo claro/oscuro: cambio instantáneo, se recuerda en el navegador ---------- */
  var themeBtns = document.querySelectorAll('.theme-btn');
  var metaTheme = document.querySelector('meta[name="theme-color"]');
  var metaScheme = document.querySelector('meta[name="color-scheme"]');
  var isDark = function () { return doc.getAttribute('data-theme') === 'dark'; };
  var paintTheme = function () {
    var dark = isDark();
    // la etiqueta dice la acción, así que no lleva aria-pressed (se leería «pulsado»)
    Array.prototype.forEach.call(themeBtns, function (b) {
      b.setAttribute('aria-label', dark ? T('Cambiar a modo claro', 'Switch to light mode') : T('Cambiar a modo oscuro', 'Switch to dark mode'));
    });
    if (metaTheme) metaTheme.setAttribute('content', dark ? '#0a090d' : '#ebeae6');
    if (metaScheme) metaScheme.setAttribute('content', dark ? 'dark' : 'light');
  };
  var setTheme = function (dark, save) {
    if (dark) doc.setAttribute('data-theme', 'dark'); else doc.removeAttribute('data-theme');
    if (save) { try { localStorage.setItem('lumen-theme', dark ? 'dark' : 'light'); } catch (e) {} }
    paintTheme();
  };
  Array.prototype.forEach.call(themeBtns, function (b) {
    b.addEventListener('click', function () { var dark = !isDark(); track('tema', { modo: dark ? 'oscuro' : 'claro' }); setTheme(dark, true); });
  });
  // si el modo se cambia en otra pestaña, esta lo sigue
  addEventListener('storage', function (e) { if (e.key === 'lumen-theme') setTheme(e.newValue === 'dark', false); });
  paintTheme();

  /* ---------- 3. barra: nombre de la sección actual, menú de abajo y WhatsApp flotante ---------- */
  // Cada sección con data-bar-title cambia el nombre del centro de la barra cuando cruza la mitad de la pantalla
  // (transición corta; con movimiento reducido, cambio instantáneo). Si la sección lleva data-nav, se marca en el menú.
  var barTitle = $('barTitle'), titleSpan = barTitle && barTitle.firstElementChild, titleTimer = 0;
  if (titleSpan) titleSpan.setAttribute('data-t', titleSpan.textContent);
  var setTitle = function (t) {
    if (!titleSpan || !t || titleSpan.getAttribute('data-t') === t) return;
    titleSpan.setAttribute('data-t', t);
    clearTimeout(titleTimer);
    if (reduce()) { titleSpan.textContent = t; titleSpan.classList.remove('is-out'); return; }
    titleSpan.classList.add('is-out');
    titleTimer = setTimeout(function () { titleSpan.textContent = t; titleSpan.classList.remove('is-out'); }, 160);
  };
  var dock = $('dock');
  // en las páginas donde el menú ya marca la página (aria-current="page"), no se cambia la marca al bajar
  var dockLinks = dock && !dock.querySelector('[aria-current="page"]') ? Array.prototype.slice.call(dock.querySelectorAll('[data-nav]')) : [];
  // marca dorada que se desliza (CSS .dock-ind): al cambiar de sección se estira entre la vieja y la nueva y después se encoge
  var ind = null, indTimer = 0, navLock = 0;
  var placeInd = function (stretch) {
    if (!ind) return;
    var cur = dock.querySelector('.dock-link[aria-current]');
    if (!cur || !cur.offsetWidth) { dock.classList.remove('has-ind'); return; }
    var x = cur.offsetLeft, w = cur.offsetWidth, px = parseFloat(ind.dataset.x), pw = parseFloat(ind.dataset.w);
    ind.dataset.x = x; ind.dataset.w = w; clearTimeout(indTimer);
    var go = function () { ind.style.transform = 'translateX(' + x + 'px)'; ind.style.width = w + 'px'; };
    if (!stretch || !dock.classList.contains('has-ind') || isNaN(px)) { // la primera vez y al cambiar el tamaño, sin animación
      ind.style.transition = 'none'; go(); dock.classList.add('has-ind'); void ind.offsetWidth; ind.style.transition = ''; return;
    }
    if (!reduce() && px !== x) {
      var l = Math.min(px, x), r = Math.max(px + pw, x + w);
      ind.style.transform = 'translateX(' + l + 'px)'; ind.style.width = (r - l) + 'px';
      indTimer = setTimeout(go, 170);
    } else go();
  };
  if (dock) {
    ind = document.createElement('span'); ind.className = 'dock-ind'; ind.setAttribute('aria-hidden', 'true');
    dock.insertBefore(ind, dock.firstChild);
    placeInd(false);
    addEventListener('resize', function () { placeInd(false); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { placeInd(false); });
  }
  var setNav = function (key, fromTap) {
    if (!fromTap && Date.now() < navLock) return; // mientras baja tras un toque, no salta por las secciones intermedias
    var changed = false;
    dockLinks.forEach(function (a) {
      var on = a.dataset.nav === key;
      if (on !== a.hasAttribute('aria-current')) changed = true;
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    if (changed) placeInd(true);
  };
  dockLinks.forEach(function (a) {
    a.addEventListener('click', function () {
      if (a.getAttribute('href').charAt(0) !== '#') return;
      navLock = Date.now() + 1000; setNav(a.dataset.nav, true);
    });
  });
  var secs = Array.prototype.slice.call(document.querySelectorAll('[data-bar-title]'));
  if (secs.length && 'IntersectionObserver' in window) {
    var onSec = function (sec) { setTitle(sec.getAttribute('data-bar-title')); setNav(sec.getAttribute('data-nav') || ''); };
    var secIo = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) onSec(en.target); });
    }, { rootMargin: '-45% 0px -54% 0px' }); // una franja fina en mitad de la pantalla
    secs.forEach(function (sec) { secIo.observe(sec); });
  }
  var waFloat = document.querySelector('.wa-float');
  if (waFloat) {
    var onScroll = function () { waFloat.classList.toggle('is-on', scrollY > innerHeight * 0.6); };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  /* ---------- 4. entradas suaves por sección (el CSS solo las anima sin movimiento reducido) ---------- */
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce()) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('is-in'); });


  // filtros de trabajos (botones con aria-pressed; sin JavaScript se ven todos)
  var filters = $('workFilters'), workList = $('workList');
  if (filters && workList) {
    var fBtns = Array.prototype.slice.call(filters.querySelectorAll('button[data-filter]'));
    var cards = Array.prototype.slice.call(workList.querySelectorAll('[data-cat]'));
    var count = $('workCount');
    fBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.dataset.filter, n = 0;
        fBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        cards.forEach(function (c) {
          var show = f === 'all' || c.dataset.cat.split(' ').indexOf(f) >= 0;
          c.hidden = !show; if (show) { n++; c.classList.add('is-in'); }
        });
        if (count) count.textContent = n === 1 ? T('Se muestra 1 trabajo', 'Showing 1 project') : T('Se muestran ' + n + ' trabajos', 'Showing ' + n + ' projects');
        track('filtro_trabajos', { filtro: f });
      });
    });
  }

  /* ---------- 5. demo del sistema de pedidos: el iframe solo se carga al tocar ---------- */
  var screen = $('tpvScreen'), frame = $('tpvFrame'), on = $('tpvOn');
  if (screen && frame && on) {
    var fit = function () { screen.style.setProperty('--k', (screen.clientWidth / 1366).toFixed(4)); };
    fit();
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(screen); else addEventListener('resize', fit);
    var start = function (route) {
      if (!frame.src) { frame.src = frame.dataset.src + (route || '#/'); track('tpv_demo'); ga('tpv_open'); }
      else if (route) { try { frame.contentWindow.location.hash = route; } catch (e) { frame.src = frame.dataset.src + route; } }
      screen.classList.add('is-on'); frame.tabIndex = 0;
    };
    on.addEventListener('click', function () { start(); frame.focus({ preventScroll: true }); });
    var segs = Array.prototype.slice.call(document.querySelectorAll('.seg [role="tab"]'));
    segs.forEach(function (b) {
      b.addEventListener('click', function () {
        segs.forEach(function (x) { x.setAttribute('aria-selected', x === b); });
        start(b.dataset.route);
      });
    });
  }

  /* ---------- 6. héroes de Fendaria (solo en /fendaria/) ---------- */
  var HEROES = [
    { id: 'kara', n: ['Kara, la Rompeyelmos', 'Kara, the Helmbreaker'], role: ['Guerrera cuerpo a cuerpo', 'Melee warrior'], ult: ['Torbellino de Acero', 'Steel Whirlwind'], sum: ['Guerrera de primera línea. Aguanta mucho castigo, golpea en arco a todo lo que tenga cerca y salta al centro de la pelea con su hacha.', 'Front-line warrior. She takes a beating, swings in an arc at everything nearby and leaps into the thick of the fight with her axe.'] },
    { id: 'teo', n: ['Teo, Ojo de Halcón', 'Teo, Hawkeye'], role: ['Explorador a distancia', 'Ranged scout'], ult: ['Lluvia de Halcones', 'Rain of Hawks'], sum: ['Explorador a distancia. Dispara sin parar y castiga a los grupos desde lejos con flechas explosivas y lluvias de flechas, pero tiene poca vida.', 'Ranged scout. He never stops shooting and punishes groups from afar with explosive arrows and arrow storms, but he has little health.'] },
    { id: 'elara', n: ['Elara, la Runista', 'Elara, the Runist'], role: ['Mago protector', 'Protective mage'], ult: ['Gran Runa Ancestral', 'Great Ancestral Rune'], sum: ['Arcanista de las runas. Se protege con escudos que absorben el daño, empuja a los enemigos y quema el suelo con círculos rúnicos.', 'Rune arcanist. She shields herself with barriers that absorb damage, pushes enemies back and burns the ground with runic circles.'] },
    { id: 'nyx', n: ['Nyx, la Sombra', 'Nyx, the Shadow'], role: ['Asesina de dagas', 'Dagger assassin'], ult: ['Danza de Mil Cortes', 'Dance of a Thousand Cuts'], sum: ['Asesina de dagas. Ataca rapidísimo, encadena críticos enormes y aparece a la espalda de sus presas. Muy frágil si la rodean.', 'Dagger assassin. She strikes incredibly fast, chains huge critical hits and appears behind her prey. Very fragile if surrounded.'] },
    { id: 'ayla', n: ['Ayla, la Domadora', 'Ayla, the Tamer'], role: ['Invocadora de bestias', 'Beast summoner'], ult: ['Estampida', 'Stampede'], sum: ['Invocadora de lobos. Su cayado de espíritus mantiene a raya a los enemigos mientras su manada los caza, y su rugido los vuelve imparables.', 'Wolf summoner. Her spirit staff keeps enemies at bay while her pack hunts them, and her roar makes them unstoppable.'] },
    { id: 'brina', n: ['Brina, la Artificiera', 'Brina, the Artificer'], role: ['Ingeniera explosiva', 'Explosives engineer'], ult: ['Bombardeo', 'Bombardment'], sum: ['Ingeniera de explosivos. Lanza bombas que estallan en área y planta torretas que disparan solas. Destroza grupos grandes.', 'Explosives engineer. She throws bombs that blast an area and plants turrets that fire on their own. She shreds large groups.'] },
    { id: 'brann', n: ['Brann, el Berserker', 'Brann, the Berserker'], role: ['Furia cuerpo a cuerpo', 'Melee fury'], ult: ['Frenesí Rojo', 'Red Frenzy'], sum: ['Guerrero salvaje. Cuanto más herido está, más fuerte golpea, y cada golpe le devuelve vida. Su espadón parte lo que toca.', 'Savage warrior. The more hurt he is, the harder he hits, and every blow heals him. His greatsword splits whatever it touches.'] }
  ];
  var sprite = $('heroSprite'), roster = $('roster');
  if (sprite && roster) {
    var cur = 0, move = 'idle';
    var src = function (h, m) { return '/assets/img/heroes/' + h.id + '_' + m + '.webp'; };
    var pick = function (i) {
      cur = i;
      var h = HEROES[i];
      Array.prototype.forEach.call(roster.children, function (b, k) { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
      $('heroName').textContent = L(h.n); $('heroRole').textContent = L(h.role); $('heroSum').textContent = L(h.sum); $('heroUlt').textContent = L(h.ult);
      sprite.classList.add('is-swap');
      setTimeout(function () { setSprite(); sprite.classList.remove('is-swap'); }, reduce() ? 0 : 150);
    };
    var setSprite = function () {
      var h = HEROES[cur];
      sprite.src = src(h, move) + '?t=' + Date.now(); // reinicia la animación desde el primer fotograma
      sprite.alt = L(h.n);
    };
    HEROES.forEach(function (h, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', i === 0); b.setAttribute('aria-label', L(h.n));
      b.tabIndex = i === 0 ? 0 : -1;
      b.innerHTML = '<img src="' + src(h, 'idle') + '" width="174" height="174" alt="" loading="lazy">';
      b.addEventListener('click', function () { pick(i); });
      b.addEventListener('keydown', function (e) {
        var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
        if (j === null) return; e.preventDefault();
        j = (j + HEROES.length) % HEROES.length; pick(j); roster.children[j].focus();
      });
      roster.appendChild(b);
    });
    var moves = Array.prototype.slice.call(document.querySelectorAll('.moves button'));
    moves.forEach(function (b) {
      b.addEventListener('click', function () {
        move = b.dataset.move;
        moves.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        setSprite();
      });
    });
  }

  /* ---------- 7. cotiza: lo marcado rellena el mensaje de WhatsApp y el del formulario. Sin precios. ---------- */
  // w = semanas estimadas. El valor de «tipo» que va al formulario es interno (lo acepta api/contact.js).
  var WA = 'https://wa.me/573118739670';
  var CALC = {
    tpv: { label: ['Sistema de pedidos', 'Ordering system'], form: 'TPV', sizeLabel: ['¿Cuántos locales?', 'How many locations?'], sizes: [
      { id: 'one', n: ['1 local', '1 location'] },
      { id: 'two', n: ['2 locales', '2 locations'] },
      { id: 'more', n: ['3 o más', '3 or more'] } ],
      extras: [ { id: 'kiosk', n: ['Kiosco de autoservicio', 'Self-service kiosk'] }, { id: 'kds', n: ['Pantalla de cocina', 'Kitchen display'] },
        { id: 'print', n: ['Impresoras de tickets', 'Receipt printers'] }, { id: 'online', n: ['Pedidos para recoger', 'Pickup orders'] } ] },
    web: { label: ['Web', 'Website'], form: 'Web', sizeLabel: ['¿Qué tipo de web?', 'What kind of website?'], sizes: [
      { id: 'landing', n: ['Landing de una página', 'One-page landing'], w: 2 },
      { id: 'corp', n: ['Corporativa (hasta 8 páginas)', 'Business site (up to 8 pages)'], w: 4 },
      { id: 'shop', n: ['Tienda online', 'Online store'], w: 6 } ],
      extras: [ { id: 'i18n', n: ['Varios idiomas', 'Multiple languages'] }, { id: 'blog', n: ['Blog o gestor de contenidos', 'Blog or CMS'] },
        { id: 'book', n: ['Reservas o citas', 'Bookings or appointments'] }, { id: 'seo', n: ['SEO inicial', 'Initial SEO'] } ] },
    app: { label: ['App', 'App'], form: 'App', sizeLabel: ['¿Para qué celulares?', 'Which phones?'], sizes: [
      { id: 'android', n: ['Android', 'Android'], w: 8 },
      { id: 'ios', n: ['iPhone', 'iPhone'], w: 8 },
      { id: 'both', n: ['Android y iPhone', 'Android and iPhone'], w: 10 } ],
      extras: [ { id: 'login', n: ['Usuarios y login', 'Users and login'] }, { id: 'pay', n: ['Pagos dentro de la app', 'In-app payments'] },
        { id: 'push', n: ['Notificaciones', 'Push notifications'] }, { id: 'admin', n: ['Panel de administración', 'Admin panel'] } ] },
    custom: { label: ['A medida', 'Custom'], form: 'A medida', sizeLabel: ['¿Qué tamaño tiene?', 'How big is it?'], sizes: [
      { id: 'tool', n: ['Herramienta interna', 'Internal tool'] },
      { id: 'saas', n: ['Plataforma o SaaS', 'Platform or SaaS'] } ],
      extras: [ { id: 'inv', n: ['Facturación', 'Invoicing'] }, { id: 'dash', n: ['Panel con informes', 'Reporting dashboard'] },
        { id: 'api', n: ['Conexión con otras herramientas', 'Integrations with other tools'] } ] }
  };
  var calcEl = $('calc');
  var msgEl = $('cfMsg'), lastAuto = ''; // el mensaje del formulario se rellena solo mientras la persona no lo haya escrito a mano
  if (calcEl) {
    var typeBox = $('calcType'), sizeBox = $('calcSize'), extraBox = $('calcExtras');
    var chip = function (name, type, value, text, checked) {
      return '<label class="chip"><input type="' + type + '" name="' + name + '" value="' + value + '"' + (checked ? ' checked' : '') + '><span>' + text + '</span></label>';
    };
    var first = calcEl.getAttribute('data-type') || 'tpv';
    typeBox.innerHTML = Object.keys(CALC).map(function (k) { return chip('tipo', 'radio', k, L(CALC[k].label), k === first); }).join('');
    var state = { type: first };
    var update = function () {
      var c = CALC[state.type];
      var zId = (calcEl.querySelector('input[name="tam"]:checked') || {}).value;
      var z = c.sizes.filter(function (x) { return x.id === zId; })[0] || c.sizes[0];
      var ex = Array.prototype.map.call(calcEl.querySelectorAll('input[name="extra"]:checked'), function (i) { return c.extras.filter(function (x) { return x.id === i.value; })[0]; });
      var weeks = z.w ? z.w + Math.ceil(ex.length / 2) : 0;
      var meta = weeks ? T('Plazo estimado: ', 'Estimated time: ') + weeks + (weeks === 1 ? T(' semana', ' week') : T(' semanas', ' weeks')) : T('Plazo: te lo damos por escrito en la cotización', 'Timeline: we put it in writing in the quote');
      $('calcMeta').textContent = meta;
      var lines = [L(c.label) + ': ' + L(z.n)].concat(ex.map(function (x) { return L(x.n); }));
      $('calcSum').innerHTML = lines.map(function (l) { return '<li>' + l + '</li>'; }).join('');
      // primera letra en minúscula, salvo nombres propios y siglas (Android, iPhone, SEO…)
      var lc = function (t) { return /^(Android|iPhone|SEO)\b/.test(t) || /^[A-Z]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1); };
      var summary;
      if (LANG === 'en') {
        var whatEn = { web: 'a website: ', app: 'an app for ', tpv: 'an ordering system for ', custom: 'a custom build: ' }[state.type] + L(z.n);
        summary = 'Hi Lumen Studio, I would like a quote for ' + whatEn + (ex.length ? ', with ' + ex.map(function (x) { return L(x.n).toLowerCase(); }).join(', ') : '') + '.' + (weeks ? '\n' + meta + ' according to your site.' : '');
      } else {
        var what = { web: 'una web: ', app: 'una app para ', tpv: 'un sistema de pedidos para ', custom: 'un desarrollo a medida: ' }[state.type] + lc(L(z.n));
        summary = 'Hola Lumen Studio, me gustaría cotizar ' + what + (ex.length ? ', con ' + ex.map(function (x) { return lc(L(x.n)); }).join(', ') : '') + '.' + (weeks ? '\n' + meta + ', según la web.' : '');
      }
      $('calcWa').href = WA + '?text=' + encodeURIComponent(summary);
      if ($('cfType')) $('cfType').value = c.form;
      if (msgEl && (msgEl.value === '' || msgEl.value === lastAuto)) { msgEl.value = summary + '\n\n'; lastAuto = msgEl.value; }
    };
    var drawOptions = function () {
      var c = CALC[state.type];
      $('calcSizeLabel').textContent = L(c.sizeLabel);
      sizeBox.innerHTML = c.sizes.map(function (z, i) { return chip('tam', 'radio', z.id, L(z.n), i === 0); }).join('');
      extraBox.innerHTML = c.extras.map(function (x) { return chip('extra', 'checkbox', x.id, L(x.n), false); }).join('');
      update();
    };
    var calcUsed = false;
    calcEl.addEventListener('change', function (e) {
      var firstUse = !calcUsed;
      if (!calcUsed) { calcUsed = true; track('calculadora'); }
      if (e.target.name === 'tipo') { state.type = e.target.value; drawOptions(); } else update();
      if (firstUse || e.target.name === 'tipo') ga('calculator_use', { tipo: state.type });
    });
    calcEl.addEventListener('submit', function (e) { e.preventDefault(); });
    drawOptions();
  }

  /* ---------- 8. formulario de contacto ---------- */
  var form = $('contactForm');
  if (form) {
    var status = $('cfStatus'), send = $('cfSend'), sendLabel = send.textContent;
    // errores accesibles: el borde rojo y el texto salen con :user-invalid (CSS); aquí se copia ese estado a aria-invalid,
    // se enlaza el texto con aria-describedby mientras se ve y se anuncia una vez por una región «polite»
    var announcer = document.createElement('div');
    announcer.className = 'visually-hidden'; announcer.setAttribute('aria-live', 'polite');
    document.body.appendChild(announcer);
    var announceTimer = 0, announcedField = null, flagged = new WeakSet(), announced = new WeakSet();
    var linkError = function (el, shown) {
      var id = el.dataset.error; if (!id) return;
      var ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (x) { return x && x !== id; });
      if (shown) ids.push(id);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' ')); else el.removeAttribute('aria-describedby');
    };
    var announceError = function (el) {
      var err = el.dataset.error && $(el.dataset.error); if (!err) return;
      var label = el.labels && el.labels[0] ? el.labels[0].textContent.trim() + ': ' : '';
      clearTimeout(announceTimer); announcer.textContent = ''; announcedField = el;
      announceTimer = setTimeout(function () { announcer.textContent = label + err.textContent.trim(); }, 500);
    };
    var syncAria = function (el, announce) {
      if (!el.matches || !el.matches('input:not([type="hidden"]), select, textarea') || el.name === 'web') return;
      var bad = false; try { bad = el.matches(':user-invalid'); } catch (e) {} // navegadores sin :user-invalid: sin marca
      if (bad) {
        if (announce && !announced.has(el)) { announceError(el); announced.add(el); }
        el.setAttribute('aria-invalid', 'true'); linkError(el, true); flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false'); linkError(el, false); flagged.delete(el); announced.delete(el);
        if (announcedField === el) { clearTimeout(announceTimer); announcer.textContent = ''; }
      }
    };
    Array.prototype.forEach.call(form.elements, function (el) { syncAria(el); });
    form.addEventListener('blur', function (e) { syncAria(e.target, true); }, true);
    form.addEventListener('input', function (e) { if (e.target.hasAttribute('aria-invalid')) syncAria(e.target); });
    form.addEventListener('change', function (e) { syncAria(e.target, true); }, true);
    form.addEventListener('invalid', function (e) { announced.add(e.target); syncAria(e.target); }, true);
    var mailFallback = function (d) {
      var body = T('Nombre: ', 'Name: ') + d.nombre + '\nEmail: ' + d.email + T('\nTipo: ', '\nType: ') + d.tipo + '\n\n' + d.mensaje;
      location.href = 'mailto:pietersd05@gmail.com?subject=' + encodeURIComponent(T('Proyecto: ', 'Project: ') + d.tipo) + '&body=' + encodeURIComponent(body);
    };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.className = 'form-status'; status.textContent = '';
      if (!form.checkValidity()) {
        var bad = form.querySelector(':invalid'); if (bad) bad.focus();
        status.className = 'form-status is-err'; status.textContent = T('Revisa los campos marcados: nombre, un email válido y el mensaje.', 'Please check the highlighted fields: name, a valid email and your message.');
        return;
      }
      var d = { nombre: form.nombre.value.trim(), email: form.email.value.trim(), tipo: form.tipo.value, mensaje: form.mensaje.value.trim(), web: form.web.value };
      var sentOk = false;
      send.classList.remove('is-sent'); send.disabled = true; send.textContent = T('Enviando…', 'Sending…');
      var payload = Object.assign({ origen: origen }, d); // el origen va solo al correo del estudio, no al correo de respaldo
      fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (res.ok) {
            track('formulario'); sentOk = true;
            send.classList.add('is-sent'); send.textContent = T('¡Enviado!', 'Sent!');
            var check = document.createElement('span'); check.className = 'sent-check'; check.setAttribute('aria-hidden', 'true'); send.insertBefore(check, send.firstChild);
            status.className = 'form-status is-ok has-champi'; status.textContent = T('¡Recibido! Te respondemos lo antes posible.', 'Got it! We will get back to you soon.');
            var face = document.createElement('img'); face.src = '/assets/img/champi/champi-quieto.webp'; face.width = 40; face.height = 40; face.alt = ''; status.insertBefore(face, status.firstChild);
            // solo cuando el envío salió bien se pasa a la página de confirmación (Google la usa para medir solicitudes).
            // Con cookies aceptadas se espera a que GA4 confirme el evento, como mucho 1 s; sin ellas se va al momento.
            var sentUrl = LANG === 'en' ? '/en/request-sent/' : '/solicitud-enviada/', gone = false, shownUntil = Date.now() + 1100;
            // se deja ver la confirmación un momento antes de pasar a la página de solicitud enviada
            var goSent = function () { if (gone) return; var wait = shownUntil - Date.now(); if (wait > 0) { setTimeout(goSent, wait); return; } gone = true; location.assign(sentUrl); };
            if (window.lumenConsent && window.lumenConsent.granted()) {
              ga('generate_lead', { tipo: d.tipo, event_callback: goSent, event_timeout: 1000 });
              setTimeout(goSent, 1200);
            } else goSent();
          }
          else { status.className = 'form-status is-err'; status.textContent = T('No se pudo enviar desde la web: abrimos tu correo con el mensaje listo.', 'It could not be sent from the site: we are opening your email app with the message ready.'); mailFallback(d); }
        })
        .catch(function () { status.className = 'form-status is-err'; status.textContent = T('Sin conexión con el servidor: abrimos tu correo con el mensaje listo.', 'No connection to the server: we are opening your email app with the message ready.'); mailFallback(d); })
        .then(function () { if (sentOk) return; send.disabled = false; send.textContent = sendLabel; });
    });
  }

  /* ---------- 9. Champi: quieto abajo a la izquierda; un toque abre el chat, sin burbujas ---------- */
  var champi = $('champi');
  if (champi) {
    var cBody = $('champiBody'), cBack = $('champiBack'), cChat = $('champiChat');
    var cLog = $('champiLog'), cForm = $('champiForm'), cInput = $('champiInput'), cChips = $('champiChips');
    try { localStorage.removeItem('champi-off'); } catch (e) {} // lo que guardaban versiones anteriores
    var chat = [], aiOff = false, busy = false;
    // preguntas guardadas (assets/data/champi-faq.json): se descargan solo al abrir el chat por primera vez.
    // Se responden al momento y sin gastar créditos; solo si ninguna encaja se pregunta a la IA (api/champi.mjs).
    var norm = function (t) { return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); };
    var esc = function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
    var FAQ = null, faqReady = null;
    var loadFaq = function () {
      if (faqReady) return faqReady;
      faqReady = fetch('/assets/data/champi-faq.json?v=20261213-cristal4').then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; })
        .then(function (list) {
          FAQ = list.map(function (e) {
            e.re = e.k.map(function (k) { k = norm(k); return { re: new RegExp('\\b' + esc(k) + '(s|es)?\\b'), w: k.split(' ').length }; });
            return e;
          });
        });
      return faqReady;
    };
    var INTENT = {
      price: /\b(precios?|cuanto (cuesta|cuestan|vale|valen|cobran|cobrais|sale|salen)|cuesta|costos?|coste|tarifas?|presupuestos?|cotiza\w*|price\w*|cost\w*|how much|quotes?|rates?|budget)\b/,
      time: /\b(cuanto tiempo|tarda|tardan|tardais|tardaria|demora|demoran|plazos?|semanas|tiempo de entrega|cuando (sale|salen|estara|estaria|lanzan|llega|sera)|how long|timeline|when|weeks?)\b/
    };
    var OFF = function () {
      return T('Solo puedo ayudarte con lo que tiene que ver con Lumen Studio: webs, apps, el sistema de pedidos, cotizaciones o contacto. Si es algo de tu proyecto, el equipo te responde por WhatsApp al +57 311 873 9670.', 'I can only help with things about Lumen Studio: websites, apps, the ordering system, quotes or contact. If it’s about your project, the team will answer on WhatsApp at +57 311 873 9670.');
    };
    var local = function (q) {
      if (!FAQ || !FAQ.length) return null;
      var n = norm(q), intent = INTENT.price.test(n) ? 'price' : INTENT.time.test(n) ? 'time' : null;
      var best = null, top = 0, base = null;
      FAQ.forEach(function (e) {
        if (e.intent && e.intent !== intent) return;
        if (e.base) { base = e; return; }
        var sc = 0;
        e.re.forEach(function (r) { if (r.re.test(n)) sc += r.w * 2; });
        if (!sc) return;
        if (e.intent) sc += 0.5;           // «¿cuánto cuesta una app?» → la respuesta de la app, no «hacemos apps»
        if (e.weak) sc *= 0.4;             // un «hola» no gana a una pregunta de verdad
        if (sc > top) { top = sc; best = e; }
      });
      if (best && best.weak && n.split(' ').length > 3) best = null;
      if (!best && intent) best = base;
      return best ? T(best.es, best.en) : null;
    };
    var add = function (text, who) {
      var p = document.createElement('p');
      p.className = 'champi-msg champi-msg--' + who;
      p.textContent = text;
      cLog.appendChild(p); cLog.scrollTop = cLog.scrollHeight;
      return p;
    };
    var CHIPS = [T('¿Qué incluye el sistema de pedidos?', 'What does the ordering system include?'), T('¿Cómo pido una cotización?', 'How do I get a quote?'),
      T('¿Hacen apps?', 'Do you build apps?'), T('¿Cómo los contacto?', 'How do I contact you?')];
    var ask = function (q) {
      q = q.trim(); if (!q || busy) return;
      busy = true; cChips.hidden = true;
      add(q, 'me'); chat.push({ role: 'user', content: q });
      var typing = add('…', 'bot'); typing.classList.add('champi-msg--typing');
      var finish = function (reply) {
        typing.remove(); add(reply, 'bot');
        chat.push({ role: 'assistant', content: reply }); chat = chat.slice(-8); busy = false;
      };
      loadFaq().then(function () {
        var saved = local(q);
        track('champi_pregunta', { respuesta: saved ? 'guardada' : aiOff ? 'sin_ia' : 'ia' });
        if (saved || aiOff) { finish(saved || OFF()); return; }
        fetch('/api/champi', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: chat }) })
          .then(function (r) {
            if ([403, 404, 405, 501, 503].indexOf(r.status) >= 0) aiOff = true;
            if (r.status === 429) return { reply: T('Uf, me has hecho muchas preguntas seguidas. Para seguir, escríbenos por WhatsApp al +57 311 873 9670 y te responde el equipo.', 'Phew, that’s a lot of questions in a row. To keep going, message us on WhatsApp at +57 311 873 9670 and the team will answer.') };
            return r.ok ? r.json() : null;
          })
          .then(function (j) { finish(j && j.reply ? j.reply : OFF()); })
          .catch(function () { aiOff = true; finish(OFF()); });
      });
    };
    var openChat = function () {
      if (!cChat.hidden) return;
      cChat.hidden = false; cBody.setAttribute('aria-expanded', 'true');
      loadFaq(); track('champi_chat'); ga('champi_open');
      if (!cLog.childElementCount) {
        add(T('¡Hola! Soy Champi. Pregúntame lo que quieras sobre webs, apps, el sistema de pedidos o cómo cotizar.', 'Hi! I’m Champi. Ask me anything about websites, apps, the ordering system or getting a quote.'), 'bot');
        cChips.replaceChildren();
        CHIPS.forEach(function (c) { var b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.addEventListener('click', function () { ask(c); }); cChips.appendChild(b); });
      }
      if (finePointer) cInput.focus({ preventScroll: true });
    };
    var closeChat = function () { cChat.hidden = true; cBody.setAttribute('aria-expanded', 'false'); };
    cBody.addEventListener('click', function () { if (cChat.hidden) openChat(); else closeChat(); });
    cForm.addEventListener('submit', function (e) { e.preventDefault(); var q = cInput.value; cInput.value = ''; ask(q); });
    $('champiChatClose').addEventListener('click', function () { closeChat(); cBody.focus(); });
    cChat.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeChat(); cBody.focus(); } });
    $('champiClose').addEventListener('click', function () {
      closeChat(); champi.hidden = true;
      if (cBack) { cBack.hidden = false; }
    });
    if (cBack) cBack.addEventListener('click', function () { champi.hidden = false; cBack.hidden = true; cBody.focus(); });
    champi.hidden = false;
  }
})();
