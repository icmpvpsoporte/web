/* ICMP Villa Paraguay — efectos de movimiento. Livianos: solo transform/opacity, se pausan fuera de pantalla. */
VP.listo(function () {
  'use strict';
  var reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducir) return;
  var fino = window.matchMedia('(pointer: fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var portada = $('.portada');

  /* 1. Motas de luz que suben en la portada */
  var cv = document.createElement('canvas');
  cv.className = 'motas'; cv.setAttribute('aria-hidden', 'true');
  $('.portada__fondo').appendChild(cv);
  var cx = cv.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var motas = [], raton = { x: -999, y: -999 };
  var cuantas = function () { return Math.round(Math.min(90, Math.max(30, (W * H) / 16000))); };
  var nueva = function (enCualquierAltura) {
    return {
      x: Math.random() * W, y: enCualquierAltura ? Math.random() * H : H + 10,
      r: Math.random() * 1.8 + .6, v: Math.random() * .35 + .12,
      fase: Math.random() * Math.PI * 2, osc: Math.random() * .6 + .2,
      c: Math.random() < .7 ? '255,246,220' : '169,198,242'
    };
  };
  var medir = function () {
    var r = portada.getBoundingClientRect(); W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = cuantas(); motas = []; for (var i = 0; i < n; i++) motas.push(nueva(true));
  };
  medir();
  var t0 = 0, activo = true;
  var dibujar = function (t) {
    if (!activo) return;
    var dt = Math.min(50, t - (t0 || t)); t0 = t;
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < motas.length; i++) {
      var m = motas[i];
      m.y -= m.v * dt * .06; m.fase += dt * .0012;
      var x = m.x + Math.sin(m.fase) * 12 * m.osc;
      var dx = x - raton.x, dy = m.y - raton.y, d2 = dx * dx + dy * dy;
      if (d2 < 14400) { var f = (1 - d2 / 14400) * 1.6; m.x += dx / Math.sqrt(d2 + 1) * f; m.y += dy / Math.sqrt(d2 + 1) * f; }
      if (m.y < -10 || m.x < -20 || m.x > W + 20) { motas[i] = nueva(false); continue; }
      var brillo = .35 + .45 * (0.5 + 0.5 * Math.sin(m.fase * 2.3));
      var g = cx.createRadialGradient(x, m.y, 0, x, m.y, m.r * 4);
      g.addColorStop(0, 'rgba(' + m.c + ',' + brillo + ')'); g.addColorStop(1, 'rgba(' + m.c + ',0)');
      cx.fillStyle = g; cx.beginPath(); cx.arc(x, m.y, m.r * 4, 0, 6.283); cx.fill();
    }
    requestAnimationFrame(dibujar);
  };
  var encender = function (si) { if (si && !activo) { activo = true; t0 = 0; requestAnimationFrame(dibujar); } else if (!si) activo = false; };
  requestAnimationFrame(dibujar);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { encender(e[0].isIntersecting && !document.hidden); }).observe(portada);
  document.addEventListener('visibilitychange', function () { encender(!document.hidden && window.scrollY < H); });
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(medir, 200); });

  /* 2. Parallax de la portada con el mouse (solo escritorio) */
  var libro = $('.portada__libro'), haces = $$('.haz'), mx = 0, my = 0;
  if (fino) {
    portada.addEventListener('mousemove', function (e) {
      var r = portada.getBoundingClientRect();
      raton.x = e.clientX - r.left; raton.y = e.clientY - r.top;
      mx = (e.clientX / r.width - .5); my = (e.clientY / r.height - .5);
      pedir();
    });
    portada.addEventListener('mouseleave', function () { raton.x = raton.y = -999; mx = my = 0; pedir(); });
  }

  /* 3. Todo lo que depende del scroll, en un solo cuadro por frame */
  var barra = document.createElement('div'); barra.className = 'progreso'; barra.setAttribute('aria-hidden', 'true');
  document.body.appendChild(barra);
  var inner = $('.portada__in'), pista = $('.cinta__pista');
  var cintaAnim = pista && pista.getAnimations ? pista.getAnimations()[0] : null;
  var ultimoY = window.scrollY, vel = 0, pendiente = false;

  // Versículo: separar en palabras
  var verso = document.getElementById('versoTexto'), palabras = [];
  if (verso) {
    var txt = verso.textContent.trim().split(/\s+/);
    verso.textContent = '';
    txt.forEach(function (w, i) {
      var s = document.createElement('span'); s.className = 'palabra'; s.textContent = w;
      verso.appendChild(s); if (i < txt.length - 1) verso.appendChild(document.createTextNode(' '));
      palabras.push(s);
    });
    if (location.hash === '#todo') palabras.forEach(function (p) { p.classList.add('on'); });
  }

  function cuadro() {
    pendiente = false;
    var y = window.scrollY, vh = window.innerHeight;
    var total = document.documentElement.scrollHeight - vh;
    barra.style.setProperty('--p', total > 0 ? (y / total).toFixed(4) : 0);

    if (y < H) {
      inner.style.transform = 'translate3d(' + (mx * -10) + 'px,' + (y * .35 + my * -8) + 'px,0)';
      inner.style.opacity = Math.max(0, 1 - y / (H * .75)).toFixed(3);
      if (libro) libro.style.transform = 'translate3d(' + (mx * 24) + 'px,' + (y * .18 + my * 18) + 'px,0) rotate(' + (y * .01 + mx * 3) + 'deg)';
      haces.forEach(function (h, i) { h.style.translate = (mx * (14 + i * 8)) + 'px 0'; });
    }

    vel += ((y - ultimoY) - vel) * .2; ultimoY = y;
    if (cintaAnim) cintaAnim.playbackRate = 1 + Math.min(6, Math.abs(vel) * .25);
    if (pista) pista.style.setProperty('--sesgo', Math.max(-12, Math.min(12, -vel * .4)).toFixed(2) + 'deg');

    if (palabras.length) {
      var r = verso.getBoundingClientRect();
      var prog = (vh * .85 - r.top) / (r.height + vh * .35);
      var n = Math.round(Math.max(0, Math.min(1, prog)) * palabras.length);
      for (var i = 0; i < palabras.length; i++) palabras[i].classList.toggle('on', i < n || location.hash === '#todo');
    }
    if (Math.abs(vel) > .1) pedir();
  }
  function pedir() { if (!pendiente) { pendiente = true; requestAnimationFrame(cuadro); } }
  window.addEventListener('scroll', pedir, { passive: true });
  cuadro();

  /* 4. Tarjetas: foco de luz e inclinación siguiendo el mouse */
  if (fino) {
    document.addEventListener('mousemove', function (e) {
      var t = e.target.closest && e.target.closest('.tarjeta, .pilar, .oyente, .grupo, .acceso');
      if (!t) return;
      var r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      t.style.setProperty('--mx', (px * 100) + '%'); t.style.setProperty('--my', (py * 100) + '%');
      if (t.classList.contains('visto')) { t.style.transition = 'opacity .9s, filter .9s, transform .45s cubic-bezier(.23,1,.32,1), box-shadow .4s'; } if (t.classList.contains('visto')) t.style.transform = 'perspective(900px) rotateX(' + ((.5 - py) * 5) + 'deg) rotateY(' + ((px - .5) * 6) + 'deg) translateY(-4px)';
    });
    document.addEventListener('mouseout', function (e) {
      var t = e.target.closest && e.target.closest('.tarjeta, .pilar, .oyente, .grupo, .acceso');
      if (t && !t.contains(e.relatedTarget)) t.style.transform = '';
    });

    /* 5. Botones "magnéticos" */
    $$('.btn--luz, .portada .btn').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .18) + 'px,' + ((e.clientY - r.top - r.height / 2) * .25) + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }
});
