# Visualizador de Backtracking: N-Reinas

Una aplicación interactiva que visualiza cómo el algoritmo de **Backtracking** resuelve el problema de las N-Reinas, mostrando cada paso del proceso de toma de decisiones y retroceso.

## Características

- ✅ **Algoritmo de Backtracking**: Implementación completa del algoritmo recursivo
- ✅ **Visualización Interactiva**: Tablero de ajedrez dinámico con animaciones
- ✅ **Reproducción Automática**: Observa el algoritmo resolver el problema automáticamente
- ✅ **Modo Paso a Paso**: Controla manualmente cada paso del algoritmo
- ✅ **Control de Velocidad**: Ajusta la velocidad de reproducción (50ms - 1000ms)
- ✅ **Estadísticas en Tiempo Real**: Sigue el progreso y complejidad del algoritmo
- ✅ **Interfaz en Español**: Completamente traducida

## Requisitos

- Node.js 18+ 
- npm o yarn

## Instalación

### Opción 1: Instalar con shadcn CLI (Recomendado)

\`\`\`bash
npm create shadcn-ui@latest -- --skip-git --template nqueens-visualizer
cd nqueens-visualizer
npm run dev
\`\`\`

### Opción 2: Instalación Manual

\`\`\`bash
# Clonar o descargar el proyecto
cd tu-proyecto-nqueens

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
\`\`\`

Luego abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Cómo Usar

1. **Selecciona el tamaño del tablero**: Usa el deslizador para elegir N (4-12)
2. **Haz clic en "Resolver Problema"**: La API calculará todos los pasos
3. **Elige tu modo de visualización**:
   - **Reproducción Automática**: El algoritmo se ejecuta automáticamente
   - **Paso a Paso**: Usa "Anterior" y "Siguiente" para controlar manualmente
4. **Ajusta la velocidad**: Usa el deslizador de velocidad para acelerar o desacelerar

## Estructura del Proyecto

\`\`\`
.
├── app/
│   ├── page.tsx                    # Página principal
│   ├── layout.tsx                  # Layout raíz
│   ├── globals.css                 # Estilos globales
│   └── api/
│       └── solve-nqueens/
│           └── route.ts            # API endpoint para resolver
├── components/
│   ├── chess-board.tsx             # Componente del tablero
│   ├── control-panel.tsx           # Panel de controles
│   └── algorithm-stats.tsx         # Estadísticas del algoritmo
├── scripts/
│   └── nqueens_backtracking.py    # Script Python con el algoritmo
└── public/                         # Archivos estáticos

\`\`\`

## Acerca del Algoritmo

El problema de las N-Reinas consiste en colocar N reinas en un tablero de N×N de forma que ninguna reina ataque a otra.

### Complejidad
- **Tiempo**: O(N!)
- **Espacio**: O(N)

### Cómo funciona el Backtracking:

1. Coloca una reina en la primera fila
2. Intenta colocar la siguiente reina en la siguiente fila, columna por columna
3. Si encuentra una posición válida, continúa recursivamente
4. Si no encuentra ninguna posición válida, retrocede y prueba otra posición
5. Repite hasta resolver o explorar todas las posibilidades

## Desplegar a Vercel

\`\`\`bash
npm run build
vercel
\`\`\`

## Tecnologías Utilizadas

- **Frontend**: Next.js 16 + React + TypeScript
- **Estilos**: Tailwind CSS + shadcn/ui
- **API**: Next.js Route Handlers
- **Backend**: Python (disponible en `scripts/`)

## Soluciones Conocidas

Para diferentes tamaños de N:

| N | Soluciones |
|---|-----------|
| 4 | 2 |
| 5 | 10 |
| 6 | 4 |
| 7 | 40 |
| 8 | 92 |
| 9 | 352 |
| 10 | 724 |
| 11 | 2680 |
| 12 | 14200 |

## Licencia

MIT
