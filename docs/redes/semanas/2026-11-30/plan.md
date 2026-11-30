# Semana 4 · 30 de noviembre – 6 de diciembre · Lo que de verdad hace la web

**Foco:** el resultado se ve en el segundo 0 y todo sale de algo real que se puede ir a tocar: una línea de código de la web, la factura de Archivum, el kiosco en dos idiomas y a Champi colgando de la cabeza.
**Estado:** aprobado por el dueño el lunes 30 de nov. Plan nuevo del lunes 30 (2:45 p. m.), reemplaza al del 18 de nov. (nunca se produjo ni se programó). Metricool no tiene nada programado del 30 de nov. al 6 de dic. (revisado hoy, solo lectura).

**Lunes 30:** sin pieza. A las 6:00 p. m. no llega a producirse un video con capturas reales; no se fuerza. La semana arranca el martes 1.

## Base (informe de hoy)
- Medias de los 7 videos de las semanas 2 y 3: 12,6 de alcance en Instagram y 189 vistas en TikTok.
- Código en pantalla es lo que más alcanza, pero se van a los ~3 s: el resultado va en el segundo 0.
- Demo del TPV: `s2-cocina` 448 vistas en TikTok.
- Champi solo en sketch: 3 seguidas por debajo de la media. Se cambia: Champi sale dentro de la web real, con cursor y pantalla.
- Carruseles: 6 de 6 con alcance 2. Pasan a reel de pantalla real; el carrusel queda solo para LinkedIn.

## Reglas de variedad
- TPV: 1 pieza (máximo 2). Proyectos distintos: Archivum y Amieva (o Althaya si no hay permiso; ver riesgo en la tabla). Código en pantalla: 1 pieza. Champi: 1 pieza protagonista.
- Nada repite tema, gancho ni efecto de las semanas 1–3 (ni el farol, ni el modo claro, ni el kebab/cocina, ni la calculadora, ni el origen de Champi en Fendaria).
- Antes y después: ninguna (necesita permiso por escrito).
- Lumen Travels no se usa (prototipo «Pronto», bloqueado en robots.txt).

## Tabla de piezas

| id | Red | Formato | Pilar | Gancho: texto en pantalla del segundo 0 | Llamada a la acción | Día | Cómo se produce y con qué |
| --- | --- | --- | --- | --- | --- | --- | --- |
| s4-codigo-reveal | TikTok + Reels (+ LinkedIn a mano) | Video de código 18 s | Código en pantalla | Se ve la lista «Qué hacemos» entrando línea por línea y arriba, grande: **«75 milisegundos entre línea y línea.»** | «Pruébalo en nuestra web» (inicio: haz scroll) | mar 1 | `lumen-video` (HyperFrames). Playwright graba www.lumenestudio.tech haciendo scroll a `#servicios` / «Qué hacemos» (los `data-reveal`); abajo el editor con `js/main.js`, sección «3. entradas e inclinación»: la línea `el.style.setProperty('--d', Math.min(n, 6) * 75 + 'ms');` resaltada; luego `rootMargin: '0px 0px -8% 0px'`. 75 ms a velocidad normal casi no se nota: mostrar la entrada una vez normal y otra a cámara lenta (0,25×, rotulada «a cámara lenta»). Segunda mitad opcional: la misma lista con `--d` en 0 rotulada «sin retraso» (editado en vivo en Playwright, se dice en el rótulo). Texto: «la primera línea espera 75 ms; la sexta, 450» (así sale en «Qué hacemos»: el título cuenta como 0 y el retraso máximo es `Math.min(n, 6) * 75`). Cierra con «Pruébalo en nuestra web». Código tal cual, sin `api/`. Guion: `lumen-guionista`. |
| s4-archivum-factura | TikTok + Reels (+ carrusel solo en LinkedIn) | Reel 16 s, pantalla real navegando | Casos | Captura `archivum-verifactu` a pantalla completa, con zoom al QR, y: **«Una factura con huella encadenada y QR de la AEAT.»** (la web no dice «cada factura»; se rotula solo lo que se ve) | #proyectos (Archivum) | mié 2 | `lumen-video`. Playwright en www.lumenestudio.tech: scroll a `#proyectos`, clic en las miniaturas de Archivum (portada, panel, factura con huella y QR, planes, celular) y zoom GSAP a cada pantalla; usar las capturas de `assets/img/archivum-*.webp`. Texto solo de la web: «Facturar y archivar, preparado para Veri*Factu», «huella encadenada», «planes desde 0 €», «Producto propio». LinkedIn: `lumen-disenador`, carrusel de 6 láminas con las mismas capturas (solo LinkedIn). Antes, confirmar con el dueño que `archivum-panel` y `archivum-verifactu` no muestran datos de personas. |
| s4-tpv-idioma | TikTok + Reels | Video 15 s, bilingüe ES/EN | Demos que se tocan (TPV) | Pantalla del kiosco «Elige tu idioma · Choose your language» y un dedo (cursor) tocando **EN**; rótulo: **«Toca para pedir · Tap to order.»** (el texto real del salvapantallas, un segundo antes) y el kiosco pasa a inglés | #tpv | jue 3 | `lumen-video`. Playwright graba `demos/tpv/` (o el TPV embebido en `#tpv`, botón «Encender el TPV»): el orden real es salvapantallas «Toca para pedir · Tap to order» → «Elige tu idioma / Choose your language» (botones ESPAÑOL / ENGLISH; el idioma se guarda en `localStorage`, así que grabar cada versión en un contexto de Playwright limpio) → pedido → comanda enviada con el número `#A-118` (sale en el primer pedido de una sesión limpia: el demo suma 100 + pedidos + 18) y el aviso «¿Te avisamos por WhatsApp cuando esté listo?». El cambio de idioma se enseña al principio, no en la pantalla final: montar lado a lado la comanda en ES y en EN. Ojo: el carrusel `s2-california` ya decía «en dos idiomas»; aquí lo nuevo es verlo cambiar. Pantallas nunca usadas: `tpv-salvapantallas` y `tpv-pago`. Subtítulos en español y en inglés (copy EN con `lumen-guionista`; sin traducir palabra por palabra). Sin repetir lo del pedido de kebab ni la pantalla de cocina. |
| s4-champi-agarrar | TikTok + Reels | Video 14 s, grabación real de la web | Champi | Champi colgando de la cabeza, balanceándose bajo el cursor y rótulo: **«Agarra a Champi por la cabeza.»** | Inicio: búscalo y agárralo | vie 4 | `lumen-video`. Playwright con el mouse arrastrando a Champi en www.lumenestudio.tech (sprites reales `idle`, `walk`; nunca otro dibujo). Se suelta tres veces y se ven sus frases reales al caer (salen al azar con `Math.random()`: en la grabación se fija la semilla o se repite hasta que salgan tres distintas): «¡Uf, qué vértigo!», «Avisa antes de volar, ¿eh?», «Me gustan las alturas… desde abajo.». Rótulo final: «Dice una de 4 frases distintas.» (son 4 en `DROPS`). Efecto de balanceo con el cursor visible, sin sketch ni voz. |
| s4-amieva-bilingue | TikTok + Reels | Reel 15 s, pantalla real navegando | Casos | Portada de la web de Amieva y **«Una web, dos idiomas, para el suroeste de Florida.»** | #proyectos (Amieva) | sáb 5 | `lumen-video`. Playwright en www.lumenestudio.tech `#proyectos` (miniaturas `amieva-*.webp`: portada, galería de trabajos, formulario de presupuesto, celular) y, solo con permiso, scroll real en amievacleaning.com. **Depende del permiso del dueño para nombrarlo.** Si no llega el viernes 4: se cambia por `s4-althaya-opinion` (reel con captura de Althaya y la opinión de Laura Mora tal cual: «La web transmite exactamente lo que es Althaya: calma y cuidado. Y reservar desde el móvil es facilísimo, en inglés o en español.»), y se avisa que Althaya salió en Google la semana pasada (es un repaso, no algo nuevo: mejor mover Amieva al lunes 7 que repetir proyecto). |
| s4-google | Perfil de Google | Publicación con foto | Casos | Captura del panel de Archivum (`archivum-panel.webp`) | #proyectos | jue 3 | `lumen-disenador`: foto 4:3 con la captura real; texto corto, a mano en el Perfil. Misma condición de datos personales que Archivum. |

Mezcla: Champi 1 (20 %), código 1 (20 %), casos 2 (40 %), TPV/demo 1 (20 %). Total 5 piezas de IG+TikTok y 1 de Google. Ningún carrusel en Instagram.

## Qué repetimos y qué cambiamos
1. **Repetimos** código en pantalla (la regla pide 3 publicaciones para decidir; con esta va la tercera) y la demo del TPV, pero con otra pantalla y otro ángulo (idioma, no pedido).
2. **Cambiamos** a Champi: ya no es un sketch suelto sino una interacción real de la web (agarrarlo) con la pantalla visible. Y los carruseles pasan a reel de pantalla real; el carrusel queda solo en LinkedIn.
3. **Cambiamos el gancho**: en los 5 videos el resultado está en el segundo 0 y el rótulo lleva un dato verificable (75 ms, QR de la AEAT, «Tap to order», 4 frases). Y por fin se mide: enlace de bio con `bio-s4` y Vercel Analytics.

## Lo que necesito de ti
- **Permiso para nombrar y mostrar Amieva Cleaning Service** (amievacleaning.com) y si tiene Instagram para etiquetarla. Sin permiso el sábado va Althaya (ver tabla).
- **Archivum:** confirma que `archivum-panel.webp` y `archivum-verifactu.webp` no muestran datos de personas reales, y que podemos decir «producto propio» y «planes desde 0 €» (así está en la web).
- **Vercel Analytics:** el proyecto `lumen` sigue respondiendo «Web Analytics not found»: actívalo (Analytics → Enable) o pásame una captura del panel. Sin eso, por tercera semana no sabemos qué pieza trae visitas.
- **Enlace de bio con UTM** (hoy): Instagram `https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=bio-s4` y TikTok `https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=bio-s4`.
- **Estadísticas que Metricool no trae:** TikTok Studio (tiempo medio visto, % completo, visitas al perfil) e Instagram (retención y toques al enlace de la bio), y si hubo conversaciones de proyecto en las semanas 2–3.
- **Canción de cada Reel:** elegirla en Metricool (desde las sesiones no se puede) y, en TikTok, a mano.
- **Alcance:** compartir cada pieza en WhatsApp y en tus historias el día que sale.
- Pregunta: **Lumen Travels** está marcado «Pronto» y bloqueado en robots.txt. ¿Quieres adelantarlo para mostrarlo? Mientras no digas que sí, no sale.
- Opcional: acceso o captura de GA4 y Search Console (no hay conexión desde aquí).
- Todo va con pantallas reales y Champi: sin voz ni cara, sin fotos de stock ni imágenes generadas con IA.

## Programación para Metricool
Hora de Bogotá, todas a las 18:00 (según Metricool, en Instagram es la mejor hora de la tarde-noche: 4.206–5.078 de valor entre lunes y jueves; confirmado hoy). Los archivos se crean tras la aprobación; las rutas son las previstas. Nada se ha programado.

| Pieza | Red | Día y hora | Archivo | Descripción lista para pegar | Música |
| --- | --- | --- | --- | --- | --- |
| s4-codigo-reveal | Instagram (Reel) + TikTok (+ LinkedIn a mano) | mar 1, 6:00 p. m. | `video/s4-codigo-reveal/s4-codigo-reveal.mp4` | Cada línea de «Qué hacemos» espera 75 milisegundos más que la anterior. Así se programa 👇 Pruébalo en nuestra web: haz scroll y míralo. / 🌐 www.lumenestudio.tech (link en la bio) / #LumenStudio #DesarrolloWeb #JavaScript #Bogotá | Principal: Dark Red – Steve Lacy · Reserva: Bad Habit – Steve Lacy · TikTok: manual en la app |
| s4-archivum-factura | Instagram (Reel) + TikTok (+ carrusel a LinkedIn a mano) | mié 2, 6:00 p. m. | `video/s4-archivum-factura/s4-archivum-factura.mp4` (LinkedIn: `carrusel/s4-archivum/01.png` a `06.png`) | Archivum: facturas con huella encadenada y QR de la AEAT, preparado para Veri*Factu. Un producto propio de Lumen Studio, con planes desde 0 €. / 🌐 www.lumenestudio.tech/#proyectos (link en la bio) / #LumenStudio #DesarrolloWeb #Emprendedores #Bogotá | Principal: Art Deco – Lana Del Rey · Reserva: White Mustang – Lana Del Rey · TikTok: manual |
| s4-tpv-idioma | Instagram (Reel) + TikTok | jue 3, 6:00 p. m. | `video/s4-tpv-idioma/s4-tpv-idioma.mp4` | Toca para pedir · Tap to order. El kiosco de nuestro TPV cambia de español a inglés con un toque. Pruébalo en la web. / Tap EN and the whole kiosk switches language. Try it on our site. / 🌐 www.lumenestudio.tech/#tpv / #LumenStudio #TPV #Restaurantes #Colombia | Principal: Note to Self – Maria the Scientist · Reserva: Say Yes to Heaven – Lana Del Rey · TikTok: manual |
| s4-google | Perfil de Google (a mano) | jue 3 | `assets/img/archivum-panel.webp` | Hicimos Archivum: facturación preparada para Veri*Factu, con web y apps. Diseñamos y programamos software a medida. Botón «Más información» con el enlace de abajo. | no aplica |
| s4-champi-agarrar | Instagram (Reel) + TikTok | vie 4, 6:00 p. m. | `video/s4-champi-agarrar/s4-champi-agarrar.mp4` | Agárralo por la cabeza y mira lo que dice 🍄 Champi vive en nuestra web y cada vez suelta una frase distinta. Búscalo. / 🌐 www.lumenestudio.tech (link en la bio) / #LumenStudio #EncendemosTusIdeas #DiseñoWeb #Bogotá | Principal: Bad Habit – Steve Lacy · Reserva: Dark Red – Steve Lacy · TikTok: manual |
| s4-amieva-bilingue | Instagram (Reel) + TikTok | sáb 5, 6:00 p. m. | `video/s4-amieva-bilingue/s4-amieva-bilingue.mp4` (solo con permiso; si no, `s4-althaya-opinion`) | Amieva Cleaning Service: una landing bilingüe de limpieza y construcción en el suroeste de Florida. ¿Tu negocio en dos idiomas? / 🌐 www.lumenestudio.tech/#proyectos (link en la bio) / #LumenStudio #DiseñoWeb #Emprendedores #Bogotá | Principal: White Mustang – Lana Del Rey · Reserva: Art Deco – Lana Del Rey · TikTok: manual |

Las canciones son sugerencias: se confirman en el buscador de audio de Metricool (cuentas de empresa) y, si no está, se usa la de reserva.

Enlaces UTM (`https://www.lumenestudio.tech/?utm_source=<red>&utm_medium=social&utm_campaign=<id>` + sección):
- s4-codigo-reveal: IG `…utm_source=instagram&utm_medium=social&utm_campaign=s4-codigo-reveal` · TikTok `…utm_source=tiktok&utm_medium=social&utm_campaign=s4-codigo-reveal` · LinkedIn `…utm_source=linkedin&utm_medium=social&utm_campaign=s4-codigo-reveal`
- s4-archivum-factura: IG `…utm_source=instagram&…utm_campaign=s4-archivum-factura#proyectos` · TikTok `…utm_source=tiktok&…utm_campaign=s4-archivum-factura#proyectos` · LinkedIn `…utm_source=linkedin&…utm_campaign=s4-archivum-factura#proyectos`
- s4-tpv-idioma: IG `…utm_source=instagram&…utm_campaign=s4-tpv-idioma#tpv` · TikTok `…utm_source=tiktok&…utm_campaign=s4-tpv-idioma#tpv`
- s4-google: `https://www.lumenestudio.tech/?utm_source=google&utm_medium=social&utm_campaign=s4-google#proyectos`
- s4-champi-agarrar: IG `…utm_source=instagram&…utm_campaign=s4-champi-agarrar` · TikTok `…utm_source=tiktok&…utm_campaign=s4-champi-agarrar`
- s4-amieva-bilingue (o s4-althaya-opinion): IG `…utm_source=instagram&…utm_campaign=s4-amieva-bilingue#proyectos` · TikTok `…utm_source=tiktok&…utm_campaign=s4-amieva-bilingue#proyectos`

(Todos los enlaces completos empiezan por `https://www.lumenestudio.tech/?` y añaden `utm_medium=social`.)

## Promoción
Ninguna pieza nueva. `s3-codigo-modo-claro` (alcance 54 en IG, 4 veces la media) sigue siendo candidata a 10 USD, pero conviene esperar a que Vercel Analytics funcione para saber si trae visitas. Decide el dueño; el viernes 4 de dic. se vuelve a mirar con los datos de `s4-codigo-reveal`.

## Banco para la semana 5 (no se usa ahora)
Código de los héroes de Fendaria (7 héroes × 4 animaciones = 28 sprites, `js/main.js` sección 6): se guarda porque Fendaria salió en `s3-fendaria`. Champi con traje y la opinión de Herney Perafán, también guardados.

**Resumen para WhatsApp:** Semana 4, plan nuevo: 5 videos de pantalla real (el código de cómo entran las listas al hacer scroll, la factura con QR de Archivum, el kiosco del TPV en español e inglés, Champi colgando del cursor y la web bilingüe de Amieva) más una publicación de Google. Arrancamos el martes; hoy no sale nada.
Necesito: permiso para nombrar a Amieva, confirmar que las capturas de Archivum no tienen datos de personas y activar Vercel Analytics, además de poner el enlace de bio con UTM.
