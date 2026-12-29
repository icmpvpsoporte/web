/* ICMP Villa Paraguay — ventana "Conversemos" en todas las páginas públicas */
VP.listo(function () {
  'use strict';
  var C = window.CONFIG || {}, I = C.iglesia || {};
  if (!C.conversemos) return;
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
  var caja = document.createElement('div');
  caja.innerHTML = '<div class="charla" id="charla" hidden>' +
    '  <div class="charla__panel" id="charlaPanel" role="dialog" aria-modal="false" aria-labelledby="charlaTit" hidden>' +
    '    <div class="charla__cab">' +
    '      <span class="charla__ava"><img src="assets/img/libro-blanco.png" alt=""><i></i></span>' +
    '      <div><strong id="charlaTit">Conversemos</strong><small>Te responderemos tan pronto como podamos</small></div>' +
    '      <button class="charla__cerrar" id="charlaCerrar" type="button" aria-label="Cerrar">×</button>' +
    '    </div>' +
    '    <div class="charla__msgs" id="charlaMsgs" aria-live="polite"></div>' +
    '    <form class="charla__form" id="charlaForm">' +
    '      <input id="charlaTxt" type="text" placeholder="Escribe tu mensaje…" aria-label="Escribe tu mensaje" autocomplete="off">' +
    '      <button type="submit" aria-label="Enviar"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M3 20.5 21 12 3 3.5 3 10l12 2-12 2z"/></svg></button>' +
    '    </form>' +
    '  </div>' +
    '  <button class="charla__btn" id="charlaBtn" type="button" aria-expanded="false" aria-controls="charlaPanel">' +
    '    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.2 21.5l4.3-2.1c1.1.3 2.3.5 3.5.5 5.5 0 10-3.9 10-8.7S17.5 3 12 3Zm-4 7.2h8v1.6H8v-1.6Zm0 3h5.5v1.6H8v-1.6Z"/></svg>' +
    '    <span>Conversemos</span>' +
    '  </button>' +
    '</div>';
  document.body.appendChild(caja.firstChild);
  // Rótulos editables (como texto, nunca como HTML)
  (function (V) {
    if (V.titulo) $('charlaTit').textContent = V.titulo;
    if (V.subtitulo !== undefined) $('charlaTit').nextElementSibling.textContent = V.subtitulo;
    if (V.boton) $('charlaBtn').querySelector('span').textContent = V.boton;
    if (V.placeholder) $('charlaTxt').placeholder = V.placeholder;
  })(C.conversemos);
  var yt = (C.redes || []).filter(function (r) { return /youtube/i.test(r.nombre) && r.url; })[0];
  var maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([I.direccion, I.comuna].filter(Boolean).join(', '));
  // Baja a la sección si está en esta página; si no, va a la portada
  var ir = function (id) { if ($(id)) location.hash = id; else location.href = 'index.html#' + id; };

  // Ventana "Conversemos"
  var CV = C.conversemos;
  if (CV) {
    var charla = $('charla'), panel = $('charlaPanel'), msgs = $('charlaMsgs'), cbtn = $('charlaBtn');
    charla.hidden = false;
    var ytUrl = yt ? yt.url.replace(/\/+$/, '') : '';
    var mailto = function (asunto, cuerpo) {
      return 'mailto:' + I.email + '?subject=' + encodeURIComponent(asunto + ' · web') + '&body=' + encodeURIComponent(cuerpo || 'Hola, les escribo desde la web.\n\n');
    };
    // Chat en vivo (tawk.to). Se carga solo cuando la persona toca "Chatear con alguien".
    var tawk = C.tawk || '', tawkListo = false, tawkPedido = false;
    var cargarTawk = function (abrirlo) {
      tawkPedido = tawkPedido || abrirlo;
      var api = window.Tawk_API = window.Tawk_API || {};
      if (tawkListo) { if (abrirlo) { api.showWidget(); api.maximize(); } return; }
      if ($('tawkJs')) return;
      window.Tawk_LoadStart = new Date();
      api.onBeforeLoad = function () { if (!tawkPedido) api.hideWidget(); };
      api.onLoad = function () {
        tawkListo = true;
        if (tawkPedido) { api.showWidget(); api.maximize(); } else api.hideWidget();
      };
      // Al cerrar su ventana se oculta su burbuja, para que no tape "Conversemos"
      api.onChatMinimized = function () { api.hideWidget(); charla.hidden = false; };
      api.onChatMaximized = function () { charla.hidden = true; };
      api.onChatMessageAgent = function () { api.showWidget(); api.maximize(); };
      var s = document.createElement('script');
      s.id = 'tawkJs'; s.async = true; s.src = 'https://embed.tawk.to/' + tawk; s.charset = 'UTF-8'; s.setAttribute('crossorigin', '*');
      s.onerror = function () { s.remove(); charla.hidden = false; if (abrirlo) burbuja('ella', 'No pudimos abrir el chat en vivo. Escríbenos por correo.', escribir('Escribir', 'Escribir', 'Consulta', VP.t('msj_general'))); };
      document.body.appendChild(s);
    };
    var chatVivo = { texto: CV.chat || 'Chatear con alguien', accion: 1, fn: function () {
      abrir(false); cargarTawk(true);
    } };
    var opciones = function () {
      var l = PREG.map(function (p) { return { texto: p[1], fn: function () { preguntar(p[0], p[1]); } }; });
      return tawk ? [chatVivo].concat(l) : l;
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
      return b;
    };
    // Deja arriba el comienzo de la respuesta, para que se lea sin tener que subir
    var verDesde = function (b) { msgs.scrollTop += b.getBoundingClientRect().top - msgs.getBoundingClientRect().top - 8; };
    // Botones para escribir: WhatsApp (si hay número) y correo
    var escribir = function (textoWsp, textoCorreo, asunto, mensaje) {
      var l = [];
      if (wsp) l.push({ texto: textoWsp + ' por WhatsApp', href: wsp + '?text=' + encodeURIComponent(mensaje), accion: 1 });
      if (I.email) l.push({ texto: textoCorreo + (wsp ? ' por correo' : ''), href: mailto(asunto, mensaje), accion: 1 });
      return l;
    };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var wsp = I.whatsapp ? 'https://wa.me/' + String(I.whatsapp).replace(/\D/g, '') : '';
    var resp = {
      oracion: function () { return [esc(CV.oracion), escribir('Enviar mi petición', 'Enviar mi petición', 'Petición de oración', VP.t('msj_oracion'))]; },
      vivo: function () { return [esc(CV.vivo), [{ texto: 'Ver en vivo en YouTube', href: ytUrl ? ytUrl + '/streams' : '', accion: 1 }, { texto: 'Ver nuestro Instagram', href: '#instagram', fn: function () { abrir(false); ir('instagram'); } }]]; },
      horarios: function () {
        var h = (C.horarios || []).map(function (x) { return '<b>' + esc(x.dia) + ' ' + esc(x.hora) + '</b> · ' + esc(x.nombre); }).join('<br>');
        return [(h || 'Pronto publicaremos nuestros horarios.') + (C.horariosNota ? '<br><small>' + esc(C.horariosNota) + '</small>' : ''), [{ texto: 'Ver horarios', fn: function () { abrir(false); ir('horarios'); } }]];
      },
      donar: function () { return [esc(CV.donar), escribir('Pedir datos', 'Pedir datos para ofrendar', 'Datos para ofrendar', VP.t('msj_ofrenda'))]; },
      direccion: function () { return ['Estamos en <b>' + esc(I.direccion) + '</b>, ' + esc(I.comuna) + '.', [{ texto: 'Cómo llegar', href: maps, accion: 1 }]]; }
    };
    var PREG = [['oracion', CV.pOracion], ['vivo', CV.pVivo], ['horarios', CV.pHorarios], ['donar', CV.pDonar], ['direccion', CV.pDireccion]]
      .filter(function (p) { return p[1]; });   // pregunta vacía = no se ofrece
    var preguntar = function (k, txt) {
      var mia = burbuja('yo', esc(txt));
      setTimeout(function () { var r = resp[k](); burbuja('ella', r[0], r[1]); menu(); verDesde(mia); }, 450);
    };
    var menu = function () {
      burbuja('ella', esc(CV.mas || '¿Te ayudo con algo más?'), opciones());
    };
    var iniciado = false;
    var abrir = function (si) {
      panel.hidden = !si; cbtn.setAttribute('aria-expanded', String(si)); charla.classList.toggle('abierta', si);
      if (si && !iniciado) {
        iniciado = true;
        verDesde(burbuja('ella', esc(CV.saludo), opciones()));
      }
      if (si && window.innerWidth > 700) setTimeout(function () { $('charlaTxt').focus(); }, 50);
    };
    cbtn.addEventListener('click', function () { abrir(panel.hidden); });
    $('charlaCerrar').addEventListener('click', function () { abrir(false); cbtn.focus(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) abrir(false); });
    $('charlaForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = $('charlaTxt').value.trim(); if (!v) return;
      var mia = burbuja('yo', esc(v)); $('charlaTxt').value = '';
      var texto = 'Hola, les escribo desde la web.\n\n' + v + '\n\nMi nombre: \nMi teléfono (opcional): ';
      setTimeout(function () {
        burbuja('ella', esc(wsp ? 'Gracias por escribirnos. Elige cómo enviarnos tu mensaje.' : CV.gracias), escribir('Enviar', 'Enviar mensaje', 'Mensaje desde la web', texto));
        verDesde(mia);
        if (!wsp) VPE.correo(mailto('Mensaje desde la web', texto));
      }, 350);
    });
  }
});
