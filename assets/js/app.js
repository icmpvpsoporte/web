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
  if (!palabras.length) $('cinta').parentNode.remove();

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
    $('pastoresCargo').textContent = C.pastores.cargo || '';
    $('pastoresTexto').textContent = C.pastores.texto || '';
    if (C.pastores.foto) { $('pastoresFoto').src = C.pastores.foto; $('pastoresFoto').alt = (C.pastores.cargo ? C.pastores.cargo + ' ' : '') + C.pastores.nombres; }
    else $('pastoresFoto').parentNode.remove();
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
  }
  if (I.email) { $('btnMail').href = 'mailto:' + I.email; $('btnMail').hidden = false; }

  // Redes (solo las que tienen enlace)
  var ICONOS = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.4V21h3.1Z"/></svg>',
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

  // ===== Videos e Instagram =====
  // assets/media/media.json lo arma solo el taller de GitHub ("Videos de la portada"):
  // lista los reels y clips ya bajados y achicados en el propio sitio. Lo que no esté ahí
  // se ve como antes (foto de Instagram / reproductor de YouTube).
  var yt = (C.redes || []).filter(function (r) { return /youtube/i.test(r.nombre) && r.url; })[0];
  var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    (navigator.connection && navigator.connection.saveData);

  // Los <video> propios se reproducen solo mientras se ven (cuida batería y datos)
  var ioVid = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { if (v.preload !== 'auto') v.preload = 'auto'; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      else v.pause();
    });
  }, { rootMargin: '150px 150px' }) : null;
  var videoPropio = function (src, poster, cls) {
    var v = el('video', cls);
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    v.preload = 'none'; v.disablePictureInPicture = true; v.setAttribute('aria-hidden', 'true');
    if (poster) v.poster = poster;
    v.src = src;
    v.addEventListener('playing', function () { v.classList.add('andando'); });
    if (ioVid && !quieto) ioVid.observe(v);
    return v;
  };

  /* Banda que avanza sola, sin fin (idea tomada de la web de Karivé, código propio):
     cada tarjeta se mueve por separado con transform; la que sale por un lado vuelve a
     entrar por el otro fuera de la vista, así no hay saltos ni tramos en blanco.
     Con el mouse encima va más lenta (no se detiene); se arrastra con mouse o dedo;
     las flechas la empujan una tarjeta. */
  var banda = function (vista, pista, opc) {
    vista.classList.add('banda-vista'); pista.classList.add('banda-pista');
    var orig = [].slice.call(pista.children);
    if (orig.length < 2) return null;
    var dir = opc.dir || 1;
    var vel = function () { return quieto ? 0 : (window.innerWidth < 768 ? (opc.velMovil || 24) : (opc.vel || 34)); };
    var copiar = function () {
      orig.forEach(function (n) {
        var c = n.cloneNode(true);
        c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1;
        [].forEach.call(c.querySelectorAll('a,button,[tabindex]'), function (x) { x.tabIndex = -1; });
        [].forEach.call(c.querySelectorAll('video'), function (v) {
          v.muted = true; v.classList.remove('andando');
          v.addEventListener('playing', function () { v.classList.add('andando'); });
          if (ioVid && !quieto) ioVid.observe(v);
        });
        if (opc.alClonar) opc.alClonar(c, n);
        pista.appendChild(c);
      });
    };
    var items = [], paso = 0, L = 0, anchoVista = 0, pos = 0;
    var pintar = function () {
      if (!L) return;
      pos = ((pos % L) + L) % L;
      for (var i = 0; i < items.length; i++) {
        var x = (((i * paso - pos) % L) + L) % L;
        if (x > L - paso) x -= L;
        items[i].style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
      }
    };
    var medir = function () {
      pista.classList.remove('banda-abs'); pista.style.height = '';
      items.forEach(function (n) { n.style.transform = ''; });
      anchoVista = vista.clientWidth;
      var ancho = orig[0].getBoundingClientRect().width;
      paso = ancho + (parseFloat(getComputedStyle(pista).columnGap) || 0);
      for (var k = 0; k < 6 && pista.children.length * paso < anchoVista + 2 * paso; k++) copiar();
      items = [].slice.call(pista.children);
      L = items.length * paso;
      var alto = Math.max.apply(null, items.map(function (n) { return n.getBoundingClientRect().height; }));
      pista.style.setProperty('--ancho', ancho + 'px');
      pista.style.height = Math.ceil(alto) + 'px';
      pista.classList.add('banda-abs');
      pintar();
    };
    medir();
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (vista.clientWidth !== anchoVista) medir(); }, 150); });
    window.addEventListener('load', medir);
    var t0 = 0, hasta = 0, encima = false, visible = true, arr = null, movio = false, empuje = null, inercia = 0;
    var objetivo = function () { return (!visible || document.hidden || performance.now() < hasta) ? 0 : dir * vel() * (encima ? 0.3 : 1); };
    var vAct = dir * vel();
    var cuadro = function (t) {
      var dt = t0 ? Math.min(50, t - t0) / 1000 : 0; t0 = t;
      if (L > 0 && !arr) {
        if (empuje) {
          var k = Math.min(1, (t - empuje.t) / 550);
          pos = empuje.de + (empuje.a - empuje.de) * (1 - Math.pow(1 - k, 3));
          if (k >= 1) empuje = null;
          pintar();
        } else if (Math.abs(inercia) > 15) {
          pos += inercia * dt; inercia *= Math.exp(-dt * 3.2); pintar();
          hasta = Math.max(hasta, performance.now() + 1500); vAct = 0;
        } else {
          inercia = 0;
          vAct += (objetivo() - vAct) * (1 - Math.exp(-dt * 3));
          if (Math.abs(vAct) > 0.02) { pos += vAct * dt; pintar(); }
        }
      }
      requestAnimationFrame(cuadro);
    };
    requestAnimationFrame(cuadro);
    vista.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') encima = true; });
    vista.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') encima = false; });
    var hist = [];
    vista.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      if (e.pointerType === 'mouse') e.preventDefault();
      arr = { x: e.clientX, pos: pos, id: e.pointerId }; movio = false; empuje = null; inercia = 0; vAct = 0; hist = [[performance.now(), 0]];
    });
    window.addEventListener('pointermove', function (e) {
      if (!arr || e.pointerId !== arr.id) return;
      var d = e.clientX - arr.x;
      if (!movio) {
        if (Math.abs(d) < 6) return;
        movio = true; vista.classList.add('arrastrando');
        try { vista.setPointerCapture(e.pointerId); } catch (x) {}
      }
      hist.push([performance.now(), d]); if (hist.length > 6) hist.shift();
      pos = arr.pos - d; pintar();
    }, { passive: true });
    var soltar = function (e) {
      if (!arr || (e && e.pointerId !== arr.id)) return;
      var fue = movio, tipo = e && e.pointerType;
      arr = null; vista.classList.remove('arrastrando');
      if (fue) {
        var a = hist[0], b = hist[hist.length - 1], dtm = Math.max(16, b[0] - a[0]);
        if (tipo !== 'mouse' && performance.now() - b[0] < 120) inercia = Math.max(-2500, Math.min(2500, -(b[1] - a[1]) / dtm * 1000));
        if (tipo === 'mouse') { try { encima = vista.matches(':hover'); } catch (x) { encima = false; } }
      }
      hasta = performance.now() + 1800;
    };
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);
    vista.addEventListener('click', function (e) { if (movio) { e.preventDefault(); e.stopPropagation(); movio = false; } }, true);
    vista.addEventListener('dragstart', function (e) { e.preventDefault(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { rootMargin: '200px 0px' }).observe(vista);
    return { empujar: function (n) { empuje = { de: pos, a: pos + n * paso, t: performance.now() }; hasta = performance.now() + 2500; } };
  };

  var armarVideos = function (M) {
    if (!(C.videos || []).length) return;
    $('videos').hidden = false;
    if (yt) $('verCanal').href = yt.url; else $('verCanal').hidden = true;
    $('listaVideos').hidden = true; $('carrusel').hidden = false;
    var pista = $('carruselPista');
    var reproducir = function (v, cont) {
      var fr = el('iframe');
      fr.src = 'https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&mute=1&controls=0&loop=1&playlist=' + v.id + '&start=' + (v.inicio || 0) +
        '&playsinline=1&rel=0&modestbranding=1&disablekb=1&iv_load_policy=3&enablejsapi=1&origin=' + encodeURIComponent(location.origin);
      fr.title = v.titulo; fr.allow = 'autoplay; encrypted-media'; fr.tabIndex = -1;
      var n = 0, ping = setInterval(function () {
        if (!fr.isConnected || fr._ok || ++n > 30) return clearInterval(ping);
        fr.contentWindow.postMessage('{"event":"listening","id":1,"channel":"widget"}', '*');
      }, 400);
      cont.appendChild(fr); return fr;
    };
    var clips = C.videos.map(function (v) {
      var a = el('a', 'clip'); a.href = 'https://www.youtube.com/watch?v=' + v.id + (v.inicio ? '&t=' + v.inicio + 's' : ''); a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', v.titulo + ' (abre YouTube)'); a.draggable = false;
      var m = el('div', 'clip__media');
      var propio = M.yt[v.id];
      if (propio && !quieto) {
        m.classList.add('clip__media--propio');
        m.appendChild(videoPropio(propio.v, propio.i || 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg', 'clip__video'));
      } else {
        var im = el('img', 'clip__poster'); im.src = 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg'; im.alt = ''; im.draggable = false;
        m.appendChild(im);
      }
      m.appendChild(el('span', 'clip__ver', 'Ver en YouTube'));
      a.appendChild(m); a.appendChild(el('span', 'clip__titulo', v.titulo));
      pista.appendChild(a); return a;
    });
    banda($('carrusel'), pista, { dir: 1, vel: 30, velMovil: 22 });
    // Clips sin archivo propio: reproductor de YouTube mudo, solo cerca de la vista (máx. 2 en celular, 5 en computador)
    if (quieto || !('IntersectionObserver' in window)) return;
    var sinArchivo = [].filter.call(pista.children, function (c) { return !c.querySelector('video'); });
    if (!sinArchivo.length) return;
    var porId = {}; C.videos.forEach(function (v) { porId['https://www.youtube.com/watch?v=' + v.id + (v.inicio ? '&t=' + v.inicio + 's' : '')] = v; });
    var max = window.innerWidth < 700 ? 2 : 5, vivos = [], cerca = [], enVista = false;
    var apagar = function (c) {
      if (!c._fr) return;
      clearTimeout(c._t); c._t = null;
      c._m.classList.remove('en-vivo'); c._fr.remove(); c._fr = null;
      vivos.splice(vivos.indexOf(c), 1);
    };
    var encender = function (c) {
      if (c._fr || c._roto || !enVista) return;
      if (vivos.length >= max) return;
      c._m = c.querySelector('.clip__media');
      c._fr = reproducir(porId[c.getAttribute('href')], c._m); vivos.push(c);
    };
    window.addEventListener('message', function (e) {
      if (!/youtube/.test(e.origin)) return;
      var d; try { d = JSON.parse(e.data); } catch (x) { return; }
      vivos.slice().forEach(function (c) {
        if (!c._fr || c._fr.contentWindow !== e.source) return;
        c._fr._ok = true;
        if (d.event === 'onError') { c._roto = true; apagar(c); return; }
        if (d.info && d.info.playerState === 1 && !c._t) c._t = setTimeout(function () { c._m.classList.add('en-vivo'); }, 2500);
      });
    });
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (x) {
        var c = x.target, i = cerca.indexOf(c);
        if (x.isIntersecting) { if (i < 0) cerca.push(c); encender(c); }
        else { if (i >= 0) cerca.splice(i, 1); apagar(c); cerca.forEach(encender); }
      });
    }, { root: $('carrusel'), rootMargin: '0px 30%', threshold: 0 });
    sinArchivo.forEach(function (c) { io2.observe(c); });
    new IntersectionObserver(function (es) {
      enVista = es[0].isIntersecting;
      if (!enVista) vivos.slice().forEach(apagar); else cerca.forEach(encender);
    }, { rootMargin: '300px 0px' }).observe($('videos'));
  };

  // Instagram: banda que avanza sola; los reels se mueven (video propio), las fotos con zoom lento.
  // Al pasar el mouse se ve el texto de la publicación. Flechas para avanzar o volver.
  var armarInstagram = function (M) {
    var ig = (C.redes || []).filter(function (r) { return /instagram/i.test(r.nombre) && r.url; })[0];
    var posts = C.instagram || [];
    if (!ig || !posts.length) return;
    var usuario = ig.url.replace(/\/+$/, '').split('/').pop();
    $('instagram').hidden = false; $('instaLink').href = ig.url; $('instaUser').textContent = '@' + usuario;
    var pistaIg = $('igPista');
    var CORAZON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6l1 1.5 1-1.5C14 6.1 15.6 5 17.6 5 21 5 23.1 8.4 21.6 11.7 19.5 16.4 12 21 12 21Z"/></svg>';
    var GLOBO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.2 21.5l4.3-2.1c1.1.3 2.3.5 3.5.5 5.5 0 10-3.9 10-8.7S17.5 3 12 3Z"/></svg>';
    posts.forEach(function (p, i) {
      var propio = M.ig[p.id] || {};
      var reel = p.tipo === 'reel' || !!propio.v;
      var a = el('a', 'post' + (reel ? ' post--reel' : '')); a.href = 'https://www.instagram.com/' + (reel ? 'reel/' : 'p/') + p.id + '/'; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('aria-label', 'Publicación de Instagram: ' + (p.texto || '').slice(0, 80)); a.draggable = false;
      a.style.setProperty('--i', i % 8);
      var foto = propio.i || ('https://www.instagram.com/p/' + p.id + '/media/?size=l');
      if (propio.v && !quieto) a.appendChild(videoPropio(propio.v, foto, 'post__video'));
      else {
        var im = el('img'); im.alt = ''; im.decoding = 'async'; im.src = foto; im.draggable = false;
        im.onerror = function () { a.remove(); };
        a.appendChild(im);
      }
      var capa = el('div', 'post__capa');
      var meta = el('div', 'post__meta');
      if (p.likes) meta.innerHTML += '<span>' + CORAZON + Number(p.likes).toLocaleString('es-CL') + '</span>';
      if (p.comentarios) meta.innerHTML += '<span>' + GLOBO + p.comentarios + '</span>';
      capa.appendChild(meta); capa.appendChild(el('p', '', p.texto || ''));
      if (p.fecha) capa.appendChild(el('small', '', p.fecha));
      a.appendChild(capa);
      if (reel) a.insertAdjacentHTML('beforeend', '<span class="post__reel" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M8 5.5v13l10.5-6.5z"/></svg></span>');
      pistaIg.appendChild(a);
    });
    var b = banda($('igVentana'), pistaIg, { dir: 1, vel: 34, velMovil: 24 });
    if (!b) { $('igAnt').hidden = $('igSig').hidden = true; return; }
    $('igAnt').addEventListener('click', function () { b.empujar(-1); });
    $('igSig').addEventListener('click', function () { b.empujar(1); });
  };

  var M0 = { ig: {}, yt: {} }, listo = false;
  var armarMedios = function (M) {
    if (listo) return; listo = true;
    M = M || M0; M.ig = M.ig || {}; M.yt = M.yt || {};
    armarVideos(M); armarInstagram(M);
  };
  setTimeout(function () { armarMedios(M0); }, 2500);   // si media.json tarda, se arma igual
  if (window.fetch) fetch('assets/media/media.json?d=' + Math.floor(Date.now() / 6e5), { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : M0; }).then(armarMedios, function () { armarMedios(M0); });
  else armarMedios(M0);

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

  // Ventana "Conversemos"
  var CV = C.conversemos;
  if (CV) {
    var charla = $('charla'), panel = $('charlaPanel'), msgs = $('charlaMsgs'), cbtn = $('charlaBtn');
    charla.hidden = false;
    var ytUrl = yt ? yt.url.replace(/\/+$/, '') : '';
    var mailto = function (asunto, cuerpo) {
      return 'mailto:' + I.email + '?subject=' + encodeURIComponent(asunto + ' · web') + '&body=' + encodeURIComponent(cuerpo || 'Hola, les escribo desde la web.\n\n');
    };
    var burbuja = function (quien, html, botones) {
      var b = el('div', 'charla__msg charla__msg--' + quien);
      var t = el('div', 'charla__txt'); t.innerHTML = html; b.appendChild(t);
      (botones || []).forEach(function (x) {
        if (!x.href && !x.fn) return;
        var a = el(x.fn ? 'button' : 'a', 'charla__op' + (x.accion ? ' charla__op--accion' : ''), x.texto);
        if (x.fn) { a.type = 'button'; a.addEventListener('click', x.fn); }
        else { a.href = x.href; if (!/^mailto|^#/.test(x.href)) { a.target = '_blank'; a.rel = 'noopener'; } }
        t.appendChild(a);
      });
      msgs.appendChild(b); msgs.scrollTop = msgs.scrollHeight;
    };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var wsp = I.whatsapp ? 'https://wa.me/' + String(I.whatsapp).replace(/\D/g, '') : '';
    var resp = {
      oracion: function () { return [esc(CV.oracion), [{ texto: 'Enviar mi petición', href: wsp ? wsp + '?text=' + encodeURIComponent('Hola, quiero pedir oración: ') : mailto('Petición de oración'), accion: 1 }]]; },
      vivo: function () { return [esc(CV.vivo), [{ texto: 'Ver en vivo en YouTube', href: ytUrl ? ytUrl + '/streams' : '', accion: 1 }, { texto: 'Videos en esta página', href: '#videos', fn: function () { abrir(false); location.hash = 'videos'; } }]]; },
      horarios: function () {
        var h = (C.horarios || []).map(function (x) { return '<b>' + esc(x.dia) + ' ' + esc(x.hora) + '</b> · ' + esc(x.nombre); }).join('<br>');
        return [(h || 'Pronto publicaremos nuestros horarios.') + (C.horariosNota ? '<br><small>' + esc(C.horariosNota) + '</small>' : ''), [{ texto: 'Ver horarios', fn: function () { abrir(false); location.hash = 'horarios'; } }]];
      },
      donar: function () { return [esc(CV.donar), [{ texto: 'Pedir datos para ofrendar', href: wsp ? wsp + '?text=' + encodeURIComponent('Hola, quiero los datos para ofrendar.') : mailto('Datos para ofrendar'), accion: 1 }]]; },
      direccion: function () { return ['Estamos en <b>' + esc(I.direccion) + '</b>, ' + esc(I.comuna) + '.', [{ texto: 'Cómo llegar', href: $('comoLlegar').href, accion: 1 }]]; }
    };
    var PREG = [['oracion', '¿Necesitas oración?'], ['vivo', '¿Quieres ver la transmisión en vivo?'], ['horarios', '¿Cuáles son los horarios de las reuniones?'], ['donar', '¿Cuáles son las formas de ofrendar?'], ['direccion', '¿Cuál es la dirección de la iglesia?']];
    var preguntar = function (k, txt) {
      burbuja('yo', esc(txt));
      setTimeout(function () { var r = resp[k](); burbuja('ella', r[0], r[1]); menu(); }, 450);
    };
    var menu = function () {
      burbuja('ella', '¿Te ayudo con algo más?', PREG.map(function (p) { return { texto: p[1], fn: function () { preguntar(p[0], p[1]); } }; }));
    };
    var iniciado = false;
    var abrir = function (si) {
      panel.hidden = !si; cbtn.setAttribute('aria-expanded', String(si)); charla.classList.toggle('abierta', si);
      if (si && !iniciado) {
        iniciado = true;
        burbuja('ella', esc(CV.saludo), PREG.map(function (p) { return { texto: p[1], fn: function () { preguntar(p[0], p[1]); } }; }));
      }
      if (si && window.innerWidth > 700) setTimeout(function () { $('charlaTxt').focus(); }, 50);
    };
    cbtn.addEventListener('click', function () { abrir(panel.hidden); });
    $('charlaCerrar').addEventListener('click', function () { abrir(false); cbtn.focus(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) abrir(false); });
    $('charlaForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('charlaTxt').value.trim(); if (!v) return;
      burbuja('yo', esc(v)); $('charlaTxt').value = '';
      var dest = wsp ? wsp + '?text=' + encodeURIComponent(v) : mailto('Mensaje desde la web', 'Hola, les escribo desde la web.\n\n' + v + '\n\nMi nombre: \nMi teléfono (opcional): ');
      setTimeout(function () {
        burbuja('ella', esc(wsp ? 'Gracias por escribirnos. Se abrirá WhatsApp con tu mensaje listo para enviar.' : CV.gracias), [{ texto: 'Enviar mensaje', href: dest, accion: 1 }]);
        if (wsp) window.open(dest, '_blank', 'noopener'); else location.href = dest;
      }, 350);
    });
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
