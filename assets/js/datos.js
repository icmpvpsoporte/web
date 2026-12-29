/* ICMP Villa Paraguay — carga lo editado en el panel (Supabase propio) sobre config.js.
   Si la base no responde, la web se arma igual con config.js (o con la última copia guardada). */
(function () {
  'use strict';
  var C = window.CONFIG || (window.CONFIG = {});
  var S = C.supabase || {};
  // Partes de la web que el panel puede cambiar (clave = nombre en config.js)
  var EDITABLES = ['aviso', 'vivo', 'iglesia', 'horarios', 'horariosNota', 'eventos', 'pastores', 'historia', 'grupos', 'comunidad', 'versiculo', 'vision', 'mision',
    'textos', 'accesos', 'escuchar', 'instagram', 'redes', 'conversemos'];
  var CACHE = 'icmpvp.ajustes.v1';
  var cola = [], listo = false;
  var slug = function (t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60); };
  var baseGrupos = JSON.parse(JSON.stringify(C.grupos || []));
  // Grupos guardados antes de que existieran sus páginas: se completan con los campos que les falten
  var completarGrupos = function () {
    if (!Array.isArray(C.grupos)) return;
    var usados = {};
    C.grupos.forEach(function (g) {
      if (!g || typeof g !== 'object') return;
      var b = baseGrupos.filter(function (x) { return (x.id && x.id === g.id) || slug(x.nombre) === slug(g.nombre); })[0];
      if (b) Object.keys(b).forEach(function (k) { if (g[k] === undefined) g[k] = JSON.parse(JSON.stringify(b[k])); });
      var id = g.id || slug(g.nombre) || 'grupo';
      while (usados[id]) id += '-2';
      usados[id] = 1; g.id = id;
    });
  };

  /* ---------- Textos fijos (config.textos) ---------- */
  var baseTextos = JSON.parse(JSON.stringify(C.textos || {}));
  // Texto por su nombre; si está vacío, vuelve al original
  var t = function (k) { return (C.textos || {})[k] || baseTextos[k] || ''; };
  var plano = function (s) { return String(s || '').replace(/\*/g, ''); };
  // Escribe un texto dejando *lo marcado* en <em> (sin interpretar HTML)
  var marcado = function (n, txt, cls) {
    n.textContent = '';
    String(txt).split(/\*([^*]+)\*/).forEach(function (p, i) {
      if (!p) return;
      if (i % 2) { var e = document.createElement('em'); if (cls) e.className = cls; e.textContent = p; n.appendChild(e); }
      else n.appendChild(document.createTextNode(p));
    });
    return n;
  };
  var pintarTextos = function () {
    var T = C.textos || {};
    document.querySelectorAll('[data-t]').forEach(function (n) {
      var v = T[n.getAttribute('data-t')];
      if (v === undefined || v === null) return;
      if (String(v).trim()) marcado(n, v);
      else (n.closest('a') || n).style.display = 'none';   // vacío = no se muestra
    });
    var h = document.getElementById('portadaTitulo');
    if (!h) return;
    var lineas = t('portada_titulo').split('\n').filter(function (l) { return l.trim(); });
    if (lineas.length) {
      h.textContent = '';
      lineas.forEach(function (l, i) {
        var s = document.createElement('span'); s.className = 'linea anim'; s.style.setProperty('--d', Math.min(i + 1, 4));
        h.appendChild(marcado(s, l.trim(), 'script')); h.appendChild(document.createTextNode(' '));
      });
    }
    if (T.seo_titulo) document.title = T.seo_titulo;
    var d = document.querySelector('meta[name="description"]'); if (d && T.seo_descripcion) d.content = T.seo_descripcion;
  };
  var raiz = document.documentElement;
  var mostrar = function () { raiz.classList.remove('espera'); };

  var aplicar = function (filas) {
    (filas || []).forEach(function (f) {
      if (EDITABLES.indexOf(f.clave) < 0 || f.valor === null || f.valor === undefined) return;
      var base = C[f.clave], v = f.valor;
      // Objetos: se mezclan para que un campo nuevo de config.js no se pierda
      if (base && typeof base === 'object' && !Array.isArray(base) && typeof v === 'object' && !Array.isArray(v)) {
        var m = {}; Object.keys(base).forEach(function (k) { m[k] = base[k]; });
        Object.keys(v).forEach(function (k) { m[k] = v[k]; });
        C[f.clave] = m;
      } else C[f.clave] = v;
    });
  };
  var terminar = function () {
    if (listo) return; listo = true;
    try { completarGrupos(); } catch (e) { console.error(e); }
    try { pintarTextos(); } catch (e) { console.error(e); }
    mostrar();
    cola.splice(0).forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
  };

  window.VP = {
    url: S.url || '', key: S.publishableKey || '',
    editables: EDITABLES, slug: slug, t: t, plano: plano, marcado: marcado,
    listo: function (fn) { if (listo) fn(); else cola.push(fn); }
  };

  if (!S.url || !S.publishableKey || /[?&]local\b/.test(location.search)) { terminar(); return; }

  raiz.classList.add('espera'); setTimeout(mostrar, 1200);
  var copia = null;
  try { copia = JSON.parse(localStorage.getItem(CACHE) || 'null'); } catch (e) {}
  var plazo = setTimeout(function () { if (copia) aplicar(copia); terminar(); }, 2500);

  fetch(S.url + '/rest/v1/ajustes?select=clave,valor', { headers: { apikey: S.publishableKey }, cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (filas) {
      try { localStorage.setItem(CACHE, JSON.stringify(filas)); } catch (e) {}
      if (!listo) { clearTimeout(plazo); aplicar(filas); terminar(); }
    })
    .catch(function () { if (!listo) { clearTimeout(plazo); if (copia) aplicar(copia); terminar(); } });
})();
