// FIX: Imported DayOfWeek type to resolve reference error.
import { Subject, Announcement, DayOfWeek } from './types';

export const MOCK_SUBJECTS: Subject[] = [
  {
    id: 1,
    name: 'Cálculo Avanzado',
    professor: 'Dra. Evelyn Reed',
    description: 'Una inmersión profunda en el cálculo multivariable, el análisis vectorial y las ecuaciones diferenciales. Se centra en los fundamentos teóricos y las aplicaciones prácticas en física e ingeniería.',
    color: 'bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-blue-200 border-blue-400 dark:border-blue-600',
    schedule: [
      { day: 'Lunes', startTime: '09:00', endTime: '10:30', location: 'Salón A, Aula 101' },
      { day: 'Miércoles', startTime: '09:00', endTime: '10:30', location: 'Salón A, Aula 101' },
    ],
  },
  {
    id: 2,
    name: 'Historia Mundial Moderna',
    professor: 'Prof. Arthur Pendelton',
    description: 'Examina los principales eventos mundiales desde el siglo XVIII hasta el presente, centrándose en las transformaciones políticas, sociales y económicas que han dado forma al mundo moderno.',
    color: 'bg-emerald-200 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-200 border-emerald-400 dark:border-emerald-600',
    schedule: [
      { day: 'Martes', startTime: '11:00', endTime: '12:30', location: 'Salón B, Aula 205' },
      { day: 'Jueves', startTime: '11:00', endTime: '12:30', location: 'Salón B, Aula 205' },
    ],
  },
  {
    id: 3,
    name: 'Física Cuántica I',
    professor: 'Dra. Lena Petrov',
    description: 'Introducción a los conceptos fundamentales de la mecánica cuántica, incluida la dualidad onda-partícula, la ecuación de Schrödinger y el entrelazamiento cuántico.',
    color: 'bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-blue-200 border-blue-400 dark:border-blue-600',
    schedule: [
      { day: 'Lunes', startTime: '13:00', endTime: '14:30', location: 'Laboratorio de Física 3' },
      { day: 'Viernes', startTime: '10:00', endTime: '11:30', location: 'Laboratorio de Física 3' },
    ],
  },
    {
    id: 4,
    name: 'Taller de Escritura Creativa',
    professor: 'Sra. Isabelle Vance',
    description: 'Un taller práctico centrado en el desarrollo de técnicas narrativas en la escritura de ficción. Los estudiantes producirán y criticarán cuentos originales.',
    color: 'bg-emerald-200 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-200 border-emerald-400 dark:border-emerald-600',
    schedule: [
      { day: 'Miércoles', startTime: '14:00', endTime: '16:00', location: 'Biblioteca, Sala 4' },
    ],
  },
  {
    id: 5,
    name: 'Estructuras de Datos y Algoritmos',
    professor: 'Dr. Kenji Tanaka',
    description: 'Cubre estructuras de datos esenciales como árboles, grafos y tablas hash, junto con algoritmos fundamentales para ordenar, buscar y optimizar.',
    color: 'bg-blue-200 dark:bg-blue-800 text-blue-800 dark:text-blue-200 border-blue-400 dark:border-blue-600',
    schedule: [
      { day: 'Martes', startTime: '14:00', endTime: '15:30', location: 'Edificio CS, Aula 303' },
      { day: 'Jueves', startTime: '14:00', endTime: '15:30', location: 'Edificio CS, Aula 303' },
    ],
  },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
    {
        id: 1,
        subjectId: 1,
        subjectName: 'Cálculo Avanzado',
        title: 'Horario del Examen Parcial',
        content: 'El examen parcial se llevará a cabo el próximo viernes durante el horario de clases. Cubrirá los capítulos 1 al 4. Se realizará una sesión de repaso el miércoles.',
        date: '2024-10-15'
    },
    {
        id: 2,
        subjectId: 3,
        subjectName: 'Física Cuántica I',
        title: 'Publicada la Tarea de Laboratorio 2',
        content: 'La Tarea de Laboratorio 2 ya está disponible en el portal del curso. Por favor, entreguen sus hallazgos para el final de la próxima semana. Recuerden trabajar en sus grupos asignados.',
        date: '2024-10-14'
    },
    {
        id: 3,
        subjectId: 2,
        subjectName: 'Historia Mundial Moderna',
        title: 'Material de Lectura para la Próxima Semana',
        content: 'Por favor, lean las páginas 150-200 de "Una Historia del Mundo Moderno" antes de nuestra clase del martes. Prepárense para una discusión en clase.',
        date: '2024-10-13'
    }
];

export const DAYS_OF_WEEK: DayOfWeek[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];