/* ICMP Villa Paraguay — páginas internas: evento.html, historia.html y grupo.html */
VP.listo(function () {
  'use strict';
  var C = window.CONFIG || {}, I = C.iglesia || {};
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };

  // ---------- Pie y cabecera (igual que la portada) ----------
  document.querySelectorAll('[data-c]').forEach(function (n) {
    var v = n.getAttribute('data-c').split('.').reduce(function (o, k) { return o && o[k]; }, C);
    if (v) n.textContent = v;
  });
  var ICONOS = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.4V21h3.1Z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3-5.8 3Z"/></svg>'
  };
  (C.redes || []).filter(function (r) { return r.url; }).forEach(function (r) {
    var li = el('li'); var a = el('a'); a.href = r.url; a.target = '_blank'; a.rel = 'noopener';
    a.innerHTML = ICONOS[String(r.nombre || '').trim().toLowerCase()] || ''; a.appendChild(document.createTextNode(r.nombre || r.url));
    li.appendChild(a); $('redes').appendChild(li);
  });
  $('anio').textContent = new Date().getFullYear();
  var cab = $('cabecera'), btn = $('menuBtn'), nav = $('nav');
  cab.classList.add('flotando');
  btn.addEventListener('click', function () {
    var abre = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(abre)); nav.classList.toggle('abierto', abre); cab.classList.toggle('menu-abierto', abre);
  });

  var q = function (t) { return encodeURIComponent(t); };
  var ICO = {
    cal: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    reloj: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    gente: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3.5 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5M14.5 14.6c.8-.4 1.6-.6 2.5-.6 2.2 0 3.8 1.4 4.3 4"/></svg>',
    pin: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
  };
  var dato = function (ico, tit, txt) {
    var p = el('div', 'evd__dato'); p.innerHTML = ICO[ico];
    var d = el('div'); d.appendChild(el('strong', '', tit)); if (txt) d.appendChild(el('span', '', txt));
    p.appendChild(d); return p;
  };

  // Botones de contacto: correo y, si hay número en el panel, también WhatsApp
  var botonesContacto = function (cont, texto, clase, asunto, mensaje) {
    if (I.email) { var c = el('a', clase, texto + (I.whatsapp ? ' por correo' : '')); c.href = VPE.mailto(I.email, asunto, mensaje); cont.appendChild(c); }
    if (I.whatsapp) {
      var w = el('a', 'btn btn--linea', texto + ' por WhatsApp');
      w.href = 'https://wa.me/' + String(I.whatsapp).replace(/\D/g, '') + '?text=' + q(mensaje);
      w.target = '_blank'; w.rel = 'noopener'; cont.appendChild(w);
    }
  };

  // ---------- Detalle de evento ----------
  if ($('evDetalle')) {
    var id = new URLSearchParams(location.search).get('e') || '';
    var todos = (C.eventos || []).filter(function (e) { return e.titulo; });
    var e = todos.filter(function (x) { return x.id === id; })[0];
    var box = $('evDetalle');
    if (!e) {
      var n = el('div', 'evd__nada');
      n.appendChild(el('h1', 'titulo', 'No encontramos ese evento'));
      n.appendChild(el('p', 'bajada', 'Puede que ya haya pasado o que haya cambiado. Revisa los próximos eventos en la página principal.'));
      var bv = el('a', 'btn', 'Ver próximos eventos'); bv.href = 'index.html#eventos'; bv.style.marginTop = '1.5rem'; n.appendChild(bv);
      box.appendChild(n);
    } else {
      document.title = e.titulo + ' · ' + (I.nombre || 'ICMP Villa Paraguay');
      var md = document.querySelector('meta[name="description"]'); if (md && e.resumen) md.content = e.resumen;
      var fecha = VPE.fechaTexto(e, true);
      var cabE = el('section', 'evd__cab');
      var intro = el('div', 'evd__intro');
      intro.appendChild(el('p', 'evd__meta', [fecha, e.lugar].filter(Boolean).join('  ·  ')));
      intro.appendChild(el('h1', 'evd__tit', e.titulo));
      if (e.resumen) intro.appendChild(el('p', 'evd__res', e.resumen));
      var img = el('div', 'evd__img'); img.appendChild(VPE.afiche(e, true));
      cabE.appendChild(intro); cabE.appendChild(img); box.appendChild(cabE);

      var cu = el('div', 'evd__cuerpo');
      var desc = el('div', 'evd__desc'); desc.appendChild(el('h2', '', VP.t('evento_acerca')));
      VPE.parrafos(e.descripcion || e.resumen || '', desc); cu.appendChild(desc);
      var dat = el('aside', 'evd__datos'); dat.appendChild(el('h2', '', VP.t('evento_datos')));
      dat.appendChild(dato('cal', fecha));
      if (e.hora) dat.appendChild(dato('reloj', e.hora));
      if (e.lugar || e.direccion) dat.appendChild(dato('pin', e.lugar || e.direccion, e.lugar ? e.direccion : ''));
      if (e.direccion) {
        var bm = el('a', 'btn', VP.t('evento_llegar')); bm.href = 'https://www.google.com/maps/search/?api=1&query=' + q(e.direccion); bm.target = '_blank'; bm.rel = 'noopener'; dat.appendChild(bm);
      }
      var duda = VP.t('msj_evento').split('{nombre}').join(e.titulo);
      botonesContacto(dat, VP.t('evento_escribir'), 'btn btn--linea', 'Consulta: ' + e.titulo, duda);
      cu.appendChild(dat); box.appendChild(cu);
      if (e.direccion) {
        var mp = el('div', 'evd__mapa'); var fr = el('iframe'); fr.title = 'Mapa: ' + (e.lugar || e.direccion);
        fr.loading = 'lazy'; fr.referrerPolicy = 'no-referrer-when-downgrade'; fr.src = 'https://maps.google.com/maps?q=' + q(e.direccion) + '&z=16&output=embed';
        mp.appendChild(fr); box.appendChild(mp);
      }
      var otros = VPE.proximos(todos).filter(function (x) { return x !== e; }).slice(0, 3);
      if (otros.length) {
        var ot = el('section', 'evd__otros'); var h = el('h2', 'titulo'); VP.marcado(h, VP.t('evento_otros')); ot.appendChild(h);
        var g = el('div', 'evs'); otros.forEach(function (x) { g.appendChild(VPE.tarjeta(x)); }); ot.appendChild(g); box.appendChild(ot);
      }
    }
  }

  // ---------- Nuestra historia ----------
  if ($('histTexto')) {
    var H = C.historia || {};
    if (H.titulo) $('histTitulo').textContent = H.titulo;
    if (H.intro) $('histIntro').textContent = H.intro; else $('histIntro').remove();
    var F = H.fundadores || {};
    if (F.foto || F.nombres) {
      $('histFund').hidden = false;
      $('fundCargo').textContent = F.cargo || 'Pastores fundadores';
      if (F.nombres) $('fundNombres').textContent = F.nombres; else $('fundNombres').remove();
      if (F.texto) $('fundTexto').textContent = F.texto; else $('fundTexto').remove();
      if (F.foto) { $('fundFoto').src = F.foto; $('fundFoto').alt = (F.cargo || 'Pastores fundadores') + (F.nombres ? ' ' + F.nombres : ''); }
      else $('fundFoto').parentNode.remove();
    }
    VPE.parrafos(H.texto || '', $('histTexto'));
    if (H.texto && (C.textos || {}).historia_firma) $('histTexto').appendChild(el('p', 'hist__firma', (C.textos || {}).historia_firma));
  }

  // ---------- Página de un grupo ----------
  if ($('grDetalle')) {
    var gid = new URLSearchParams(location.search).get('g') || '';
    var grupos = (C.grupos || []).filter(function (x) { return x && x.nombre; });
    var gi = -1; grupos.forEach(function (x, i) { if (x.id === gid) gi = i; });
    var gbox = $('grDetalle');
    if (gi < 0) {
      var gn = el('div', 'contenedor evd__nada');
      gn.appendChild(el('h1', 'titulo', 'No encontramos ese grupo'));
      gn.appendChild(el('p', 'bajada', 'Puede que haya cambiado de nombre. Revisa todos los grupos en la página principal.'));
      var gv = el('a', 'btn', 'Ver los grupos'); gv.href = 'index.html#grupos'; gv.style.marginTop = '1.5rem'; gn.appendChild(gv);
      gbox.appendChild(gn);
    } else {
      var G = grupos[gi];
      document.title = G.nombre + ' · ' + (I.nombre || 'ICMP Villa Paraguay');
      var gmd = document.querySelector('meta[name="description"]'); if (gmd && G.texto) gmd.content = G.texto;
      // Portada del grupo: su foto de fondo o el degradé de su tarjeta
      var hero = el('section', 'gr__hero' + (G.foto ? ' gr__hero--foto' : '') + (G.portada ? ' gr__hero--portada' : ''));
      hero.style.setProperty('--tono', gi);
      if (G.foto) { var hf = el('img', 'gr__fondo'); hf.src = G.foto; hf.alt = ''; hero.appendChild(hf); }
      else hero.appendChild(el('span', 'grupo__inicial', G.nombre.replace(/\s*VP\s*/i, '').charAt(0)));
      var hin = el('div', 'contenedor gr__hero-in');
      var vol = el('a', 'volver volver--luz'); vol.href = 'index.html#grupos'; vol.innerHTML = '<span aria-hidden="true">←</span> '; vol.appendChild(document.createTextNode(VP.t('grupo_volver'))); hin.appendChild(vol);
      if (G.para) hin.appendChild(el('p', 'kicker kicker--luz', G.para));
      hin.appendChild(el('h1', 'gr__tit', G.nombre));
      if (G.lema) hin.appendChild(el('p', 'gr__lema', G.lema));
      if (G.texto) hin.appendChild(el('p', 'gr__res', G.texto));
      hero.appendChild(hin); gbox.appendChild(hero);

      // La imagen destacada va justo bajo la portada, a todo el ancho
      if (G.portada) {
        var gp = el('figure', 'gr__portada');
        var gpi = el('img'); gpi.src = G.portada; gpi.alt = G.portadaAlt || G.nombre; gpi.decoding = 'async';
        gpi.onerror = function () { gp.remove(); };
        gp.appendChild(gpi); gbox.appendChild(gp);
      }
      var gc = el('div', 'contenedor');
      var gcu = el('div', 'evd__cuerpo gr__cuerpo');
      var gd = el('div', 'evd__desc revelar'); gd.appendChild(el('h2', '', VP.t('grupo_quienes')));
      if (G.detalle) VPE.parrafos(G.detalle, gd);
      else gd.appendChild(el('p', '', G.texto || 'Pronto compartiremos más de este grupo.'));
      gcu.appendChild(gd);
      if (G.cuando || G.lugar || G.encargados || I.email || I.whatsapp) {
        var ga = el('aside', 'evd__datos revelar'); ga.appendChild(el('h2', '', VP.t('grupo_cuando')));
        if (G.cuando) ga.appendChild(dato('reloj', G.cuando));
        if (G.lugar) ga.appendChild(dato('pin', G.lugar));
        if (G.encargados) ga.appendChild(dato('gente', VP.t('grupo_cargo'), G.encargados));
        botonesContacto(ga, VP.t('grupo_participar'), 'btn', 'Quiero participar en ' + G.nombre, VP.t('msj_grupo').split('{nombre}').join(G.nombre));
        gcu.appendChild(ga);
      }
      gc.appendChild(gcu);
      var fotos = (G.fotos || []).filter(function (f) { return f && f.src; });
      if (fotos.length) {
        var gal = el('section', 'gr__galeria');
        gal.appendChild(el('h2', 'titulo', VP.t('grupo_fotos')));
        var gg = el('div', 'gr__fotos gr__fotos--' + Math.min(fotos.length, 4));
        fotos.forEach(function (f, i) {
          var fig = el('figure', 'gr__foto revelar'); fig.style.setProperty('--retardo', i * 80 + 'ms');
          var im = el('img'); im.src = f.src; im.alt = f.alt || ''; im.loading = 'lazy'; im.decoding = 'async';
          im.onerror = function () { fig.remove(); if (!gg.children.length) gal.remove(); };
          fig.appendChild(im); gg.appendChild(fig);
        });
        gal.appendChild(gg); gc.appendChild(gal);
      }
      var otrosG = grupos.filter(function (x) { return x !== G; });
      if (otrosG.length) {
        var og = el('section', 'gr__otros'); var oh = el('h2', 'titulo'); VP.marcado(oh, VP.t('grupo_otros')); og.appendChild(oh);
        var ol = el('div', 'grupos__grid');
        otrosG.forEach(function (x) {
          var k = grupos.indexOf(x);
          var c = el('a', 'grupo grupo--chico' + (x.foto ? ' grupo--foto' : '')); c.href = 'grupo.html?g=' + encodeURIComponent(x.id);
          c.style.setProperty('--tono', k);
          if (x.foto) { var xi = el('img'); xi.src = x.foto; xi.alt = ''; xi.loading = 'lazy'; c.appendChild(xi); }
          else c.appendChild(el('span', 'grupo__inicial', x.nombre.replace(/\s*VP\s*/i, '').charAt(0)));
          var cb = el('div', 'grupo__cuerpo'); cb.appendChild(el('p', 'grupo__para', x.para || '')); cb.appendChild(el('h3', '', x.nombre));
          cb.appendChild(el('span', 'grupo__mas', VP.t('grupo_mas') + ' →'));
          c.appendChild(cb); ol.appendChild(c);
        });
        og.appendChild(ol); gc.appendChild(og);
      }
      gbox.appendChild(gc);
    }
  }

  // Revelado al hacer scroll
  var items = document.querySelectorAll('.revelar');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('visto'); io.unobserve(x.target); } });
    }, { threshold: 0.1 });
    items.forEach(function (n) { io.observe(n); });
  } else items.forEach(function (n) { n.classList.add('visto'); });
});
