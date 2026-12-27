import { useState, useCallback } from 'react';
import { ENABLE_TALLERES_VISITAS } from '../config';
import Papa from 'papaparse';
import type { Cronograma, CronogramaTipo, CronogramasState } from '../types/cronograma';
import { sheetUrls } from '../types/cronograma';
import { mockCronogramas } from '../data/mockCronogramas';

export const useCronogramas = () => {
    // Inicializar el estado incluyendo talleres/visitas sólo si la flag está activada
    // Build initialState as a Record to satisfy TS and include optional keys when flag enabled
    const baseState: Record<string, Cronograma[]> = {
        inicio: [],
        academico: [],
        civico: [],
        vicerrectorado: []
    };

    if (ENABLE_TALLERES_VISITAS) {
        // Talleres y Visitas fueron deshabilitados por defecto porque las hojas
        // remotas tienen formatos/columnas inconsistentes que rompían el parsing.
        // Si se necesita reactivar, establecer VITE_ENABLE_TALLERES_VISITAS=true en build.
        baseState['talleres'] = [];
        baseState['visitas'] = [];
    }

    const [cronogramas, setCronogramas] = useState<CronogramasState>(baseState as unknown as CronogramasState);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const activeTypes: CronogramaTipo[] = ['academico', 'civico', 'vicerrectorado'];
    if (ENABLE_TALLERES_VISITAS) {
        activeTypes.push('talleres', 'visitas');
    }
    const usingMockData = activeTypes.some(tipo => !sheetUrls[tipo]?.trim());

    const loadData = useCallback(async (tipo: CronogramaTipo) => {
        const url = sheetUrls[tipo]?.trim();
        
        if (!url) {
            setCronogramas(prev => ({
                ...prev,
                [tipo]: mockCronogramas[tipo] ?? []
            }));
            setError(null);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const csvText = await response.text();
            
            Papa.parse(csvText, {
                header: true,
                skipEmptyLines: true,
                dynamicTyping: true,
                complete: (results) => {
                    if (results.errors.length > 0) {
                        console.error('Errores al parsear CSV:', results.errors);
                    }
                    
                    // Limpiar headers y remover columnas no deseadas
                    const cleanData = (results.data as Record<string, unknown>[]).map(row => {
                        const cleanRow: Cronograma = {};
                        Object.keys(row).forEach(key => {
                            const cleanKey = key.trim();
                            // No incluir columnas que contengan current o upcoming
                            if (!cleanKey.toUpperCase().includes('CURRENT') && !cleanKey.toUpperCase().includes('UPCOMING')) {
                                cleanRow[cleanKey] = row[key] as string | number | null;
                            }
                        });
                        return cleanRow;
                    });

                    // Filtrar filas vacías
                    const filteredData = cleanData.filter(row => {
                        return Object.values(row).some(value => 
                            value !== null && value !== undefined && value !== ''
                        );
                    });
                    
                    setCronogramas(prev => ({
                        ...prev,
                        [tipo]: filteredData
                    }));
                    setLoading(false);
                },
                error: (error: Error) => {
                    setError('Error al procesar los datos: ' + error.message);
                    setLoading(false);
                }
            });

        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error desconocido';
            setError('Error al cargar los datos: ' + message + '. Verifica que el Google Sheet esté publicado correctamente.');
            setLoading(false);
        }
    }, []);

    return {
        cronogramas,
        loading,
        error,
        usingMockData,
        loadData
    };
};
