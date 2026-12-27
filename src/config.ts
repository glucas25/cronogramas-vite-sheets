import institution from './config/institution.json';

// Feature flag configuration
// Use env var VITE_ENABLE_TALLERES_VISITAS=true to enable Talleres and Visitas sections.
// Vite exposes env vars prefixed with VITE_ at build time via import.meta.env

export const ENABLE_TALLERES_VISITAS = import.meta.env.VITE_ENABLE_TALLERES_VISITAS === 'true';
export const INSTITUTION_NAME = institution.name;
