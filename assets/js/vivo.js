/* ICMP Villa Paraguay — "Estamos en vivo".
   Pregunta a la función "en-vivo" (Supabase propio) si el canal de YouTube está transmitiendo y, si es así:
   1) pone un botón rojo en el encabezado, 2) muestra un aviso, 3) abre la sección #vivo con el reproductor.
   Cuando termina, todo se oculta solo. Si la función no responde, la web queda igual que siempre.
   El video de YouTube solo se carga cuando la persona toca "Ver". */
window.VP && VP.listo(function () {
  'use strict';
  var C = window.CONFIG || {}, V = C.vivo || {};
  if (!V.canal || !VP.url) return;
  var LOCAL = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var API = (LOCAL && window.VIVO_API) || VP.url + '/functions/v1/en-vivo';
  var CADA = (LOCAL && window.VIVO_CADA) || 60000;       // se vuelve a preguntar cada minuto, solo con la pestaña a la vista
  var YT = 'https://www.youtube-nocookie.com';
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
  var seccion = $('vivo');                                // solo existe en la portada
  var actual = null, fallas = 0, viendo = false, marco = null, recargas = 0, reloj = null, ocupado = false;

  // Saca el identificador de cualquier enlace de YouTube (o el ID pelado)
  var idDe = function (t) {
    t = String(t || '').trim();
    if (/^[\w-]{11}$/.test(t)) return t;
    var m = t.match(/(?:[?&]v=|youtu\.be\/|\/live\/|\/embed\/|\/video\/)([\w-]{11})/);
    return m ? m[1] : '';
  };
  var guardar = function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} };
  var leer = function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  var punto = function () { var p = el('span', 'vivo-punto'); p.setAttribute('aria-hidden', 'true'); return p; };
  var enYoutube = function (id) { return 'https://www.youtube.com/watch?v=' + id; };
  var linkYoutube = function (id, cls) {
    var a = el('a', cls, VP.t('vivo_youtube')); a.href = enYoutube(id); a.target = '_blank'; a.rel = 'noopener';
    return a;
  };

  /* ---------- 1. Botón del encabezado (se ve también en celular) ---------- */
  var pastilla = function (on) {
    var p = $('vivoPastilla');
    if (!on) { if (p) p.remove(); return; }
    if (p) return;
    p = el('a', 'vivo-pastilla'); p.id = 'vivoPastilla'; p.href = seccion ? '#vivo' : 'index.html#vivo';
    p.appendChild(punto()); p.appendChild(document.createTextNode(VP.t('vivo_pastilla')));
    var cont = document.querySelector('.cabecera__in');
    if (cont) cont.insertBefore(p, $('menuBtn'));
  };

  /* ---------- 2. Aviso ---------- */
  var cerrarAviso = function () { var a = $('vivoAviso'); if (a) a.remove(); };
  var avisar = function (d) {
    if ($('vivoAviso') || viendo || leer('icmpvp.vivo.' + d.id)) return;
    var a = el('aside', 'vivo-aviso'); a.id = 'vivoAviso'; a.setAttribute('role', 'status');
    var x = el('button', 'vivo-aviso__x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Cerrar aviso');
    x.addEventListener('click', function () { guardar('icmpvp.vivo.' + d.id, '1'); cerrarAviso(); });
    var k = el('p', 'vivo-rotulo'); k.appendChild(punto()); k.appendChild(document.createTextNode(VP.t('vivo_rotulo')));
    var ac = el('div', 'vivo-aviso__acc');
    var ver = el('a', 'btn btn--luz btn--chico', VP.t('vivo_ver')); ver.href = seccion ? '#vivo' : 'index.html#vivo';
    ver.addEventListener('click', function () {
      guardar('icmpvp.vivo.' + d.id, '1'); cerrarAviso();
      if (seccion && d.insertable !== false) reproducir();
    });
    ac.appendChild(ver); ac.appendChild(linkYoutube(d.id, 'btn btn--vidrio btn--chico'));
    a.appendChild(x); a.appendChild(k);
    a.appendChild(el('p', 'vivo-aviso__tit', V.titulo || 'Estamos transmitiendo'));
    a.appendChild(ac);
    document.body.appendChild(a);
  };

  /* ---------- 3. Sección con el reproductor ---------- */
  var crearMarco = function () {
    var caja = $('vivoCaja'); if (!caja || !actual) return;
    caja.textContent = '';
    var f = el('iframe'); marco = f;
    f.title = 'Transmisión en vivo de ICMP Villa Paraguay';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen; web-share';
    f.setAttribute('allowfullscreen', ''); f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.src = YT + '/embed/' + actual.id + '?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=' + encodeURIComponent(location.origin);
    f.addEventListener('load', function () { f.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'vivo', channel: 'widget' }), YT); });
    caja.appendChild(f);
  };
  var reproducir = function () {
    if (!actual || viendo) return;
    viendo = true; recargas = 0; cerrarAviso(); crearMarco();
  };
  // Si el reproductor se corta (por ejemplo, un cambio de cámara en OBS) y el culto sigue, se vuelve a conectar solo
  window.addEventListener('message', function (e) {
    if (!marco || e.source !== marco.contentWindow || e.origin !== YT) return;
    var d; try { d = JSON.parse(e.data); } catch (x) { return; }
    var est = d.info && d.info.playerState;
    if (est === 1) { recargas = 0; return; }
    if (est !== 0 && d.event !== 'onError') return;
    marco = null;                                          // ignora más mensajes de este reproductor
    if (recargas >= 5) return;
    recargas++;
    setTimeout(function () { consultar(true).then(function () { if (actual && viendo && !marco) crearMarco(); }); }, 4000 * recargas);
  });

  var pintarSeccion = function (d) {
    if (!seccion) return;
    seccion.textContent = ''; marco = null; viendo = false;
    var c = el('div', 'contenedor vivo__in');
    var k = el('p', 'vivo-rotulo'); k.appendChild(punto()); k.appendChild(document.createTextNode(VP.t('vivo_rotulo'))); c.appendChild(k);
    c.appendChild(el('h2', 'titulo titulo--claro vivo__tit', V.titulo || 'Estamos transmitiendo'));
    if (V.texto) c.appendChild(el('p', 'vivo__txt', V.texto));
    var caja = el('div', 'vivo__caja'); caja.id = 'vivoCaja';
    var b = el(d.insertable === false ? 'a' : 'button', 'vivo__poster');
    if (d.insertable === false) { b.href = enYoutube(d.id); b.target = '_blank'; b.rel = 'noopener'; }
    else { b.type = 'button'; b.addEventListener('click', reproducir); }
    b.setAttribute('aria-label', 'Ver la transmisión en vivo');
    var im = new Image(); im.alt = ''; im.src = 'https://i.ytimg.com/vi/' + d.id + '/hqdefault.jpg'; im.onerror = function () { im.remove(); };
    b.appendChild(im);
    var pl = el('span', 'vivo__play'); pl.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5Z"/></svg>'; b.appendChild(pl);
    b.appendChild(el('span', 'vivo__ver', d.insertable === false ? VP.t('vivo_youtube') : VP.t('vivo_ver')));
    caja.appendChild(b); c.appendChild(caja);
    var ac = el('div', 'vivo__acc'); ac.appendChild(linkYoutube(d.id, 'btn btn--vidrio')); c.appendChild(ac);
    seccion.appendChild(c); seccion.hidden = false;
    // Llegó desde otra página con index.html#vivo: la sección recién aparece, hay que bajar a ella
    if (location.hash === '#vivo') setTimeout(function () { seccion.scrollIntoView(); }, 60);
  };
  var terminarSeccion = function () {
    if (!seccion) return;
    if (!viendo) { seccion.hidden = true; seccion.textContent = ''; return; }
    // La persona estaba mirando: no se le borra de golpe
    viendo = false; marco = null;
    var c = seccion.querySelector('.vivo__in'); c.textContent = '';
    c.appendChild(el('h2', 'titulo titulo--claro vivo__tit', VP.t('vivo_fin_titulo')));
    c.appendChild(el('p', 'vivo__txt', VP.t('vivo_fin_texto')));
    var a = el('a', 'btn btn--vidrio', VP.t('vivo_fin_boton')); a.href = 'https://www.youtube.com/channel/' + V.canal; a.target = '_blank'; a.rel = 'noopener';
    var ac = el('div', 'vivo__acc'); ac.appendChild(a); c.appendChild(ac);
  };

  /* ---------- Estado ---------- */
  var aplicar = function (d) {
    if (d && d.vivo === true) {
      fallas = 0;
      if (!actual || actual.id !== d.id) { actual = d; pintarSeccion(d); pastilla(true); }
      avisar(d);
    } else if (d && d.vivo === false && actual) {
      // Dos "no" seguidos antes de cerrar: un corte de segundos no debe sacar a nadie del culto
      if (++fallas >= 2) { fallas = 0; actual = null; pastilla(false); cerrarAviso(); terminarSeccion(); }
    }
    // vivo === null (no se pudo saber): no se cambia nada
  };
  var pedir = function (q) {
    return fetch(API + q).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).catch(function () { return { vivo: null }; });
  };
  var consultar = function (ya) {
    if (ocupado && !ya) return Promise.resolve();
    ocupado = true;
    var manual = idDe(V.enlace);
    return (manual ? pedir('?v=' + manual) : Promise.resolve({ vivo: false })).then(function (d) {
      if (d.vivo === true || V.automatico === false) return d;
      return pedir('').then(function (a) { return a.vivo === false && d.vivo === null ? d : a; });
    }).then(function (d) { ocupado = false; aplicar(d); });
  };
  var ciclo = function () {
    clearTimeout(reloj);
    if (document.hidden) return;
    consultar().then(function () { clearTimeout(reloj); reloj = setTimeout(ciclo, CADA); });
  };
  document.addEventListener('visibilitychange', ciclo);
  ciclo();
});
