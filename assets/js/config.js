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
  horarios: [],

  pastores: { nombres: '', texto: '' },   // vacío = sección oculta

  redes: [
    { nombre: 'Instagram', url: 'https://www.instagram.com/icmpvillaparaguay_/' },
    { nombre: 'Facebook',  url: '' },
    { nombre: 'YouTube',   url: 'https://www.youtube.com/@icmpvp' },
    { nombre: 'TikTok',    url: '' }
  ],

  // Base de datos (Supabase PROPIO de Villa Paraguay). Vacío = la web no la usa.
  supabase: { url: '', publishableKey: '' }
};
