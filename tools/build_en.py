#!/usr/bin/env python3
"""Genera las páginas en inglés a partir de las españolas:

    index.html               -> en/index.html
    restaurantes/index.html  -> en/restaurants/index.html
    fendaria/index.html      -> en/fendaria/index.html

Uso:  python3 tools/build_en.py

Cada par (español, inglés) se sustituye tal cual, en este orden:
  1) LINKS: enlaces internos que pasan a su versión inglesa (si un par no está en la página, no pasa nada);
  2) los pares propios de cada página: si una frase ya no aparece (porque cambió el texto), el script avisa
     y no escribe nada: añade o corrige el par;
  3) SHARED: lo que se repite en varias páginas (barra, cotización, pie, Champi, aviso de cookies).
Al final avisa de los textos visibles que parecen seguir en español, para revisarlos.
El texto que genera el JavaScript (calculadora, héroes, formulario, Champi) se traduce en js/main.js.
Todas las rutas son absolutas (/assets/…), así que no hace falta cambiarlas.
"""
import html
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://www.lumenestudio.tech/'

# ---------- 1) enlaces internos ----------
LINKS = [
    ('href="/restaurantes/"', 'href="/en/restaurants/"'),
    ('href="/fendaria/"', 'href="/en/fendaria/"'),
    ('href="/#', 'href="/en/#'),
    ('<a class="logo" href="/"', '<a class="logo" href="/en/"'),
    ('<a class="dock-link" href="/"', '<a class="dock-link" href="/en/"'),
]

# ---------- 3) lo común a varias páginas ----------
SHARED = [
    # cabecera, barra y accesibilidad
    ('Saltar al contenido', 'Skip to content'),
    ('aria-label="Lumen Studio, inicio"', 'aria-label="Lumen Studio, home"'),
    ('aria-label="Principal"', 'aria-label="Main"'),
    ('aria-label="Menú"', 'aria-label="Menu"'),
    ('aria-label="Cambiar a modo oscuro"', 'aria-label="Switch to dark mode"'),
    ('>Restaurantes</a>', '>Restaurants</a>'),
    ('>Trabajos</a>', '>Work</a>'),
    ('>Cómo trabajamos</a>', '>How we work</a>'),
    ('>Pedir cotización</a>', '>Get a quote</a>'),
    ('Pedir cotización por WhatsApp</a>', 'Ask for a quote on WhatsApp</a>'),
    # menú en píldora de abajo y nombre de la sección en la barra
    ('aria-label="Secciones"', 'aria-label="Sections"'),
    ('data-nav="inicio">Inicio</a>', 'data-nav="inicio">Home</a>'),
    ('data-bar-title="Pedir cotización"', 'data-bar-title="Get a quote"'),
    # demo del sistema de pedidos
    ('aria-label="Pantallas del sistema"', 'aria-label="System screens"'),
    ('type="button"><strong>Kiosco</strong><span>El cliente pide y paga solo</span></button>', 'type="button"><strong>Kiosk</strong><span>Customers order and pay on their own</span></button>'),
    ('type="button"><strong>Cocina</strong><span>La comanda llega sin papel</span></button>', 'type="button"><strong>Kitchen</strong><span>Orders arrive with no paper</span></button>'),
    ('type="button"><strong>Caja</strong><span>Turnos e impresión de tickets</span></button>', 'type="button"><strong>Till</strong><span>Shifts and printed tickets</span></button>'),
    ('<span class="dot" aria-hidden="true"></span>Sistema de pedidos · Demo</p>', '<span class="dot" aria-hidden="true"></span>Ordering system · Demo</p>'),
    ('>Abrir en pantalla completa ↗</a>', '>Open full screen ↗</a>'),
    ('title="Demo del sistema de pedidos"', 'title="Ordering system demo"'),
    ('aria-label="Encender la demo del sistema de pedidos"', 'aria-label="Turn on the ordering system demo"'),
    ('<span class="play">Probar la demo</span>', '<span class="play">Try the demo</span>'),
    ('<p class="device-note">Cocina y caja piden un PIN: en la demo vale cualquiera de 4 cifras.</p>',
     '<p class="device-note">Kitchen and till ask for a PIN: in the demo any 4 digits work. The system itself is in Spanish and English.</p>'),
    # caso California y opinión de Hassam
    ('<p class="kind">Caso real · Restaurante</p>', '<p class="kind">Real case · Restaurant</p>'),
    ('<p class="case-lede">Un kiosco que pide, cobra y avisa a cocina.</p>', '<p class="case-lede">A kiosk that takes the order, charges it and tells the kitchen.</p>'),
    ('<dt>El reto</dt>', '<dt>The challenge</dt>'),
    ('<dt>Lo que hicimos</dt>', '<dt>What we did</dt>'),
    ('<dt>Hoy</dt>', '<dt>Today</dt>'),
    ('<dd>Tomar pedidos en dos locales y en dos idiomas, y que cada comanda llegue a cocina sin pasar por papel.</dd>',
     '<dd>Take orders at two locations and in two languages, and get every order to the kitchen without paper.</dd>'),
    ('<dd>Kiosco de autoservicio en dos idiomas, pantalla de cocina, caja con turnos e impresión de tickets, todo en una sola app.</dd>',
     '<dd>A bilingual self-service kiosk, kitchen display, till with shifts and receipt printing, all in one app.</dd>'),
    ('<dd>Funciona en Medina de Pomar y Villarcayo, en España.</dd>', '<dd>It runs in Medina de Pomar and Villarcayo, in Spain.</dd>'),
    ('<blockquote><p>«Desde que tenemos el kiosco, los clientes piden solos y la comanda sale directa en cocina. En los dos locales usamos el mismo sistema y la caja cuadra sin líos.»</p></blockquote>',
     '<blockquote><p>“Since we got the kiosk, customers order on their own and the ticket goes straight to the kitchen. Both restaurants use the same system and the till always balances.”</p></blockquote>'),
    ('<span>Dueño de California</span>', '<span>Owner of California</span>'),
    # cotización y formulario
    ('<h2 id="quote-title">Pedir cotización</h2>', '<h2 id="quote-title">Get a quote</h2>'),
    ('<legend>¿Qué quieres construir?</legend>', '<legend>What do you want to build?</legend>'),
    ('<legend id="calcSizeLabel">Tamaño</legend>', '<legend id="calcSizeLabel">Size</legend>'),
    ('<p class="summary-title">Tu pedido</p>', '<p class="summary-title">Your request</p>'),
    ('<p class="or">o déjanos tus datos y te escribimos</p>', '<p class="or">or leave your details and we’ll write to you</p>'),
    ('<label for="cfName">Nombre</label>', '<label for="cfName">Name</label>'),
    ('<label for="cfMsg">Mensaje</label>', '<label for="cfMsg">Message</label>'),
    ('>Falta tu nombre.</p>', '>Your name is missing.</p>'),
    ('>Revisa el email: escríbelo como tu@correo.com.</p>', '>Check your email: write it like you@example.com.</p>'),
    ('>Falta el mensaje: cuéntanos qué necesitas.</p>', '>Your message is missing: tell us what you need.</p>'),
    ('placeholder="Qué necesitas, para cuándo y cualquier enlace que nos sirva…"', 'placeholder="What you need, by when, and any links that help…"'),
    ('<p class="field--wide form-legal">Al enviar autorizas el tratamiento de tus datos según nuestra <a href="/privacidad.html">política de privacidad</a>. Solo los usamos para responderte.</p>',
     '<p class="field--wide form-legal">By sending, you authorise us to process your data under our <a href="/privacidad.html" hreflang="es">privacy policy</a> (in Spanish). We only use it to reply to you.</p>'),
    ('id="cfSend">Enviar por el formulario</button>', 'id="cfSend">Send through the form</button>'),
    ('<p class="direct">¿Prefieres escribir tú? WhatsApp ', '<p class="direct">Rather write yourself? WhatsApp '),
    ('href="mailto:pietersd05@gmail.com?subject=Proyecto%20para%20Lumen%20Studio"', 'href="mailto:pietersd05@gmail.com?subject=Project%20for%20Lumen%20Studio"'),
    # pie
    ('<p>Encendemos tus ideas. Desde Bogotá.</p>', '<p>We light up your ideas. From Bogotá.</p>'),
    ('>Fendaria, nuestra app de aventuras →</a>', '>Fendaria, our adventure app →</a>'),
    ('aria-label="Pie de página"', 'aria-label="Footer"'),
    ('aria-label="Redes sociales"', 'aria-label="Social media"'),
    ('>Reseñas en Google</a>', '>Google reviews</a>'),
    ('<a href="/aviso-legal.html">Aviso legal</a>', '<a href="/aviso-legal.html" hreflang="es">Legal notice (ES)</a>'),
    ('<a href="/privacidad.html">Privacidad</a>', '<a href="/privacidad.html" hreflang="es">Privacy (ES)</a>'),
    ('<a href="/cookies.html">Cookies</a>', '<a href="/cookies.html" hreflang="es">Cookies (ES)</a>'),
    ('<button class="consent-open" type="button">Cookies: cambiar preferencia</button>', '<button class="consent-open" type="button">Cookies: change preference</button>'),
    ('id="champiBack" type="button" hidden>Volver a ver a Champi</button>', 'id="champiBack" type="button" hidden>Bring Champi back</button>'),
    ('aria-label="Escríbenos por WhatsApp"', 'aria-label="Message us on WhatsApp"'),
    # aviso de cookies (js/consent.js)
    ('aria-label="Aviso de cookies"', 'aria-label="Cookie notice"'),
    ('<p class="consent-text">Usamos cookies de Google Analytics para saber qué funciona en la web. ¿Nos dejas? <a href="/cookies.html">Política de cookies</a></p>',
     '<p class="consent-text">We use Google Analytics cookies to learn what works on the site. Is that OK with you? <a href="/cookies.html" hreflang="es">Cookie policy (ES)</a></p>'),
    ('data-consent="granted">Aceptar</button>', 'data-consent="granted">Accept</button>'),
    ('data-consent="denied">Rechazar</button>', 'data-consent="denied">Reject</button>'),
    # Champi
    ('aria-label="Pregúntale a Champi, la mascota de Lumen Studio"', 'aria-label="Ask Champi, the Lumen Studio mascot"'),
    ('aria-label="Ocultar a Champi"', 'aria-label="Hide Champi"'),
    ('<strong id="champiChatTitle">Pregúntale a Champi</strong>', '<strong id="champiChatTitle">Ask Champi</strong>'),
    ('aria-label="Cerrar el chat"', 'aria-label="Close the chat"'),
    ('placeholder="Escribe tu pregunta…" aria-label="Tu pregunta para Champi"', 'placeholder="Type your question…" aria-label="Your question for Champi"'),
    ('aria-label="Enviar la pregunta"', 'aria-label="Send the question"'),
    # mensajes de WhatsApp precargados
    ('Hola%20Lumen%20Studio%2C%20quiero%20pedir%20una%20cotizaci%C3%B3n.', 'Hi%20Lumen%20Studio%2C%20I%20would%20like%20to%20ask%20for%20a%20quote.'),
    ('Hola%20Lumen%20Studio%2C%20quiero%20un%20sistema%20de%20pedidos%20para%20mi%20restaurante.', 'Hi%20Lumen%20Studio%2C%20I%20want%20an%20ordering%20system%20for%20my%20restaurant.'),
    ('Hola%20Lumen%20Studio%2C%20me%20gustar%C3%ADa%20hablar%20de%20un%20proyecto.', 'Hi%20Lumen%20Studio%2C%20I%27d%20like%20to%20talk%20about%20a%20project.'),
    ('Hola%20Lumen%20Studio%2C%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto%3A%20', 'Hi%20Lumen%20Studio%2C%20I%20would%20like%20a%20quote%20for%20a%20project%3A%20'),
]

# ---------- 2) cada página ----------
INDEX = [
    ('<html lang="es">', '<html lang="en">'),
    ('<title>Lumen Studio — Webs, landings, apps y software a medida, desde Bogotá</title>',
     '<title>Lumen Studio — Websites, landing pages, apps and custom software, from Bogotá</title>'),
    ('content="Lumen Studio diseña y programa webs, landings, apps y software a medida para todo tipo de negocio, y sistemas de pedidos para restaurantes. Desde 2021, en Bogotá. Pide tu cotización."',
     'content="Lumen Studio designs and builds websites, landing pages, apps and custom software for any kind of business, plus ordering systems for restaurants. Since 2021, in Bogotá. Ask for your quote."'),
    (f'<link rel="canonical" href="{SITE}">', f'<link rel="canonical" href="{SITE}en/">'),
    (f'<meta property="og:url" content="{SITE}">', f'<meta property="og:url" content="{SITE}en/">'),
    ('<meta property="og:title" content="Lumen Studio — Encendemos tus ideas">', '<meta property="og:title" content="Lumen Studio — We light up your ideas">'),
    ('<meta property="og:description" content="Webs, landings, apps y software a medida para tu negocio, desde Bogotá.">',
     '<meta property="og:description" content="Websites, landing pages, apps and custom software for your business, from Bogotá.">'),
    (f'"url": "{SITE}",', f'"url": "{SITE}en/",'),
    ('"description": "Estudio que diseña y programa webs, landings, apps y software a medida para todo tipo de negocio, y sistemas de pedidos para restaurantes. Encendemos tus ideas.",',
     '"description": "Studio that designs and builds websites, landing pages, apps and custom software for any kind of business, plus ordering systems for restaurants. We light up your ideas.",'),
    ('"name": "Servicios",', '"name": "Services",'),
    ('"name": "Diseño y desarrollo web"', '"name": "Web design and development"'),
    ('"name": "Landings"', '"name": "Landing pages"'),
    ('"name": "Desarrollo de apps iOS y Android"', '"name": "iOS and Android app development"'),
    ('"name": "Software y plataformas a medida"', '"name": "Custom software and platforms"'),
    ('"name": "Sistema de pedidos para restaurantes"', '"name": "Ordering system for restaurants"'),
    ('"name": "Diseño de marca y pantallas"', '"name": "Brand and screen design"'),
    ('<a class="lang" href="/en/" hreflang="en" lang="en" aria-label="EN, English version">EN</a>',
     '<a class="lang" href="/" hreflang="es" lang="es" aria-label="ES, versión en español">ES</a>'),
    ('<a href="/en/" hreflang="en" lang="en">English</a>', '<a href="/" hreflang="es" lang="es">Español</a>'),
    # títulos de la barra
    ('data-bar-title="Trabajos"', 'data-bar-title="Work"'),
    ('data-bar-title="Qué hacemos"', 'data-bar-title="What we do"'),
    ('data-bar-title="Para restaurantes"', 'data-bar-title="For restaurants"'),
    ('data-bar-title="Cómo trabajamos"', 'data-bar-title="How we work"'),
    ('data-bar-title="Quiénes somos"', 'data-bar-title="Who we are"'),
    # portada
    ('<h1 id="hero-title">Webs, landings, apps y software a medida para tu negocio.</h1>',
     '<h1 id="hero-title">Websites, landing pages, apps and custom software for your business.</h1>'),
    ('<p class="hero-sub">Encendemos tus ideas.</p>', '<p class="hero-sub">We light up your ideas.</p>'),
    ('<p class="hero-lead">Diseñamos y programamos para negocios de cualquier tipo. Y para restaurantes, un sistema de pedidos con kiosco, cocina y caja.</p>',
     '<p class="hero-lead">We design and build for every kind of business. And for restaurants, an ordering system with a kiosk, kitchen display and till.</p>'),
    ('>Ver trabajos</a>', '>See our work</a>'),
    ('aria-label="Tres de nuestros trabajos"', 'aria-label="Three of our projects"'),
    ('alt="Portada de la web de Vitrales Perafán"', 'alt="Vitrales Perafán website home page"'),
    ('<figcaption>Web · Vitrales Perafán</figcaption>', '<figcaption>Website · Vitrales Perafán</figcaption>'),
    ('<figcaption>Web · Archivum</figcaption>', '<figcaption>Website · Archivum</figcaption>'),
    ('alt="Kiosco del sistema de pedidos de California: «¿Dónde vas a comer hoy?»"', 'alt="California’s ordering system kiosk: “Where are you eating today?”"'),
    ('<figcaption>Sistema de pedidos · California</figcaption>', '<figcaption>Ordering system · California</figcaption>'),
    ('alt="Archivum en un celular: «Emite y archiva tus facturas»"', 'alt="Archivum on a phone: “Issue and file your invoices”"'),
    ('aria-label="Datos del estudio"', 'aria-label="About the studio"'),
    ('<li>Desde 2021, en Bogotá</li>', '<li>Since 2021, in Bogotá</li>'),
    ('<li>Diseño y código propios, sin plantillas</li>', '<li>Our own design and code, no templates</li>'),
    ('<li>Clientes en España, Australia, Estados Unidos y Colombia</li>', '<li>Clients in Spain, Australia, the United States and Colombia</li>'),
    # trabajos
    ('<h2 id="work-title">Trabajos</h2>', '<h2 id="work-title">Work</h2>'),
    ('<p class="lead">Webs, apps y plataformas que hicimos para negocios reales, y el sistema de pedidos de un restaurante.</p>',
     '<p class="lead">Websites, apps and platforms we built for real businesses, and the ordering system of a restaurant.</p>'),
    ('aria-label="Filtrar trabajos"', 'aria-label="Filter projects"'),
    ('data-filter="all" aria-pressed="true">Todos</button>', 'data-filter="all" aria-pressed="true">All</button>'),
    ('data-filter="web" aria-pressed="false">Webs y landings</button>', 'data-filter="web" aria-pressed="false">Websites &amp; landing pages</button>'),
    ('data-filter="app" aria-pressed="false">Apps y plataformas</button>', 'data-filter="app" aria-pressed="false">Apps &amp; platforms</button>'),
    ('data-filter="rest" aria-pressed="false">Restaurantes</button>', 'data-filter="rest" aria-pressed="false">Restaurants</button>'),
    ('<p class="kind">Web · Taller artesano</p>', '<p class="kind">Website · Artisan workshop</p>'),
    ('<p>Casi 50 años de oficio, contados en una web: galería de obras, proceso, exposiciones y solicitud de presupuesto para un taller fundado en 1976.</p>',
     '<p>Nearly 50 years of craft, told in one website: a gallery of works, process, exhibitions and quote requests for a stained-glass workshop founded in 1976.</p>'),
    ('<ul class="tags"><li>Fundado en 1976</li><li>Galería de obras</li><li>Solicitud de presupuesto</li></ul>',
     '<ul class="tags"><li>Founded in 1976</li><li>Gallery of works</li><li>Quote requests</li></ul>'),
    ('<blockquote><p>«Por fin tenemos una web que enseña nuestro trabajo como se merece. Ahora los clientes nos llegan con la idea clara después de ver la galería.»</p></blockquote>',
     '<blockquote><p>“We finally have a website that shows our work the way it deserves. Now clients come to us with a clear idea after seeing the gallery.”</p></blockquote>'),
    ('<span>Dueño de Vitrales Perafán</span>', '<span>Owner of Vitrales Perafán</span>'),
    ('<p class="kind">Web · Bienestar</p>', '<p class="kind">Website · Wellness</p>'),
    ('<p>Un centro de masajes en Perth, en dos idiomas: web con video, tratamientos, preguntas frecuentes y reserva directa desde el celular.</p>',
     '<p>A massage studio in Perth, in two languages: a website with video, treatments, FAQs and direct booking from a phone.</p>'),
    ('<ul class="tags"><li>Perth, Australia</li><li>Inglés y español</li><li>Reserva desde el celular</li></ul>',
     '<ul class="tags"><li>Perth, Australia</li><li>English and Spanish</li><li>Booking from a phone</li></ul>'),
    ('<blockquote><p>«La web transmite exactamente lo que es Althaya: calma y cuidado. Y reservar desde el móvil es facilísimo, en inglés o en español.»</p></blockquote>',
     '<blockquote><p>“The website captures exactly what Althaya is: calm and care. And booking from your phone is effortless, in English or Spanish.”</p></blockquote>'),
    ('<span>CEO de Althaya</span>', '<span>CEO of Althaya</span>'),
    ('<p class="kind">Landing · Limpieza y construcción</p>', '<p class="kind">Landing page · Cleaning &amp; construction</p>'),
    ('<p>Limpieza y construcción en el suroeste de Florida, en dos idiomas: una sola página con servicios, galería, zona de servicio, formulario de presupuesto, WhatsApp y reseñas de Google, pensada para que te escriban o te llamen desde el celular.</p>',
     '<p>Cleaning and construction in Southwest Florida, in two languages: a single page with services, gallery, service area, quote form, WhatsApp and Google reviews, built so customers message or call straight from their phone.</p>'),
    ('<ul class="tags"><li>Suroeste de Florida</li><li>Dos idiomas</li><li>Una sola página</li></ul>',
     '<ul class="tags"><li>Southwest Florida</li><li>Two languages</li><li>A single page</li></ul>'),
    ('<p class="kind">Plataforma a medida · Educación</p>', '<p class="kind">Custom platform · Education</p>'),
    ('<p>Clases particulares con profesores verificados: búsqueda, reservas, pagos con Mercado Pago y un panel para cada rol.</p>',
     '<p>Private lessons with verified teachers: search, bookings, Mercado Pago payments and a dashboard for each role.</p>'),
    ('<ul class="tags"><li>Profesores verificados</li><li>Pagos con Mercado Pago</li><li>Un panel para cada rol</li></ul>',
     '<ul class="tags"><li>Verified teachers</li><li>Mercado Pago payments</li><li>A dashboard for each role</li></ul>'),
    ('<p class="kind">Producto propio · Web y app</p>', '<p class="kind">Our own product · Web and app</p>'),
    ('<p>Facturar y archivar en un solo lugar, con web y apps para Android e iPhone que comparten los mismos datos.</p>',
     '<p>Invoicing and archiving in one place, with a web app plus Android and iPhone apps that share the same data.</p>'),
    ('<ul class="tags"><li>Web, Android e iPhone</li><li>Los mismos datos en todas</li></ul>',
     '<ul class="tags"><li>Web, Android and iPhone</li><li>The same data everywhere</li></ul>'),
    ('<p class="kind">Sistema de pedidos · Restaurante</p>', '<p class="kind">Ordering system · Restaurant</p>'),
    ('<p>Un sistema de pedidos para un restaurante con dos locales: el cliente pide solo en el kiosco y la comanda llega directo a cocina, sin papel.</p>',
     '<p>An ordering system for a restaurant with two locations: customers order on their own at the kiosk and the ticket goes straight to the kitchen, no paper.</p>'),
    ('<ul class="tags"><li>Dos locales en España</li><li>Kiosco, cocina y caja</li></ul>',
     '<ul class="tags"><li>Two locations in Spain</li><li>Kiosk, kitchen and till</li></ul>'),
    ('>Ver el caso y probar la demo ↓</a>', '>See the case and try the demo ↓</a>'),
    ('>Visitar vitralesperafan.com ↗</a>', '>Visit vitralesperafan.com ↗</a>'),
    ('>Visitar althaya.com.au ↗</a>', '>Visit althaya.com.au ↗</a>'),
    ('>Visitar amievacleaning.com ↗</a>', '>Visit amievacleaning.com ↗</a>'),
    ('>Visitar easyclase.com ↗</a>', '>Visit easyclase.com ↗</a>'),
    ('>Visitar archivum.es ↗</a>', '>Visit archivum.es ↗</a>'),
    # qué hacemos
    ('<h2 id="services-title">Qué hacemos</h2>', '<h2 id="services-title">What we do</h2>'),
    ('<p class="lead">Para todo tipo de negocio, desde una landing hasta una plataforma completa.</p>',
     '<p class="lead">For every kind of business, from a landing page to a full platform.</p>'),
    ('<li><h3>Webs y landings</h3><p>Landings, webs corporativas y tiendas, rápidas y a medida.</p></li>',
     '<li><h3>Websites &amp; landing pages</h3><p>Landing pages, business sites and online stores, fast and tailor-made.</p></li>'),
    ('<li><h3>Apps</h3><p>iOS y Android, de negocio o de entretenimiento, con su ficha en las tiendas.</p></li>',
     '<li><h3>Apps</h3><p>iOS and Android, for business or entertainment, including their store listings.</p></li>'),
    ('<li><h3>Software y plataformas a medida</h3><p>Herramientas internas, paneles y plataformas como EasyClase o Archivum.</p></li>',
     '<li><h3>Custom software &amp; platforms</h3><p>Internal tools, dashboards and platforms like EasyClase or Archivum.</p></li>'),
    ('<li><h3>Sistemas de pedidos para restaurantes</h3><p>Kiosco, cocina y caja en una sola app, como el de California.</p></li>',
     '<li><h3>Ordering systems for restaurants</h3><p>Kiosk, kitchen and till in one app, like California’s.</p></li>'),
    ('<li><h3>Diseño</h3><p>Marca, pantallas y prototipos antes de programar.</p></li>', '<li><h3>Design</h3><p>Brand, screens and prototypes before coding.</p></li>'),
    ('<li><h3>Y después</h3><p>Mantenimiento y mejoras contigo.</p></li>', '<li><h3>And after</h3><p>Maintenance and improvements, together.</p></li>'),
    # para restaurantes
    ('<h2 id="rest-title">Para restaurantes</h2>', '<h2 id="rest-title">For restaurants</h2>'),
    ('<p class="lead">Una de nuestras especialidades: un sistema de pedidos con kiosco, cocina y caja en una sola app. Es el que usa California en sus dos locales, y lo puedes probar aquí mismo con datos de prueba.</p>',
     '<p class="lead">One of our specialities: an ordering system with a kiosk, kitchen display and till in one app. It’s the one California uses at its two restaurants, and you can try it right here with test data.</p>'),
    ('>Conoce el sistema de pedidos para restaurantes →</a>', '>See the ordering system for restaurants →</a>'),
    # cómo trabajamos
    ('<h2 id="process-title">Cómo trabajamos</h2>', '<h2 id="process-title">How we work</h2>'),
    ('<li><h3>Para empezar, una llamada</h3><p>Nos cuentas qué quieres conseguir, no qué tecnología usar, y te mandamos por escrito qué vamos a hacer, cuánto cuesta y cuándo estará.</p></li>',
     '<li><h3>First, a call</h3><p>You tell us what you want to achieve, not which technology to use, and we send you in writing what we will build, what it costs and when it will be ready.</p></li>'),
    ('<li><h3>En la primera semana, diseño</h3><p>Marca, pantallas y recorrido completo antes de escribir código, para que veas tu producto y lo cambies cuando cambiarlo todavía cuesta poco.</p></li>',
     '<li><h3>In the first week, design</h3><p>Brand, screens and the full journey before writing code, so you see your product and can change it while changes still cost little.</p></li>'),
    ('<li><h3>Después, código propio</h3><p>Nada de plantillas: cada animación, cada pantalla y cada sonido se escribe para tu proyecto.</p></li>',
     '<li><h3>Then, our own code</h3><p>No templates: every animation, screen and sound is written for your project.</p></li>'),
    ('<li><h3>Al publicar, nos quedamos</h3><p>Subimos la web a tu dominio o la app a Google Play, medimos cómo se usa y seguimos mejorándola contigo.</p></li>',
     '<li><h3>At launch, we stay</h3><p>We put the site on your domain or the app on Google Play, measure how it is used and keep improving it with you.</p></li>'),
    # quiénes somos
    ('<h2 id="about-title">Quiénes somos</h2>', '<h2 id="about-title">Who we are</h2>'),
    ('<p class="about-text">Diseñamos y programamos <strong>desde 2021, con base en Bogotá.</strong> Nos especializamos en React, en landings pensadas para que te escriban y en diseño de experiencia (UX/UI): primero entendemos a quién le hablas y después lo construimos. Hoy trabajamos con clientes de <strong>España, Australia, Estados Unidos y Colombia.</strong></p>',
     '<p class="about-text">We have been designing and building <strong>since 2021, based in Bogotá.</strong> We specialise in React, in landing pages built to get people writing to you, and in experience design (UX/UI): first we understand who you are talking to, then we build it. Today we work with clients in <strong>Spain, Australia, the United States and Colombia.</strong></p>'),
    ('alt="Champi, la mascota de Lumen Studio: una seta pequeña"', 'alt="Champi, the Lumen Studio mascot: a small mushroom"'),
    ('<figcaption>Champi, nuestra mascota. Te responde en el chat de abajo a la izquierda.</figcaption>',
     '<figcaption>Champi, our mascot. It answers your questions in the chat at the bottom left.</figcaption>'),
    # cotiza
    ('<p class="lead">Marca qué necesitas y envíanoslo por WhatsApp o por el formulario. Te respondemos con una propuesta por escrito: qué haremos, cuánto cuesta y cuándo estará. Sin compromiso.</p>',
     '<p class="lead">Pick what you need and send it to us on WhatsApp or through the form. We reply with a written proposal: what we’ll do, what it costs and when it’ll be ready. No commitment.</p>'),
]

RESTAURANTES = [
    ('<html lang="es">', '<html lang="en">'),
    ('<title>Sistema de pedidos para restaurantes en Bogotá — Lumen Studio</title>', '<title>Ordering system for restaurants in Bogotá — Lumen Studio</title>'),
    ('content="Kiosco de autoservicio, pantalla de cocina y caja en una sola app para tu restaurante en Bogotá. Prueba la demo y pide tu cotización por WhatsApp o por el formulario."',
     'content="A self-service kiosk, kitchen display and till in one app for your restaurant in Bogotá. Try the demo and ask for your quote on WhatsApp or through the form."'),
    (f'<link rel="canonical" href="{SITE}restaurantes/">', f'<link rel="canonical" href="{SITE}en/restaurants/">'),
    (f'<meta property="og:url" content="{SITE}restaurantes/">', f'<meta property="og:url" content="{SITE}en/restaurants/">'),
    ('<meta property="og:title" content="Sistema de pedidos para restaurantes en Bogotá — Lumen Studio">', '<meta property="og:title" content="Ordering system for restaurants in Bogotá — Lumen Studio">'),
    ('<meta property="og:description" content="Kiosco, cocina y caja en una sola app. Pruébalo en la demo.">', '<meta property="og:description" content="Kiosk, kitchen and till in one app. Try it in the demo.">'),
    (f'"url": "{SITE}restaurantes/",', f'"url": "{SITE}en/restaurants/",'),
    ('"description": "Sistema de pedidos para restaurantes: kiosco de autoservicio, pantalla de cocina y caja en una sola app.",',
     '"description": "Ordering system for restaurants: self-service kiosk, kitchen display and till in one app.",'),
    ('"name": "Sistema de pedidos para restaurantes", "serviceType": "Kiosco de autoservicio, pantalla de cocina y caja"',
     '"name": "Ordering system for restaurants", "serviceType": "Self-service kiosk, kitchen display and till"'),
    ('<a class="lang" href="/en/restaurants/" hreflang="en" lang="en" aria-label="EN, English version">EN</a>',
     '<a class="lang" href="/restaurantes/" hreflang="es" lang="es" aria-label="ES, versión en español">ES</a>'),
    ('<a href="/en/restaurants/" hreflang="en" lang="en">English</a>', '<a href="/restaurantes/" hreflang="es" lang="es">Español</a>'),
    # barra
    ('<p class="bar-title" id="barTitle" aria-hidden="true"><span>Sistema de pedidos</span></p>', '<p class="bar-title" id="barTitle" aria-hidden="true"><span>Ordering system</span></p>'),
    ('data-bar-title="Sistema de pedidos"', 'data-bar-title="Ordering system"'),
    ('data-bar-title="Qué es"', 'data-bar-title="What it is"'),
    ('data-bar-title="Cómo funciona"', 'data-bar-title="How it works"'),
    ('data-bar-title="El caso de California"', 'data-bar-title="The California case"'),
    ('data-bar-title="Pruébalo"', 'data-bar-title="Try it"'),
    ('data-bar-title="Preguntas frecuentes"', 'data-bar-title="FAQ"'),
    # portada
    ('<h1 id="hero-title">Sistema de pedidos para restaurantes en Bogotá</h1>', '<h1 id="hero-title">Ordering system for restaurants in Bogotá</h1>'),
    ('<p class="hero-sub">Kiosco de autoservicio, pantalla de cocina y caja en una sola app. Tus clientes piden solos y la comanda llega directo a cocina, sin papel.</p>',
     '<p class="hero-sub">A self-service kiosk, kitchen display and till in one app. Your customers order on their own and the ticket goes straight to the kitchen, no paper.</p>'),
    ('<a class="btn btn--ghost" href="#demo">Probar la demo</a>', '<a class="btn btn--ghost" href="#demo">Try the demo</a>'),
    ('alt="Kiosco de California: el cliente elige la categoría (kebab, dürüm, lahmacum, platos combinados o su menú)"',
     'alt="California’s kiosk: the customer picks a category (kebab, dürüm, lahmacun, combo plates or a meal)"'),
    ('<figcaption>El kiosco de California, uno de nuestros clientes.</figcaption>', '<figcaption>The kiosk at California, one of our clients.</figcaption>'),
    # qué es
    ('<h2 id="what-title">Qué es</h2>', '<h2 id="what-title">What it is</h2>'),
    ('<p class="lead">Tres pantallas que hablan entre sí. Eliges las que necesita tu local.</p>', '<p class="lead">Three screens that talk to each other. You choose the ones your place needs.</p>'),
    ('<li><h3>Kiosco de autoservicio</h3><p>El cliente ve la carta con fotos, arma su plato y hace el pedido solo, en español o en inglés.</p></li>',
     '<li><h3>Self-service kiosk</h3><p>Customers browse the menu with photos, build their dish and order on their own, in Spanish or English.</p></li>'),
    ('<li><h3>Pantalla de cocina</h3><p>Cada comanda llega al momento, con su temporizador, y se marca lista con un toque.</p></li>',
     '<li><h3>Kitchen display</h3><p>Every order arrives instantly, with a timer, and is marked ready with one tap.</p></li>'),
    ('<li><h3>Caja</h3><p>Turnos, cobro en efectivo o tarjeta, IVA desglosado e impresión de tickets.</p></li>',
     '<li><h3>Till</h3><p>Shifts, cash or card payments, itemised tax and receipt printing.</p></li>'),
    # cómo funciona
    ('<h2 id="how-title">Cómo funciona en tu restaurante</h2>', '<h2 id="how-title">How it works in your restaurant</h2>'),
    ('<div><h3>En la sala</h3><p>El kiosco recibe al cliente con un salvapantallas en video. Elige si come aquí o para llevar, escoge la categoría y personaliza su plato: quitar ingredientes, añadir extras o volverlo menú con papas y bebida. El precio se recalcula al momento.</p></div>',
     '<div><h3>In the dining room</h3><p>The kiosk welcomes customers with a video screensaver. They choose eat in or take away, pick a category and customise their dish: remove ingredients, add extras or make it a meal with fries and a drink. The price updates instantly.</p></div>'),
    ('alt="Inicio del kiosco: «¿Dónde vas a comer hoy?», para comer aquí o para llevar"', 'alt="Kiosk start screen: “Where are you eating today?”, eat in or take away"'),
    ('<div><h3>En la cocina</h3><p>La comanda aparece en la pantalla de cocina con lo que pidió el cliente, sus cambios (por ejemplo, sin cebolla) y un temporizador. Cuando está lista, se marca con un toque.</p></div>',
     '<div><h3>In the kitchen</h3><p>The order shows up on the kitchen display with what the customer asked for, their changes (no onion, for example) and a timer. When it’s ready, it’s marked with one tap.</p></div>'),
    ('alt="Pantalla de cocina con una comanda: kebab de ternera sin cebolla y un dürüm mixto, con el botón «Marcar listo»"',
     'alt="Kitchen display with an order: a beef kebab with no onion and a mixed dürüm, with the “Mark ready” button"'),
    ('<div><h3>En la caja</h3><p>El kiosco le da al cliente su número de pedido para pasar por caja. Ahí se cobra en efectivo o tarjeta, con turnos, IVA desglosado e impresión automática del ticket. Si tienes varios locales, cada uno tiene su cocina y su caja.</p></div>',
     '<div><h3>At the till</h3><p>The kiosk gives customers their order number to take to the till. There they pay cash or card, with shifts, itemised tax and automatic receipt printing. If you have several locations, each one has its own kitchen and till.</p></div>'),
    ('alt="Kiosco con la comanda enviada a cocina y el aviso de pasar a caja con el número de pedido"',
     'alt="Kiosk showing the order sent to the kitchen and the note to go to the till with the order number"'),
    # caso
    ('<h2 id="case-title">El caso de California</h2>', '<h2 id="case-title">The California case</h2>'),
    ('<p class="lead">Un restaurante con dos locales que usa este sistema todos los días.</p>', '<p class="lead">A restaurant with two locations that uses this system every day.</p>'),
    # demo
    ('<h2 id="demo-title">Pruébalo</h2>', '<h2 id="demo-title">Try it</h2>'),
    ('<p class="lead">Es el sistema real, con datos de prueba. Pide en el kiosco y mira cómo llega la comanda a cocina.</p>',
     '<p class="lead">It’s the real system, with test data. Order at the kiosk and watch the ticket reach the kitchen.</p>'),
    # preguntas
    ('<h2 id="faq-title">Preguntas frecuentes</h2>', '<h2 id="faq-title">Frequently asked questions</h2>'),
    ('<summary>¿Qué incluye el sistema?</summary>', '<summary>What does the system include?</summary>'),
    ('<p>Kiosco de autoservicio, pantalla de cocina y caja con impresión de tickets, en una sola app. Tú eliges qué necesita tu local; también podemos añadir pedidos para recoger.</p>',
     '<p>A self-service kiosk, kitchen display and till with receipt printing, in one app. You choose what your place needs; we can also add pickup orders.</p>'),
    ('<summary>¿Sirve si tengo más de un local?</summary>', '<summary>Does it work if I have more than one location?</summary>'),
    ('<p>Sí. California lo usa en dos locales, cada uno con su cocina y su caja.</p>', '<p>Yes. California uses it at two locations, each with its own kitchen and till.</p>'),
    ('<summary>¿Puedo probarlo antes?</summary>', '<summary>Can I try it first?</summary>'),
    ('<p>Sí, en la demo de esta página, con datos de prueba. Cocina y caja piden un PIN: en la demo vale cualquiera de 4 cifras.</p>',
     '<p>Yes, in the demo on this page, with test data. Kitchen and till ask for a PIN: in the demo any 4 digits work.</p>'),
    ('<summary>¿Cuánto cuesta?</summary>', '<summary>How much does it cost?</summary>'),
    ('<p>Lo cotizamos según cuántos locales tengas y qué pantallas quieras. Te mandamos la propuesta por escrito, con el precio y el plazo, antes de empezar y sin compromiso.</p>',
     '<p>We quote it based on how many locations you have and which screens you want. You get a written proposal, with the price and the timeline, before we start and with no commitment.</p>'),
    ('<summary>¿Qué pasa con la facturación?</summary>', '<summary>What about invoicing?</summary>'),
    ('<p>La versión que usa California cumple Verifactu, la norma de facturación de España. Si tu restaurante está en Colombia, revisamos contigo qué necesitas de facturación y lo dejamos por escrito en la propuesta.</p>',
     '<p>The version California uses complies with Verifactu, Spain’s invoicing regulation. If your restaurant is in Colombia, we review what you need for invoicing with you and put it in writing in the proposal.</p>'),
    ('<summary>¿Qué equipos necesito?</summary>', '<summary>What equipment do I need?</summary>'),
    ('<p>Depende de tu local: las pantallas para el kiosco y la cocina, y una impresora si quieres tickets. Cuéntanos cómo es tu restaurante y te lo decimos en la propuesta.</p>',
     '<p>It depends on your place: screens for the kiosk and the kitchen, and a printer if you want receipts. Tell us about your restaurant and we’ll spell it out in the proposal.</p>'),
    # cotiza
    ('<p class="lead">Marca qué necesita tu restaurante y envíanoslo por WhatsApp o por el formulario. Te respondemos con una propuesta por escrito, sin compromiso.</p>',
     '<p class="lead">Pick what your restaurant needs and send it to us on WhatsApp or through the form. We reply with a written proposal, no commitment.</p>'),
]

FENDARIA = [
    ('<html lang="es">', '<html lang="en">'),
    ('<title>Fendaria, nuestra app de aventuras — Lumen Studio</title>', '<title>Fendaria, our adventure app — Lumen Studio</title>'),
    ('content="Fendaria es la app de aventuras para Android de Lumen Studio: siete héroes, ocho mundos, jefes y cinemáticas, con diseño, animación y código hechos en casa."',
     'content="Fendaria is Lumen Studio’s adventure app for Android: seven heroes, eight worlds, bosses and cutscenes, with design, animation and code made in-house."'),
    (f'<link rel="canonical" href="{SITE}fendaria/">', f'<link rel="canonical" href="{SITE}en/fendaria/">'),
    (f'<meta property="og:url" content="{SITE}fendaria/">', f'<meta property="og:url" content="{SITE}en/fendaria/">'),
    ('<meta property="og:description" content="Nuestra app de aventuras para Android, hecha de principio a fin.">', '<meta property="og:description" content="Our adventure app for Android, built from start to finish.">'),
    ('<a class="lang" href="/en/fendaria/" hreflang="en" lang="en" aria-label="EN, English version">EN</a>',
     '<a class="lang" href="/fendaria/" hreflang="es" lang="es" aria-label="ES, versión en español">ES</a>'),
    ('<a href="/en/fendaria/" hreflang="en" lang="en">English</a>', '<a href="/fendaria/" hreflang="es" lang="es">Español</a>'),
    ('data-bar-title="Cómo la hicimos"', 'data-bar-title="How we made it"'),
    ('<p class="kind">App propia · Android y navegador</p>', '<p class="kind">Our own app · Android and browser</p>'),
    ('<p class="lead">Nuestra app de aventuras para Android: diseño, animación y código hechos en casa. Elige un personaje y míralo en acción.</p>',
     '<p class="lead">Our adventure app for Android: design, animation and code made in-house. Pick a character and see it in action.</p>'),
    ('alt="Kara, la Rompeyelmos">', 'alt="Kara, the Helmbreaker">'),
    ('aria-label="Acciones"', 'aria-label="Actions"'),
    ('data-move="idle" aria-pressed="true">Reposo</button>', 'data-move="idle" aria-pressed="true">Idle</button>'),
    ('data-move="attack" aria-pressed="false">Ataque</button>', 'data-move="attack" aria-pressed="false">Attack</button>'),
    ('data-move="cast" aria-pressed="false">Habilidad</button>', 'data-move="cast" aria-pressed="false">Skill</button>'),
    ('data-move="dash" aria-pressed="false">Esquiva</button>', 'data-move="dash" aria-pressed="false">Dodge</button>'),
    ('<p class="hero-role" id="heroRole">Guerrera cuerpo a cuerpo</p>', '<p class="hero-role" id="heroRole">Melee warrior</p>'),
    ('<h2 class="hero-name" id="heroName">Kara, la Rompeyelmos</h2>', '<h2 class="hero-name" id="heroName">Kara, the Helmbreaker</h2>'),
    ('<p class="hero-sum" id="heroSum">Guerrera de primera línea. Aguanta mucho castigo, golpea en arco a todo lo que tenga cerca y salta al centro de la pelea con su hacha.</p>',
     '<p class="hero-sum" id="heroSum">Front-line warrior. She takes a beating, swings in an arc at everything nearby and leaps into the thick of the fight with her axe.</p>'),
    ('<p class="hero-ult"><span>Definitiva</span> <strong id="heroUlt">Torbellino de Acero</strong></p>', '<p class="hero-ult"><span>Ultimate</span> <strong id="heroUlt">Steel Whirlwind</strong></p>'),
    ('aria-label="Héroes"', 'aria-label="Heroes"'),
    ('<span class="soon">Próximamente en Google Play</span>', '<span class="soon">Coming soon to Google Play</span>'),
    ('aria-label="Cinemática del prólogo de Fendaria"', 'aria-label="Fendaria prologue cutscene"'),
    ('<figcaption>Prólogo: la Orden de las Runas, el Cerrajero y los siete héroes.</figcaption>', '<figcaption>Prologue: the Order of Runes, the Locksmith and the seven heroes.</figcaption>'),
    ('alt="El héroe ante el Portal Rúnico de la plaza"', 'alt="The hero in front of the Rune Portal in the square"'),
    ('<figcaption>El Portal Rúnico</figcaption>', '<figcaption>The Rune Portal</figcaption>'),
    ('alt="Subida de nivel en mitad de una Grieta"', 'alt="Levelling up in the middle of a Rift"'),
    ('<figcaption>Dentro de una Grieta</figcaption>', '<figcaption>Inside a Rift</figcaption>'),
    ('<h2 id="about-game">Cómo la hicimos</h2>', '<h2 id="about-game">How we made it</h2>'),
    ('<dd>Una app para celular con el acabado de un estudio grande, hecha a medida, de principio a fin.</dd>', '<dd>A mobile app with big-studio polish, custom-made from start to finish.</dd>'),
    ('<dd>Siete héroes con su historia, ocho mundos, jefes, cinemáticas y una banda sonora compuesta por código.</dd>',
     '<dd>Seven heroes with their own stories, eight worlds, bosses, cutscenes and a soundtrack composed in code.</dd>'),
    ('<dd>En la recta final de pruebas; llegará pronto a Google Play.</dd>', '<dd>In its final round of testing; coming soon to Google Play.</dd>'),
    ('alt="Pantalla de título con los siete héroes"', 'alt="Title screen with the seven heroes"'),
    ('<figcaption>La pantalla de título</figcaption>', '<figcaption>The title screen</figcaption>'),
    ('alt="Villa Candela"', 'alt="Candela Village"'),
    ('<figcaption>Villa Candela</figcaption>', '<figcaption>Candela Village</figcaption>'),
    ('<h2 id="fend-cta">¿Tienes una idea para una app?</h2>', '<h2 id="fend-cta">Got an idea for an app?</h2>'),
    ('<p class="lead">Hacemos apps para Android e iPhone, de negocio o de entretenimiento. Cuéntanos la tuya.</p>',
     '<p class="lead">We build Android and iPhone apps, for business or entertainment. Tell us about yours.</p>'),
    ('<a class="link" href="/">Volver a la web</a>', '<a class="link" href="/en/">Back to the home page</a>'),
]

PAGES = [
    ('index.html', 'en/index.html', INDEX),
    ('restaurantes/index.html', 'en/restaurants/index.html', RESTAURANTES),
    ('fendaria/index.html', 'en/fendaria/index.html', FENDARIA),
]

# palabras que delatan un texto en español (para el aviso final)
ES_HINT = re.compile(r'[¿¡ñ]|\b(el|los|las|del|para|con|una|que|por|tus?|nuestr[oa]s?|cómo|qué|aquí|está|también)\b', re.I)
ES_OK = ('versión en español', 'Español', 'Medina de Pomar')


def leftovers(out):
    """Textos visibles y atributos que parecen seguir en español."""
    body = re.sub(r'<script.*?</script>|<!--.*?-->|<style.*?</style>', ' ', out, flags=re.S)
    found = []
    for m in re.finditer(r'>([^<>]+)<', body):
        t = html.unescape(m.group(1)).strip()
        if t and ES_HINT.search(t) and not any(ok in t for ok in ES_OK):
            found.append(t)
    for m in re.finditer(r'\b(alt|aria-label|placeholder|title|content)="([^"]+)"', body):
        t = html.unescape(m.group(2))
        if ES_HINT.search(t) and not any(ok in t for ok in ES_OK):
            found.append(m.group(1) + '=' + t)
    return found


def build(src, pairs):
    out = (ROOT / src).read_text(encoding='utf-8')
    for es, en in LINKS:
        out = out.replace(es, en)
    missing = []
    for es, en in pairs:
        if es not in out:
            missing.append(es)
            continue
        out = out.replace(es, en)
    for es, en in SHARED:
        out = out.replace(es, en)
    return out, missing


def main():
    results, all_missing = [], []
    for src, dst, pairs in PAGES:
        out, missing = build(src, pairs)
        all_missing += [f'{src}: {m[:110]}' for m in missing]
        results.append((dst, out))
    if all_missing:
        print('Frases que ya no están en la página española (corrige los pares):', file=sys.stderr)
        for m in all_missing:
            print('  -', m, file=sys.stderr)
        sys.exit(1)
    for dst, out in results:
        path = ROOT / dst
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(out, encoding='utf-8')
        print(dst, 'generado')
        rest = leftovers(out)
        if rest:
            print(f'  aviso: {len(rest)} textos de {dst} parecen seguir en español:')
            for t in rest:
                print('   ·', t[:120])


if __name__ == '__main__':
    main()
    # las huellas de los scripts en línea cambian si cambia el HTML: se recalculan las cabeceras de seguridad
    import runpy
    runpy.run_path(str(ROOT / 'tools' / 'seguridad.py'), run_name='__main__')
