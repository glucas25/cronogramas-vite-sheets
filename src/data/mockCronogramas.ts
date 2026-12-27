import type { Cronograma, CronogramaTipo } from '../types/cronograma';

const addDays = (days: number): Date => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + days);
    return date;
};

const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const mockCronogramas: Partial<Record<CronogramaTipo, Cronograma[]>> = {
    academico: [
        {
            Fecha: formatDate(addDays(3)),
            Actividades: 'Revisión de proyectos de aula',
            Observaciones: 'Ejemplo de actividad académica'
        },
        {
            Fecha: formatDate(addDays(10)),
            Actividades: 'Entrega de trabajos del parcial',
            Observaciones: 'Ejemplo de fecha de entrega'
        }
    ],
    civico: [
        {
            Fecha: formatDate(addDays(5)),
            Actividades: 'Momento cívico semanal',
            Tema: 'Símbolos patrios',
            'Curso Responsable': 'Sexto año'
        }
    ],
    vicerrectorado: [
        {
            Documento: 'Planificación semanal',
            'Fecha de entrega': formatDate(addDays(7))
        }
    ],
    talleres: [
        {
            Fecha: formatDate(addDays(12)),
            Actividades: 'Taller de acompañamiento familiar',
            Observaciones: 'Ejemplo de actividad'
        }
    ],
    visitas: [
        {
            Fecha: formatDate(addDays(14)),
            Actividades: 'Visita áulica de ejemplo',
            Observaciones: 'Ejemplo de visita'
        }
    ]
};
