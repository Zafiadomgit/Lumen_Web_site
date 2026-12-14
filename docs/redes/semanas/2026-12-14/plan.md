# Semana 6 · 14–20 de diciembre · Antes de que acabe el año

**Foco:** mostrar que una web propia, el kiosco del TPV y el código que hay detrás ayudan a un negocio a cerrar el año con todo listo, y llevar a la gente a «Pedir cotización» o a hablar con Champi.
**Estado:** borrador para tu aprobación. Es la semana antes de Navidad: no hay promociones ni precios (la web ya no muestra precios y la guía pide mandar a la cotización); el tema de fin de año va solo como «déjalo listo antes de enero».

Notas de base:
- **No hubo plan de la semana del 7 de diciembre.** El informe más reciente (`informe.md` del 30 de nov., en la rama `origin/redes/informe-2026-11-30`) llega solo hasta el 29 de nov. y no trae ningún dato de diciembre ni de la web (Vercel Analytics sigue sin responder). Este plan se apoya en ese informe y en lo que ya está hecho.
- **Instagram ya tiene sus tres carruseles de esta semana**, hechos en el PR #31 (rama `origin/claude/instagram-15-28-dic`, archivo `publicaciones.md`): `web-propia`, `kiosco` y `antes-de-enero`. Se incorporan tal cual (mismo día, mismos textos y mismo UTM). Sus ids son los de su `utm_campaign`. Las láminas viven en la rama del PR hasta que se fusione.
- Las piezas nuevas llevan el prefijo `s6-` (la semana del 30 de nov. fue la 4 y la del 7 de dic. la 5, sin plan).

## Reglas de variedad
- **TPV: 1 pieza** (el carrusel `kiosco`; máximo 2). El video `s6-cotiza` es la cotización de la web, no el TPV.
- **Proyectos distintos: 2** (California en `kiosco`, Archivum en `s6-archivum` y `s6-google`). Ninguno salió en las semanas con piezas publicadas (Archivum y California estaban en el plan de la semana 4, pero según el informe no se programó ni produjo nada). Vitrales Perafán ya está en el PR para el lunes 21: no se usa esta semana.
- **Código en pantalla: 1 pieza** (`s6-codigo-reveal`), con código real de `js/main.js` y `css/styles.css`.
- **Antes y después: 0**, porque necesita permiso por escrito de un negocio.
- Mezcla de las 8 piezas distintas: Champi 3 (`web-propia`, `antes-de-enero`, `s6-champi-chat`), demos que se tocan 2 (`kiosco`, `s6-cotiza`), casos 2 (`s6-archivum`, `s6-google`), código 1.
- Todo con Champi y pantallas: sin voz ni cara de personas.

## Tabla de piezas

| id | Red | Formato | Pilar | Gancho (2 primeros segundos) | Llamada a la acción | Día |
| --- | --- | --- | --- | --- | --- | --- |
| web-propia | Instagram (+ LinkedIn a mano) | Carrusel 5 láminas (ya hecho) | Champi (consejo) | «Buenas reseñas. ¿Y tu web?» | link en la bio: propuesta a medida | mar 15 |
| s6-codigo-reveal | Instagram (Reel) + TikTok (+ LinkedIn a mano) | Video de código 18 s | Código en pantalla | Se ve una sección de nuestra web entrar a la pantalla al hacer scroll (el resultado, en el segundo 0) y después aparece el código | inicio (hacer scroll) | mié 16 |
| kiosco | Instagram (+ LinkedIn a mano) | Carrusel 6 láminas (ya hecho) | Demos que se tocan (caso California) | «¿Comandas en papel? Hay otra forma.» | link en la bio: probar la demo | jue 17 |
| s6-cotiza | TikTok | Video 15 s | Demos que se tocan | El mensaje de WhatsApp se escribe solo mientras se marca lo que necesitas | #presupuesto | jue 17 |
| s6-champi-chat | TikTok | Video 15 s | Champi | Abre con la respuesta real de Champi en pantalla: «Una landing está en unas 2 semanas, una web corporativa en 4, una tienda en 6 y una app en 8 a 10.» y después, la pregunta que la provocó | #contacto (Champi) | vie 18 |
| s6-google | Perfil de Google | Publicación con foto | Casos | Captura de la web de Archivum | #proyectos | vie 18 |
| antes-de-enero | Instagram | Carrusel 5 láminas (ya hecho) | Champi (consejo) | «3 cosas para tu negocio. Champi ya hizo la lista.» | link en la bio: escribirnos | sáb 19 |
| s6-archivum | Instagram (Reel) + TikTok | Video 15 s: la web de Archivum navegando | Casos | «Facturación con Veri*Factu» (pantalla del producto en el segundo 0) | #proyectos (Archivum) | dom 20 |

Conteo por red: **Instagram 5** (3 carruseles + 2 reels: `web-propia`, `s6-codigo-reveal`, `kiosco`, `antes-de-enero`, `s6-archivum`) · **TikTok 4** (`s6-codigo-reveal`, `s6-cotiza`, `s6-champi-chat`, `s6-archivum`) · **LinkedIn 3, a mano** (`web-propia`, `s6-codigo-reveal`, `kiosco`) · **Perfil de Google 1** (`s6-google`).
Por qué `s6-cotiza` y `s6-champi-chat` van solo a TikTok: Instagram ya tiene sus 5 piezas con los carruseles del PR; si funcionan, se pueden pasar a Reel más adelante. No hay pieza el lunes 14: hoy no hay nada producido y los videos necesitan guion y producción.

Enlaces UTM, uno por pieza y red: `https://www.lumenestudio.tech/?utm_source=<red>&utm_medium=social&utm_campaign=<id>` y la sección al final (en los carruseles del PR, sin sección, como ya están).

## Qué repetimos y qué cambiamos (según el informe del analista)
1. **Repetimos el código en pantalla, pero con el resultado primero.** Fue lo que más alcance tuvo (`s3-codigo-modo-claro`: 54 en Instagram, 4 veces la media de 12,6; `s3-codigo-farol`: 321 vistas en TikTok), pero la gente se iba a los 3 s (2,7 y 3,0 s de tiempo medio). Por eso `s6-codigo-reveal` abre con la sección entrando y explica después. El farol y el modo claro ya no están igual en la web nueva (no están en `js/main.js`), así que esta semana se usa lo que sí existe: las entradas al hacer scroll (`[data-reveal]`).
2. **Cambiamos el Champi solo.** Tres publicaciones seguidas por debajo de la media en las dos redes: `s6-champi-chat` ya no es un sketch, sino la respuesta real del chat de la web en pantalla desde el segundo 0, y va solo a TikTok. `s4-champi-paseo` se abandona (Champi ya no pasea por la web: ahora está quieto abajo a la izquierda y se abre con un toque).
3. **Los carruseles: se mantienen los tres ya hechos, pero con menos peso.** El informe pide pasar los carruseles a reel (6 de 6 con alcance 2). Aquí hay tres ya terminados en el PR #31, así que salen, y se compensan con 2 reels en Instagram (código y Archivum). Cada uno lleva su propio UTM para medir qué trae visitas. Si vuelven a quedar en 2 de alcance, la semana que viene se pasan a reel.

## Lo que necesito de ti
- **Confirmar si los carruseles del PR #31 ya están programados en Metricool.** La descripción del PR dice que Metricool ya los programó, pero el archivo `publicaciones.md` dice «Nada está publicado ni programado». Hay que mirar Metricool antes de programar para no duplicar `web-propia` (mar 15), `kiosco` (jue 17) y `antes-de-enero` (sáb 19). Además, Metricool necesita las láminas publicadas: el PR #31 tiene que estar fusionado en la rama principal.
- **Enlace de la bio, un día a la vez.** Los carruseles dicen «link en la bio» y en Instagram solo cabe un enlace: hay que cambiarlo cada día por el de la pieza (tabla «Enlaces de la bio» abajo). En TikTok, igual con los videos que lo pidan.
- **Archivum:** confirma que las capturas `archivum-verifactu.webp` y `archivum-panel.webp` no muestran datos de personas. Archivum es producto propio del estudio, así que no hace falta permiso de un cliente. Solo se dice lo que dice la web: programa de facturación y archivo para pequeñas empresas e independientes, preparado para Veri*Factu (archivum.es).
- **Medición:** sin datos de la web desde hace tres semanas. Activar Vercel Analytics en el proyecto `lumen` (hoy responde «Web Analytics not found») o pasarme una captura del panel con la tabla UTM Campaign y los eventos (`whatsapp`, `calculadora`, `tpv_demo`, `formulario`, `champi_chat`, `champi_pregunta`). Y las capturas de TikTok Studio e Instagram (tiempo visto y retención) que Metricool no trae. Sin esto, el próximo informe vuelve a salir sin saber qué pieza trajo visitas.
- **Informe nuevo:** el último llega hasta el 29 de nov. y no hay nada de diciembre. Si quieres que las decisiones de la semana que viene usen datos de diciembre, hay que correr el informe del viernes 18.
- **Fin de año:** no tengo el horario del estudio en las fiestas ni hasta qué día reciben proyectos antes de enero. Si quieres avisarlo en redes, dímelo; por ahora no se menciona ninguna fecha de cierre ni de entrega.
- **Revisar la demo del TPV:** el carrusel `kiosco` dice «Pruébalo desde tu celular, link en la bio». Conviene comprobar que «Probar la demo» (sección «Para restaurantes») funciona bien en celular tras los cambios de la web.
- **LinkedIn y Perfil de Google** se publican a mano (no están en Metricool).
- Alcance: compartir cada pieza en WhatsApp y en tus historias el día que sale.

## Programación

### Para Metricool
Hora de Bogotá, sugerida: videos a las 19:00 y carruseles a las 20:00 (el informe no muestra mejores horas; en noviembre todo salió a las 18:00 y no hay datos de horario para compararlo). **No se ha programado nada desde esta sesión.** Los archivos de los videos se crean después de aprobar el plan y los guiones; las rutas son las previstas.

| Pieza | Red | Día y hora | Archivo | Descripción lista para pegar | Música |
| --- | --- | --- | --- | --- | --- |
| web-propia | Instagram (carrusel) | mar 15, 8:00 p. m. | `docs/redes/semanas/2026-12-14/carrusel/1-web-propia/01.png` a `05.png` | bloque 1 | no aplica |
| s6-codigo-reveal | Instagram (Reel) + TikTok (+ LinkedIn a mano) | mié 16, 7:00 p. m. | `docs/redes/semanas/2026-12-14/video/s6-codigo-reveal/s6-codigo-reveal.mp4` (por producir) | bloque 2 | IG principal: Dark Red – Steve Lacy · reserva: Art Deco – Lana Del Rey · TikTok: canción a mano |
| kiosco | Instagram (carrusel) (+ LinkedIn a mano) | jue 17, 8:00 p. m. | `docs/redes/semanas/2026-12-14/carrusel/2-kiosco/01.png` a `06.png` | bloque 3 | no aplica |
| s6-cotiza | TikTok | jue 17, 7:00 p. m. | `docs/redes/semanas/2026-12-14/video/s6-cotiza/s6-cotiza.mp4` (por producir) | bloque 4 | TikTok: canción a mano (por ejemplo Note to Self – Maria the Scientist) |
| s6-champi-chat | TikTok | vie 18, 7:00 p. m. | `docs/redes/semanas/2026-12-14/video/s6-champi-chat/s6-champi-chat.mp4` (por producir) | bloque 5 | TikTok: canción a mano (por ejemplo Bad Habit – Steve Lacy) |
| s6-google | Perfil de Google (a mano) | vie 18 | `assets/img/archivum-portada.webp` | bloque 6 | no aplica |
| antes-de-enero | Instagram (carrusel) | sáb 19, 8:00 p. m. | `docs/redes/semanas/2026-12-14/carrusel/3-antes-de-enero/01.png` a `05.png` | bloque 7 | no aplica |
| s6-archivum | Instagram (Reel) + TikTok | dom 20, 7:00 p. m. | `docs/redes/semanas/2026-12-14/video/s6-archivum/s6-archivum.mp4` (por producir) | bloque 8 | IG principal: Art Deco – Lana Del Rey · reserva: White Mustang – Lana Del Rey · TikTok: canción a mano |

Música: las canciones son sugerencias; la persona confirma en el buscador de audio de Metricool que existan y estén disponibles para cuentas de empresa y, si no, usa la de reserva. En TikTok, la música automática solo funciona con fotos y carruseles, no con videos (ver «Música» en la guía de marca): la canción se pone a mano al revisar. Volumen: música 100 si el video no trae efectos de sonido; si los trae, música 30–40 y video 100.

### Enlaces con UTM
- **web-propia:** IG `https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=web-propia` · LinkedIn `https://www.lumenestudio.tech/?utm_source=linkedin&utm_medium=social&utm_campaign=web-propia`
- **s6-codigo-reveal:** IG `https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=s6-codigo-reveal` · TikTok `https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s6-codigo-reveal` · LinkedIn `https://www.lumenestudio.tech/?utm_source=linkedin&utm_medium=social&utm_campaign=s6-codigo-reveal`
- **kiosco:** IG `https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=kiosco` · LinkedIn `https://www.lumenestudio.tech/?utm_source=linkedin&utm_medium=social&utm_campaign=kiosco#tpv`
- **s6-cotiza:** TikTok `https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s6-cotiza#presupuesto`
- **s6-champi-chat:** TikTok `https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s6-champi-chat#contacto`
- **s6-google:** `https://www.lumenestudio.tech/?utm_source=google&utm_medium=social&utm_campaign=s6-google#proyectos`
- **antes-de-enero:** IG `https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=antes-de-enero`
- **s6-archivum:** IG `https://www.lumenestudio.tech/?utm_source=instagram&utm_medium=social&utm_campaign=s6-archivum#proyectos` · TikTok `https://www.lumenestudio.tech/?utm_source=tiktok&utm_medium=social&utm_campaign=s6-archivum#proyectos`

### Enlaces de la bio (Instagram), uno por día
| Desde | Enlace de la bio |
| --- | --- |
| mar 15 | UTM de `web-propia` (Instagram) |
| mié 16 | UTM de `s6-codigo-reveal` (Instagram) |
| jue 17 | UTM de `kiosco` (Instagram) |
| sáb 19 | UTM de `antes-de-enero` (Instagram) |
| dom 20 | UTM de `s6-archivum` (Instagram) |

En TikTok, el enlace de la bio no cambia por día: se usa el UTM de la pieza solo si se necesita medir un video concreto.

### Descripciones para pegar
Los bloques 1, 3 y 7 son los del PR #31, sin cambiar una palabra (la línea «Link para la bio» no se pega en la descripción: es el enlace de arriba). Los demás son borrador del estratega; el redactor los puede pulir.

**1 · web-propia (Instagram)**
```
¿Tu restaurante tiene buenas reseñas pero no tiene web? Instagram y Google ayudan, pero no son tuyos.
Cuéntanos tu idea y te enviamos una propuesta a medida: link en la bio.
#LumenStudio #DiseñoWeb #Restaurantes #Bogotá
```
LinkedIn (a mano): el mismo texto cambiando «link en la bio» por el enlace UTM de LinkedIn.

**2 · s6-codigo-reveal.** TikTok título: «Así aparecen las secciones al hacer scroll»
```
Así aparece cada sección de nuestra web cuando haces scroll. Y este es el código que lo hace 👇
🌐 www.lumenestudio.tech
#LumenStudio #DesarrolloWeb #JavaScript #Bogotá
```
(El código se copia de `js/main.js`, sección 4, y de `css/styles.css`, «entradas suaves por sección». Nada de `api/`.)

**3 · kiosco (Instagram)**
```
Así funciona el kiosco que hicimos para California: el cliente pide solo y la comanda llega directo a cocina.
Pruébalo desde tu celular, link en la bio.
#LumenStudio #TPV #Restaurantes #Bogotá
```
LinkedIn (a mano): el mismo texto cambiando «link en la bio» por el enlace UTM de LinkedIn.

**4 · s6-cotiza.** TikTok título: «Marca lo que necesitas y el mensaje se escribe solo»
```
Marcas qué necesitas, el tamaño y los extras, y el mensaje para nosotros se escribe solo. Pruébalo en «Pedir cotización» 👇
🌐 www.lumenestudio.tech
#LumenStudio #DiseñoWeb #Emprendedores #Colombia
```

**5 · s6-champi-chat.** TikTok título: «Le pregunté a Champi cuánto tarda una web 🍄»
```
Le pregunté a Champi cuánto tarda una web 🍄 Esto respondió. La fecha exacta te la damos por escrito antes de empezar. Pregúntale lo que quieras, abajo a la izquierda en nuestra web.
🌐 www.lumenestudio.tech
#LumenStudio #EncendemosTusIdeas #Emprendedores #Colombia
```
(La respuesta en pantalla es el texto real del chat de la web, `plazo_general` en `assets/data/champi-faq.json`, completo, incluida la frase «La fecha te la damos por escrito antes de empezar.»)

**6 · s6-google (Perfil de Google)**
```
Archivum: programa de facturación y archivo para pequeñas empresas e independientes, preparado para Veri*Factu. Lo diseñamos y programamos nosotros. Míralo en nuestra web.
```
Botón «Más información» → enlace UTM de `s6-google`. Foto: `archivum-portada.webp`.

**7 · antes-de-enero (Instagram)**
```
Tres cosas que vale la pena dejar listas antes de enero.
¿Te falta alguna? Escríbenos y te ayudamos.
#LumenStudio #Emprendedores #DiseñoWeb #Bogotá
```

**8 · s6-archivum.** TikTok título: «Archivum: facturación con Veri*Factu»
```
Archivum es nuestro programa de facturación y archivo para pequeñas empresas e independientes, preparado para Veri*Factu. Míralo en archivum.es
🌐 www.lumenestudio.tech
#LumenStudio #DesarrolloWeb #Emprendedores #Colombia
```

## Promoción
Ninguna pieza nueva para promocionar: el informe no tiene datos de diciembre ni de visitas a la web. La única candidata que dejó el analista sigue pendiente: `s3-codigo-modo-claro` (Instagram, 4 veces la media de alcance), con **10 USD**. El analista recomendó esperar a que Vercel Analytics funcione para saber si trae visitas, y eso sigue sin pasar. Lo decides tú; los agentes no pagan nada (máximo 3 piezas al mes, 10–20 USD cada una; en noviembre no se promocionó ninguna).

**Resumen para WhatsApp:** Semana 6, «antes de que acabe el año»: entran los 3 carruseles de Instagram que ya están hechos (web propia el martes, kiosco del TPV el jueves, «antes de enero» el sábado) más 2 videos nuevos en Instagram y 4 en TikTok (código del scroll, cotización que se escribe sola, Champi con la respuesta real del chat y Archivum). Solo 1 pieza del TPV.
Necesito que confirmes si Metricool ya tiene programados los carruseles del PR #31 (para no duplicarlos) y que el PR se fusione antes de programar.
Sigue sin haber datos de la web: activar Vercel Analytics y pasarme las capturas de TikTok e Instagram.
