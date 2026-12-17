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

  if (C.horarios && C.horarios.length && C.horariosNota) { var nt = el('p', 'horarios__nota revelar', C.horariosNota); lh.parentNode.appendChild(nt); }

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
  // ---------- Íconos de línea (propios) ----------
  var ICO = {
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    grupo: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M14.5 14.6c.8-.4 1.6-.6 2.5-.6 2.2 0 3.8 1.4 4.3 4"/>',
    mano: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3Z"/>',
    brote: '<path d="M12 21v-8"/><path d="M12 13c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5Z"/><path d="M12 15c0-3.2-2.4-5.2-5.6-5.2 0 3.2 2.4 5.2 5.6 5.2Z"/>',
    charla: '<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2.5L16 18h-3"/>',
    estrella: '<path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z"/>'
  };
  var icono = function (n) {
    var sp = el('span', 'ico'); sp.setAttribute('aria-hidden', 'true');
    sp.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + (ICO[n] || ICO.estrella) + '</svg>';
    return sp;
  };

  // Accesos rápidos (solo a secciones visibles)
  (C.accesos || []).forEach(function (a, i) {
    var dest = document.querySelector(a.link);
    var lleno = { '#grupos': (C.grupos || []).length, '#escuchar': (C.escuchar || []).length && I.email, '#videos': (C.videos || []).length };
    if (!dest || (a.link in lleno && !lleno[a.link])) return;
    var t = el('a', 'acceso revelar'); t.href = a.link; t.style.setProperty('--retardo', i * 80 + 'ms');
    t.appendChild(icono(a.icono));
    var tx = el('span', 'acceso__txt'); tx.appendChild(el('strong', '', a.titulo)); tx.appendChild(el('span', '', a.texto));
    t.appendChild(tx); t.appendChild(el('span', 'acceso__flecha', '→'));
    $('accesos').appendChild(t);
  });

  // Grupos
  if ((C.grupos || []).length) {
    $('grupos').hidden = false;
    C.grupos.forEach(function (g, i) {
      var c = el('article', 'grupo revelar' + (g.foto ? ' grupo--foto' : ''));
      c.style.setProperty('--retardo', i * 90 + 'ms'); c.style.setProperty('--tono', i);
      if (g.foto) { var im = el('img'); im.src = g.foto; im.alt = g.nombre; im.loading = 'lazy'; c.appendChild(im); }
      else c.appendChild(el('span', 'grupo__inicial', g.nombre.replace(/\s*VP\s*/i, '').charAt(0)));
      var b = el('div', 'grupo__cuerpo');
      b.appendChild(el('p', 'grupo__para', g.para || ''));
      b.appendChild(el('h3', '', g.nombre));
      b.appendChild(el('p', 'grupo__txt' + (g.texto ? '' : ' grupo__txt--pronto'), g.texto || 'Pronto compartiremos más de este grupo.'));
      c.appendChild(b); $('listaGrupos').appendChild(c);
    });
  }

  // Te queremos escuchar (correo ya redactado y WhatsApp si existe)
  if ((C.escuchar || []).length && I.email) {
    $('escuchar').hidden = false;
    C.escuchar.forEach(function (e, i) {
      var c = el('article', 'oyente revelar'); c.style.setProperty('--retardo', i * 90 + 'ms');
      c.appendChild(icono(e.icono));
      c.appendChild(el('h3', '', e.titulo));
      c.appendChild(el('p', '', e.texto));
      var cuerpo = 'Hola, les escribo desde la web.\n\nMi nombre: \nMi teléfono (opcional): \n\nMensaje:\n';
      var a = el('a', 'btn btn--luz btn--chico', e.boton);
      a.href = 'mailto:' + I.email + '?subject=' + encodeURIComponent(e.asunto + ' · web') + '&body=' + encodeURIComponent(cuerpo);
      var acc = el('div', 'oyente__acc'); acc.appendChild(a);
      if (I.whatsapp) {
        var w = el('a', 'oyente__wsp', 'o por WhatsApp');
        w.href = 'https://wa.me/' + String(I.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent('Hola, les escribo desde la web: ' + e.asunto);
        w.target = '_blank'; w.rel = 'noopener'; acc.appendChild(w);
      }
      c.appendChild(acc); $('listaEscuchar').appendChild(c);
    });
  }

  // Collage "Nuestra casa"
  var CM = C.comunidad || {};
  if ((CM.fotos || []).length) {
    $('comunidad').hidden = false;
    $('comunidadTitulo').textContent = CM.titulo || ''; $('comunidadTexto').textContent = CM.texto || '';
    CM.fotos.slice(0, 5).forEach(function (f, i) {
      var fig = el('figure', 'collage__foto collage__foto--' + (i + 1) + ' revelar');
      fig.style.setProperty('--retardo', i * 120 + 'ms');
      var im = el('img'); im.src = f.src; im.alt = f.alt || ''; im.loading = 'lazy'; im.decoding = 'async';
      fig.appendChild(im); $('collage').appendChild(fig);
    });
  }

  // Videos: carrusel que avanza lento con clips en silencio (o grilla si se pide menos movimiento)
  var yt = (C.redes || []).filter(function (r) { return /youtube/i.test(r.nombre) && r.url; })[0];
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    (navigator.connection && navigator.connection.saveData);
  var reproducir = function (v, cont, conAudio) {
    var fr = el('iframe');
    var q = conAudio ? '?autoplay=1&rel=0' :
      '?autoplay=1&mute=1&controls=0&loop=1&playlist=' + v.id + '&start=' + (v.inicio || 0) + '&playsinline=1&rel=0&modestbranding=1&disablekb=1&iv_load_policy=3&enablejsapi=1&origin=' + encodeURIComponent(location.origin);
    fr.src = 'https://www.youtube-nocookie.com/embed/' + v.id + q;
    fr.title = v.titulo; fr.allow = 'autoplay; encrypted-media; picture-in-picture'; fr.setAttribute('allowfullscreen', '');
    fr.tabIndex = -1;
    // pide a YouTube que avise cuando el video de verdad empiece (para no tapar la foto con un error)
    if (!conAudio) {
      var n = 0, ping = setInterval(function () {
        if (!fr.isConnected || fr._ok || ++n > 30) return clearInterval(ping);
        fr.contentWindow.postMessage('{"event":"listening","id":1,"channel":"widget"}', '*');
      }, 400);
    }
    cont.appendChild(fr); return fr;
  };
  if ((C.videos || []).length) {
    $('videos').hidden = false;
    if (yt) $('verCanal').href = yt.url; else $('verCanal').hidden = true;
    if (quieto) {
      C.videos.slice(0, 3).forEach(function (v, i) {
        var f = el('figure', 'video revelar'); f.style.setProperty('--retardo', i * 90 + 'ms');
        var b = el('button', 'video__btn'); b.type = 'button'; b.setAttribute('aria-label', 'Reproducir: ' + v.titulo);
        var im = el('img'); im.src = 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'; im.alt = ''; im.loading = 'lazy';
        b.appendChild(im); b.appendChild(el('span', 'video__play'));
        b.addEventListener('click', function () { var w = el('div', 'video__marco'); b.replaceWith(w); reproducir(v, w, true); });
        f.appendChild(b); f.appendChild(el('figcaption', '', v.titulo)); $('listaVideos').appendChild(f);
      });
    } else {
      $('listaVideos').hidden = true; $('carrusel').hidden = false;
      var pista = $('carruselPista');
      var tarjeta = function (v) {
        var a = el('a', 'clip'); a.href = 'https://www.youtube.com/watch?v=' + v.id; a.target = '_blank'; a.rel = 'noopener';
        a.setAttribute('aria-label', v.titulo + ' (abre YouTube)');
        var m = el('div', 'clip__media');
        var im = el('img', 'clip__poster'); im.src = 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'; im.alt = ''; im.loading = 'lazy';
        m.appendChild(im);
        var ver = el('span', 'clip__ver', 'Ver en YouTube');
        m.appendChild(ver); a.appendChild(m);
        a.appendChild(el('span', 'clip__titulo', v.titulo));
        a._v = v; a._m = m; return a;
      };
      // dos copias para que el bucle no tenga corte
      var clips = C.videos.concat(C.videos).map(tarjeta);
      clips.forEach(function (c, i) { if (i >= C.videos.length) c.setAttribute('aria-hidden', 'true'), c.tabIndex = -1; pista.appendChild(c); });
      pista.style.setProperty('--dur', (C.videos.length * 9) + 's');
      // Los clips se cargan solo cuando se ven, con un máximo a la vez (cuida datos en celular)
      var max = window.innerWidth < 700 ? 2 : 5, vivos = [];
      var encender = function (c) {
        if (c._fr) return;
        if (vivos.length >= max) apagar(vivos[0]);
        c._fr = reproducir(c._v, c._m, false); vivos.push(c);
      };
      // la foto se va solo cuando YouTube confirma que el clip está sonando (si falla, queda la foto)
      window.addEventListener('message', function (e) {
        if (!/youtube/.test(e.origin)) return;
        var d; try { d = JSON.parse(e.data); } catch (x) { return; }
        vivos.forEach(function (c) {
          if (!c._fr || c._fr.contentWindow !== e.source) return;
          c._fr._ok = true;
          if (d.info && d.info.playerState === 1) c._m.classList.add('en-vivo');
        });
      });
      var apagar = function (c) {
        if (!c._fr) return;
        c._m.classList.remove('en-vivo'); c._fr.remove(); c._fr = null;
        vivos.splice(vivos.indexOf(c), 1);
      };
      if ('IntersectionObserver' in window) {
        var io2 = new IntersectionObserver(function (es) {
          es.forEach(function (x) { if (x.isIntersecting) encender(x.target); else apagar(x.target); });
        }, { rootMargin: '0px 80px', threshold: .35 });
        clips.forEach(function (c) { io2.observe(c); });
      }
    }
  }

  // Eventos (solo los que no han pasado)
  var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  var MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  var prox = (C.eventos || []).filter(function (e) { return new Date(e.fecha + 'T12:00') >= hoy; })
    .sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; });
  if (prox.length) {
    $('eventos').hidden = false;
    prox.forEach(function (e, i) {
      var d = new Date(e.fecha + 'T12:00');
      var c = el('article', 'evento revelar'); c.style.setProperty('--retardo', i * 90 + 'ms');
      var f = el('div', 'evento__fecha'); f.appendChild(el('strong', '', String(d.getDate()))); f.appendChild(el('span', '', MESES[d.getMonth()]));
      var t = el('div'); t.appendChild(el('h3', '', e.titulo));
      t.appendChild(el('p', '', [e.hora, e.texto].filter(Boolean).join(' · ')));
      c.appendChild(f); c.appendChild(t); $('listaEventos').appendChild(c);
    });
  }

  // Franja de Instagram
  var ig = (C.redes || []).filter(function (r) { return /instagram/i.test(r.nombre) && r.url; })[0];
  if (ig) {
    var usuario = ig.url.replace(/\/+$/, '').split('/').pop();
    $('insta').hidden = false; $('instaLink').href = ig.url; $('instaUser').textContent = '@' + usuario;
  }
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
