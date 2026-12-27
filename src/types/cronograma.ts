export interface Cronograma {
    [key: string]: string | number | null;
}

// Nota: 'talleres' y 'visitas' pueden estar deshabilitados por defecto en la UI.
// La feature flag `VITE_ENABLE_TALLERES_VISITAS` controla su visibilidad y carga.
export type CronogramaTipo = 'inicio' | 'academico' | 'civico' | 'vicerrectorado' | 'talleres' | 'visitas';

export type CronogramasState = Record<CronogramaTipo, Cronograma[]>;

export interface EventoProximo {
    tipo: CronogramaTipo;
    titulo: string;
    fecha: string;
    descripcion?: string;
    cursoResponsable?: string;
}

export const sheetUrls: Partial<Record<CronogramaTipo, string | undefined>> = {
    academico: import.meta.env.VITE_SHEET_URL_ACADEMICO,
    civico: import.meta.env.VITE_SHEET_URL_CIVICO,
    vicerrectorado: import.meta.env.VITE_SHEET_URL_VICERRECTORADO,
    // Talleres y Visitas están listadas para facilidad de reactivación, pero su carga/visibilidad
    // depende de la feature flag `VITE_ENABLE_TALLERES_VISITAS`.
    talleres: import.meta.env.VITE_SHEET_URL_TALLERES,
    visitas: import.meta.env.VITE_SHEET_URL_VISITAS
};
