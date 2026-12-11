/* Lumen Studio — brasas del farol (WebGL, sin librerías)
   Un enjambre de brasas en 3D gira alrededor del farol de la portada: suben, se mecen con el viento,
   se acercan y se alejan de la cámara (las cercanas salen desenfocadas) y reaccionan al puntero y al scroll.
   Lo carga js/vivo.js cuando el navegador está libre y si hay WebGL; de día usa colores de brasa sobre papel.
   API: window.LumenBrasas.start(canvas, opciones) → { burst(), setScroll(p), setPointer(x, y), stop() } */
(function () {
  'use strict';

  var VS = [
    'attribute vec4 aSeed;',
    'uniform float uTime, uScroll, uBurst, uDpr, uAspect, uSize;',
    'uniform vec2 uPointer, uCenter;',
    'varying float vHeat, vFade, vBlur;',
    'const float PI2 = 6.2831853;',
    'void main() {',
    '  float r = mix(0.35, 3.2, pow(aSeed.x, 0.8));',
    '  float speed = (0.10 + 0.25 / r) * (aSeed.w > 0.5 ? 1.0 : -0.7);',
    '  float ang = aSeed.y * PI2 + uTime * speed * (1.0 + uBurst * 2.5);',
    '  float rise = 0.18 + aSeed.w * 0.35 + uBurst * 1.6 + uScroll * 0.9;',
    '  float h = mod(aSeed.z * 7.0 + uTime * rise, 7.0);',
    '  float y = h - 2.6;',
    '  float sway = sin(uTime * (0.6 + aSeed.x) + aSeed.z * 20.0) * 0.18;',
    '  vec3 p = vec3(cos(ang) * r + sway, y, sin(ang) * r * 0.85);',
    '  p *= 1.0 + uBurst * 0.35;',
    // cámara: el puntero gira el mundo y el scroll la acerca un poco
    '  float yaw = uPointer.x * 0.45, pitch = -uPointer.y * 0.25 - 0.12;',
    '  float cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch);',
    '  p = vec3(cy * p.x + sy * p.z, p.y, -sy * p.x + cy * p.z);',
    '  p = vec3(p.x, cp * p.y - sp * p.z, sp * p.y + cp * p.z);',
    '  float z = p.z - (6.0 - uScroll * 1.2);',
    '  float f = 1.0 / tan(0.42);',
    '  vec2 ndc = vec2(p.x * f / uAspect, p.y * f) / -z;',
    '  gl_Position = vec4(ndc + uCenter, 0.0, 1.0);',
    // profundidad de campo: lejos del plano de foco, más grande y más tenue
    '  float focus = abs(-z - 6.0);',
    '  vBlur = clamp(focus / 3.0, 0.0, 1.0);',
    '  float life = h / 7.0;',
    '  vFade = smoothstep(0.0, 0.08, life) * (1.0 - smoothstep(0.65, 1.0, life));',
    '  vHeat = aSeed.x * 0.6 + life * 0.6;',
    '  float flick = 0.75 + 0.25 * sin(uTime * (6.0 + aSeed.w * 9.0) + aSeed.y * 40.0);',
    '  gl_PointSize = uSize * uDpr * (1.0 + vBlur * 5.0) * flick * (5.5 / -z) * (0.6 + aSeed.w * 0.8);',
    '}'
  ].join('\n');

  var FS = [
    'precision mediump float;',
    'uniform float uLight;',
    'varying float vHeat, vFade, vBlur;',
    'void main() {',
    '  vec2 c = gl_PointCoord - 0.5;',
    '  float d = length(c) * 2.0;',
    '  float core = 1.0 - smoothstep(mix(0.15, 0.85, vBlur), 1.0, d);',
    '  float halo = (1.0 - smoothstep(0.0, 1.0, d)) * 0.35;',
    '  if (d > 1.0) discard;',
    '  vec3 hot = vec3(1.0, 0.93, 0.70);',      // casi blanco
    '  vec3 gold = vec3(0.91, 0.71, 0.30);',    // #e8b64c, el oro del farol
    '  vec3 ember = vec3(1.0, 0.42, 0.16);',    // brasa
    // de día, sobre papel: oro oscuro, brasa y coral, más opacos para que se vean
    '  hot = mix(hot, vec3(0.93, 0.55, 0.12), uLight);',
    '  gold = mix(gold, vec3(0.78, 0.48, 0.08), uLight);',
    '  ember = mix(ember, vec3(0.88, 0.28, 0.12), uLight);',
    '  vec3 col = mix(hot, gold, smoothstep(0.0, 0.5, vHeat));',
    '  col = mix(col, ember, smoothstep(0.5, 1.1, vHeat));',
    '  float a = (core + halo * (1.0 - uLight * 0.6)) * vFade * mix(1.0, mix(0.28, 0.18, uLight), vBlur) * mix(1.0, 0.85, uLight);',
    '  gl_FragColor = vec4(col * a, a);',
    '}'
  ].join('\n');

  function compile(gl, type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { throw new Error(gl.getShaderInfoLog(s)); }
    return s;
  }

  function start(canvas, o) {
    o = o || {};
    var gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
    if (!gl) throw new Error('sin contexto webgl');
    var prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link ' + gl.getProgramInfoLog(prog));
    gl.useProgram(prog);

    var n = o.count || 900, seeds = new Float32Array(n * 4);
    for (var i = 0; i < seeds.length; i++) seeds[i] = Math.random();
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    var aSeed = gl.getAttribLocation(prog, 'aSeed');
    gl.enableVertexAttribArray(aSeed);
    gl.vertexAttribPointer(aSeed, 4, gl.FLOAT, false, 0, 0);

    var U = {};
    ['uTime', 'uScroll', 'uBurst', 'uDpr', 'uAspect', 'uSize', 'uPointer', 'uCenter', 'uLight'].forEach(function (k) { U[k] = gl.getUniformLocation(prog, k); });
    gl.enable(gl.BLEND);
    // de noche, aditivo (las brasas suman luz); de día, mezcla normal (sobre papel la luz no se suma)
    if (o.light) gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); else gl.blendFunc(gl.ONE, gl.ONE);
    gl.clearColor(0, 0, 0, 0);

    var dpr = Math.min(window.devicePixelRatio || 1, o.maxDpr || 1.5);
    var w = 0, h = 0;
    var resize = function () {
      var r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(r.width * dpr)); h = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
    };
    resize();

    var state = { scroll: 0, px: 0, py: 0, tx: 0, ty: 0, burst: 0, center: o.center || function () { return [0, 0]; } };
    var t0 = performance.now(), raf = 0, running = false, visible = true;

    var draw = function (now) {
      var t = (now - t0) / 1000;
      state.px += (state.tx - state.px) * 0.05; state.py += (state.ty - state.py) * 0.05;
      state.burst *= 0.94;
      var c = state.center();
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(U.uTime, t + 40);
      gl.uniform1f(U.uScroll, state.scroll);
      gl.uniform1f(U.uBurst, state.burst);
      gl.uniform1f(U.uDpr, dpr);
      gl.uniform1f(U.uAspect, w / h);
      gl.uniform1f(U.uSize, o.size || 3.2);
      gl.uniform2f(U.uPointer, state.px, state.py);
      gl.uniform2f(U.uCenter, c[0], c[1]);
      gl.uniform1f(U.uLight, o.light ? 1 : 0);
      gl.drawArrays(gl.POINTS, 0, n);
    };
    var loop = function (now) { draw(now); raf = requestAnimationFrame(loop); };
    var play = function () { if (!running && visible && !document.hidden) { running = true; raf = requestAnimationFrame(loop); } };
    var pause = function () { running = false; cancelAnimationFrame(raf); };

    if (o.still) { draw(t0 + 9000); } else { play(); }

    var onVis = function () { if (document.hidden) pause(); else if (!o.still) play(); };
    document.addEventListener('visibilitychange', onVis);
    var io = new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (o.still) return; if (visible) play(); else pause(); });
    io.observe(canvas);
    var onResize = function () { resize(); if (o.still) draw(t0 + 9000); };
    window.addEventListener('resize', onResize, { passive: true });

    return {
      burst: function () { state.burst = Math.min(state.burst + 1, 1.6); },
      setScroll: function (p) { state.scroll = p; },
      setPointer: function (x, y) { state.tx = x; state.ty = y; },
      redraw: function () { draw(performance.now()); },
      stop: function () {
        pause(); io.disconnect();
        document.removeEventListener('visibilitychange', onVis);
        window.removeEventListener('resize', onResize);
        var ext = gl.getExtension('WEBGL_lose_context'); if (ext) ext.loseContext();
      }
    };
  }

  window.LumenBrasas = { start: start };
})();
