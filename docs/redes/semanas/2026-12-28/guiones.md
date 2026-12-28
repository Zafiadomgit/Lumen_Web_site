# Guiones · Semana 8 · 28 de diciembre de 2026 – 3 de enero de 2027

Plan: `plan.md` (misma carpeta), **pendiente de aprobación**. Aquí van `s7-codigo-reveal`, `s8-proyectos`, `s8-cotiza` y `s8-google`. `ano-encendido` ya se publicó: no necesita guion.

Para todos los videos: vertical 1080×1920, sin música dentro del archivo, sin voz ni cara de personas, sin precios. Máximo 7 palabras de texto en pantalla por toma, salvo mensajes o citas reales, que se dejan más tiempo. Cierre con «Encendemos tus ideas.» y el farol. Al grabar la web, acepta o rechaza antes el aviso de cookies para que no salga.

---

## s7-codigo-reveal · Código en pantalla · 18 s
**Red:** Instagram (Reel) + TikTok · **Día:** mié 30, 7:00 p. m.

Reemplaza a `s6-codigo-reveal`, que no se produjo. **No sirve el video `s4-codigo-reveal` del PR #20:** muestra código y diseño de la web anterior, que ya no existen.

**Música:** elegante, con pulso suave, 100–110 BPM. El golpe entra en el segundo 2, cuando aparece el código.
**Cómo se graba:** arriba, captura real de la web haciendo scroll hasta «Trabajos»; abajo, el editor con los colores de la guía. Cada entrada ocurre una sola vez: para repetirla hay que recargar la página. Graba sin la opción «reducir movimiento», que desactiva el efecto.

### Código exacto
**`css/styles.css`**, «entradas suaves por sección», líneas 521 y 522:
```css
  .js [data-reveal] { opacity: 0; transform: translateY(16px); transition: opacity .6s ease, transform .6s ease; }
  .js [data-reveal].is-in { opacity: 1; transform: none; }
```
**`js/main.js`**, sección 4, líneas 150 a 156:
```js
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce()) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('is-in'); });
```

| Tiempo | Qué se ve | Texto en pantalla | Línea resaltada |
| --- | --- | --- | --- |
| 0–2 s | La sección «Trabajos» sube suave y aparece | Así entra cada sección | ninguna |
| 2–5 s | Se repite en cámara lenta, con el sello «cámara lenta» | Empieza invisible y más abajo | CSS 521 |
| 5–8 s | La sección termina de subir | Con una marca, sube y aparece | CSS 522 |
| 8–10 s | El editor cambia a `main.js` | Buscamos todo lo que se anima | JS 150 |
| 10–13 s | Scroll: otra sección entra | Al entrar en pantalla, la marcamos | JS 153 |
| 13–15 s | La sección asoma por abajo y entonces aparece | Espera a asomar un poco | JS 154, `-8%` |
| 15–16,5 s | La web completa, con Champi abajo a la izquierda | Pruébalo en nuestra web | ninguna |
| 16,5–18 s | El farol sobre fondo oscuro | Encendemos tus ideas. | ninguna |

Corrección frente al guion anterior: el `-8%` hace que la sección espere a subir un poco desde el borde de abajo; no la adelanta.

**Descripción (TikTok)** · título: «Así entran las secciones al hacer scroll»
```
Así entra cada sección de nuestra web cuando haces scroll, y este es el código que lo hace 👇
🌐 https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s7-codigo-reveal
#LumenStudio #DesarrolloWeb #JavaScript #Bogotá
```
Instagram: igual, con `utm_source=instagram`.

### English version
**On screen:** This is how each section enters / It starts invisible, slightly lower / One class, and it rises in / We find everything that animates / Once on screen, we mark it / It waits to peek in first / Try it on our site / We light up your ideas.
**Title:** How our sections slide in on scroll
```
This is how every section of our site comes in as you scroll, and here's the code behind it 👇
🌐 https://www.lumenestudio.tech/en/?utm_source=tiktok&utm_medium=social&utm_campaign=s7-codigo-reveal
#LumenStudio #WebDevelopment #JavaScript #Bogotá
```

---

## s8-proyectos · Casos · 15 s
**Red:** TikTok + Instagram (Reel) · **Día:** sáb 2, 7:00 p. m.
**Antes de producir:** confirmar que California, Althaya, Amieva y EasyClase están de acuerdo con aparecer. Archivum es producto propio.

**Música:** elegante y con pulso marcado, 100–110 BPM. Empieza desde el segundo 0; el golpe entra en el segundo 2, con California, y cada cambio de toma cae en un pulso.
**Imágenes** (todas en `assets/img/`, capturas de las webs): `tpv-inicio.webp`, `althaya-movil.webp`, `amieva-movil.webp`, `easyclase-como.webp` y `archivum-movil.webp`.
**Cómo se arma:** sin presentación ni Champi al inicio. En el primer cuadro ya están las cinco capturas en mosaico: `tpv-inicio` arriba, las tres de celular en fila en el centro y `easyclase-como` abajo. Después, cada una crece hasta ocupar la pantalla, con un acercamiento lento. Los encuadres de abajo valen también para el mosaico.

**Encuadres** (medidas sobre el archivo original)
- **California:** la captura completa, sobre fondo oscuro. En el texto es un «sistema de pedidos».
- **Althaya:** la captura de celular completa.
- **Amieva:** deja solo los primeros 535 px de alto (de 844). Así no salen el botón con el número de teléfono ni lo que sigue.
- **EasyClase:** solo `easyclase-como.webp`. No uses `easyclase-portada` ni `easyclase-movil`: dicen «plataforma líder».
- **Archivum:** deja la franja entre los 120 y los 520 px de alto (de 844). Así no salen la dirección de prueba de abajo ni los botones de cuenta gratis.
- No uses `archivum-portada` ni `archivum-panel` (importes de ejemplo) ni `tpv-categorias` (marca de bebida).

| Tiempo | Qué se ve | Texto en pantalla | Voz o sonido |
| --- | --- | --- | --- |
| 0–2 s | Mosaico con las cinco capturas | 5 trabajos reales en 15 segundos | Música desde el 0 |
| 2–4,2 s | California: inicio del kiosco | California: sistema de pedidos de restaurante | Golpe de la música |
| 4,2–6,4 s | Althaya en el celular | Althaya: centro de masajes en Perth | Cambio al pulso |
| 6,4–8,6 s | Amieva en el celular, recortada | Amieva: limpieza y construcción en Florida | Cambio al pulso |
| 8,6–10,8 s | EasyClase: «¿Cómo funciona EasyClase?» | EasyClase: clases con profesores verificados | Cambio al pulso |
| 10,8–13 s | Archivum en el celular, recortada | Archivum, producto propio: facturar y archivar | Cambio al pulso |
| 13–15 s | Champi (`idle.webp`) y el farol sobre fondo oscuro | Encendemos tus ideas. | Música cierra |

**Descripción (TikTok)** · título: «5 trabajos reales en 15 segundos»
```
Un restaurante, un centro de masajes, una empresa de limpieza, clases particulares y facturas. ¿Qué construimos para ti?
🌐 https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s8-proyectos#proyectos
#LumenStudio #DiseñoWeb #Apps #Emprendedores #Bogotá
```
Instagram: igual, con `utm_source=instagram`.

### English version
Mismas capturas, encuadres y tiempos.
**On screen:** 5 real projects in 15 seconds / California: a restaurant ordering system / Althaya: a massage studio in Perth / Amieva: cleaning and construction in Florida / EasyClase: private lessons, verified teachers / Archivum, our own: invoicing and archiving / We light up your ideas.
**Title:** 5 real projects in 15 seconds
```
A restaurant, a massage studio, a cleaning company, private lessons and invoicing. What can we build for you?
🌐 https://www.lumenestudio.tech/en/?utm_source=tiktok&utm_medium=social&utm_campaign=s8-proyectos#proyectos
#LumenStudio #WebDesign #Apps #SmallBusiness #Bogotá
```
Instagram: igual, con `utm_source=instagram`.

---

## s8-cotiza · Demo que se toca · 15 s
**Red:** TikTok + Instagram (Reel) · **Día:** dom 3, 7:00 p. m.

Adapta `s6-cotiza` a la web actual. **Combinación:** «Web» → «Landing de una página» → «Reservas o citas» y «SEO inicial».

**Mensaje que genera la web** (`js/main.js`, sección 7), tal cual:
> Hola Lumen Studio, me gustaría cotizar una web: landing de una página, con reservas o citas, SEO inicial.
> Plazo estimado: 3 semanas, según la web.

Bajo «Tu pedido» se lee «Plazo estimado: 3 semanas». **Es un estimado, no una fecha prometida:** la fecha va por escrito en la propuesta.

**Música:** limpia y con ritmo marcado, 105–115 BPM. Empieza en el segundo 0; el golpe entra en el segundo 9, con el plazo.
**Cómo se graba:** captura del celular en `https://www.lumenestudio.tech/#presupuesto`.
- La calculadora abre con «Sistema de pedidos» marcado. Al tocar «Web», «Landing de una página» queda marcada sola: no hace falta tocarla.
- Toca «Reservas o citas» antes que «SEO inicial», sin tocar el campo «Mensaje»: si se escribe a mano, deja de actualizarse.
- El mensaje se ve completo en el campo «Mensaje» del formulario.
- **No se envía ningún mensaje real:** no toques «Enviar por el formulario». El botón de WhatsApp solo se señala, sin abrirlo.
- Deja fuera del cuadro la línea «¿Prefieres escribir tú?», con el teléfono y el correo.

| Tiempo | Qué se ve | Texto en pantalla | Voz o sonido |
| --- | --- | --- | --- |
| 0–2 s | El mensaje ya escrito, en grande, en el campo «Mensaje» (grabado al final y puesto al inicio) | Marcas, y el mensaje se escribe | Música desde el 0 |
| 2–3,5 s | La calculadora; un toque en «Web» | Eliges qué quieres | Toque suave |
| 3,5–5 s | «Landing de una página», ya marcada | Una landing de una página | Música |
| 5–9 s | Toques en «Reservas o citas» y «SEO inicial»; «Tu pedido» suma cada uno | Sumas los extras | Toques suaves |
| 9–11 s | Acercamiento a «Plazo estimado: 3 semanas» | Es un estimado, no una fecha | Golpe de la música |
| 11–13 s | El botón «Pedir cotización por WhatsApp» y el campo «Mensaje», sin enviar | Por WhatsApp o por el formulario | Música |
| 13–15 s | Champi (`idle.webp`) y el farol sobre fondo oscuro | Encendemos tus ideas. | Música cierra |

**Descripción (TikTok)** · título: «Marca lo que necesitas y el mensaje se escribe solo»
```
Marcas qué necesitas y el mensaje para nosotros se escribe solo. Te respondemos con una propuesta por escrito, sin compromiso.
🌐 https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s8-cotiza#presupuesto
#LumenStudio #DiseñoWeb #Emprendedores #Colombia
```
Instagram: igual, con `utm_source=instagram`.

### English version
Grabar en `https://www.lumenestudio.tech/en/#presupuesto`, con las mismas reglas. **Combination:** «Website» → «One-page landing» → «Bookings or appointments» and «Initial SEO».
**Message generated by the site**, tal cual («initial seo» sale en minúsculas):
> Hi Lumen Studio, I would like a quote for a website: One-page landing, with bookings or appointments, initial seo.
> Estimated time: 3 weeks according to your site.

**On screen:** Tick it, the message writes itself / Pick what you need / A one-page landing / Add the extras / An estimate, not a date / Send it by WhatsApp or form / We light up your ideas.
**Title:** Tick what you need, the message's written
```
Tick what you need and the message to us writes itself. We reply with a written proposal, no commitment.
🌐 https://www.lumenestudio.tech/en/?utm_source=tiktok&utm_medium=social&utm_campaign=s8-cotiza#presupuesto
#LumenStudio #WebDesign #SmallBusiness #Colombia
```
Instagram: igual, con `utm_source=instagram`.

---

## s8-google · Perfil de Google
**Día:** mar 29, a mano · **Foto:** `assets/img/easyclase-como.webp`
**Antes de publicar:** confirmar que EasyClase está de acuerdo.
**Botón:** «Más información» → `https://www.lumenestudio.tech/?utm_source=google&utm_medium=social&utm_campaign=s8-google#proyectos`
```
EasyClase es una plataforma de clases particulares con profesores verificados. La hicimos a medida, con búsqueda, reservas, pagos con Mercado Pago y un panel para cada rol. Mira el caso en nuestra web.
```
**English** · button «Learn more» → `https://www.lumenestudio.tech/en/?utm_source=google&utm_medium=social&utm_campaign=s8-google#proyectos`
```
EasyClase is a private-lessons platform with verified teachers. We custom-built it, with search, bookings, Mercado Pago payments and a dashboard for each role. See the project on our site.
```
