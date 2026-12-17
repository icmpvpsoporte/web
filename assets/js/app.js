/* ICMP Villa Paraguay — lógica de la portada. Los textos vienen de config.js */
(function () {
  'use strict';
  var C = window.CONFIG || {};
  var I = C.iglesia || {};
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };

  // Textos simples con data-c="ruta.en.config"
  document.querySelectorAll('[data-c]').forEach(function (n) {
    var v = n.getAttribute('data-c').split('.').reduce(function (o, k) { return o && o[k]; }, C);
    if (v) n.textContent = v;
  });

  // Cinta (se duplica para que el bucle no tenga corte)
  var palabras = (C.cinta || []).concat(C.cinta || []);
  palabras.forEach(function (p) { $('cinta').appendChild(el('span', '', p)); });

  // Horarios
  var lh = $('listaHorarios');
  if (C.horarios && C.horarios.length) {
    C.horarios.forEach(function (h, i) {
      var t = el('article', 'tarjeta revelar');
      t.style.setProperty('--retardo', i * 90 + 'ms');
      t.appendChild(el('p', 'tarjeta__dia', h.dia));
      t.appendChild(el('p', 'tarjeta__hora', h.hora));
      t.appendChild(el('p', 'tarjeta__nombre', h.nombre));
      if (h.detalle) t.appendChild(el('p', 'tarjeta__txt', h.detalle));
      lh.appendChild(t);
    });
  } else {
    var p = el('div', 'tarjeta tarjeta--pronto revelar');
    p.appendChild(el('span', 'script', 'Pronto'));
    p.appendChild(el('p', 'tarjeta__txt', 'Estamos preparando los horarios de cultos y reuniones. Mientras tanto, te esperamos en ' + (I.direccion || 'nuestro templo') + '.'));
    lh.appendChild(p);
  }

  // Versículo
  if (C.versiculo) { $('versoTexto').textContent = C.versiculo.texto; $('versoRef').textContent = C.versiculo.ref; }

  // Visión y misión
  var V = C.vision || {};
  $('visionIntro').textContent = V.intro || '';
  (V.puntos || []).forEach(function (pt, i) {
    var d = el('article', 'pilar revelar');
    d.style.setProperty('--retardo', i * 110 + 'ms');
    d.appendChild(el('span', 'pilar__num', String(i + 1).padStart(2, '0')));
    d.appendChild(el('h3', '', pt.titulo));
    d.appendChild(el('p', '', pt.texto));
    $('vision').appendChild(d);
  });
  $('mision').textContent = C.mision || '';

  // Pastores
  if (C.pastores && C.pastores.nombres) {
    $('pastores').hidden = false;
    $('pastoresNombres').textContent = C.pastores.nombres;
    $('pastoresTexto').textContent = C.pastores.texto || '';
  }

  // Ubicación
  var lugar = [I.direccion, I.comuna].filter(Boolean).join(', ');
  if (lugar) {
    var q = encodeURIComponent(lugar);
    var maps = 'https://www.google.com/maps/search/?api=1&query=' + q;
    $('comoLlegar').href = maps; $('comoLlegar2').href = maps;
    $('mapa').src = 'https://maps.google.com/maps?q=' + q + '&z=16&output=embed';
    $('dir').textContent = I.direccion || ''; $('comuna').textContent = I.comuna || '';
  } else {
    $('visitanos').hidden = true; $('comoLlegar').hidden = true;
  }

  // Contacto
  if (I.whatsapp) {
    var w = 'https://wa.me/' + String(I.whatsapp).replace(/\D/g, '');
    $('btnWsp').href = w; $('btnWsp').hidden = false;
    $('flotante').href = w; $('flotante').hidden = false;
  }
  if (I.email) { $('btnMail').href = 'mailto:' + I.email; $('btnMail').hidden = false; }

  // Redes (solo las que tienen enlace)
  var ICONOS = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3-5.8 3Z"/></svg>'
  };
  var redes = (C.redes || []).filter(function (r) { return r.url; });
  ['redes', 'redes2'].forEach(function (id) {
    redes.forEach(function (r) {
      var li = el('li'); var a = el('a'); a.href = r.url; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = ICONOS[r.nombre.toLowerCase()] || ''; a.appendChild(document.createTextNode(r.nombre));
      li.appendChild(a); $(id).appendChild(li);
    });
  });
  if (redes.length) $('siguenos').hidden = false;
  $('anio').textContent = new Date().getFullYear();

  // Cabecera que cambia al bajar
  var cab = $('cabecera');
  var alScroll = function () { cab.classList.toggle('flotando', window.scrollY > 40); };
  alScroll(); window.addEventListener('scroll', alScroll, { passive: true });

  // Menú celular
  var btn = $('menuBtn'), nav = $('nav');
  var cerrar = function () { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('abierto'); cab.classList.remove('menu-abierto'); };
  btn.addEventListener('click', function () {
    var abre = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(abre)); nav.classList.toggle('abierto', abre); cab.classList.toggle('menu-abierto', abre);
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) cerrar(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });

  if (location.hash === '#todo') document.documentElement.classList.add('ver-todo');
  // Revelado al hacer scroll (una sola vez)
  var items = document.querySelectorAll('.revelar');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('visto'); io.unobserve(x.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (n) { io.observe(n); });
  } else { items.forEach(function (n) { n.classList.add('visto'); }); }
})();
