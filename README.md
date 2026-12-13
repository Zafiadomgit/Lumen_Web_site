# Lumen Studio — web

Web del estudio: webs, landings, apps y software a medida para todo tipo de negocio, con los restaurantes (sistema de pedidos o POS) como una especialidad. Pensada para verse bien desde el celular. Publicada en Vercel (proyecto `lumen`):
cada push a `main` sale a producción y cada rama tiene su vista previa.

Sitio estático sin paso de compilación, más una función serverless:

- `index.html`, `css/styles.css`, `js/main.js`, `assets/`: la web (en español). Todas las rutas son absolutas (`/assets/…`).
- `restaurantes/index.html`: página «Sistema de pedidos para restaurantes en Bogotá» (qué es, cómo funciona, caso California, demo, preguntas y cotización).
- `fendaria/index.html`: la página de Fendaria (personajes, vídeo que solo arranca al pulsarlo y capturas); en la portada solo queda el enlace del pie.
- `en/index.html`, `en/restaurants/index.html` y `en/fendaria/index.html`: las versiones en inglés, **generadas** con `python3 tools/build_en.py`
  a partir de las españolas. Si cambias un texto en español, añade o corrige su par en `tools/build_en.py` (pares propios de cada página
  y `SHARED` para lo común) y vuelve a ejecutarlo; al final avisa de los textos que parezcan seguir en español.
  Los textos que genera el JavaScript (calculadora, personajes, formulario, Champi) están traducidos en `js/main.js`.
- Fendaria se muestra como escaparate en `/fendaria/`. La versión jugable se quitó mientras
  se optimiza para PC; para volver a ponerla, copia `www/` del juego en `demos/fendaria/` y restaura el botón y la ventana del commit que la retiró.
- `demos/tpv/`: el sistema de pedidos real de California compilado en modo demo (datos de prueba en el navegador). La web lo incrusta y solo lo carga al tocar «Probar la demo».
- `assets/img/champi/`: Champi, la mascota (la seta de Fendaria). Se queda quieto abajo a la izquierda y un toque abre su chat.
- `api/contact.js`: el formulario de contacto envía un email con Resend.
- `assets/data/champi-faq.json`: las preguntas guardadas de Champi (unas 90, en español e inglés). Champi las responde al momento y sin gastar créditos; solo pregunta a la IA cuando ninguna encaja. Se generan con `python3 tools/champi_faq.py`: añade ahí una línea `a(...)` con las palabras clave (sin tildes) y las respuestas en español e inglés.
- `api/champi.mjs`: Champi IA, responde preguntas sobre el estudio con Claude (SDK oficial `@anthropic-ai/sdk`).
  Solo habla de Lumen Studio y de esta web; lo demás lo rechaza. Sin clave, la web usa respuestas preparadas (`js/main.js`).
- `aviso-legal.html`, `privacidad.html`, `cookies.html`: páginas legales.
- `robots.txt`, `sitemap.xml`: para buscadores.

```bash
python3 -m http.server 8000
```

## Configuración en Vercel

En *Settings → Environment Variables*:

- `RESEND_API_KEY` (obligatoria para que el formulario envíe emails). Sin ella, el formulario abre el
  correo del visitante con el mensaje ya escrito.
- `CONTACT_TO` (opcional): a dónde llegan los mensajes. Por defecto `pietersd05@gmail.com`.
- `ANTHROPIC_API_KEY` (opcional): activa las respuestas con IA de Champi. Sin ella, Champi contesta solo con las preguntas guardadas y deriva el resto a WhatsApp.
- `CHAMPI_MODEL` (opcional): modelo de Champi; por defecto `claude-haiku-5-5`, con esfuerzo bajo.
- `CHAMPI_ALLOWED_ORIGINS` (opcional): dominios extra que pueden usar a Champi (p. ej. el dominio propio cuando lo tengáis).

### Gasto de Champi

La API de Anthropic se paga aparte del plan de Claude: con créditos prepagados en console.anthropic.com.

- Coste estimado con Haiku 5.5: unos 0,0003 USD por pregunta (≈ 2.000 tokens de entrada y 200 de salida),
  es decir, unas 3.300 preguntas por cada dólar.
- Tope recomendado: **5 USD al mes** (unas 15.000 preguntas). En la consola: Settings → Limits → límite de gasto
  mensual de 5 USD, y en Billing carga 5–10 USD de créditos **con la recarga automática desactivada**: así es
  imposible gastar más de lo cargado.
- El código añade protecciones: solo responde a peticiones desde esta web y limita a 12 preguntas por hora y 30
  por día por visitante. Cada respuesta deja en los registros de Vercel los tokens usados.
- Las preguntas frecuentes no llegan a la IA: se responden con `assets/data/champi-faq.json`, así que el gasto real
  queda muy por debajo de estas cifras.
- `CONTACT_FROM` (opcional): remitente verificado en Resend, p. ej. `Lumen Studio <hola@tudominio.com>`.
  Sin dominio verificado, Resend solo deja enviar al email de tu propia cuenta de Resend.

### Estadísticas (Vercel Web Analytics)

**Hoy no está activado:** la web ya carga `/_vercel/insights/script.js`, pero Vercel responde 404 hasta que se active, así que no se cuenta nada.
Para activarlo (lo hace el dueño, 5 minutos): en Vercel, proyecto `lumen` → pestaña **Analytics** → **Enable**, y vuelve a
publicar (un nuevo despliegue de `main`). Para comprobarlo, abre https://www.lumenestudio.tech/_vercel/insights/script.js: debe
devolver un script, no un 404. Es lo único que cuenta las visitas de quien rechaza las cookies.

Una vez activado, cuenta visitas sin cookies y estos eventos, que envía `js/main.js` con `track()`:

| Evento | Cuándo | Datos |
| --- | --- | --- |
| `whatsapp` | clic a WhatsApp | `lugar` (calculadora, contacto, footer…) |
| `email` | clic al correo | `lugar` |
| `redes` | clic a Instagram o TikTok | `red`, `lugar` |
| `visita_proyecto` | clic a archivum.es, vitralesperafan.com o althaya.com.au | `web` |
| `calculadora` | primer uso de la calculadora | — |
| `tpv_demo` | se enciende la demo del TPV | — |
| `filtro_trabajos` | se toca un filtro de Trabajos | `filtro` (all, web, app, rest) |
| `formulario` | formulario enviado | — |
| `champi_chat` | se abre el chat de Champi | — |
| `champi_pregunta` | pregunta a Champi | `respuesta`: guardada, ia o sin_ia |

Los enlaces de redes llevan UTM (ver `docs/redes/guia-de-marca.md`).

### Origen de cada contacto del formulario

Al llegar, `js/main.js` guarda en `sessionStorage['lumen-origen']` (solo mientras dura la pestaña) el `utm_source`, el
`utm_campaign` y, si vino desde otra web, solo su dominio (p. ej. `google.com`). Se guarda la primera visita de la sesión;
cambiar de idioma no la pisa. El formulario lo envía con el mensaje y `api/contact.js` lo añade al correo como
**«Vino de: tiktok · s1-farol»** (o «web google.com», o «directo o sin datos»). No es un dato personal ni se ve en la página:
el servidor solo acepta valores cortos con letras, números, punto y guion, y descarta lo demás. El correo de respaldo
(cuando falla el envío) no lo incluye.

### Google Analytics 4 (con consentimiento)

`js/consent.js` (en las 4 páginas) muestra el aviso de cookies y solo carga GA4 (`G-WMW51G27H2`) si la persona pulsa «Aceptar»:
Consent Mode v2 con todo en `denied` por defecto, y al aceptar solo se concede `analytics_storage` (la publicidad queda siempre denegada).
La elección se guarda en `localStorage['lumen-consent']` (`granted`/`denied`); «Cookies: cambiar preferencia», en el pie, reabre el aviso
y, si se retira el permiso, se borran `_ga` y `_ga_*`. `js/main.js` manda los eventos en los mismos puntos que Vercel con `ga()`:
`contact_whatsapp`, `calculator_use` (`tipo`), `generate_lead`, `champi_open` y `tpv_open`.
Los dominios de Google que permite la CSP están en `tools/seguridad.py`. Los eventos personalizados pueden necesitar el plan Pro de Vercel; las visitas funcionan en el plan gratuito.

### Estilo «Vitrina de cristal» (dic 2026)

Papel claro como base (`css/styles.css`, variables en `:root`); el modo oscuro solo cambia esas variables bajo `html[data-theme="dark"]`.
El botón 🌙/☀️ de la barra cambia el modo al instante y la elección se recuerda en el navegador (`localStorage['lumen-theme']`).
- Fondo de vidrio esmerilado: unas manchas grises muy suaves y fijas (`body::before`, solo grises, nunca se mueven).
- Tarjetas de cristal (radio 22px, superficie clara semitransparente, borde fino claro y sombra suave). El desenfoque (`backdrop-filter`)
  solo está en la barra de arriba y en el menú de abajo; si el navegador no lo soporta (`@supports`), usan un fondo sólido.
- Barra flotante: el farol a la izquierda, en el centro el nombre de la sección en la que estás (cada `<section>` lo lleva en
  `data-bar-title`; cambia con una transición corta, instantánea con movimiento reducido) y a la derecha modo, idioma y «Pedir cotización».
- Menú en píldora abajo al centro (`.dock`): Inicio, Trabajos, Restaurantes y Pedir cotización. La sección en pantalla se marca en
  dorado con `aria-current` (si la sección lleva `data-nav`). En celular ocupa el ancho de abajo, Champi y WhatsApp suben encima y
  el `body` deja sitio abajo para que no tape nada. El aviso de cookies los sube a todos (`--consent-h`).
- Fotos de proyectos en blanco y negro (`.tone`): toman color al pasar el mouse o al enfocar; en celular, cuando la tarjeta está en pantalla.
- Trabajos: directorio de tarjetas (`.proj`) con inicial, nombre, tipo, 2–3 datos que ya estaban en la web y la opinión del cliente
  palabra por palabra. Los filtros (Todos, Webs y landings, Apps y plataformas, Restaurantes) solo aparecen con JavaScript.
- Colores: papel `#ebeae6`, tinta `#0a090d`, secundario `#4a463f`. El dorado `#e8b64c` solo rellena el botón principal, la sección
  activa del menú y marcadores pequeños (nunca es texto sobre claro); el verde, solo WhatsApp.
- Letras servidas desde la web (`assets/fonts/`, licencia OFL): Manrope variable (pesos 400–700, latín) con `preload` y `font-display: optional`
  más un respaldo con sus medidas, para que el título no salte; Cinzel solo en el logotipo, recortada a las letras de «Lumen Studio».
- Movimiento mínimo: solo la llama del farol del logo, el cambio de título de la barra, la entrada suave de cada sección y el hover/foco.
  Nada se mueve solo en el fondo. `prefers-reduced-motion` lo apaga todo.
- Las preguntas de Champi (`champi-faq.json`) se descargan solo al abrir el chat.
- Portada: tres capturas reales en tarjetas superpuestas (`.stack`: la web de Vitrales Perafán, el kiosco de California y Archivum en el celular).
  Para cambiar una, cambia `src`, `srcset` y `alt` de su `.stack-card` en `index.html`; cada marco recorta la imagen a su proporción.
- Orden de la portada: Portada → Trabajos → Qué hacemos → Para restaurantes (versión corta con la demo) → Cómo trabajamos → Quiénes somos → Pedir cotización.
- Anclas antiguas que usan los enlaces de redes: `#tpv` (la demo), `#proyectos` (trabajos), `#presupuesto` y `#contacto` (cotiza) siguen funcionando.
- Al cambiar `css/styles.css` o `js/main.js`, sube su `?v=` en los HTML para que los navegadores no usen la copia vieja.

### Seguridad

- `vercel.json` (lo genera `tools/seguridad.py`, que corre solo al final de `tools/build_en.py`): cabeceras de seguridad y una
  política de contenido que solo deja ejecutar scripts propios; los scripts escritos dentro del HTML se autorizan por su huella.
  Si cambias uno de esos scripts, vuelve a correr `python3 tools/build_en.py` o la página lo bloqueará.
- `api/contact.js` y `api/champi.mjs` solo aceptan peticiones desde la web (producción, lumenestudio.tech, vistas previas y local)
  y limitan los envíos por IP (formulario: 5/hora y 15/día; Champi: 12/hora y 30/día). Dominios extra: `ALLOWED_ORIGINS`
  o `CHAMPI_ALLOWED_ORIGINS`, separados por comas.
- Champi responde con un máximo de 300 tokens; el tope real de gasto es el límite mensual de la consola de Anthropic.

## Pendiente

- La calculadora no muestra precios (dic 2026): el cliente marca qué necesita, ve el plazo y pide cotización. Opciones y semanas en `js/main.js` (objeto `CALC`).

- Páginas legales: añadir el NIT (y la matrícula de la Cámara de Comercio) cuando Lumen esté constituida.
- Opiniones de clientes: borradores para aprobar en `docs/testimonios-borrador.md`.
