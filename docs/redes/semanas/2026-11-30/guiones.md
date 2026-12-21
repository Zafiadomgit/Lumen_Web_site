# Guiones · Semana 4 (30 nov – 6 dic)

Plan aprobado: `docs/redes/semanas/2026-11-30/plan.md`. Orden de producción: 1 (martes) primero.
Todo es pantalla real, rótulos y texto de Champi. Sin voz, sin caras. Cada rótulo tiene 7 palabras o menos.
Los enlaces UTM salen del plan. Cierre de todos los videos: «Encendemos tus ideas.» con el farol.

Sobre la música (todas las piezas): se pone en Metricool, no va dentro del video. Tono de la marca: aesthetic, elegante, un poco moody. Nada de reguetón ni letras con groserías. Las canciones concretas las elige el estratega.

---

## s4-codigo-reveal · Video de código 18 s (mar 1)

**Música:** elegante y pegajosa, ritmo marcado de unos 100–115 BPM. El golpe (drop) entra en 2,5 s, cuando empieza la cámara lenta. Un segundo golpe suave en 15,5 s, con el farol.
**Cómo se graba:** Playwright en https://www.lumenestudio.tech (sin emular «reducir movimiento»: con eso el código no anima nada). Scroll a `#servicios`. Las entradas se disparan una sola vez (`io.unobserve`), así que para repetirlas hay que recargar la página y volver a hacer scroll. La pasada lenta es la misma grabación a 0,25× (o el mismo scroll con `Animation.setPlaybackRate` de CDP a 0,25), y se rotula.

### Verificado en `index.html` (`#servicios`)
`data-reveal` está en el título «Qué hacemos» y en los 6 `<li>` de la lista. El código cuenta por sección (`el.closest('.row, section')`), así que el título es n = 0 y los `<li>` son n = 1 a 6:

| Elemento | n | `--d` (retraso) |
| --- | --- | --- |
| Título «Qué hacemos» | 0 | 0 ms |
| Webs y landings | 1 | 75 ms |
| Apps | 2 | 150 ms |
| Diseño | 3 | 225 ms |
| TPV | 4 | 300 ms |
| Plataformas a medida | 5 | 375 ms |
| Y después | 6 | 450 ms |

Así que «la primera línea espera 75 ms; la sexta, 450» es exacto (la «línea» es cada fila de la lista; el título no espera). El tope `Math.min(n, 6)` aquí no llega a actuar (la lista tiene justo 6); actúa en secciones con más elementos, como Proyectos. No lo digas como si recortara esta lista. Cada entrada dura 0,8 s (`transition .8s`) además del retraso.

### Tomas

| Tiempo | Qué se ve | Texto en pantalla | Línea resaltada (del bloque de abajo) |
| --- | --- | --- | --- |
| 0–2,5 s | Arriba, la lista «Qué hacemos» entrando fila por fila a velocidad normal. Abajo, el editor. | **75 milisegundos entre línea y línea.** | `el.style.setProperty('--d', Math.min(n, 6) * 75 + 'ms');` |
| 2,5–6,5 s | La misma entrada a 0,25×, con un sello arriba a la derecha «A CÁMARA LENTA · 0,25×». Junto a cada fila aparece su retraso: 75, 150, 225, 300, 375, 450 ms. | Primera: 75 ms. Sexta: 450 ms. | la misma línea `--d` (se mantiene) |
| 6,5–9 s | Editor centrado en la cuenta. | `n` cuenta cada línea de la sección. | `var n = count.get(sec) \|\| 0; count.set(sec, n + 1);` |
| 9–11 s | Se resalta solo `Math.min(n, 6)`. | Tope: nunca más de 450 ms. | en la línea `--d`, solo `Math.min(n, 6) * 75` |
| 11–13,5 s | Scroll hacia abajo con otra sección entrando al cruzar el borde inferior. | Espera a subir 8 % desde abajo. | `}, { rootMargin: '0px 0px -8% 0px' });` |
| 13,5–15,5 s | **Opcional.** La misma lista con `--d` en 0 (editado en vivo en el navegador, y se dice). Sello: «SIN RETRASO · editado en vivo». Todas aparecen a la vez. | Sin retraso: todas a la vez. | la línea `--d` con `75` tachado → `0` |
| 15,5–17 s | La web de fondo, la lista completa. | Pruébalo en nuestra web. (debajo, pequeño: «Haz scroll en lumenestudio.tech») | — |
| 17–18 s | El farol encendido. | Encendemos tus ideas. | — |

Si se omite la toma opcional, se alarga 2 s la toma del `rootMargin`.

### Código que se muestra
Copiado de `js/main.js`, líneas 341 y 344–353, sección «3. entradas e inclinación». Solo se saltan las líneas 342–343 (`var items…` y el `if`) con `…`; la indentación es la del archivo. Las líneas son largas (la 9 mide ~120 caracteres): el editor baja el tamaño de letra o se desplaza en horizontal, sin partirlas.

```js
  /* ---------- 3. entradas e inclinación ---------- */
  …
    var count = new Map();
    items.forEach(function (el) {
      var sec = el.closest('.row, section') || document.body;
      var n = count.get(sec) || 0; count.set(sec, n + 1);
      el.style.setProperty('--d', Math.min(n, 6) * 75 + 'ms');
    });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
```

El resaltado se pide por contenido de la línea (`--d`, `count.get`, `Math.min`, `rootMargin`), una línea a la vez.

### Descripción (ES)
Cada línea de «Qué hacemos» espera 75 ms más que la anterior: la sexta entra a los 450. Así se programa.
Pruébalo en nuestra web: haz scroll. https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s4-codigo-reveal
#LumenStudio #DesarrolloWeb #DiseñoWeb #Bogotá

(Instagram: mismo texto con `utm_source=instagram`. LinkedIn, a mano: `utm_source=linkedin`.)

### English version
Rótulos: **75 milliseconds between each line.** / «SLOW MOTION · 0.25×» / First: 75 ms. Sixth: 450 ms. / `n` counts each line in the section. / Capped: never more than 450 ms. / Waits until 8% has scrolled in. / No delay: everything at once. / Try it on our site. / We light up your ideas.
Grabar desde https://www.lumenestudio.tech/en/ (la lista se llama «What we do»; el código es el mismo).

Every line in “What we do” waits 75 ms longer than the one before. The sixth lands at 450. This is how it's built.
Try it on our site: just scroll. https://www.lumenestudio.tech/en/?utm_source=tiktok&utm_medium=social&utm_campaign=s4-codigo-reveal
#LumenStudio #WebDevelopment #WebDesign #Bogotá

**Gancho final:** «75 milisegundos entre línea y línea.»

---

## s4-archivum-factura · Reel 16 s, pantalla real (mié 2)

**Música:** elegante y moody, tempo medio (~90–105 BPM). El golpe entra en 1,4 s, cuando aparece «y QR de la AEAT.».
**Cómo se graba:** `lumen-video`, Playwright en `#proyectos`, tarjeta de Archivum; clic en cada miniatura y zoom a cada captura (`assets/img/archivum-*.webp`). Solo textos de la web.
**Antes de producir:** el dueño confirma que `archivum-panel` y `archivum-verifactu` no muestran datos de personas reales. Si no, se difuminan o se cambian.
**Nota de regla:** el gancho pedido tiene 9 palabras (pasa el máximo de 7). Se resuelve en dos golpes sobre la misma captura: así se lee como una sola frase y cada rótulo cumple.

| Tiempo | Qué se ve | Texto en pantalla |
| --- | --- | --- |
| 0–1,4 s | `archivum-verifactu` a pantalla completa, zoom al QR | **Una factura con huella encadenada** |
| 1,4–3 s | La misma, el QR más cerca | **…y QR de la AEAT.** (se añade a la línea anterior) |
| 3–5,5 s | `archivum-portada` | Facturar y archivar, preparado para Veri*Factu. |
| 5,5–8 s | `archivum-panel` | Panel con documentos, cobros y vencimientos |
| 8–10 s | `archivum-planes` | Planes desde 0 €. |
| 10–12,5 s | `archivum-movil` | Mismos datos en web y celular. |
| 12,5–14 s | Collage de las cinco capturas | Producto propio de Lumen Studio. |
| 14–15 s | Sobre la portada | Búscalo en Proyectos. |
| 15–16 s | El farol | Encendemos tus ideas. |

No se dice nada de «ya disponible en tiendas»: la web funciona en archivum.es, la app de Android está en pruebas y la de iPhone, lista para publicarse.

### Descripción (ES)
Archivum: facturas con huella encadenada y QR de la AEAT, preparado para Veri*Factu. Un producto propio de Lumen Studio, con planes desde 0 €.
https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=s4-archivum-factura#proyectos (TikTok: `utm_source=tiktok`)
#LumenStudio #DesarrolloWeb #Emprendedores #Bogotá

### English version
Rótulos: **An invoice with a chained hash** / **…and the Spanish tax agency's QR.** / Invoicing and archiving, ready for Veri*Factu. / Dashboard with documents, payments and due dates / Plans from €0. / Same data on web and phone. / Our own product. / Find it under Projects. / We light up your ideas.

Archivum: invoices with a chained hash and the Spanish tax agency's QR code, ready for Veri*Factu. Our own product, with plans from €0.
https://www.lumenestudio.tech/en/?utm_source=instagram&utm_medium=social&utm_campaign=s4-archivum-factura#proyectos
#LumenStudio #WebDevelopment #Startups #Bogotá

### Carrusel de LinkedIn (6 láminas, `carrusel/s4-archivum/01.png` a `06.png`)
Solo LinkedIn. Capturas reales de `assets/img/`.

| Lámina | Título (3–7 palabras) | Línea de apoyo | Imagen |
| --- | --- | --- | --- |
| 1 (gancho) | Una factura con huella encadenada | …y QR de la AEAT. Así es Archivum. | `archivum-verifactu` |
| 2 | Correo, carpetas, WhatsApp y papel | Así acaban las facturas de pymes y autónomos. | `archivum-portada` |
| 3 | Panel con documentos y cobros | Documentos, cobros y vencimientos en un solo sitio. | `archivum-panel` |
| 4 | Huella encadenada y QR de la AEAT | Preparado para Veri*Factu. | `archivum-verifactu` (zoom al QR) |
| 5 | Mismos datos en web y celular | Buscador, roles por cliente y por carpeta. | `archivum-movil` |
| 6 (llamada a la acción) | Planes desde 0 € | Producto propio de Lumen Studio. Míralo en lumenestudio.tech/#proyectos | `archivum-planes` |

Texto de la publicación en LinkedIn: «Las facturas de pymes y autónomos acaban repartidas entre el correo, carpetas, WhatsApp y papel. Hicimos Archivum: un producto propio con facturas con huella encadenada y QR de la AEAT, preparado para Veri*Factu. https://www.lumenestudio.tech/?utm_source=linkedin&utm_medium=social&utm_campaign=s4-archivum-factura#proyectos #LumenStudio #DesarrolloWeb #Emprendedores»

**Gancho final:** «Una factura con huella encadenada y QR de la AEAT.»

---

## s4-tpv-idioma · Video 15 s, bilingüe ES/EN (jue 3)

**Música:** elegante, ritmo limpio y medio (~100 BPM). Golpe en 1 s, al tocar ENGLISH; segundo golpe en 7,2 s, cuando se ve la comanda en los dos idiomas.
**Cómo se graba:** Playwright sobre `demos/tpv/` (o el TPV de `#tpv`). Una sesión limpia por idioma (el idioma se guarda en `localStorage`) para que el primer pedido salga como `#A-118` en las dos. Pide un plato que no sea el kebab y sin repetir la pantalla de cocina. Elige un plato real del menú; no se inventa ninguno.
**Textos reales del kiosco (del bundle de `demos/tpv/assets/`):**
- Salvapantallas: «Toca para pedir · Tap to order»
- Elegir idioma: «Elige tu idioma» / «Choose your language», botones ESPAÑOL (ES) y ENGLISH (EN)
- Comanda: «Comanda enviada a cocina» / «Order sent to the kitchen», con el número `#A-118`
- Aviso: «¿Te avisamos por WhatsApp cuando esté listo?» / «Want a WhatsApp message when it's ready?» (botón «Avísame» / «Notify me»)

| Tiempo | Qué se ve | Rótulo ES | Rótulo EN |
| --- | --- | --- | --- |
| 0–1 s | El salvapantallas del kiosco | **Toca para pedir · Tap to order.** | igual |
| 1–3 s | Pantalla «Elige tu idioma / Choose your language»; el cursor toca ENGLISH | Un toque: ESPAÑOL o ENGLISH. | One tap: ESPAÑOL or ENGLISH. |
| 3–5 s | El kiosco ya en inglés | El kiosco pasa a inglés. | The kiosk switches to English. |
| 5–7 s | Se arma un pedido (plato real, no kebab) | Pides en el idioma que elijas. | You order in the language you pick. |
| 7–10 s | Pantalla partida: comanda ES a la izquierda, EN a la derecha, ambas con `#A-118` | Misma comanda, #A-118, dos idiomas. | Same order, #A-118, two languages. |
| 10–12 s | Aviso de WhatsApp, ES y EN | Hasta el aviso de WhatsApp cambia. | Even the WhatsApp alert switches. |
| 12–13,5 s | El kiosco, de fondo | Pruébalo en nuestra web. | Try it on our site. |
| 13,5–15 s | El farol | Encendemos tus ideas. | We light up your ideas. |

Se hacen dos exportaciones: subtítulos en español y subtítulos en inglés (el rótulo del salvapantallas va igual en las dos porque ya es bilingüe).

### Descripción (ES)
Toca para pedir · Tap to order. El kiosco de nuestro TPV cambia de español a inglés con un toque. Pruébalo en la web.
https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=s4-tpv-idioma#tpv (TikTok: `utm_source=tiktok`)
#LumenStudio #TPV #Restaurantes #Colombia

### English version
Tap to order. Our restaurant kiosk switches from Spanish to English with one tap. Try it on our site.
https://www.lumenestudio.tech/en/?utm_source=instagram&utm_medium=social&utm_campaign=s4-tpv-idioma#tpv
#LumenStudio #POS #Restaurants #Bogotá

**Gancho final:** «Toca para pedir · Tap to order.»

---

## s4-champi-agarrar · Video 14 s, grabación real de la web (vie 4)

**Música:** juguetona pero elegante, ~100 BPM. Golpe en 3 s, cuando Champi cae por primera vez (el rebote).
**Cómo funciona de verdad** (`js/main.js`, ~líneas 797–875):
- Se agarra con clic sostenido sobre Champi y se mueve el mouse. Hace falta moverlo 8 píxeles o más; si solo haces clic sin mover, se abre el chat.
- Al agarrarlo deja de caminar, cierra su burbuja y el chat, y queda colgando con el puntero en la argolla de su cabeza. Si hay aviso de cookies, sube para no taparlo.
- Se balancea como un muelle con rozamiento: al mover el cursor, el cuerpo se queda atrás y luego oscila (ángulo máximo 35°).
- Al soltarlo cae con gravedad, rebota una vez y aterrizando dice una frase al azar (`Math.random()`) durante 2,6 s. Después sigue paseando solo.
- Con «reducir movimiento» no hay balanceo ni caída: grabar sin esa opción.

Las 4 frases de `DROPS`, tal cual:
1. ¡Uf, qué vértigo! (EN: Whoa, I’m dizzy!)
2. ¡Aterrizaje perfecto! (EN: Perfect landing!)
3. Avisa antes de volar, ¿eh? (EN: Warn me before we fly, OK?)
4. Me gustan las alturas… desde abajo. (EN: I like heights… from down here.)

**Para grabar:** cursor visible; tres caídas con frases distintas (se repite hasta que salgan, o se fija la semilla). Cada burbuja dura 2,6 s: hay que dejarla entera en pantalla. Se recorta lo que pasa entre caída y caída (el paseo). Champi solo habla en texto, en su burbuja real; nada de voz y nada de otro dibujo (sprites reales de `assets/img/champi/`).

| Tiempo | Qué se ve | Texto en pantalla |
| --- | --- | --- |
| 0–1,5 s | Champi colgando de la cabeza, balanceándose bajo el cursor | **Agarra a Champi por la cabeza.** |
| 1,5–3 s | El cursor lo mueve a un lado y a otro; el cuerpo se queda atrás | Se balancea como un muelle. |
| 3–5,9 s | Suelta nº 1: cae, rebota, burbuja | (burbuja real) «¡Uf, qué vértigo!» |
| 5,9–8,8 s | Suelta nº 2 | (burbuja real) «Avisa antes de volar, ¿eh?» |
| 8,8–11,7 s | Suelta nº 3 | (burbuja real) «Me gustan las alturas… desde abajo.» |
| 11,7–12,7 s | Las cuatro frases en lista pequeña | Dice una de 4 frases distintas. |
| 12,7–13,4 s | La web | Búscalo y agárralo. |
| 13,4–14 s | El farol | Encendemos tus ideas. |

(Si las tres frases que salen incluyen «¡Aterrizaje perfecto!», se cambia por la que falte en la lista, pero siempre sin inventar ninguna.)

### Descripción (ES)
Agárralo por la cabeza y mira lo que dice. Champi vive en nuestra web y cada vez suelta una de 4 frases. Búscalo.
https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=s4-champi-agarrar (TikTok: `utm_source=tiktok`)
#LumenStudio #EncendemosTusIdeas #DiseñoWeb #Bogotá

### English version
Rótulos: **Grab Champi by the head.** / He swings like a spring. / (bubbles, from the English site) “Whoa, I’m dizzy!” · “Warn me before we fly, OK?” · “I like heights… from down here.” / He says one of 4 different lines. / Find him and grab him. / We light up your ideas.
Grabar desde https://www.lumenestudio.tech/en/ para que las burbujas salgan en inglés.

Grab him by the head and see what he says. Champi lives on our site and answers with one of 4 lines every time you let go. Go find him.
https://www.lumenestudio.tech/en/?utm_source=instagram&utm_medium=social&utm_campaign=s4-champi-agarrar
#LumenStudio #WebDesign #WeLightUpYourIdeas #Bogotá

**Gancho final:** «Agarra a Champi por la cabeza.»

---

## s4-amieva-bilingue · Reel 15 s, pantalla real (sáb 5)

**Depende del permiso del dueño para nombrar y mostrar Amieva Cleaning Service.** Sin permiso no se produce: sale `s4-althaya-opinion` (más abajo).
**Música:** elegante, luminosa, ~100 BPM. Golpe en 1,3 s, al aparecer «para el suroeste de Florida.».
**Cómo se graba:** Playwright en `#proyectos`, tarjeta de Amieva, con las miniaturas `amieva-*.webp`. Solo con permiso, scroll real en amievacleaning.com.
**Datos de la web:** «Landing bilingüe con servicios, galería de trabajos, zona de servicio, formulario de presupuesto, WhatsApp y reseñas de Google»; «Que un cliente de Naples o Fort Myers pida presupuesto en segundos, en inglés o en español»; «Una sola página pensada para que te escriban o te llamen desde el celular». Sin cifras ni resultados.
**Nota de regla:** el gancho tiene 10 palabras (máximo 7). Se parte en dos golpes sobre la portada.

| Tiempo | Qué se ve | Texto en pantalla |
| --- | --- | --- |
| 0–1,3 s | `amieva-portada` a pantalla completa | **Una web, dos idiomas,** |
| 1,3–3 s | Igual | **…para el suroeste de Florida.** |
| 3–5,5 s | `amieva-galeria` | Galería de trabajos. |
| 5,5–8 s | `amieva-contacto` | Presupuesto en segundos, en inglés o español. |
| 8–10,5 s | `amieva-movil` | WhatsApp y reseñas de Google. |
| 10,5–12 s | Portada otra vez | ¿Tu negocio en dos idiomas? |
| 12–13,5 s | Tarjeta de Amieva en `#proyectos` | Míralo en Proyectos. |
| 13,5–15 s | El farol | Encendemos tus ideas. |

### Descripción (ES)
Amieva Cleaning Service: una landing bilingüe de limpieza y construcción en el suroeste de Florida. ¿Tu negocio en dos idiomas?
https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=s4-amieva-bilingue#proyectos (TikTok: `utm_source=tiktok`)
#LumenStudio #DiseñoWeb #Emprendedores #Bogotá

### English version
Rótulos: **One website, two languages,** / **…for Southwest Florida.** / Gallery of completed work. / A quote in seconds, in English or Spanish. / WhatsApp and Google reviews. / Need your business in two languages? / See it under Projects. / We light up your ideas.

Amieva Cleaning Service: a bilingual landing page for cleaning and construction in Southwest Florida. Need your business in two languages?
https://www.lumenestudio.tech/en/?utm_source=instagram&utm_medium=social&utm_campaign=s4-amieva-bilingue#proyectos
#LumenStudio #WebDesign #SmallBusiness #Bogotá

**Gancho final:** «Una web, dos idiomas, para el suroeste de Florida.»

---

## s4-althaya-opinion · Reel 15 s (reemplazo del sábado si no llega el permiso de Amieva)

Aviso para el gerente: Althaya ya salió en Google la semana pasada. Es un repaso, no algo nuevo; el plan prefiere mover Amieva al lunes 7 antes que repetir proyecto.
**Opinión copiada tal cual de `#opiniones`** (Laura Mora, CEO de Althaya · Web), partida solo en cortes de pantalla, sin cambiar palabras:
«La web transmite exactamente lo que es Althaya: calma y cuidado. Y reservar desde el móvil es facilísimo, en inglés o en español.»

**Música:** calmada y elegante (como la web de Althaya), ~85–95 BPM. Golpe suave en 1,8 s, con la primera frase.
**Se graba:** capturas `althaya-hero`, `althaya-galeria` y `althaya-movil` en `#proyectos`.

| Tiempo | Qué se ve | Texto en pantalla |
| --- | --- | --- |
| 0–1,8 s | `althaya-hero` | **Laura Mora, CEO de Althaya:** |
| 1,8–4,3 s | `althaya-hero`, lento | «La web transmite exactamente |
| 4,3–7,3 s | `althaya-galeria` | lo que es Althaya: calma y cuidado. |
| 7,3–10,3 s | `althaya-movil` | Y reservar desde el móvil es facilísimo, |
| 10,3–11,8 s | `althaya-movil`, con el cursor tocando | en inglés o en español.» |
| 11,8–13,3 s | Las tres capturas | Web bilingüe con reserva directa. |
| 13,3–15 s | El farol | Encendemos tus ideas. |

### Descripción (ES)
«La web transmite exactamente lo que es Althaya: calma y cuidado. Y reservar desde el móvil es facilísimo, en inglés o en español.» Laura Mora, CEO de Althaya.
https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=s4-amieva-bilingue#proyectos (usar el id del plan; TikTok: `utm_source=tiktok`)
#LumenStudio #DiseñoWeb #Emprendedores #Bogotá

### English version
Rótulos (cita de la página en inglés): **Laura Mora, CEO of Althaya:** / “The website captures exactly what Althaya is: / calm and care. / And booking from your phone is effortless, / in English or Spanish.” / A bilingual website with direct booking. / We light up your ideas.

“The website captures exactly what Althaya is: calm and care. And booking from your phone is effortless, in English or Spanish.” Laura Mora, CEO of Althaya.
https://www.lumenestudio.tech/en/?utm_source=instagram&utm_medium=social&utm_campaign=s4-amieva-bilingue#proyectos
#LumenStudio #WebDesign #Bogotá #SmallBusiness

**Gancho final:** «Laura Mora, CEO de Althaya:» y su opinión.

---

## s4-google · Publicación del Perfil de Google, con foto (jue 3)

**Foto:** `assets/img/archivum-panel.webp`, recortada 4:3 (`lumen-disenador`). Misma condición que Archivum: confirmar que no muestra datos de personas.
**Botón:** «Más información» con el enlace de abajo. Se publica a mano en el Perfil.

### Texto (ES)
Archivum: facturar y archivar, preparado para Veri*Factu. Es un producto propio de Lumen Studio: web y apps para Android e iPhone con los mismos datos, facturas con huella encadenada y QR de la AEAT, y planes desde 0 €. La web ya funciona en archivum.es. Diseñamos y programamos software a medida desde Bogotá.

Enlace: https://www.lumenestudio.tech/?utm_source=google&utm_medium=social&utm_campaign=s4-google#proyectos
Hashtags (opcionales; el Perfil casi no los usa): #LumenStudio #DesarrolloWeb #Bogotá

### English version
Archivum: invoicing and archiving, ready for Veri*Factu. It's our own product: a web app plus Android and iPhone apps sharing the same data, invoices with a chained hash and the Spanish tax agency's QR code, and plans from €0. The web app is live at archivum.es. We design and build custom software from Bogotá.
Enlace: https://www.lumenestudio.tech/en/?utm_source=google&utm_medium=social&utm_campaign=s4-google#proyectos
#LumenStudio #WebDevelopment #Bogotá

**Gancho final:** «Archivum: facturar y archivar, preparado para Veri*Factu.»
