export const entrenamientos = [
  {
    id: 'carrera',
    titulo: 'Carrera suave',
    duracion: 30,
    categoria: 'cardio',
  },
  {
    id: 'fuerza-superior',
    titulo: 'Fuerza de tren superior',
    duracion: 45,
    categoria: 'fuerza',
  },
  {
    id: 'hiit',
    titulo: 'HIIT',
    duracion: 20,
    categoria: 'cardio',
  },
  {
    id: 'movilidad',
    titulo: 'Movilidad',
    duracion: 25,
    categoria: 'flexibilidad',
  },
]

export const detalles = [
  {
    id: 'carrera',
    titulo: 'Carrera suave',
    calorias: 280,
    ejercicios: [
      { nombre: 'Trote continuo', repeticiones: '20 minutos' },
      { nombre: 'Caminata de recuperación', repeticiones: '5 minutos' },
      { nombre: 'Estiramiento de gemelos', repeticiones: '2 x 30 segundos' },
    ],
  },
  {
    id: 'fuerza-superior',
    titulo: 'Fuerza de tren superior',
    calorias: 220,
    ejercicios: [
      { nombre: 'Flexiones', repeticiones: '3 x 12' },
      { nombre: 'Remo con mancuernas', repeticiones: '3 x 10' },
      { nombre: 'Plancha', repeticiones: '3 x 30 segundos' },
    ],
  },
  {
    id: 'hiit',
    titulo: 'HIIT',
    calorias: 310,
    ejercicios: [
      { nombre: 'Sentadillas con salto', repeticiones: '40 segundos' },
      { nombre: 'Burpees', repeticiones: '30 segundos' },
      { nombre: 'Descanso activo', repeticiones: '20 segundos' },
    ],
  },
  {
    id: 'movilidad',
    titulo: 'Movilidad',
    calorias: 90,
    ejercicios: [
      { nombre: 'Rotación de cadera', repeticiones: '10 por lado' },
      { nombre: 'Gato-camello', repeticiones: '8 repeticiones' },
      { nombre: 'Estiramiento de isquiotibiales', repeticiones: '2 x 30 segundos' },
    ],
  },
]
