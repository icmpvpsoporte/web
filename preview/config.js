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
    comuna: 'San Ramón, Santiago'
  },

  // Palabras que pasan en la cinta animada (salen de la visión)
  cinta: ['Palabra', 'Oración', 'Amor', 'Unidad', 'Esperanza', 'Reconciliación', 'Fe'],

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
    { icono: 'play',    titulo: 'Videos',    texto: 'Mira y escucha', link: '#videos' }
  ],

  // Grupos de la iglesia. texto/foto vacíos = muestra "pronto más información"
  // foto: ruta a una imagen, ej. 'assets/img/grupos/kids.webp'
  grupos: [
    { nombre: 'VP Kids',     para: 'Niños',    texto: 'Los más pequeños aprenden de Jesús jugando, cantando y descubriendo la Biblia.', foto: '' },   // TODO EJEMPLO: texto y foto
    { nombre: 'Jóvenes VP',  para: 'Jóvenes',  texto: 'Una generación que adora, se forma en la Palabra y comparte la vida en amistad.', foto: '' },   // TODO EJEMPLO
    { nombre: 'Dorcas',      para: 'Mujeres',  texto: 'Mujeres que sirven con amor, oran juntas y acompañan a cada familia de la iglesia.', foto: '' },   // TODO EJEMPLO
    { nombre: 'Coro',        para: 'Alabanza', texto: 'Voces al servicio de Dios en cada culto, conciertos y fechas especiales.', foto: '' }    // TODO EJEMPLO
  ],

  // "Te queremos escuchar": cada tarjeta abre un correo ya redactado a iglesia.email
  // (y WhatsApp si está configurado). TODO: Julio confirma cuáles aplican.
  escuchar: [
    { icono: 'brote',  titulo: 'Diste un paso de fe', texto: 'Si recibiste a Jesús, queremos acompañarte en tus primeros pasos.', boton: 'Quiero que me contacten', asunto: 'Di un paso de fe' },
    { icono: 'mano',   titulo: 'Oramos por ti',       texto: 'Cuéntanos tu petición. La presentaremos en oración como iglesia.', boton: 'Enviar petición', asunto: 'Petición de oración' },
    { icono: 'charla', titulo: 'Conversemos',         texto: 'Pide una conversación o visita pastoral, con reserva y cariño.', boton: 'Pedir una cita', asunto: 'Solicitud de conversación pastoral' },
    { icono: 'estrella', titulo: 'Tu testimonio',     texto: 'Comparte lo que Dios ha hecho en tu vida y anima a otros.', boton: 'Compartir testimonio', asunto: 'Mi testimonio' }
  ],

  // Videos del canal de YouTube (id = lo que va después de "v=" en el enlace)
  // inicio = segundo desde donde parte el clip que se repite en silencio
  videos: [
    { id: 'DEYaEv257rY', titulo: 'Obertura · Concierto Navideño VP', inicio: 40 },
    { id: 'kKAEvYz_9qc', titulo: 'Declaro a Cristo · Concierto Navideño VP', inicio: 60 },
    { id: '9PjBaank2zE', titulo: 'Charla juvenil · Finanzas y el consejo de Dios', inicio: 120 },
    { id: 'yd4UIllRJTM', titulo: 'Todo ser alabe a Dios · Concierto Navideño VP', inicio: 45 },
    { id: 'pVMmYevzPa8', titulo: 'Predicación · Culto domingo AM', inicio: 180 },
    { id: 'E-EhN67JpkA', titulo: 'Ángeles cantando están · Jóvenes VP', inicio: 20 },
    { id: 'Yi0szwwGl-0', titulo: 'Obra · Velada Navideña', inicio: 90 }
  ],

  // Collage de fotos bajo la portada (la primera es la grande). TODO: reemplazar por fotos propias en assets/img/
  comunidad: {
    titulo: 'Una familia que camina junta',
    texto: 'Cultos, conciertos, jóvenes, niños y mujeres sirviendo con alegría. Así se vive la fe en Villa Paraguay, y aquí hay un lugar para ti.',
    fotos: [
      { src: 'https://i.ytimg.com/vi/9eqL2z7dp-w/maxresdefault.jpg', alt: 'Hermanas de la iglesia reunidas' },
      { src: 'https://i.ytimg.com/vi/DEYaEv257rY/maxresdefault.jpg', alt: 'Concierto navideño en Villa Paraguay' },
      { src: 'https://i.ytimg.com/vi/pVMmYevzPa8/maxresdefault.jpg', alt: 'Predicación en el culto' },
      { src: '../assets/img/fachada.webp', alt: 'Fachada del templo' },
      { src: 'https://i.ytimg.com/vi/9PjBaank2zE/maxresdefault.jpg', alt: 'Charla para jóvenes' }
    ]
  },

  // Próximos eventos. [] = sección oculta. Formato:
  // { fecha: '2027-02-14', titulo: 'Aniversario', texto: 'Culto especial', hora: '18:00' }
  eventos: [],

  pastores: { nombres: 'Pr. Wladimir Farías', texto: 'Pastor de ICMP Villa Paraguay. Te esperamos para conocerte y orar contigo.' },   // TODO: confirmar (nombre tomado del canal de YouTube)   // vacío = sección oculta

  redes: [
    { nombre: 'Instagram', url: 'https://www.instagram.com/icmpvillaparaguay_/' },
    { nombre: 'Facebook',  url: '' },
    { nombre: 'YouTube',   url: 'https://www.youtube.com/@icmpvp' },
    { nombre: 'TikTok',    url: '' }
  ],

  // Base de datos (Supabase PROPIO de Villa Paraguay). Vacío = la web no la usa.
  supabase: { url: '', publishableKey: '' }
};
