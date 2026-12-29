/* ICMP Villa Paraguay — ÚNICO archivo de textos y datos.
   Regla: lo que quede vacío ('' o []) se oculta solo en la web.
   Solo datos de ICMP Villa Paraguay. */
window.CONFIG = {
  iglesia: {
    nombre: 'ICMP Villa Paraguay',
    nombreLargo: 'Iglesia ICMP Villa Paraguay',   // TODO: confirmar qué significa ICMP para escribirlo completo
    lema: 'Una comunidad de fe, unida y arraigada a la Palabra de Dios.',
    email: 'contacto@icmpvp.cl',
    whatsapp: '',       // TODO: solo números con código país, ej. 56912345678
    direccion: 'Lo Cañas 8622',   // TODO: confirmar si es "Lo Cañas" o "Los Cañas"
    comuna: 'San Ramón, Santiago',
    fachada: 'assets/img/fachada.webp', fachadaAlt: 'Fachada del templo ICMP Villa Paraguay en Lo Cañas 8622, con su letrero azul iluminado'
  },

  // Títulos, botones y rótulos fijos de la web. Se editan en el panel (cada uno en su sección).
  // *palabra* = destacada. En portada_titulo cada línea va aparte (\n). '' = no se muestra
  // (en eventos, grupos y vivo, '' vuelve a este texto).
  textos: {
    seo_titulo: 'ICMP Villa Paraguay · San Ramón',
    seo_descripcion: 'ICMP Villa Paraguay: una comunidad de fe en San Ramón, unida y arraigada a la Palabra de Dios. Te esperamos.',
    portada_kicker: 'San Ramón · Santiago',
    portada_titulo: 'Una iglesia de Dios,\npara las personas\ny para una nueva\n*generación.*',
    portada_boton1: 'Ver horarios', portada_boton2: 'Cómo llegar',
    comunidad_kicker: 'Nuestra casa', comunidad_boton: 'Planifica tu visita',
    pastores_kicker: 'Nuestros pastores',
    horarios_kicker: 'Reuniones', horarios_titulo: 'Te esperamos *esta semana*', horarios_bajada: 'Ven tal como eres. Hay un lugar para ti y tu familia.',
    eventos_kicker: 'Agenda', eventos_titulo: 'Próximos *eventos*', eventos_bajada: 'Actividades para toda la familia. Toca un evento para ver todos los detalles.',
    evento_leer: 'Leer más', evento_volver: 'Todos los eventos', evento_acerca: 'Acerca del evento', evento_datos: 'Horario y ubicación',
    evento_llegar: 'Cómo llegar', evento_escribir: 'Escríbenos', evento_otros: 'Otros *eventos*',
    nosotros_kicker: 'Quiénes somos', nosotros_titulo: 'Nuestra *visión*', mision_rotulo: 'Misión',
    historia_kicker: 'Nuestra iglesia', historia_titulo: 'Una historia de *fidelidad*', historia_boton: 'Conoce nuestra historia',
    historia_volver: 'Volver al inicio', historia_pag_kicker: 'Nuestra iglesia', fundadores_kicker: 'Donde todo comenzó', historia_firma: 'Hasta aquí nos ayudó el Señor',
    instagram_kicker: 'Instagram', instagram_titulo: 'Encuéntranos en *Instagram*', instagram_boton: 'Seguir a', instagram_fila1: 'Publicaciones', instagram_fila2: 'Reels',
    grupos_kicker: 'Ministerios', grupos_titulo: 'Hay un lugar *para ti*', grupos_bajada: 'Grupos para cada etapa de la vida, donde crecer en la fe acompañado.',
    grupo_mas: 'Conocer más', grupo_volver: 'Todos los grupos', grupo_quienes: 'Quiénes somos', grupo_cuando: 'Cuándo nos reunimos', grupo_cargo: 'A cargo',
    grupo_participar: 'Quiero participar', grupo_fotos: 'Momentos', grupo_otros: 'Otros *grupos*',
    escuchar_kicker: 'Te queremos escuchar', escuchar_titulo: 'No tienes que caminar *solo*', escuchar_bajada: 'Escríbenos. Cada mensaje lo lee una persona de nuestra iglesia.',
    visita_kicker: 'Visítanos', visita_titulo: 'Nos vemos en *Villa Paraguay*', visita_boton_mapa: 'Abrir en Google Maps', visita_boton_wsp: 'Escríbenos por WhatsApp',
    visita_boton_correo: 'Enviar un correo', visita_siguenos: 'Síguenos', visita_pie_foto: 'Nuestro templo: busca el letrero azul',
    menu_horarios: 'Horarios', menu_eventos: 'Eventos', menu_historia: 'Nuestra historia', menu_grupos: 'Grupos', menu_instagram: 'Instagram', menu_visitanos: 'Visítanos',
    pie_titulo: 'Explora', pie_horarios: 'Reuniones', pie_eventos: 'Eventos', pie_historia: 'Nuestra historia', pie_nosotros: 'Nosotros', pie_grupos: 'Grupos',
    pie_escuchar: 'Te escuchamos', pie_instagram: 'Instagram', pie_visitanos: 'Cómo llegar',
    aviso_rotulo: 'Aviso importante', aviso_cerrar: 'Entendido',
    vivo_pastilla: 'En vivo', vivo_rotulo: 'En vivo ahora', vivo_ver: 'Ver aquí', vivo_youtube: 'Abrir en YouTube',
    vivo_fin_titulo: 'Gracias por acompañarnos', vivo_fin_texto: 'La transmisión terminó. Te esperamos en la próxima.', vivo_fin_boton: 'Ver nuestro canal',
    // Mensajes ya escritos que se abren en el correo o WhatsApp del visitante. {nombre} = el grupo o evento
    msj_general: 'Hola, les escribo desde la web.\n\nMi nombre: \nMi teléfono (opcional): \n\nMensaje:\n',
    msj_oracion: 'Hola, quiero pedir oración por: \n\n\nMi nombre: ',
    msj_ofrenda: 'Hola, me gustaría recibir los datos para ofrendar.\n\nMi nombre: ',
    msj_grupo: 'Hola, me gustaría participar en {nombre}.\n\nMi nombre: \nMi teléfono: ',
    msj_evento: 'Hola, tengo una consulta sobre {nombre}:\n\n\nMi nombre: '
  },

  // Palabras que pasan en la cinta animada (salen de la visión)
  cinta: [],   // vacío = no se muestra la franja azul (antes: 'Palabra', 'Oración', 'Amor', 'Unidad', 'Esperanza', 'Reconciliación', 'Fe')

  vision: {
    intro: 'Ser una iglesia vibrante, unida y arraigada a la Palabra de Dios.',
    puntos: [
      { titulo: 'Arraigados en la Palabra', texto: 'Una iglesia vibrante y unida, que crece con la Biblia abierta.' },
      { titulo: 'Comunidad de fe', texto: 'Comprometida con la oración, ferviente y caracterizada por el amor entre sus miembros.' },
      { titulo: 'Un faro de esperanza', texto: 'Esperanza y reconciliación que iluminen hasta el último rincón de nuestro país.' }
    ]
  },
  mision: 'Procurar su expansión entre todos los habitantes de la república y en el extranjero, para transformación y salvación de las personas, hombres y mujeres, con la finalidad de que voluntariamente acepten la fe.',

  versiculo: { texto: 'Lámpara es a mis pies tu palabra, y lumbrera a mi camino.', ref: 'Salmo 119:105' },

  // Horarios: [] muestra "pronto publicaremos". Ejemplo de formato:
  // { dia: 'Domingo', hora: '11:00', nombre: 'Culto general', detalle: 'Palabra y alabanza' }
  horarios: [   // TODO EJEMPLO: horarios referenciales sacados de los videos del canal; confirmar con la iglesia
    { dia: 'Martes',  hora: '19:30', nombre: 'Culto de oración', detalle: 'Oración y Palabra' },
    { dia: 'Jueves',  hora: '19:30', nombre: 'Culto de enseñanza', detalle: 'Estudio bíblico' },
    { dia: 'Domingo', hora: '11:00', nombre: 'Culto de la mañana', detalle: 'Alabanza y predicación' },
    { dia: 'Domingo', hora: '18:00', nombre: 'Culto de la tarde', detalle: 'Toda la familia' }
  ],
  horariosNota: 'Horarios referenciales: confírmalos escribiéndonos antes de tu visita.',   // '' = no se muestra

  // Accesos rápidos bajo la portada (enlaces a secciones)
  accesos: [
    { icono: 'reloj',   titulo: 'Reuniones', texto: 'Días y horarios', link: '#horarios' },
    { icono: 'grupo',   titulo: 'Grupos',    texto: 'Encuentra tu lugar', link: '#grupos' },
    { icono: 'mano',    titulo: 'Te escuchamos', texto: 'Oración y consejería', link: '#escuchar' },
    { icono: 'play',    titulo: 'Instagram', texto: 'Fotos y reels', link: '#instagram' }
  ],

  // Grupos de la iglesia. Cada uno tiene su tarjeta en la portada y su página (grupo.html?g=id).
  // texto = frase corta de la tarjeta. detalle = texto de la página (línea en blanco = párrafo, "- " = punto).
  // foto = fondo de la tarjeta y portada de su página. fotos = galería de la página.
  grupos: [   // TODO EJEMPLO: textos y fotos de muestra para mostrar al cliente
    // VP Kids: texto e imagen entregados por el cliente (2026-12-22)
    { id: 'vp-kids', nombre: 'VP Kids', para: 'Niños de 3 a 12 años', foto: 'assets/img/grupos/kids.webp',
      portada: 'assets/img/grupos/vp-kids-portada.webp', portadaAlt: 'VP Kids: collage de fotos de los niños con el versículo Mateo 19:14',
      texto: 'El ministerio infantil de nuestra iglesia, para niñas y niños de 3 a 12 años.',
      lema: '¡Un espacio para conocer a Jesús, crecer en su amor y descubrir los talentos que Dios nos ha regalado!',
      detalle: 'VP Kids es el ministerio infantil de nuestra iglesia, dirigido a niñas y niños de entre 3 y 12 años. Nuestro propósito es acercarlos al conocimiento de Dios y presentarles a Jesucristo como su Salvador personal, a través de enseñanzas bíblicas dinámicas, entretenidas y significativas.\n\nBuscamos acompañar a cada niño y niña en su crecimiento espiritual, fomentando valores cristianos y guiándolos a descubrir y desarrollar los talentos que Dios ha puesto en sus vidas, para que puedan ponerlos al servicio de Dios, de nuestra iglesia y de la comunidad.\n\n## Nuestra visión\n\nNuestra visión se inspira en Lucas 2:52:\n\n> «Y Jesús crecía en sabiduría y en estatura, y en gracia para con Dios y los hombres».\n\nAnhelamos ver este mismo crecimiento reflejado en nuestros niños y niñas, formando generaciones que crezcan integralmente: en su relación con Dios, en sabiduría, en su desarrollo personal y en el amor hacia los demás.\n\n## Nuestras clases\n\nNos reunimos todos los domingos a las 17:00 horas en nuestro templo, donde compartimos un tiempo especialmente preparado para aprender de la Palabra de Dios, alabarle, orar y disfrutar juntos.\n\n## Nuestra metodología\n\nCreemos que el aprendizaje de la Palabra de Dios también puede ser una experiencia participativa, creativa y significativa. Por eso, desarrollamos nuestras lecciones bíblicas mediante diversas estrategias y actividades que permiten a los niños aprender, reflexionar y llevar las enseñanzas a su vida cotidiana.\n\nPara ello, incorporamos recursos audiovisuales, presentaciones, videos, juegos, actividades manuales, representaciones teatrales y espacios de conversación, junto con instancias de oración y alabanza.\n\nCada encuentro está pensado para que nuestros niños y niñas puedan conocer más de Jesús, fortalecer su fe y crecer en un ambiente de amor, alegría y comunión.\n\n## Familias: padres protagonistas en la formación de sus hijos\n\nCreemos que Dios ha encomendado principalmente a los padres la responsabilidad de formar y guiar espiritualmente a sus hijos. Por ello, como iglesia, buscamos fortalecer y empoderar a las familias, brindándoles herramientas, orientación y espacios de acompañamiento que les permitan desarrollar esta importante misión conforme a los principios y enseñanzas de la Palabra de Dios.\n\nNuestro propósito es acompañar a los padres en su labor de crianza, animándolos a cultivar la fe en sus hogares y a ser referentes del amor de Dios en la vida de sus hijos. Creemos que la formación espiritual comienza en casa y que la iglesia es un apoyo fundamental para caminar juntos en este propósito.',
      cuando: 'Domingos a las 17:00 horas', lugar: 'En nuestro templo', encargados: '',
      fotos: [] },
    { id: 'jovenes-vp', nombre: 'Jóvenes VP', para: 'Jóvenes', foto: '',
      texto: 'Una generación que adora, se forma en la Palabra y comparte la vida en amistad.',
      lema: 'Una generación que adora',
      detalle: 'Jóvenes VP es un lugar para hacer preguntas, encontrar respuestas en la Palabra y vivir la fe con otros que van en el mismo camino.\n\nNos reunimos para alabar, estudiar la Biblia, orar unos por otros y también para compartir: deportes, salidas, campamentos y mucho tiempo juntos.\n\n- Alabanza y estudio bíblico\n- Actividades, retiros y campamentos\n- Amistades que te acercan a Dios\n\nSi tienes entre 14 y 30 años, te esperamos.',
      cuando: 'Sábados por la tarde', lugar: 'ICMP Villa Paraguay', encargados: 'Líderes de jóvenes',
      fotos: [{ src: 'https://i.ytimg.com/vi/9PjBaank2zE/maxresdefault.jpg', alt: 'Charla para jóvenes' }] },
    { id: 'dorcas', nombre: 'Dorcas', para: 'Mujeres', foto: '',
      texto: 'Mujeres que sirven con amor, oran juntas y acompañan a cada familia de la iglesia.',
      lema: 'Abundaba en buenas obras',
      detalle: 'Nuestro grupo lleva el nombre de Dorcas, una mujer de la Biblia recordada por su bondad y por las obras que hacía por los demás (Hechos 9:36).\n\nNos reunimos para orar, estudiar la Palabra y apoyarnos como hermanas. Desde aquí servimos a la iglesia y a nuestro barrio: visitas, ayuda a familias que lo necesitan y actividades especiales durante el año.\n\n- Oración y estudio bíblico\n- Servicio y ayuda social\n- Compañerismo entre mujeres de todas las edades',
      cuando: 'Una vez al mes (día por confirmar)', lugar: 'ICMP Villa Paraguay', encargados: 'Directiva Dorcas',
      fotos: [{ src: 'https://i.ytimg.com/vi/9eqL2z7dp-w/maxresdefault.jpg', alt: 'Hermanas de la iglesia reunidas' }] },
    { id: 'coro', nombre: 'Coro', para: 'Alabanza', foto: '',
      texto: 'Voces al servicio de Dios en cada culto, conciertos y fechas especiales.',
      lema: 'Cantad alegres a Dios',
      detalle: 'El coro pone su voz al servicio de Dios y de la iglesia. Acompañamos los cultos, preparamos conciertos y participamos en las fechas especiales del año.\n\nNo necesitas experiencia: lo más importante es un corazón dispuesto. Ensayamos juntos, aprendemos y disfrutamos de alabar a Dios en unidad.\n\n- Ensayos semanales\n- Conciertos y fechas especiales\n- Abierto a jóvenes y adultos',
      cuando: 'Ensayos semanales (día por confirmar)', lugar: 'ICMP Villa Paraguay', encargados: 'Dirección del coro',
      fotos: [{ src: 'https://i.ytimg.com/vi/DEYaEv257rY/maxresdefault.jpg', alt: 'Concierto navideño en Villa Paraguay' }] }
  ],

  // "Te queremos escuchar": cada tarjeta abre un correo ya redactado a iglesia.email
  // (y WhatsApp si está configurado). TODO: Julio confirma cuáles aplican.
  escuchar: [
    { icono: 'brote',  titulo: 'Diste un paso de fe', texto: 'Si recibiste a Jesús, queremos acompañarte en tus primeros pasos.', boton: 'Quiero que me contacten', asunto: 'Di un paso de fe' },
    { icono: 'mano',   titulo: 'Oramos por ti',       texto: 'Cuéntanos tu petición. La presentaremos en oración como iglesia.', boton: 'Enviar petición', asunto: 'Petición de oración' },
    { icono: 'charla', titulo: 'Conversemos',         texto: 'Pide una conversación o visita pastoral, con reserva y cariño.', boton: 'Pedir una cita', asunto: 'Solicitud de conversación pastoral' },
    { icono: 'estrella', titulo: 'Tu testimonio',     texto: 'Comparte lo que Dios ha hecho en tu vida y anima a otros.', boton: 'Compartir testimonio', asunto: 'Mi testimonio' }
  ],

  // Videos de YouTube en la portada: desactivados a pedido (solo Instagram). [] = sin sección.
  videos: [],

  // Collage de fotos bajo la portada (la primera es la grande). TODO: reemplazar por fotos propias en assets/img/
  comunidad: {
    titulo: 'Una familia que camina junta',
    texto: 'Cultos, conciertos, jóvenes, niños y mujeres sirviendo con alegría. Así se vive la fe en Villa Paraguay, y aquí hay un lugar para ti.',
    fotos: [
      { src: 'https://i.ytimg.com/vi/9eqL2z7dp-w/maxresdefault.jpg', alt: 'Hermanas de la iglesia reunidas' },
      { src: 'https://i.ytimg.com/vi/DEYaEv257rY/maxresdefault.jpg', alt: 'Concierto navideño en Villa Paraguay' },
      { src: 'https://i.ytimg.com/vi/pVMmYevzPa8/maxresdefault.jpg', alt: 'Predicación en el culto' },
      { src: 'assets/img/fachada.webp', alt: 'Fachada del templo' },
      { src: 'https://i.ytimg.com/vi/9PjBaank2zE/maxresdefault.jpg', alt: 'Charla para jóvenes' }
    ]
  },

  // Próximos eventos (se editan desde el panel). Solo se muestran los que no han pasado.
  // id: texto corto sin espacios (va en el link). imagen '' = tarjeta de diseño automático.
  // descripcion: una línea en blanco separa párrafos; una línea que parte con "- " es un punto de lista.
  eventos: [   // TODO EJEMPLO: eventos de muestra para mostrar al cliente
    {
      id: 'culto-fin-de-ano', titulo: 'Culto de fin de año', fecha: '2026-12-31', fechaTexto: '', hora: '22:00',
      lugar: 'ICMP Villa Paraguay', direccion: 'Lo Cañas 8622, San Ramón, Santiago', imagen: '',
      resumen: 'Despedimos el año dando gracias a Dios y recibimos el nuevo en oración, como una sola familia.',
      descripcion: 'Terminamos el año como lo empezamos: en la presencia de Dios.\n\nSerá una noche de alabanza, testimonios y oración para dar gracias por todo lo vivido y poner en Sus manos el año que comienza.\n\n- Alabanza y testimonios\n- Palabra para el nuevo año\n- Oración por las familias\n\nTrae a tu familia. Hay un lugar para ti.'
    },
    {
      id: 'escuela-de-verano-vp-kids', titulo: 'Escuela de verano VP Kids', fecha: '2027-01-18', fechaTexto: '18 al 22 de enero 2027', hora: '10:00 a 13:00',
      lugar: 'ICMP Villa Paraguay', direccion: 'Lo Cañas 8622, San Ramón, Santiago', imagen: 'assets/img/grupos/kids.webp',
      resumen: 'Una semana de juegos, canciones e historias de la Biblia para niños de 4 a 12 años.',
      descripcion: 'Las vacaciones también son para encontrarse con Jesús.\n\nDurante cinco mañanas los niños vivirán historias de la Biblia con juegos, manualidades, canciones y colación.\n\n- Para niños de 4 a 12 años\n- Actividad gratuita\n- Inscripciones escribiéndonos por correo\n\n«Dejad a los niños venir a mí» (Marcos 10:14).'
    },
    {
      id: 'retiro-jovenes-vp', titulo: 'Retiro Jóvenes VP', fecha: '2027-02-12', fechaTexto: '12 al 14 de febrero 2027', hora: '',
      lugar: 'Lugar por confirmar', direccion: '', imagen: '',
      resumen: 'Tres días para desconectarse, adorar y crecer juntos en la fe.',
      descripcion: 'Un fin de semana para apartarnos, escuchar a Dios y fortalecer la amistad.\n\nHabrá alabanza, enseñanza, deportes y tiempo para conversar.\n\nPronto compartiremos el lugar, el valor y cómo inscribirse.'
    }
  ],

  // Aviso que aparece al abrir la página (se activa desde el panel).
  aviso: { activo: false, titulo: '', texto: '', boton: '', link: '' },

  // Transmisión en vivo: la web pregunta sola si el canal está transmitiendo y avisa (ver assets/js/vivo.js).
  // enlace = opcional, para mostrar un vivo "Oculto" (el automático solo ve los públicos). Se edita en el panel.
  vivo: { canal: 'UCMRvWbmha9yIeCYkYu-LghA', automatico: true, enlace: '', titulo: 'Acompáñanos ahora', texto: 'Mira la transmisión aquí mismo o en YouTube.' },

  // Página "Nuestra historia" (historia.html)
  historia: {   // TODO EJEMPLO: texto de muestra, se cambia desde el panel
    titulo: 'Nuestra historia',
    portada: 'assets/img/fachada.webp',   // foto del adelanto en la portada
    intro: 'Una iglesia que nació de la fe sencilla de una familia y que Dios ha hecho crecer con los años.',
    texto: 'Todo comenzó con un matrimonio que abrió las puertas de su vida a Dios y de su casa a los vecinos de Villa Paraguay. Con la Biblia abierta, oración constante y mucho amor por las familias del barrio, fueron sembrando la semilla de lo que hoy es nuestra iglesia.\n\nCon el tiempo llegaron nuevos hermanos, se levantó nuestro templo en Lo Cañas y nacieron los grupos de niños, jóvenes, hermanas y el coro. Cada etapa tuvo sus desafíos, pero en todas vimos la fidelidad de Dios.\n\nHoy seguimos caminando sobre ese mismo fundamento: ser una iglesia unida, arraigada a la Palabra y abierta para todo el que quiera conocer a Jesús. Damos gracias por quienes nos precedieron y por cada persona que hoy forma parte de esta familia.',
    fundadores: {
      cargo: 'Pastores fundadores',
      nombres: '',   // TODO: Julio entrega los nombres
      foto: 'assets/img/fundadores.webp',
      texto: 'Con fe y entrega sembraron la semilla de esta iglesia. Su ejemplo sigue guiando nuestro camino.'
    }
  },

  // Pastores: foto recortada en assets/img/pastores.webp. nombres vacío = sección oculta
  pastores: {
    cargo: 'Pastores',
    nombres: 'Wladimir Farías y Marissa Sáez',
    foto: 'assets/img/pastores.webp',
    texto: 'Te esperamos para conocerte, orar contigo y caminar juntos en la fe.'
  },

  // Publicaciones de Instagram que se muestran en la web (id = lo que va después de /p/ en el link del post).
  // Para agregar una nueva: copia el link del post, toma el código y ponlo arriba de la lista.
  instagram: [
    // tipo: 'reel' = video (se muestra con el ícono de video)
    { id: 'DhBup3eFbYh', fecha: '16 dic', likes: 28, comentarios: 1, texto: '¡Tarde de galletas navideñas! Vivimos una hermosa tarde preparando galletitas, compartiendo risas y creatividad.' },
    { id: 'Dg6MnxbDDg1', fecha: '13 dic', likes: 96, comentarios: 4, texto: 'Aniversario pastoral. Hoy damos gracias a Dios por la vida de nuestros pastores, por su entrega, amor y compromiso con la obra del Señor.' },
    { id: 'Dg3dcCPBqQl', fecha: '12 dic', likes: 28, comentarios: 0, texto: '¡Te invitamos al Concierto de Navidad! Una tarde llena de música, alegría y esperanza al aire libre.' },
    { id: 'DgWC8E5FR5U', fecha: '29 nov', likes: 82, comentarios: 1, texto: 'Una jornada de alabanza y adoración en el Encuentro de Coros, uniendo nuestras voces para el Señor.' },
    { id: 'DgEKT3klbs1', fecha: '22 nov', likes: 0, comentarios: 0, texto: 'Culto domingo. Un tiempo de alabanza, adoración y una palabra que habló a nuestros corazones.' },
    { id: 'DgBh4VgFbf6', fecha: '21 nov', likes: 62, comentarios: 1, texto: 'Tarde de adoración junto a los jóvenes de Jucrismep: un corazón, una voz, una adoración.' },
    { id: 'DgBvvVwFWAC', fecha: '21 nov', likes: 29, comentarios: 0, texto: 'Tarde de adoración. Un corazón, una voz, una adoración.' },
    { id: 'Df8Mz0jKpgN', fecha: '19 nov', likes: 0, comentarios: 0, texto: '¡Te invitamos a nuestro Taller de Galletas Navideñas! Un tiempo de comunión, alegría y fraternidad.' },
    { id: 'DfgGclilVro', fecha: '8 nov', likes: 32, comentarios: 1, texto: 'Culto domingo. Así como el ciervo brama por las corrientes de las aguas, así clama por ti, oh Dios, el alma mía.' },
    { id: 'DfTDOINFb3N', fecha: '3 nov', likes: 47, comentarios: 1, texto: 'Culto de finalización del Taller para Padres: un tiempo de aprendizaje, reflexión y bendición.' },
    { id: 'DfBT8zJFXEY', fecha: '27 oct', likes: 73, comentarios: 1, texto: 'Última sesión del taller «Cristo es el fundamento de la familia»: compartir, orar y reflexionar juntos.' },
    { id: 'DeJ-g82qErE', tipo: 'reel', fecha: '6 oct', texto: 'Cuarta sesión del Taller de Habilidades Parentales, con la participación de Sarita Fuentes.' },
    { id: 'Dd5K8M9Fe6f', fecha: '29 sep', likes: 33, comentarios: 5, texto: 'Tercera sesión del Taller para Padres. Una jornada llena de aprendizaje, reflexión y mucha bendición.' },
    { id: 'Dd2MwCZqbMD', tipo: 'reel', fecha: '28 sep', texto: '¡Te invitamos a la tercera sesión del Taller para Padres! Con Pablo Salazar y Paula Pizarro.' },
    { id: 'Ddhilgfq7nF', tipo: 'reel', fecha: '20 sep', texto: '¡Invitación especial para todos los padres! Una invitada muy especial compartirá con nosotros.' },
    { id: 'DdJwQA7u2HQ', tipo: 'reel', fecha: '11 sep', texto: 'Mes de la Biblia: nuestros niños y adolescentes les invitan a celebrar junto a nosotros.' },
    { id: 'DdFjQgQq-pO', tipo: 'reel', fecha: '9 sep', texto: 'Así vivimos nuestro taller para padres: un espacio para aprender, compartir y fortalecer la familia.' },
    { id: 'Dc6ifUcKzI5', tipo: 'reel', fecha: '5 sep', texto: '¡Celebremos juntos el mes de la Biblia! El grupo de hermanas Dorcas les invita a una hermosa celebración.' },
    { id: 'Dc3zVazKaEM', tipo: 'reel', fecha: '4 sep', likes: 48, comentarios: 13, texto: '¡Con esta canción damos la bienvenida a septiembre! Con alegría recibimos este nuevo mes.' },
    { id: 'Dc3qbVTKkse', tipo: 'reel', fecha: '4 sep', texto: '¡Te invitamos a nuestro Taller de Padres! «Cómo criar a nuestros hijos».' },
    { id: 'Db69ODlKIfj', tipo: 'reel', fecha: '11 ago', likes: 44, comentarios: 3, texto: '¡Nadie entra sin saltar! Si no os volvéis y os hacéis como niños, no entraréis en el reino de los cielos.' },
    { id: 'Db1HzRpKFKz', tipo: 'reel', fecha: '9 ago', likes: 80, comentarios: 1, texto: 'Hoy celebramos con mucha alegría a nuestros niños, una hermosa bendición de Dios.' },
    { id: 'Daa-gVPKy94', tipo: 'reel', fecha: '5 jul', likes: 1873, comentarios: 101, texto: 'La pregunta real es: ¿quién ha sido de bendición para tu vida? Algunos de nuestros hermanos respondieron.' },
    { id: 'DEiqN3KRtMD', tipo: 'reel', fecha: '7 ene 2025', likes: 64, comentarios: 5, texto: 'La tendencia de las personas es ser olvidadizas; recordemos lo que hemos recibido de Dios.' }
  ],

  // Ventana "Conversemos" (botón flotante). Las respuestas usan los datos de arriba.
  conversemos: {
    boton: 'Conversemos', titulo: 'Conversemos', subtitulo: 'Te responderemos tan pronto como podamos', placeholder: 'Escribe tu mensaje…',
    chat: 'Chatear con alguien', mas: '¿Te ayudo con algo más?',
    pOracion: '¿Necesitas oración?', pVivo: '¿Quieres ver la transmisión en vivo?', pHorarios: '¿Cuáles son los horarios de las reuniones?',
    pDonar: '¿Cuáles son las formas de ofrendar?', pDireccion: '¿Cuál es la dirección de la iglesia?',
    saludo: '¡Hola! Bienvenido a ICMP Villa Paraguay. ¿En qué te podemos ayudar?',
    oracion: 'Será un privilegio orar por ti. Escríbenos tu petición y la presentaremos en oración como iglesia.',
    vivo: 'Transmitimos nuestros cultos y eventos por nuestro canal de YouTube.',
    donar: 'Puedes ofrendar durante nuestras reuniones. Si quieres hacerlo por transferencia, escríbenos y te enviamos los datos.',   // TODO: si la iglesia quiere, poner aquí los datos de transferencia
    gracias: 'Gracias por escribirnos. Se abrirá tu correo con el mensaje listo para enviar, y te responderemos pronto.'
  },

  // Chat en vivo (tawk.to): identificador del widget "propiedad/widget". No es secreto. Vacío = sin chat en vivo.
  tawk: '6b2aa228602a2943c5e3341c/1kaf8irq8',

  redes: [
    { nombre: 'Instagram', url: 'https://www.instagram.com/icmpvillaparaguay_/' },
    { nombre: 'Facebook',  url: 'https://www.facebook.com/profile.php?id=100007984964269' },
    { nombre: 'YouTube',   url: 'https://www.youtube.com/@icmpvp' },
    { nombre: 'TikTok',    url: '' }
  ],

  // Base de datos (Supabase PROPIO de Villa Paraguay, proyecto icmpvp-web). Vacío = la web no la usa.
  // Lo que se guarda en el panel (admin.html) reemplaza lo de este archivo.
  supabase: { url: 'https://yuqdfeukupseulqqauvv.supabase.co', publishableKey: 'sb_publishable_sTMIdpYlTAYbO9rQxf4Odw_o2x0qQgl' }   // clave pública: la seguridad la dan las reglas RLS
};
