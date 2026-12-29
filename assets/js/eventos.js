/* ICMP Villa Paraguay — utilidades de eventos (portada y página de detalle). */
window.VPE = (function () {
  'use strict';
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
  var fecha = function (e) { var d = new Date((e.fecha || '') + 'T12:00'); return isNaN(d) ? null : d; };

  // Fecha "jue, 31 de diciembre" o el texto libre que se haya escrito
  var fechaTexto = function (e, larga) {
    if (e.fechaTexto) return e.fechaTexto;
    var d = fecha(e); if (!d) return '';
    var t = DIAS[d.getDay()] + ' ' + d.getDate() + ' de ' + MESES[d.getMonth()];
    if (larga || d.getFullYear() !== new Date().getFullYear()) t += ' ' + d.getFullYear();
    return t.charAt(0).toUpperCase() + t.slice(1);
  };

  // Solo los que no han pasado (si tiene rango, cuenta "fechaFin" si existe), ordenados
  var proximos = function (lista) {
    var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    return (lista || []).filter(function (e) {
      var fin = new Date(((e.fechaFin || e.fecha) || '') + 'T23:59');
      return e.titulo && !isNaN(fin) && fin >= hoy;
    }).sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; });
  };

  // Imagen del evento o, si no tiene, un afiche de diseño propio
  var afiche = function (e, grande) {
    var box = el('div', 'afiche' + (grande ? ' afiche--grande' : ''));
    if (e.imagen) {
      var im = new Image(); im.alt = e.titulo; im.loading = grande ? 'eager' : 'lazy'; im.decoding = 'async'; im.src = e.imagen;
      im.onerror = function () { im.remove(); box.classList.add('afiche--auto'); };
      box.appendChild(im);
      return box;
    }
    box.classList.add('afiche--auto');
    var d = fecha(e);
    var luz = el('div', 'afiche__luz'); luz.setAttribute('aria-hidden', 'true'); box.appendChild(luz);
    var lb = new Image(); lb.src = 'assets/img/libro-blanco.png'; lb.alt = ''; lb.className = 'afiche__libro'; box.appendChild(lb);
    if (d) {
      var f = el('div', 'afiche__fecha');
      f.appendChild(el('strong', '', String(d.getDate())));
      f.appendChild(el('span', '', MESES[d.getMonth()].slice(0, 3)));
      box.appendChild(f);
    }
    box.appendChild(el('p', 'afiche__tit', e.titulo));
    box.appendChild(el('p', 'afiche__pie', ((window.CONFIG || {}).iglesia || {}).nombre || 'ICMP Villa Paraguay'));
    return box;
  };

  var link = function (e) { return 'evento.html?e=' + encodeURIComponent(e.id || ''); };

  var tarjeta = function (e) {
    var c = el('article', 'ev');
    var a = el('a', 'ev__img'); a.href = link(e); a.setAttribute('aria-hidden', 'true'); a.tabIndex = -1;
    a.appendChild(afiche(e)); c.appendChild(a);
    var cu = el('div', 'ev__cuerpo');
    cu.appendChild(el('p', 'ev__fecha', fechaTexto(e)));
    cu.appendChild(el('h3', 'ev__tit', e.titulo));
    if (e.resumen) cu.appendChild(el('p', 'ev__res', e.resumen));
    var b = el('a', 'btn btn--chico ev__btn', VP.t('evento_leer')); b.href = link(e);
    b.setAttribute('aria-label', 'Leer más sobre ' + e.titulo);
    cu.appendChild(b); c.appendChild(cu);
    return c;
  };

  // Texto con párrafos (línea en blanco) y listas (líneas que parten con "- ")
  var parrafos = function (txt, cont) {
    String(txt || '').replace(/\r/g, '').split(/\n\s*\n/).forEach(function (bloque) {
      var lineas = bloque.split('\n').filter(function (l) { return l.trim(); });
      if (!lineas.length) return;
      if (lineas.length === 1 && /^\s*#{2,3}\s+/.test(lineas[0])) {
        cont.appendChild(el('h3', 'desc__sub', lineas[0].replace(/^\s*#{2,3}\s+/, '')));
      } else if (lineas.every(function (l) { return /^\s*>\s?/.test(l); })) {
        var bq = el('blockquote', 'desc__cita');
        lineas.forEach(function (l, i) { if (i) bq.appendChild(document.createElement('br')); bq.appendChild(document.createTextNode(l.replace(/^\s*>\s?/, ''))); });
        cont.appendChild(bq);
      } else if (lineas.every(function (l) { return /^\s*[-•]\s+/.test(l); })) {
        var ul = el('ul');
        lineas.forEach(function (l) { ul.appendChild(el('li', '', l.replace(/^\s*[-•]\s+/, ''))); });
        cont.appendChild(ul);
      } else {
        var p = el('p');
        lineas.forEach(function (l, i) { if (i) p.appendChild(document.createElement('br')); p.appendChild(document.createTextNode(l)); });
        cont.appendChild(p);
      }
    });
  };

  // Correo: en celular se usa la app de correo (mailto). En computador se abre Gmail en una pestaña,
  // porque sin un programa de correo configurado el enlace mailto no hace nada.
  var movil = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var gmail = function (url) {
    var partes = url.slice(7).split('?');
    var q = new URLSearchParams(partes[1] || '');
    return 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(decodeURIComponent(partes[0])) +
      '&su=' + encodeURIComponent(q.get('subject') || '') + '&body=' + encodeURIComponent(q.get('body') || '');
  };
  var correo = function (url) {
    if (movil) location.href = url; else window.open(gmail(url), '_blank', 'noopener');
  };
  // Arma un mailto con asunto y mensaje ya escritos
  var mailto = function (para, asunto, cuerpo) {
    return 'mailto:' + para + '?subject=' + encodeURIComponent(asunto + ' · web') + '&body=' + encodeURIComponent(cuerpo);
  };
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="mailto:"]');
    if (!a || movil || ev.defaultPrevented) return;
    ev.preventDefault();
    correo(a.getAttribute('href'));
  });

  return { correo: correo, mailto: mailto, proximos: proximos, fechaTexto: fechaTexto, afiche: afiche, tarjeta: tarjeta, link: link, parrafos: parrafos };
})();
