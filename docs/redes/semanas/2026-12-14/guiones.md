# Guiones · Semana 6 · 14–20 de diciembre de 2026

Plan: `plan.md` (misma carpeta). Guía: `docs/redes/guia-de-marca.md`.
Piezas nuevas escritas aquí: `s6-codigo-reveal`, `s6-cotiza`, `s6-champi-chat`, `s6-google`, `s6-archivum`.
Carruseles ya hechos (no se reescriben): `web-propia`, `kiosco` y `antes-de-enero`. Sus láminas y descripciones están en el PR #31: `git show origin/claude/instagram-15-28-dic:docs/redes/semanas/2026-12-14/publicaciones.md` (bloques 1, 2 y 3 de ese archivo). Abajo solo van sus textos para LinkedIn.

Reglas de todos los videos: vertical 1080×1920, sin música dentro del archivo, sin voz ni cara de personas, sin precios ni cifras nuevas. Texto en pantalla de máximo 7 palabras por toma. Final con «Encendemos tus ideas.» y el farol. La música es la del plan (la elige la persona en Metricool o en TikTok).

Base de la web actual (según `plan.md`): ya no muestra precios; Champi está quieto abajo a la izquierda y se abre con un toque; las secciones entran al hacer scroll con `[data-reveal]`.

---

## s6-codigo-reveal · Video de código en pantalla · 18 s
**Red:** Instagram (Reel) + TikTok (+ LinkedIn a mano) · **Día:** mié 16, 7:00 p. m. · **Pilar:** código en pantalla

**Idea:** el resultado va primero (en el segundo 0 ya se ve una sección de la web entrando) y el código se explica después.
**Música:** elegante y con pulso suave, 100–110 BPM, tipo «Dark Red». El golpe suave entra en la toma 2, cuando la sección termina de aparecer y arranca el código. Sin efectos de sonido dentro del video (música a volumen 100 en Instagram).
**Cómo se graba:** mitad de arriba, captura real de lumenestudio.tech haciendo scroll hasta una sección con `[data-reveal]` (por ejemplo la lista de proyectos). Mitad de abajo, editor oscuro (fondo `#141218`, JetBrains Mono, dorado `#e8b64c`, números `#f0a66b`, textos `#9fd39a`, comentarios `#7d776c`). Champi (`idle.webp`) pequeño en la esquina de arriba, sin tapar la sección.

### Código que se muestra (copiado tal cual)

**Archivo 1 · `css/styles.css`** · sección «entradas suaves por sección»
```css
  .js [data-reveal] { opacity: 0; transform: translateY(16px); transition: opacity .6s ease, transform .6s ease; }
  .js [data-reveal].is-in { opacity: 1; transform: none; }
```
(Líneas 521 y 522. Dentro de `@media (prefers-reduced-motion: no-preference) {`. Esa línea de apertura no se muestra.)

**Archivo 2 · `js/main.js`** · sección 4, «entradas suaves por sección»
```js
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce()) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('is-in'); });
```
(Líneas 150 a 156. El comentario de la línea 149, `/* ---------- 4. entradas suaves por sección … ---------- */`, se puede mostrar solo como rótulo «sección 4» arriba del editor. Nada de `api/`.)

### Tabla de tomas

| Tiempo | Qué se ve | Texto en pantalla | Voz o sonido |
| --- | --- | --- | --- |
| 0–2 s | La sección de proyectos de nuestra web entra al hacer scroll: sube suave y aparece. Abajo, editor vacío con el nombre `styles.css`. | «Así entra cada sección» | Música desde el segundo 0 |
| 2–4 s | La sección queda quieta y completa. Aparece el código CSS. Se resalta la línea 1 (`opacity: 0; transform: translateY(16px)`). | «Primero, escondida y 16 px abajo» | Golpe suave de la música |
| 4–7 s | Se rebobina la captura: la sección vuelve a esconderse. Línea 1 sigue resaltada. | «Así empieza: invisible, un poco más abajo» | Música |
| 7–9 s | Se resalta la línea 2 (`.is-in … opacity: 1; transform: none`). La sección sube y se muestra. | «Con la marca `is-in`, sube y aparece» | Música |
| 9–11 s | El editor cambia a la pestaña `main.js`. Se ven las 7 líneas. Se resalta la línea 1 (`querySelectorAll('[data-reveal]')`). | «Busca todo lo que tiene `data-reveal`» | Música |
| 11–14 s | Se resalta la línea 3 (`new IntersectionObserver`) y luego la 4 (`classList.add('is-in')`). | «Cuando entra en pantalla, le pone `is-in`» | Música |
| 14–16 s | Se resalta la línea 5 (`rootMargin: '0px 0px -8% 0px'`). Se ve la captura con scroll hacia otra sección. | «Y avisa un poco antes del borde» | Música |
| 16–18 s | Fondo oscuro con luz cálida. Champi (`idle.webp`) y el farol. | «Encendemos tus ideas.» · «Pruébalo en nuestra web» | Música baja y cierra |

Notas de producción:
- Los textos de las tomas 2 a 7 llevan el código entre comillas invertidas solo en este documento; en pantalla se escriben con la fuente normal, sin las comillas.
- Si «16 px» o «8%» se ve muy chico, se resalta el número en `#f0a66b`. No se agregan más líneas ni se cambia nada del código.
- La toma 5 (7–9 s) puede mostrarse como una repetición lenta si hace falta tiempo para leer.

### Descripciones

**Instagram (Reel)**
```
Así aparece cada sección de nuestra web cuando haces scroll. Y este es el código que lo hace 👇
🌐 https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=s6-codigo-reveal
#LumenStudio #DesarrolloWeb #JavaScript #Bogotá
```
(Enlace para la bio de ese día, según el plan.)

**TikTok** · título: «Así aparecen las secciones al hacer scroll»
```
Así aparece cada sección de nuestra web cuando haces scroll. Y este es el código que lo hace 👇
🌐 https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s6-codigo-reveal
#LumenStudio #DesarrolloWeb #JavaScript #Bogotá
```

**LinkedIn (a mano)**
```
Cada sección de nuestra web aparece suave cuando haces scroll. Detrás hay unas pocas líneas de CSS y JavaScript: la sección empieza escondida y, cuando entra en pantalla, se le pone una marca y sube.
Lo hacemos así, a medida y sin plantillas. Míralo funcionando: https://www.lumenestudio.tech/?utm_source=linkedin&utm_medium=social&utm_campaign=s6-codigo-reveal
#LumenStudio #DesarrolloWeb #JavaScript
```

### English version
**On-screen text (same timing)**
| Time | Text |
| --- | --- |
| 0–2 s | «Every section slides in like this» |
| 2–4 s | «First: hidden, 16 px lower» |
| 4–7 s | «It starts invisible, a bit lower» |
| 7–9 s | «Add `is-in`: it rises and shows» |
| 9–11 s | «Finds everything with `data-reveal`» |
| 11–14 s | «On screen? It gets `is-in`» |
| 14–16 s | «It fires a bit before the edge» |
| 16–18 s | «We light up your ideas.» · «Try it on our site» |

**Instagram / TikTok caption**
```
This is how every section of our site slides in as you scroll. And here's the code behind it 👇
🌐 https://www.lumenestudio.tech/?utm_source=<instagram|tiktok>&utm_medium=social&utm_campaign=s6-codigo-reveal
#LumenStudio #WebDevelopment #JavaScript #Bogotá
```
**TikTok title:** «How our sections slide in on scroll»

---

## s6-cotiza · Demo que se toca · 15 s
**Red:** TikTok · **Día:** jue 17, 7:00 p. m. · **Pilar:** demos que se tocan
**Idea:** la sección «Pedir cotización». Se marca lo que se necesita y la web arma sola el mensaje para nosotros. Todo es captura real; no hay precios porque la web ya no los muestra.
**Música:** limpia y con ritmo marcado, 105–115 BPM, tipo «Note to Self». El golpe entra en la toma 4, cuando el mensaje queda completo.
**Cómo se graba:** captura de pantalla en el celular de `lumenestudio.tech/#presupuesto`, con las opciones tal como existen en la calculadora (`js/main.js`, sección 7). Se usa esta combinación real: «Web» → «Landing de una página» → extras «Reservas o citas» y «SEO inicial». La web escribe en el mensaje (campo del formulario y botón de WhatsApp):

> Hola Lumen Studio, me gustaría cotizar una web: landing de una página, con reservas o citas, SEO inicial.
> Plazo estimado: 3 semanas, según la web.

(Se saca de la propia calculadora; antes de grabar, comprobar que la web actual muestre esas mismas palabras. Si dice otra cosa, se graba lo que dice la web.)

| Tiempo | Qué se ve | Texto en pantalla | Voz o sonido |
| --- | --- | --- | --- |
| 0–2 s | Mitad de arriba: el mensaje de «Hola Lumen Studio, me gustaría cotizar…» escribiéndose solo. Abajo, los chips de la calculadora. Un dedo toca «Web». | «Marcas, y el mensaje se escribe» | Música desde el 0 |
| 2–5 s | El dedo toca «Landing de una página»: el resumen «Tu pedido» y el mensaje cambian. | «Eliges qué quieres» | Música |
| 5–9 s | El dedo toca «Reservas o citas» y «SEO inicial». Aparece cada extra en el resumen. | «Sumas los extras» | Música |
| 9–11 s | Zoom a «Plazo estimado» bajo el resumen. | «Y ves el plazo estimado» | Golpe de la música |
| 11–13 s | El dedo toca el botón de WhatsApp. Se abre el chat con el mensaje listo (sin mostrar fotos ni nombres de nadie). | «Lo envías por WhatsApp» | Música |
| 13–15 s | Champi (`idle.webp`) y el farol sobre fondo oscuro. | «Encendemos tus ideas.» · «Pedir cotización» | Música cierra |

Nota: la toma 1 se arma en la edición mostrando el mensaje final desde el principio (efecto de «se escribe solo») y luego la captura real desde el segundo 2. El texto del mensaje es el mismo que genera la web.

### Descripción (TikTok)
Título: «Marca lo que necesitas y el mensaje se escribe solo»
```
Marcas qué necesitas, el tamaño y los extras, y el mensaje para nosotros se escribe solo. Pruébalo en «Pedir cotización» 👇
🌐 https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s6-cotiza#presupuesto
#LumenStudio #DiseñoWeb #Emprendedores #Colombia
```

### English version
**On-screen text:** «Tick a box, the message writes itself» · «Pick what you need» · «Add the extras» · «See the estimated time» · «Send it on WhatsApp» · «We light up your ideas.» · «Get a quote»
(La captura se hace con la web en inglés: la calculadora genera el mensaje en inglés, «Hi Lumen Studio, I would like a quote for…».)
**Title:** «Tick what you need and the message writes itself»
```
Pick what you need, the size and the extras, and the message to us writes itself. Try it in "Get a quote" 👇
🌐 https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s6-cotiza#presupuesto
#LumenStudio #WebDesign #Entrepreneurs #Bogotá
```

---

## s6-champi-chat · Champi con la respuesta real · 15 s
**Red:** TikTok · **Día:** vie 18, 7:00 p. m. · **Pilar:** Champi
**Idea:** abre con la respuesta real del chat de la web en pantalla (ya en el segundo 0) y después se ve la pregunta que la provocó. Champi está quieto, como en la web actual.
**Respuesta real** (`assets/data/champi-faq.json`, id `plazo_general`, campo `es`, completa y sin cambiar nada):
> Una landing está en unas 2 semanas, una web corporativa en 4, una tienda en 6 y una app en 8 a 10. La fecha te la damos por escrito antes de empezar.

**Pregunta que se escribe:** «¿Cuánto tarda una web?» (coincide con la palabra clave «cuanto tarda» de esa respuesta). Antes de grabar, comprobar en la web que ese texto devuelve la respuesta de arriba y no una de la IA; si no, se cambia la pregunta por «plazos».
**Música:** suave y simpática, 95–105 BPM, tipo «Bad Habit». El golpe entra en la toma 3, cuando la respuesta aparece completa.
**Cómo se graba:** captura del celular de la web, con Champi (`idle.webp`) abajo a la izquierda y el chat abierto. Para el segundo 0, se monta la burbuja de respuesta (captura real) a pantalla completa y luego se muestra la grabación del chat desde el principio.

| Tiempo | Qué se ve | Texto en pantalla | Voz o sonido |
| --- | --- | --- | --- |
| 0–3 s | Burbuja de Champi a pantalla grande con la respuesta completa. Se mantiene 3 s para leerla (es la propia burbuja, no un subtítulo). | (sin subtítulo, solo la burbuja) | Música desde el 0 |
| 3–6 s | Se retrocede: el chat vuelve a vacío. Champi (`idle.webp`) abajo a la izquierda se abre con un toque. | «Le pregunté a Champi» | Música |
| 6–8 s | Se escribe en el chat: «¿Cuánto tarda una web?» | «¿Cuánto tarda una web?» | Teclas suaves |
| 8–11 s | Aparece la respuesta de Champi en el chat. Zoom a «La fecha te la damos por escrito antes de empezar.» | «La fecha, por escrito» | Golpe de la música |
| 11–13 s | Chips del chat: «¿Cómo los contacto?» y «¿Cómo pido una cotización?» | «Pregúntale lo que quieras» | Música |
| 13–15 s | Fondo oscuro con luz cálida. Champi y el farol. | «Encendemos tus ideas.» · «Abajo a la izquierda» | Música cierra |

Textos de las burbujas de Champi: solo los de `champi-faq.json`. Champi no promete precios ni fechas distintas a las de esa respuesta.

### Descripción (TikTok)
Título: «Le pregunté a Champi cuánto tarda una web 🍄»
```
Le pregunté a Champi cuánto tarda una web 🍄 Esto respondió. La fecha exacta te la damos por escrito antes de empezar. Pregúntale lo que quieras, abajo a la izquierda en nuestra web.
🌐 https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s6-champi-chat#contacto
#LumenStudio #EncendemosTusIdeas #Emprendedores #Colombia
```

### English version
**Real answer** (`plazo_general`, campo `en`):
> A landing page takes about 2 weeks, a business site 4, an online store 6 and an app 8 to 10. We put the date in writing before we start.

**Question:** «How long does a website take?» (palabras clave «how long»). Se graba con la web en inglés.
**On-screen text:** «I asked Champi» · «How long does a website take?» · «The date, in writing» · «Ask Champi anything» · «We light up your ideas.» · «Bottom left»
**Title:** «I asked Champi how long a website takes 🍄»
```
I asked Champi how long a website takes 🍄 Here is what Champi said. We put the exact date in writing before we start. Ask Champi anything, bottom left on our site.
🌐 https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s6-champi-chat#contacto
#LumenStudio #WeLightUpYourIdeas #Entrepreneurs #Colombia
```

---

## s6-google · Publicación del Perfil de Google · Archivum
**Red:** Perfil de Empresa de Google (a mano) · **Día:** vie 18 · **Pilar:** casos
**Foto:** `assets/img/archivum-portada.webp` (captura de la web de Archivum; no muestra personas).
**Botón:** «Más información» → `https://www.lumenestudio.tech/?utm_source=google&utm_medium=social&utm_campaign=s6-google#proyectos`

**Texto (español)**
```
Archivum: programa de facturación y archivo para pequeñas empresas e independientes, preparado para Veri*Factu. Lo diseñamos y programamos nosotros. Míralo en nuestra web.
```

**Text (English)**
```
Archivum: invoicing and filing software for small businesses and freelancers, ready for Veri*Factu. We designed and built it ourselves. See it on our website.
```

(Sin hashtags: no se usan en Google. Es el texto del plan, sin cambios.)

---

## s6-archivum · Video del caso Archivum · 15 s
**Red:** Instagram (Reel) + TikTok · **Día:** dom 20, 7:00 p. m. · **Pilar:** casos
**Lo que se dice de Archivum** (solo lo que dice nuestra web y la guía): producto propio del estudio, web y app; «Facturar y archivar en un solo lugar, con web y apps para Android e iPhone que comparten los mismos datos»; programa de facturación y archivo para pequeñas empresas e independientes, preparado para Veri*Factu; archivum.es.
No se dice: precios, plan gratis, ni cifras, ni cuántas personas lo usan.
**Música:** elegante y tranquila, 100–110 BPM, tipo «Art Deco». El golpe entra en la toma 2, cuando aparece el titular de Archivum.
**Capturas a usar** (carpeta `assets/img/`): `archivum-portada.webp`, `archivum-verifactu.webp` y `archivum-movil.webp`.
**Capturas a evitar:** `archivum-planes.webp` (puede mostrar precios) y cualquier recorte del panel con cifras en euros o nombres de empresas: la captura `archivum-panel.webp` trae datos de demostración con importes, así que no se muestra, o se tapa. Ver pregunta en el informe.

| Tiempo | Qué se ve | Texto en pantalla | Voz o sonido |
| --- | --- | --- | --- |
| 0–2 s | Captura de la portada de Archivum con su titular «Emite y archiva tus facturas. Preparado para VeriFactu.» | «Facturación con Veri*Factu» | Música desde el 0 |
| 2–5 s | La página se desliza hacia la sección «Facturas listas para la era VeriFactu». | «Lo diseñamos y programamos» | Golpe de la música |
| 5–8 s | Se ve `archivum-movil.webp`: Archivum en un celular. Pequeño zoom. | «Web, Android e iPhone» | Música |
| 8–11 s | Vuelve a la web: se muestra la parte de «Conecta cada documento con su origen» (sin cifras). | «Facturar y archivar, en un lugar» | Música |
| 11–13 s | Tarjeta con el nombre «archivum.es» y el sello «Producto propio». | «Producto propio de Lumen» | Música |
| 13–15 s | Champi (`idle.webp`) y el farol sobre fondo oscuro. | «Encendemos tus ideas.» · «Míralo en nuestra web» | Música cierra |

### Descripciones
**Instagram (Reel)**
```
Archivum es nuestro programa de facturación y archivo para pequeñas empresas e independientes, preparado para Veri*Factu. Míralo en archivum.es
🌐 https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=s6-archivum#proyectos
#LumenStudio #DesarrolloWeb #Emprendedores #Colombia
```
**TikTok** · título: «Archivum: facturación con Veri*Factu»
```
Archivum es nuestro programa de facturación y archivo para pequeñas empresas e independientes, preparado para Veri*Factu. Míralo en archivum.es
🌐 https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s6-archivum#proyectos
#LumenStudio #DesarrolloWeb #Emprendedores #Colombia
```

### English version
**On-screen text:** «Invoicing, ready for Veri*Factu» · «We designed and built it» · «Web, Android and iPhone» · «Invoice and file in one place» · «Our own product» · «We light up your ideas.» · «See it on our site»
**Instagram / TikTok caption**
```
Archivum is our own invoicing and filing software for small businesses and freelancers, ready for Veri*Factu. See it at archivum.es
🌐 https://www.lumenestudio.tech/?utm_source=<instagram|tiktok>&utm_medium=social&utm_campaign=s6-archivum#proyectos
#LumenStudio #WebDevelopment #Entrepreneurs #Bogotá
```
**TikTok title:** «Archivum: invoicing ready for Veri*Factu»

---

## Carruseles ya hechos (no se reescriben)
Láminas, descripciones y enlaces de Instagram: `git show origin/claude/instagram-15-28-dic:docs/redes/semanas/2026-12-14/publicaciones.md` (PR #31). Solo se añade abajo el texto para LinkedIn (a mano), igual al de Instagram con el enlace UTM de LinkedIn, como pide el plan.

### web-propia · LinkedIn (mar 15)
```
¿Tu restaurante tiene buenas reseñas pero no tiene web? Instagram y Google ayudan, pero no son tuyos.
Cuéntanos tu idea y te enviamos una propuesta a medida: https://www.lumenestudio.tech/?utm_source=linkedin&utm_medium=social&utm_campaign=web-propia
#LumenStudio #DiseñoWeb #Restaurantes #Bogotá
```

### kiosco · LinkedIn (jue 17)
```
Así funciona el kiosco que hicimos para California: el cliente pide solo y la comanda llega directo a cocina.
Pruébalo desde tu celular: https://www.lumenestudio.tech/?utm_source=linkedin&utm_medium=social&utm_campaign=kiosco#tpv
#LumenStudio #TPV #Restaurantes #Bogotá
```

(`antes-de-enero` va solo a Instagram según el plan: no lleva texto de LinkedIn.)
