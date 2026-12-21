# Guiones · Semana 7 · 21–27 de diciembre de 2026

Plan: `plan.md` (misma carpeta), **pendiente de aprobación**. Aquí van las piezas nuevas: `s7-google`, `s7-codigo-reveal`, `s7-champi-plazos` y `s7-althaya`. Los carruseles `caso-vitrales` y `como-trabajamos` ya están hechos (PR #31); de ellos solo se añade el texto para LinkedIn.

Para todos los videos: vertical 1080×1920, sin música dentro del archivo, sin voz ni cara de personas, sin precios. Máximo 7 palabras de texto en pantalla por toma, salvo respuestas o citas reales, que se dejan más tiempo. Cierre con «Encendemos tus ideas.» y el farol. Al grabar la web, acepta o rechaza antes el aviso de cookies para que no salga.

---

## s7-codigo-reveal · Código en pantalla · 18 s
**Red:** Instagram (Reel) + TikTok (+ LinkedIn a mano) · **Día:** mié 23, 7:00 p. m.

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

**LinkedIn (a mano)**
```
Cada sección de nuestra web entra suave cuando haces scroll. Detrás hay dos líneas de CSS y siete de JavaScript, escritas por nosotros.
Haz scroll y míralo: https://www.lumenestudio.tech/?utm_source=linkedin&utm_medium=social&utm_campaign=s7-codigo-reveal
#LumenStudio #DesarrolloWeb #JavaScript
```

### English version
**On screen:** This is how each section enters / It starts invisible, slightly lower / One class, and it rises in / We find everything that animates / Once on screen, we mark it / It waits to peek in first / Try it on our site / We light up your ideas.
**Title:** How our sections slide in on scroll
```
This is how every section of our site comes in as you scroll, and here's the code behind it 👇
🌐 https://www.lumenestudio.tech/en/?utm_source=tiktok&utm_medium=social&utm_campaign=s7-codigo-reveal
#LumenStudio #WebDevelopment #JavaScript #Bogotá
```

---

## s7-champi-plazos · Champi · 15 s
**Red:** TikTok · **Día:** sáb 26, 7:00 p. m.

Reemplaza a `s6-champi-chat`. **La pregunta cambió:** «¿Cuánto tarda una web?» no devuelve los plazos en la web actual. La de abajo sí, comprobado el 21 de diciembre. Vuelve a probarla antes de grabar.

**Pregunta que se escribe:** ¿Cuáles son los plazos?
**Respuesta real, completa** (`assets/data/champi-faq.json`, `plazo_general`):
> Una landing está en unas 2 semanas, una web corporativa en 4, una tienda en 6 y una app en 8 a 10. La fecha te la damos por escrito antes de empezar.

**Música:** simpática y suave, 95–105 BPM. El golpe entra en el segundo 8, con la respuesta.
**Cómo se graba:** celular, chat abierto. Champi se queda quieto abajo a la izquierda, como en la web.

| Tiempo | Qué se ve | Texto en pantalla | Voz o sonido |
| --- | --- | --- | --- |
| 0–4 s | La burbuja con la respuesta real, a pantalla completa | (la propia respuesta) | Música desde el inicio |
| 4–6 s | La web en el celular; un toque sobre Champi abre el chat | Se lo pregunté a Champi | Toque suave |
| 6–8 s | Se escribe la pregunta | (la propia pregunta) | Teclas suaves |
| 8–11 s | Llega la respuesta; zoom a la última frase | La fecha, por escrito | Golpe de la música |
| 11–13 s | Champi (`idle.webp`) en grande | Pregúntale lo que quieras | Música |
| 13–15 s | Champi y el farol | Encendemos tus ideas. | Música cierra |

**Descripción** · título: «Le pregunté los plazos a Champi 🍄»
```
Le pregunté los plazos a Champi 🍄 Son orientativos: la fecha te la damos por escrito antes de empezar.
🌐 https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s7-champi-plazos#contacto
#LumenStudio #EncendemosTusIdeas #Emprendedores #Colombia
```

### English version
Grabar en `/en/`. **Question:** What is your timeline? (comprobada; «How long does a website take?» no devuelve los plazos)
**Real answer:** A landing page takes about 2 weeks, a business site 4, an online store 6 and an app 8 to 10. We put the date in writing before we start.
**On screen:** So I asked Champi / The date, in writing / Ask Champi anything / We light up your ideas.
**Title:** I asked Champi about timelines 🍄
```
I asked Champi about timelines 🍄 These are estimates: we put the date in writing before we start.
🌐 https://www.lumenestudio.tech/en/?utm_source=tiktok&utm_medium=social&utm_campaign=s7-champi-plazos#contacto
#LumenStudio #WebDesign #SmallBusiness #Bogotá
```

---

## s7-althaya · Caso · 15 s
**Red:** Instagram (Reel) + TikTok · **Día:** dom 27, 7:00 p. m.
**Antes de producir:** permiso de Althaya para el video.

**Música:** tranquila y elegante, 80–95 BPM. Entra desde el inicio, sin golpe marcado; sube un poco en el segundo 6.
**Imágenes:** `assets/img/althaya-hero.webp` y `althaya-movil.webp`, más la navegación real de althaya.com.au. No uses la galería de masajes ni tomas donde se vea la cara de alguien.
**Ritmo:** movimientos lentos y pocas palabras; la pieza tiene que sentirse como la web.

| Tiempo | Qué se ve | Texto en pantalla | Voz o sonido |
| --- | --- | --- | --- |
| 0–2 s | La portada de Althaya, con un acercamiento lento | Una web que transmite calma | Música suave |
| 2–4 s | La portada completa | Althaya, centro de masajes en Perth | Música |
| 4–6 s | Un toque en el botón EN / ES y cambia el idioma | En inglés y en español | Toque suave |
| 6–8,5 s | La web en el celular; se acerca al botón de reserva, sin completar ninguna reserva | Se reserva desde el celular | Música sube un poco |
| 8,5–13 s | Cita sobre fondo oscuro, firmada «Laura Mora, CEO de Althaya» | «La web transmite exactamente lo que es Althaya: calma y cuidado.» | Música |
| 13–15 s | Champi y el farol | Encendemos tus ideas. | Música cierra |

La cita es la primera frase, completa y sin cambios, de la opinión publicada en `index.html`.

**Descripción (Instagram)**
```
Althaya es un centro de masajes en Perth. Su web está en inglés y español, y se reserva desde el celular.
🌐 https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=s7-althaya#proyectos
#LumenStudio #DiseñoWeb #Emprendedores #Bogotá
```
TikTok: igual, con `utm_source=tiktok`. Título: «Una web que transmite calma».

### English version
**On screen:** A website that feels calm / Althaya, a massage studio in Perth / In English and Spanish / Book from your phone / “The website captures exactly what Althaya is: calm and care.” (Laura Mora, CEO of Althaya) / We light up your ideas.
**Title:** A website that feels calm
```
Althaya is a massage studio in Perth. Its site speaks English and Spanish, and you can book from your phone.
🌐 https://www.lumenestudio.tech/en/?utm_source=instagram&utm_medium=social&utm_campaign=s7-althaya#proyectos
#LumenStudio #WebDesign #SmallBusiness #Perth
```

---

## s7-google · Perfil de Google
**Día:** mar 22, a mano · **Foto:** `assets/img/vitrales-taller.webp` (la portada de esa web muestra un vitral religioso; mejor el taller)
**Botón:** «Más información» → `https://www.lumenestudio.tech/?utm_source=google&utm_medium=social&utm_campaign=s7-google#proyectos`
```
Vitrales Perafán es un taller fundado en 1976. Le hicimos una web con galería de obras, proceso, exposiciones y solicitud de presupuesto. Mira el caso en nuestra web.
```
**English**
```
Vitrales Perafán is a stained-glass workshop founded in 1976. We built its website, with a gallery, the process, exhibitions and a quote request. See the project on our site.
```

---

## Textos de LinkedIn para los carruseles (a mano)

**caso-vitrales · lun 21**
```
Vitrales Perafán lleva casi 50 años en el oficio, y ahora su web lo cuenta.
Mira el caso: https://www.lumenestudio.tech/?utm_source=linkedin&utm_medium=social&utm_campaign=caso-vitrales#proyectos
#LumenStudio #DiseñoWeb #Emprendedores #Colombia
```

**como-trabajamos · sáb 26** (con la lámina 3 ya corregida, si se aprueba)
```
Así trabajamos: una llamada, diseño, código propio y seguimiento después de publicar.
Si tienes una idea, el primer paso es escribirnos: https://www.lumenestudio.tech/?utm_source=linkedin&utm_medium=social&utm_campaign=como-trabajamos#contacto
#LumenStudio #DesarrolloWeb #DiseñoWeb #Bogotá
```
