/* ICMP Villa Paraguay — panel de administración.
   Guarda cada parte de la web como una fila en la tabla "ajustes" de Supabase (proyecto propio de Villa Paraguay).
   Solo puede escribir quien inicie sesión (reglas RLS). Las fotos van al bucket público "fotos". */
(function () {
  'use strict';
  var C = window.CONFIG || {};
  var S = C.supabase || {};
  var $ = function (id) { return document.getElementById(id); };
  var el = function (tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined && txt !== null) e.textContent = txt; return e; };
  var copia = function (v) { return v === undefined ? undefined : JSON.parse(JSON.stringify(v)); };

  if (!S.url || !S.publishableKey || !window.supabase) {
    document.body.innerHTML = '<p style="padding:2rem;font-family:sans-serif">No se pudo cargar la conexión con la base de datos. Revisa tu internet y recarga la página.</p>';
    return;
  }
  var sb = window.supabase.createClient(S.url, S.publishableKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });

  /* ---------- Qué se puede editar ---------- */
  var T = function (k, nombre, ayuda) { return { k: k, t: 'texto', nombre: nombre, ayuda: ayuda }; };
  var A = function (k, nombre, ayuda, filas) { return { k: k, t: 'area', nombre: nombre, ayuda: ayuda, filas: filas }; };
  var F = function (k, nombre, ayuda, carpeta) { return { k: k, t: 'foto', nombre: nombre, ayuda: ayuda, carpeta: carpeta }; };

  // Textos fijos (config.textos). Vacío = no se muestra. Con X, vacío = vuelve al texto original (se ve en gris).
  var ORIG = copia(C.textos || {});
  var X = function (k, nombre, ayuda) { return { k: k, t: 'texto', nombre: nombre, ayuda: ayuda, original: ORIG[k] }; };
  var M = function (k, nombre, ayuda) { return { k: k, t: 'area', nombre: nombre, ayuda: ayuda, filas: 5, original: ORIG[k] }; };
  var DEST = 'Lo que escribas entre *asteriscos* se ve destacado.';
  var TX = function (nombre, campos) { return { clave: 'textos', t: 'objeto', nombre: nombre, campos: campos }; };
  var CAB = function (p, bajada) {
    var l = [T(p + '_kicker', 'Rótulo pequeño de arriba'), T(p + '_titulo', 'Título', DEST)];
    if (bajada) l.push(A(p + '_bajada', 'Texto bajo el título', '', 2));
    return l;
  };
  var ICONOS = [['reloj', 'Reloj'], ['grupo', 'Personas'], ['mano', 'Corazón'], ['play', 'Video'], ['brote', 'Brote'], ['charla', 'Conversación'], ['estrella', 'Estrella']];
  var ICONO = { k: 'icono', t: 'opcion', nombre: 'Ícono', opciones: ICONOS };

  var SECCIONES = [
    { id: 'portada', titulo: 'Portada', ayuda: 'Lo primero que se ve al abrir la web. Si dejas un texto vacío, no se muestra.',
      bloques: [
        TX('', [
          A('portada_titulo', 'Título grande', 'Cada línea que escribas aquí es una línea en la web. Lo que pongas entre *asteriscos* sale con la letra manuscrita.', 4),
          T('portada_kicker', 'Rótulo pequeño de arriba'), T('portada_boton1', 'Botón que baja a los horarios'), T('portada_boton2', 'Botón que abre el mapa')
        ]),
        { clave: 'iglesia', t: 'objeto', campos: [A('lema', 'Frase bajo el título', 'También se ve al pie de la página.', 2)] },
        { clave: 'accesos', t: 'lista', nombre: 'Accesos rápidos (las tarjetas bajo la portada)', item: 'Acceso', etiqueta: 'titulo', max: 6, nuevo: { icono: 'estrella', titulo: '', texto: '', link: '' },
          campos: [ICONO, T('titulo', 'Título'), T('texto', 'Texto'), T('link', 'A dónde lleva', '#horarios, #eventos, #nosotros, #grupos, #escuchar, #instagram, #visitanos, o una dirección que empiece con https://')] }
      ] },
    { id: 'aviso', titulo: 'Aviso al abrir', ayuda: 'Un mensaje que aparece apenas alguien abre la página (por ejemplo, "Iglesia cerrada por arreglos"). Solo se muestra si está activado.',
      bloques: [{ clave: 'aviso', t: 'objeto', campos: [
        { k: 'activo', t: 'si', nombre: 'Mostrar el aviso al abrir la página' },
        T('titulo', 'Título', 'Ej: Iglesia cerrada por arreglos'),
        A('texto', 'Mensaje', 'Una línea en blanco separa párrafos.', 4),
        T('boton', 'Texto del botón (opcional)', 'Ej: Ver cómo llegar'),
        T('link', 'Link del botón (opcional)', 'Una dirección web, o #horarios, #visitanos, etc.')
      ] }, TX('Rótulos del aviso', [X('aviso_rotulo', 'Rótulo pequeño'), X('aviso_cerrar', 'Botón para cerrar')])] },
    { id: 'vivo', titulo: 'En vivo', ayuda: 'Cuando el canal de YouTube transmite en Público, la web lo detecta sola (puede tardar un par de minutos), avisa a los visitantes y muestra el video. Al terminar se oculta sola.',
      bloques: [{ clave: 'vivo', t: 'objeto', campos: [
        { k: 'automatico', t: 'si', nombre: 'Detectar y mostrar los vivos automáticamente' },
        T('titulo', 'Título', 'Ej: Acompáñanos ahora'),
        T('texto', 'Frase (opcional)', 'Ej: Mira la transmisión aquí mismo o en YouTube.'),
        T('enlace', 'Enlace de un vivo Oculto (opcional)', 'Solo para pruebas o vivos que no son públicos. Pega el enlace de YouTube; se muestra mientras esté transmitiendo. Normalmente va vacío.')
      ] }, TX('Rótulos', [X('vivo_pastilla', 'Botón rojo del encabezado'), X('vivo_rotulo', 'Rótulo del aviso'), X('vivo_ver', 'Botón para ver en la web'), X('vivo_youtube', 'Botón de YouTube'),
        X('vivo_fin_titulo', 'Título al terminar'), X('vivo_fin_texto', 'Texto al terminar'), X('vivo_fin_boton', 'Botón al terminar')])] },
    { id: 'eventos', titulo: 'Próximos eventos', ayuda: 'Cada evento tiene su tarjeta en la portada y su página con "Leer más". Los eventos que ya pasaron se ocultan solos.',
      bloques: [{ clave: 'eventos', t: 'lista', item: 'Evento', etiqueta: 'titulo', nuevo: { titulo: '', fecha: '', fechaTexto: '', hora: '', lugar: 'ICMP Villa Paraguay', direccion: (C.iglesia || {}).direccion ? C.iglesia.direccion + ', ' + (C.iglesia.comuna || '') : '', imagen: '', resumen: '', descripcion: '' },
        campos: [
          T('titulo', 'Nombre del evento'),
          { k: 'fecha', t: 'fecha', nombre: 'Fecha (primer día)', ayuda: 'Se usa para ordenar y para ocultarlo cuando pase.' },
          { k: 'fechaFin', t: 'fecha', nombre: 'Último día (opcional)', ayuda: 'Solo si dura varios días.' },
          T('fechaTexto', 'Fecha como se muestra (opcional)', 'Ej: 18 al 22 de enero 2027. Si lo dejas vacío se escribe solo.'),
          T('hora', 'Horario', 'Ej: 19:30 o 10:00 a 13:00'),
          T('lugar', 'Lugar'),
          T('direccion', 'Dirección (para el mapa)', 'Vacío = no se muestra mapa.'),
          F('imagen', 'Imagen o afiche', 'Cuadrada se ve mejor. Sin imagen se crea un afiche automático con los colores de la iglesia.', 'eventos'),
          A('resumen', 'Resumen corto', 'Se ve en la tarjeta de la portada (1 o 2 líneas).', 2),
          A('descripcion', 'Descripción completa', 'Línea en blanco = nuevo párrafo. Una línea que empieza con "- " = punto de lista.', 8)
        ] }, TX('Títulos de la sección en la portada', CAB('eventos', true)),
        TX('Página de cada evento', [X('evento_leer', 'Botón de la tarjeta'), X('evento_volver', 'Link para volver'), X('evento_acerca', 'Título de la descripción'), X('evento_datos', 'Título de los datos'), X('evento_llegar', 'Botón del mapa'), X('evento_escribir', 'Botón de contacto'), X('evento_otros', 'Título de los otros eventos', DEST)])] },
    { id: 'horarios', titulo: 'Horarios', ayuda: 'Las reuniones de la semana.',
      bloques: [
        { clave: 'horarios', t: 'lista', item: 'Reunión', etiqueta: 'nombre', nuevo: { dia: '', hora: '', nombre: '', detalle: '' },
          campos: [T('dia', 'Día', 'Ej: Domingo'), T('hora', 'Hora', 'Ej: 11:00'), T('nombre', 'Nombre', 'Ej: Culto de la mañana'), T('detalle', 'Detalle (opcional)')] },
        { clave: 'horariosNota', t: 'texto', nombre: 'Nota bajo los horarios (opcional)', ayuda: 'Vacío = no se muestra.' },
        TX('Títulos de la sección', CAB('horarios', true))
      ] },
    { id: 'pastores', titulo: 'Pastores', ayuda: 'La sección de los pastores actuales en la portada.',
      bloques: [{ clave: 'pastores', t: 'objeto', campos: [
        T('cargo', 'Cargo', 'Ej: Pastores'), T('nombres', 'Nombres'), A('texto', 'Frase', '', 2),
        F('foto', 'Foto', 'Ideal: foto de la cintura hacia arriba, con fondo liso o sin fondo (PNG). Abajo se difumina sola.', 'pastores')
      ] }, TX('', [T('pastores_kicker', 'Rótulo de la sección')])] },
    { id: 'nosotros', titulo: 'Visión y misión', ayuda: 'La sección "Quiénes somos".',
      bloques: [
        TX('Títulos', CAB('nosotros').concat([T('mision_rotulo', 'Rótulo de la misión')])),
        { clave: 'vision', t: 'objeto', nombre: 'Visión', campos: [A('intro', 'Frase de entrada', '', 2),
          { k: 'puntos', t: 'lista', nombre: 'Puntos de la visión', item: 'Punto', etiqueta: 'titulo', nuevo: { titulo: '', texto: '' }, campos: [T('titulo', 'Título'), A('texto', 'Texto', '', 3)] }] },
        { clave: 'mision', t: 'area', filas: 5, nombre: 'Misión', ayuda: 'Vacío = no se muestra.' },
        { clave: 'versiculo', t: 'objeto', nombre: 'Versículo', campos: [A('texto', 'Texto', '', 2), T('ref', 'Cita', 'Ej: Salmo 119:105')] }
      ] },
    { id: 'historia', titulo: 'Nuestra historia', ayuda: 'La página "Nuestra historia" y su adelanto en la portada.',
      bloques: [{ clave: 'historia', t: 'objeto', campos: [
        T('titulo', 'Título de la página'),
        A('intro', 'Frase de entrada', 'También se ve en la portada.', 2),
        A('texto', 'Historia', 'Línea en blanco = nuevo párrafo.', 12),
        { k: 'fundadores', t: 'objeto', nombre: 'Pastores fundadores', campos: [
          T('cargo', 'Título', 'Ej: Pastores fundadores'), T('nombres', 'Nombres'), A('texto', 'Frase', '', 2),
          F('foto', 'Foto', 'De la cintura hacia arriba. Abajo se difumina sola.', 'historia')
        ] },
        F('portada', 'Foto del adelanto en la portada', 'Horizontal se ve mejor.', 'historia')
      ] }, TX('Títulos', [T('historia_kicker', 'Portada: rótulo pequeño'), T('historia_titulo', 'Portada: título', DEST), T('historia_boton', 'Portada: botón'),
        T('historia_volver', 'Página: link para volver'), T('historia_pag_kicker', 'Página: rótulo pequeño'), T('fundadores_kicker', 'Página: rótulo de los fundadores'), T('historia_firma', 'Página: frase final')])] },
    { id: 'grupos', titulo: 'Grupos', ayuda: 'Los ministerios de la iglesia (VP Kids, Jóvenes, Dorcas, Coro...). Cada grupo tiene su tarjeta en la portada y su propia página.',
      bloques: [{ clave: 'grupos', t: 'lista', item: 'Grupo', etiqueta: 'nombre', nuevo: { nombre: '', para: '', texto: '', foto: '', portada: '', portadaAlt: '', lema: '', detalle: '', cuando: '', lugar: 'ICMP Villa Paraguay', encargados: '', fotos: [] },
        campos: [
          T('nombre', 'Nombre'), T('para', 'Para quién', 'Ej: Niños'),
          A('texto', 'Frase corta', 'Se ve en la tarjeta de la portada y arriba en su página.', 2),
          F('foto', 'Foto de fondo (opcional)', 'Fondo de la tarjeta y de la portada de su página.', 'grupos'),
          F('portada', 'Imagen destacada (opcional)', 'Se muestra completa al entrar a la página del grupo (ej: un afiche o collage).', 'grupos'),
          T('portadaAlt', 'Descripción de la imagen destacada', 'Ej: Collage de fotos de VP Kids'),
          T('lema', 'Lema (opcional)', 'Ej: Una generación que adora'),
          A('detalle', 'Texto de su página', 'Línea en blanco = nuevo párrafo. "## " al inicio = subtítulo. "> " al inicio = cita o versículo. "- " al inicio = punto de lista.', 14),
          T('cuando', 'Cuándo se reúnen', 'Ej: Sábados 18:00'),
          T('lugar', 'Dónde'),
          T('encargados', 'A cargo (opcional)', 'Ej: Hna. María y equipo'),
          { k: 'fotos', t: 'lista', nombre: 'Fotos de su página', item: 'Foto', etiqueta: 'alt', max: 8, nuevo: { src: '', alt: '' },
            campos: [F('src', 'Foto', '', 'grupos'), T('alt', 'Descripción corta', 'Ej: Campamento de verano')] }
        ] }, TX('Títulos de la sección en la portada', CAB('grupos', true)),
        TX('Página de cada grupo', [X('grupo_mas', 'Link de la tarjeta'), X('grupo_volver', 'Link para volver'), X('grupo_quienes', 'Título del texto'), X('grupo_cuando', 'Título de los datos'), X('grupo_cargo', 'Rótulo de encargados'), X('grupo_participar', 'Botón de contacto'), X('grupo_fotos', 'Título de las fotos'), X('grupo_otros', 'Título de los otros grupos', DEST)])] },
    { id: 'fotos', titulo: 'Collage de fotos', ayuda: 'El collage "Una familia que camina junta". La primera foto es la grande. Máximo 5.',
      bloques: [{ clave: 'comunidad', t: 'objeto', campos: [
        T('titulo', 'Título'), A('texto', 'Texto', '', 3),
        { k: 'fotos', t: 'lista', nombre: 'Fotos', item: 'Foto', etiqueta: 'alt', max: 5, nuevo: { src: '', alt: '' },
          campos: [F('src', 'Foto', '', 'collage'), T('alt', 'Descripción corta', 'Para personas con lectores de pantalla. Ej: Culto de jóvenes')] }
      ] }, TX('', [T('comunidad_kicker', 'Rótulo pequeño'), T('comunidad_boton', 'Botón')])] },
    { id: 'escuchar', titulo: 'Te queremos escuchar', ayuda: 'Las tarjetas para pedir oración, conversar, etc. Cada botón abre un correo a la iglesia (y WhatsApp, si hay número).',
      bloques: [TX('Títulos', CAB('escuchar', true)),
        { clave: 'escuchar', t: 'lista', nombre: 'Tarjetas', item: 'Tarjeta', etiqueta: 'titulo', nuevo: { icono: 'estrella', titulo: '', texto: '', boton: '', asunto: '' },
          campos: [ICONO, T('titulo', 'Título'), A('texto', 'Texto', '', 2), T('boton', 'Texto del botón'), T('asunto', 'Asunto del correo', 'Así le llega a la iglesia.')] }] },
    { id: 'instagram', titulo: 'Instagram', ayuda: 'Las publicaciones que pasan en la portada. Las primeras de la lista salen primero.',
      bloques: [
        TX('Títulos', CAB('instagram').concat([T('instagram_boton', 'Botón (se agrega solo el nombre de la cuenta)'), T('instagram_fila1', 'Rótulo de las publicaciones'), T('instagram_fila2', 'Rótulo de los reels')])),
        { clave: 'instagram', t: 'lista', nombre: 'Publicaciones', item: 'Publicación', etiqueta: 'texto', alInicio: true, nuevo: { id: '', tipo: '', fecha: '', texto: '' },
          campos: [T('id', 'Link de la publicación', 'En Instagram: Compartir → Copiar enlace, y pégalo aquí.'), { k: 'tipo', t: 'opcion', nombre: 'Tipo', ayuda: 'Un reel agregado desde aquí se ve como foto fija con el ícono de video.', opciones: [['', 'Foto o carrusel'], ['reel', 'Reel (video)']] },
            T('fecha', 'Fecha', 'Ej: 16 dic'), A('texto', 'Texto', '', 3), T('likes', 'Me gusta (opcional)'), T('comentarios', 'Comentarios (opcional)')] }] },
    { id: 'charla', titulo: 'Ventana "Conversemos"', ayuda: 'El botón flotante con preguntas y respuestas.',
      bloques: [{ clave: 'conversemos', t: 'objeto', campos: [
        T('boton', 'Botón flotante'), T('titulo', 'Título de la ventana'), T('subtitulo', 'Texto bajo el título'), A('saludo', 'Saludo', '', 2), T('mas', 'Pregunta después de responder'), T('chat', 'Botón del chat en vivo'), T('placeholder', 'Texto de ayuda para escribir'),
        T('pOracion', 'Pregunta: oración', 'Una pregunta vacía no se ofrece.'), A('oracion', 'Respuesta: oración', '', 2),
        T('pVivo', 'Pregunta: en vivo'), A('vivo', 'Respuesta: en vivo', '', 2),
        T('pHorarios', 'Pregunta: horarios', 'La respuesta sale sola de la sección Horarios.'),
        T('pDonar', 'Pregunta: ofrendas'), A('donar', 'Respuesta: ofrendas', '', 3),
        T('pDireccion', 'Pregunta: dirección', 'La respuesta sale sola de Datos de contacto.'),
        A('gracias', 'Respuesta cuando alguien escribe un mensaje', '', 2)
      ] }] },
    { id: 'datos', titulo: 'Datos de contacto', ayuda: 'Dirección, correo, WhatsApp, redes sociales y la sección "Visítanos".',
      bloques: [
        { clave: 'iglesia', t: 'objeto', campos: [
          T('nombre', 'Nombre de la iglesia', 'El logo no cambia: es una imagen.'), T('direccion', 'Dirección', 'Ej: Lo Cañas 8622'), T('comuna', 'Comuna', 'Ej: San Ramón, Santiago'),
          T('email', 'Correo de contacto'), T('whatsapp', 'WhatsApp (opcional)', 'Solo números con código de país, ej: 56912345678'),
          F('fachada', 'Foto del templo', 'Horizontal se ve mejor. Sale en "Visítanos".', 'templo'), T('fachadaAlt', 'Descripción de la foto', 'Para personas con lectores de pantalla.')
        ] },
        { clave: 'redes', t: 'lista', nombre: 'Redes sociales', item: 'Red', etiqueta: 'nombre', nuevo: { nombre: '', url: '' }, campos: [T('nombre', 'Nombre', 'Instagram, Facebook y YouTube llevan su ícono.'), T('url', 'Dirección', 'Vacío = no se muestra. Debe empezar con https://')] },
        TX('Sección "Visítanos"', [T('visita_kicker', 'Rótulo pequeño'), T('visita_titulo', 'Título', DEST), T('visita_boton_mapa', 'Botón del mapa'), T('visita_boton_wsp', 'Botón de WhatsApp'), T('visita_boton_correo', 'Botón de correo'), T('visita_siguenos', 'Rótulo de las redes'), T('visita_pie_foto', 'Texto sobre la foto')])
      ] },
    { id: 'menu', titulo: 'Menú y pie de página', ayuda: 'Los nombres de los links. Si dejas uno vacío, ese link se quita.',
      bloques: [
        TX('Menú de arriba', [T('menu_horarios', 'Horarios'), T('menu_eventos', 'Eventos'), T('menu_historia', 'Nuestra historia'), T('menu_grupos', 'Grupos'), T('menu_instagram', 'Instagram'), T('menu_visitanos', 'Visítanos')]),
        TX('Pie de página', [T('pie_titulo', 'Título de la lista'), T('pie_horarios', 'Horarios'), T('pie_eventos', 'Eventos'), T('pie_historia', 'Nuestra historia'), T('pie_nosotros', 'Visión y misión'), T('pie_grupos', 'Grupos'), T('pie_escuchar', 'Te queremos escuchar'), T('pie_instagram', 'Instagram'), T('pie_visitanos', 'Visítanos')])
      ] },
    { id: 'mensajes', titulo: 'Mensajes y Google', ayuda: 'Los mensajes que el visitante encuentra ya escritos al contactarlos, y cómo aparece la web en Google.',
      bloques: [
        TX('Mensajes ya escritos', [M('msj_general', 'Mensaje general'), M('msj_oracion', 'Pedir oración'), M('msj_ofrenda', 'Pedir datos para ofrendar'), M('msj_grupo', 'Participar en un grupo', '{nombre} se cambia por el nombre del grupo.'), M('msj_evento', 'Consulta por un evento', '{nombre} se cambia por el nombre del evento.')]),
        TX('Google', [X('seo_titulo', 'Título de la página', 'También es el nombre de la pestaña.'), { k: 'seo_descripcion', t: 'area', nombre: 'Descripción', filas: 3, original: ORIG.seo_descripcion, ayuda: 'Google puede tardar días en mostrar el cambio.' }])
      ] }
  ];

  /* ---------- Estado ---------- */
  var datos = {};        // valores actuales (config.js + lo guardado)
  var guardado = {};     // lo último guardado, para saber si hay cambios
  var actual = null;     // sección abierta

  var toast = function (txt, malo) {
    var t = $('toast'); t.textContent = txt; t.className = 'aviso-toast' + (malo ? ' aviso-toast--malo' : ''); t.hidden = false;
    clearTimeout(toast.h); toast.h = setTimeout(function () { t.hidden = true; }, malo ? 6000 : 3000);
  };
  var hayCambios = function () {
    if (!actual) return false;
    return actual.bloques.some(function (b) { return JSON.stringify(datos[b.clave]) !== JSON.stringify(guardado[b.clave]); });
  };
  var marcar = function () { $('btnGuardar').disabled = !hayCambios(); };

  /* ---------- Fotos: se achican y se suben como webp ---------- */
  var achicar = function (archivo, max) {
    return new Promise(function (ok, mal) {
      var url = URL.createObjectURL(archivo), im = new Image();
      im.onload = function () {
        var k = Math.min(1, max / Math.max(im.width, im.height));
        var cv = document.createElement('canvas'); cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
        cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
        cv.toBlob(function (b) { b ? ok(b) : mal(new Error('No se pudo convertir la imagen')); }, 'image/webp', 0.84);
      };
      im.onerror = function () { mal(new Error('Ese archivo no es una imagen válida')); };
      im.src = url;
    });
  };
  var subir = function (archivo, carpeta) {
    return achicar(archivo, 1600).then(function (blob) {
      var ruta = carpeta + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '.webp';
      return sb.storage.from('fotos').upload(ruta, blob, { contentType: 'image/webp', cacheControl: '31536000', upsert: false })
        .then(function (r) { if (r.error) throw r.error; return sb.storage.from('fotos').getPublicUrl(ruta).data.publicUrl; });
    });
  };

  /* ---------- Formularios ---------- */
  var slug = function (t) { return String(t || 'evento').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'evento'; };

  var campo = function (def, obj, cambio) {
    var caja = el('div', 'campo campo--' + def.t);
    var lab = el('label', 'campo__nombre', def.nombre || '');
    var idc = 'c' + Math.random().toString(36).slice(2, 9); lab.htmlFor = idc;
    var ayuda = def.ayuda ? el('p', 'campo__ayuda', def.ayuda) : null;
    var v = obj[def.k];

    if (def.t === 'si') {
      var ch = el('input'); ch.type = 'checkbox'; ch.id = idc; ch.checked = !!v;
      ch.addEventListener('change', function () { obj[def.k] = ch.checked; cambio(); });
      var fila = el('label', 'interruptor'); fila.htmlFor = idc; fila.appendChild(ch); fila.appendChild(el('span', 'interruptor__pista')); fila.appendChild(el('span', '', def.nombre));
      caja.appendChild(fila); return caja;
    }
    if (def.t === 'objeto') {
      if (!obj[def.k] || typeof obj[def.k] !== 'object') obj[def.k] = {};
      var fs = el('fieldset', 'grupo'); fs.appendChild(el('legend', '', def.nombre));
      def.campos.forEach(function (d) { fs.appendChild(campo(d, obj[def.k], cambio)); });
      return fs;
    }
    if (def.t === 'lista') { if (!Array.isArray(obj[def.k])) obj[def.k] = []; return lista(def, obj[def.k], cambio); }

    caja.appendChild(lab);
    if (def.t === 'opcion') {
      var sel = el('select'); sel.id = idc;
      def.opciones.forEach(function (o) { var op = el('option', '', o[1]); op.value = o[0]; sel.appendChild(op); });
      sel.value = v || def.opciones[0][0];
      sel.addEventListener('change', function () { obj[def.k] = sel.value; cambio(); });
      caja.appendChild(sel);
    } else if (def.t === 'foto') {
      var vista = el('div', 'foto');
      var img = el('img'); img.alt = ''; var sin = el('span', 'foto__sin', 'Sin foto');
      var pintar = function () { var u = obj[def.k]; img.hidden = !u; sin.hidden = !!u; if (u) img.src = u; };
      var file = el('input'); file.type = 'file'; file.accept = 'image/*'; file.id = idc; file.hidden = true;
      var bS = el('button', 'boton boton--chico', 'Subir foto'); bS.type = 'button';
      var bQ = el('button', 'enlace', 'Quitar'); bQ.type = 'button';
      bS.addEventListener('click', function () { file.click(); });
      bQ.addEventListener('click', function () { obj[def.k] = ''; pintar(); cambio(); });
      file.addEventListener('change', function () {
        var f = file.files[0]; if (!f) return;
        bS.disabled = true; bS.textContent = 'Subiendo…';
        subir(f, def.carpeta || 'varias').then(function (u) { obj[def.k] = u; pintar(); cambio(); toast('Foto subida. Recuerda presionar "Guardar cambios".'); })
          .catch(function (e) { toast('No se pudo subir la foto: ' + (e.message || e), true); })
          .then(function () { bS.disabled = false; bS.textContent = 'Subir foto'; file.value = ''; });
      });
      vista.appendChild(img); vista.appendChild(sin);
      var acc = el('div', 'foto__acc'); acc.appendChild(bS); acc.appendChild(bQ); acc.appendChild(file);
      caja.appendChild(vista); caja.appendChild(acc); pintar();
    } else {
      var inp = el(def.t === 'area' ? 'textarea' : 'input'); inp.id = idc;
      if (def.t === 'area') inp.rows = def.filas || 3; else inp.type = def.t === 'fecha' ? 'date' : 'text';
      inp.value = v === undefined || v === null ? '' : v;
      if (def.original) inp.placeholder = def.original;
      inp.addEventListener('input', function () { obj[def.k] = inp.value; cambio(); });
      caja.appendChild(inp);
    }
    if (ayuda) caja.appendChild(ayuda);
    return caja;
  };

  var lista = function (def, arr, cambio) {
    var fs = el('fieldset', 'grupo grupo--lista'); if (def.nombre) fs.appendChild(el('legend', '', def.nombre));
    var cont = el('div', 'items'); fs.appendChild(cont);
    var agregar = el('button', 'boton boton--linea', '+ Agregar ' + (def.item || '').toLowerCase()); agregar.type = 'button';
    var pintar = function (abrir) {
      cont.innerHTML = '';
      arr.forEach(function (it, i) {
        var d = el('details', 'item'); if (i === abrir) d.open = true;
        var s = el('summary'); var nom = it[def.etiqueta] || '(' + (def.item || 'Elemento') + ' sin nombre)';
        s.appendChild(el('span', 'item__n', String(i + 1))); s.appendChild(el('span', 'item__tit', nom));
        if (it.fecha) s.appendChild(el('span', 'item__extra', it.fecha));
        d.appendChild(s);
        var cuerpo = el('div', 'item__cuerpo');
        def.campos.forEach(function (c) {
          cuerpo.appendChild(campo(c, it, function () { if (c.k === def.etiqueta) s.querySelector('.item__tit').textContent = it[def.etiqueta] || '(sin nombre)'; cambio(); }));
        });
        var acc = el('div', 'item__acc');
        var sube = el('button', 'enlace', '↑ Subir'), baja = el('button', 'enlace', '↓ Bajar'), borra = el('button', 'enlace enlace--malo', 'Eliminar');
        [sube, baja, borra].forEach(function (b) { b.type = 'button'; });
        sube.disabled = i === 0; baja.disabled = i === arr.length - 1;
        sube.addEventListener('click', function () { arr.splice(i - 1, 0, arr.splice(i, 1)[0]); pintar(i - 1); cambio(); });
        baja.addEventListener('click', function () { arr.splice(i + 1, 0, arr.splice(i, 1)[0]); pintar(i + 1); cambio(); });
        borra.addEventListener('click', function () {
          if (!window.confirm('¿Eliminar "' + nom + '"? Se quita al presionar "Guardar cambios".')) return;
          arr.splice(i, 1); pintar(); cambio();
        });
        acc.appendChild(sube); acc.appendChild(baja); acc.appendChild(borra);
        cuerpo.appendChild(acc); d.appendChild(cuerpo); cont.appendChild(d);
      });
      if (!arr.length) cont.appendChild(el('p', 'suave', 'Todavía no hay elementos.'));
      agregar.hidden = def.max && arr.length >= def.max;
    };
    agregar.addEventListener('click', function () { if (def.alInicio) arr.unshift(copia(def.nuevo || {})); else arr.push(copia(def.nuevo || {})); pintar(def.alInicio ? 0 : arr.length - 1); cambio(); });
    fs.appendChild(agregar); pintar();
    return fs;
  };

  var abrirSeccion = function (sec) {
    if (actual && hayCambios() && !window.confirm('Tienes cambios sin guardar en "' + actual.titulo + '". ¿Salir sin guardar?')) return;
    if (actual) actual.bloques.forEach(function (b) { datos[b.clave] = copia(guardado[b.clave]); });
    actual = sec;
    [].forEach.call($('menu').children, function (b) { b.classList.toggle('activo', b.dataset.id === sec.id); });
    $('secTitulo').textContent = sec.titulo; $('secAyuda').textContent = sec.ayuda || '';
    var f = $('formulario'); f.innerHTML = '';
    sec.bloques.forEach(function (b) {
      var envoltura = { v: datos[b.clave] };
      if (b.t === 'objeto') {
        if (!envoltura.v || typeof envoltura.v !== 'object') envoltura.v = {};
        var fs = el('fieldset', 'grupo grupo--raiz'); if (b.nombre) fs.appendChild(el('legend', '', b.nombre));
        b.campos.forEach(function (c) { fs.appendChild(campo(c, envoltura.v, marcar)); });
        f.appendChild(fs);
      } else if (b.t === 'lista') {
        if (!Array.isArray(envoltura.v)) envoltura.v = [];
        f.appendChild(lista(b, envoltura.v, marcar));
      } else {
        f.appendChild(campo({ k: 'v', t: b.t, nombre: b.nombre, ayuda: b.ayuda, filas: b.filas }, envoltura, marcar));
        // el campo suelto escribe en envoltura.v: se copia al guardar
      }
      b._env = envoltura; datos[b.clave] = envoltura.v;
      Object.defineProperty(b, '_leer', { value: function () { return envoltura.v; }, configurable: true });
    });
    marcar();
    if (window.innerWidth < 900) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Los campos sueltos (texto) cambian envoltura.v; esta función sincroniza antes de comparar/guardar
  var sincronizar = function () { if (actual) actual.bloques.forEach(function (b) { if (b._leer) datos[b.clave] = b._leer(); }); };
  var marcarBase = marcar;
  marcar = function () { sincronizar(); marcarBase(); };

  var guardar = function () {
    sincronizar();
    // Varios bloques de una sección pueden compartir la misma fila ("textos"): se guarda una sola vez
    var vistas = {};
    var filas = actual.bloques.filter(function (b) { return !vistas[b.clave] && (vistas[b.clave] = 1); }).map(function (b) {
      var v = copia(datos[b.clave]);
      if (b.clave === 'eventos') {
        var usados = {};
        v = v.filter(function (e) { return e.titulo && e.titulo.trim(); }).map(function (e) {
          var id = e.id || slug(e.titulo + (e.fecha ? '-' + e.fecha.slice(0, 4) : ''));
          while (usados[id]) id += '-2';
          usados[id] = 1; e.id = id; return e;
        });
        var sinFecha = v.filter(function (e) { return !e.fecha; });
        if (sinFecha.length) throw new Error('Falta la fecha en: ' + sinFecha.map(function (e) { return e.titulo; }).join(', '));
      }
      if (b.clave === 'grupos') {
        var usadosG = {};
        v = v.filter(function (g) { return g.nombre && g.nombre.trim(); }).map(function (g) {
          var id = g.id || slug(g.nombre);
          while (usadosG[id]) id += '-2';
          usadosG[id] = 1; g.id = id;
          if (Array.isArray(g.fotos)) g.fotos = g.fotos.filter(function (f) { return f && f.src; });
          return g;
        });
      }
      if (b.clave === 'instagram') {
        v = v.map(function (p) {
          var m = String(p.id || '').match(/\/(p|reel|reels|tv)\/([\w-]+)/);
          if (m) { p.id = m[2]; if (m[1] !== 'p') p.tipo = 'reel'; }
          p.id = String(p.id || '').trim();
          ['likes', 'comentarios'].forEach(function (k) { p[k] = parseInt(String(p[k] || '').replace(/\D/g, ''), 10) || 0; });
          return p;
        }).filter(function (p) { return p.id || p.texto; });
        var malos = v.filter(function (p) { return !/^[\w-]{5,}$/.test(p.id); });
        if (malos.length) throw new Error('Revisa el link de Instagram de: ' + malos.map(function (p) { return (p.texto || 'publicación sin texto').slice(0, 40); }).join(', '));
      }
      if (b.clave === 'redes') {
        var sinHttps = v.filter(function (r) { return r.url && !/^https?:\/\//i.test(r.url.trim()); });
        if (sinHttps.length) throw new Error('La dirección debe empezar con https:// en: ' + sinHttps.map(function (r) { return r.nombre || r.url; }).join(', '));
      }
      return { clave: b.clave, valor: v === undefined ? null : v };
    });
    var btn = $('btnGuardar'); btn.disabled = true; btn.textContent = 'Guardando…';
    // De "textos" se guarda solo lo que es distinto del original
    var envio = filas.map(function (f) {
      if (f.clave !== 'textos') return f;
      var d = {}; Object.keys(f.valor).forEach(function (k) { if (f.valor[k] !== ORIG[k]) d[k] = f.valor[k]; });
      return { clave: 'textos', valor: d };
    });
    return sb.from('ajustes').upsert(envio, { onConflict: 'clave' }).then(function (r) {
      if (r.error) throw r.error;
      filas.forEach(function (f) { guardado[f.clave] = copia(f.valor); datos[f.clave] = copia(f.valor); });
      try { localStorage.removeItem('icmpvp.ajustes.v1'); } catch (e) {}
      toast('Guardado. Ya se ve en la web.');
      var sec = actual; actual = null; abrirSeccion(sec);
    }).catch(function (e) {
      toast('No se pudo guardar: ' + (e.message || e) + '. Si dice "JWT" o "permission", cierra sesión y vuelve a entrar.', true);
    }).then(function () { btn.textContent = 'Guardar cambios'; marcar(); });
  };

  var cargar = function () {
    SECCIONES.forEach(function (s) { s.bloques.forEach(function (b) { datos[b.clave] = copia(C[b.clave]); }); });
    return sb.from('ajustes').select('clave, valor').then(function (r) {
      if (r.error) throw r.error;
      (r.data || []).forEach(function (f) {
        var base = datos[f.clave];
        if (base && typeof base === 'object' && !Array.isArray(base) && f.valor && typeof f.valor === 'object' && !Array.isArray(f.valor)) {
          Object.keys(f.valor).forEach(function (k) { base[k] = f.valor[k]; });
        } else datos[f.clave] = f.valor;
      });
      // Grupos guardados antes de tener página propia: se completan con los campos de ejemplo que les falten
      if (Array.isArray(datos.grupos)) datos.grupos.forEach(function (g) {
        var b = (C.grupos || []).filter(function (x) { return (x.id && x.id === g.id) || slug(x.nombre) === slug(g.nombre); })[0];
        if (b) Object.keys(b).forEach(function (k) { if (g[k] === undefined) g[k] = copia(b[k]); });
      });
      Object.keys(datos).forEach(function (k) { guardado[k] = copia(datos[k]); });
    });
  };

  /* ---------- Pantallas ---------- */
  var ver = function (cual) { ['vistaEntrar', 'vistaClave', 'vistaPanel'].forEach(function (v) { $(v).hidden = v !== cual; }); };
  var iniciado = false;
  var entrarPanel = function (sesion) {
    $('quien').textContent = sesion.user.email;
    if (iniciado) return; iniciado = true;
    ver('vistaPanel');
    var menu = $('menu'); menu.innerHTML = '';
    SECCIONES.forEach(function (s) {
      var b = el('button', 'lado__btn', s.titulo); b.type = 'button'; b.dataset.id = s.id;
      b.addEventListener('click', function () { abrirSeccion(s); }); menu.appendChild(b);
    });
    $('formulario').innerHTML = '<p class="suave">Cargando…</p>';
    cargar().then(function () { abrirSeccion(SECCIONES[0]); })
      .catch(function (e) { $('formulario').innerHTML = ''; toast('No se pudieron leer los datos: ' + (e.message || e), true); });
  };

  var recuperando = /type=(recovery|invite)/.test(location.hash);
  sb.auth.onAuthStateChange(function (ev, sesion) {
    if (ev === 'PASSWORD_RECOVERY' || (recuperando && sesion)) { recuperando = true; ver('vistaClave'); return; }
    if (sesion) entrarPanel(sesion);
    else { iniciado = false; actual = null; ver('vistaEntrar'); }
  });

  $('formEntrar').addEventListener('submit', function (e) {
    e.preventDefault();
    var b = $('btnEntrar'); b.disabled = true; $('msgEntrar').textContent = 'Entrando…';
    sb.auth.signInWithPassword({ email: $('correo').value.trim(), password: $('clave').value }).then(function (r) {
      if (r.error) $('msgEntrar').textContent = /invalid/i.test(r.error.message) ? 'Correo o contraseña incorrectos.' : r.error.message;
      else { $('msgEntrar').textContent = ''; $('clave').value = ''; }
    }).then(function () { b.disabled = false; });
  });
  $('btnOlvide').addEventListener('click', function () {
    var c = $('correo').value.trim();
    if (!c) { $('msgEntrar').textContent = 'Escribe tu correo arriba y vuelve a presionar.'; $('correo').focus(); return; }
    sb.auth.resetPasswordForEmail(c, { redirectTo: location.origin + location.pathname }).then(function (r) {
      $('msgEntrar').textContent = r.error ? r.error.message : 'Si el correo es de un administrador, te llegará un link para crear una contraseña nueva.';
    });
  });
  $('formClave').addEventListener('submit', function (e) {
    e.preventDefault();
    if ($('clave1').value !== $('clave2').value) { $('msgClave').textContent = 'Las contraseñas no coinciden.'; return; }
    sb.auth.updateUser({ password: $('clave1').value }).then(function (r) {
      if (r.error) { $('msgClave').textContent = r.error.message; return; }
      recuperando = false; history.replaceState(null, '', location.pathname);
      sb.auth.getSession().then(function (s) { if (s.data.session) entrarPanel(s.data.session); });
      toast('Contraseña guardada.');
    });
  });
  $('btnSalir').addEventListener('click', function () {
    if (hayCambios() && !window.confirm('Tienes cambios sin guardar. ¿Cerrar sesión igual?')) return;
    sb.auth.signOut();
  });
  $('btnGuardar').addEventListener('click', function () {
    try { guardar(); } catch (e) { toast(e.message, true); }
  });
  window.addEventListener('beforeunload', function (e) { if (hayCambios()) { e.preventDefault(); e.returnValue = ''; } });

  sb.auth.getSession().then(function (r) { if (!r.data.session && !recuperando) ver('vistaEntrar'); });
})();
