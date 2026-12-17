/* ICMP Villa Paraguay — páginas internas: evento.html y historia.html */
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
    a.innerHTML = ICONOS[r.nombre.toLowerCase()] || ''; a.appendChild(document.createTextNode(r.nombre));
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
    pin: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
  };
  var dato = function (ico, tit, txt) {
    var p = el('div', 'evd__dato'); p.innerHTML = ICO[ico];
    var d = el('div'); d.appendChild(el('strong', '', tit)); if (txt) d.appendChild(el('span', '', txt));
    p.appendChild(d); return p;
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
      document.title = e.titulo + ' · ICMP Villa Paraguay';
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
      var desc = el('div', 'evd__desc'); desc.appendChild(el('h2', '', 'Acerca del evento'));
      VPE.parrafos(e.descripcion || e.resumen || '', desc); cu.appendChild(desc);
      var dat = el('aside', 'evd__datos'); dat.appendChild(el('h2', '', 'Horario y ubicación'));
      dat.appendChild(dato('cal', fecha));
      if (e.hora) dat.appendChild(dato('reloj', e.hora));
      if (e.lugar || e.direccion) dat.appendChild(dato('pin', e.lugar || e.direccion, e.lugar ? e.direccion : ''));
      if (e.direccion) {
        var bm = el('a', 'btn', 'Cómo llegar'); bm.href = 'https://www.google.com/maps/search/?api=1&query=' + q(e.direccion); bm.target = '_blank'; bm.rel = 'noopener'; dat.appendChild(bm);
      }
      if (I.email) {
        var bc = el('a', 'btn btn--linea', 'Escríbenos'); bc.href = 'mailto:' + I.email + '?subject=' + q('Consulta: ' + e.titulo); dat.appendChild(bc);
      }
      cu.appendChild(dat); box.appendChild(cu);
      if (e.direccion) {
        var mp = el('div', 'evd__mapa'); var fr = el('iframe'); fr.title = 'Mapa: ' + (e.lugar || e.direccion);
        fr.loading = 'lazy'; fr.referrerPolicy = 'no-referrer-when-downgrade'; fr.src = 'https://maps.google.com/maps?q=' + q(e.direccion) + '&z=16&output=embed';
        mp.appendChild(fr); box.appendChild(mp);
      }
      var otros = VPE.proximos(todos).filter(function (x) { return x !== e; }).slice(0, 3);
      if (otros.length) {
        var ot = el('section', 'evd__otros'); var h = el('h2', 'titulo'); h.innerHTML = 'Otros <em>eventos</em>'; ot.appendChild(h);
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
    if (H.texto) $('histTexto').appendChild(el('p', 'hist__firma', 'Hasta aquí nos ayudó el Señor'));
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
