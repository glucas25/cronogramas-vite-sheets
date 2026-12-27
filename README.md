# Cronogramas JLM

Aplicación web para consultar los cronogramas académico y cívico, los documentos solicitados por Vicerrectorado y los próximos eventos de la Unidad Educativa Fiscal Juan León Mera. Permite visualizar los datos en tablas adaptables a móviles y exportarlos a PDF.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Instalación y ejecución

1. Clona el repositorio e instala las dependencias:

   ```bash
   git clone https://github.com/glucas25/cronogramas-jlm-vite-sheets.git
   cd cronogramas-jlm-vite-sheets
   npm install
   ```

2. Crea tu archivo local de configuración a partir de la plantilla:

   ```bash
   cp .env.example .env.local
   ```

3. Edita `.env.local` y configura las URL CSV públicas de las hojas de Google Sheets. Las URL se obtienen publicando cada hoja como CSV. Las variables requeridas para la aplicación son:

   ```dotenv
   VITE_SHEET_URL_ACADEMICO=https://docs.google.com/spreadsheets/d/e/ID_PUBLICO/pub?gid=0&single=true&output=csv
   VITE_SHEET_URL_CIVICO=https://docs.google.com/spreadsheets/d/e/ID_PUBLICO/pub?gid=ID_DE_HOJA&single=true&output=csv
   VITE_SHEET_URL_VICERRECTORADO=https://docs.google.com/spreadsheets/d/e/ID_PUBLICO/pub?gid=ID_DE_HOJA&single=true&output=csv
   ```

   `VITE_SHEET_URL_TALLERES` y `VITE_SHEET_URL_VISITAS` son opcionales. Para habilitar esas secciones, asigna sus URL y establece `VITE_ENABLE_TALLERES_VISITAS=true`; la opción está desactivada por defecto.

   Si una sección activa no tiene URL configurada, la aplicación muestra datos de demostración para esa sección y avisa en pantalla. Estos datos son ejemplos locales y no representan información institucional real.

4. Opcionalmente, cambia el nombre que aparece en el encabezado y en los PDF editando `src/config/institution.json`:

   ```json
   {
     "name": "Nombre de la institución educativa"
   }
   ```

5. Inicia el servidor local:

   ```bash
   npm run dev
   ```

   Vite mostrará la dirección local en la terminal.

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Comprueba los tipos y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión compilada |
| `npm run lint` | Ejecuta ESLint |

## Despliegue

Ejecuta `npm run build` y publica el contenido de `dist/` en un alojamiento estático compatible con aplicaciones de una sola página. Configura las variables `VITE_*` en el entorno de compilación del proveedor antes de compilar; Vite incorpora esos valores al código publicado.

Las URL de las hojas deben ser accesibles públicamente como CSV. Las variables `VITE_*` no son secretas: quedan visibles para quienes descarguen la aplicación. No pongas contraseñas, tokens ni claves privadas en ellas. Si los datos no deben ser públicos, sírvelos mediante un backend con acceso controlado.

## Tecnologías

- React 19 y TypeScript
- Vite
- PapaParse para leer CSV
- jsPDF y jsPDF-AutoTable para exportar a PDF

## Contribuir

Los cambios se pueden proponer mediante pull requests. No incluyas archivos `.env.local` ni valores de configuración privados en los commits.

## Licencia

Este proyecto se distribuye bajo la licencia Apache 2.0. Consulta `LICENSE`.
