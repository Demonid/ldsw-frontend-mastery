import type { CapstoneProject } from '../types';

export const CAPSTONE_PROJECTS: CapstoneProject[] = [
  {
    id: 'proj-1-semantic-editorial',
    number: 1,
    phaseId: 'phase-1',
    ldswEquivalent: 'Proyecto I — Fundamentos Web',
    title: 'Sitio Editorial y Portafolio Técnico Accesible',
    tagline:
      'Publicación editorial multipágina y portafolio personal construidos únicamente con HTML5 semántico y CSS moderno.',
    description:
      'Diseña y maqueta un sitio editorial de artículos técnicos junto con una sección de portafolio de proyectos. El objetivo es dominar la estructura documental nativa, la cascada, el modelo de caja, layouts adaptativos con Grid, Flexbox y Container Queries, y accesibilidad real desde la base sin depender de frameworks CSS ni JavaScript para resolver la presentación.',
    difficulty: 'Básico',
    estimatedHours: 24,
    allowedStack: [
      'HTML5 semántico',
      'CSS3 moderno (Custom Properties, Grid, Flexbox, Subgrid)',
      'Container Queries (@container) y clamp()',
      'SVG inline optimizado',
      'Imágenes responsivas (<picture>, srcset, sizes)',
      'Google Fonts o fuentes del sistema con font-display: swap',
      'Git + GitHub Pages',
    ],
    forbiddenShortcuts: [
      'Frameworks o utilidades CSS (Bootstrap, Tailwind, Bulma, PicoCSS)',
      'JavaScript para layout, menús básicos o modo oscuro (usa <details>, CSS y prefers-color-scheme)',
      'Plantillas descargadas o temas prefabricados',
      'Uso de <div> o <span> genéricos cuando existe una etiqueta semántica equivalente',
      'Estilos en línea (atributo style="") salvo variables CSS estrictamente necesarias',
    ],
    rubric: [
      {
        id: 'proj-1-semantic-editorial-r1',
        category: 'HTML Semántico',
        label:
          'Estructura con landmarks (<header>, <nav>, <main>, <article>, <aside>, <footer>) y jerarquía estricta de encabezados (un único <h1> por vista, sin saltos de nivel) validada sin errores en W3C Nu HTML Checker.',
      },
      {
        id: 'proj-1-semantic-editorial-r2',
        category: 'HTML Semántico',
        label:
          'Uso apropiado de elementos de contenido editorial (<figure>/<figcaption>, <time datetime>, <blockquote>/<cite>, <abbr>, <details>/<summary>) y formulario de contacto con <label>, autocomplete y validación HTML nativa.',
      },
      {
        id: 'proj-1-semantic-editorial-r3',
        category: 'CSS y Layout Moderno',
        label:
          'Sistema de variables CSS (:root) para paleta cromática, escala tipográfica fluida con clamp() y espaciados, respetando especificidad baja y sin abuso de !important.',
      },
      {
        id: 'proj-1-semantic-editorial-r4',
        category: 'CSS y Layout Moderno',
        label:
          'Maquetación editorial responsiva móvil-primero con CSS Grid (áreas nombradas) y Flexbox, incluyendo al menos una tarjeta de artículo o proyecto gobernada por Container Queries (@container).',
      },
      {
        id: 'proj-1-semantic-editorial-r5',
        category: 'Accesibilidad',
        label:
          'Contraste WCAG AA mínimo (4.5:1 texto normal, 3:1 texto grande y controles), enlace skip-to-content funcional, foco visible con :focus-visible y navegación completa por teclado.',
      },
      {
        id: 'proj-1-semantic-editorial-r6',
        category: 'Accesibilidad',
        label:
          'Soporte para prefers-color-scheme (claro/oscuro) y prefers-reduced-motion en transiciones, más textos alternativos descriptivos en imágenes informativas y alt="" en decorativas.',
      },
      {
        id: 'proj-1-semantic-editorial-r7',
        category: 'Rendimiento y Despliegue',
        label:
          'Imágenes en formato WebP/AVIF con srcset, width/height explícitos para evitar CLS y loading="lazy" bajo el pliegue; puntaje Lighthouse ≥ 95 en Performance, Accessibility, Best Practices y SEO.',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-1-semantic-editorial-b1',
        label:
          'Implementar una hoja de estilos @media print editorial para que cualquier artículo se imprima limpio sin navegación, con URLs visibles en enlaces y saltos de página controlados.',
      },
      {
        id: 'proj-1-semantic-editorial-b2',
        label:
          'Construir un conmutador de tema claro/oscuro persistente con CSS puro usando :has() y radio buttons accesibles (respetando prefers-color-scheme como valor inicial).',
      },
      {
        id: 'proj-1-semantic-editorial-b3',
        label:
          'Incorporar un índice de lectura flotante que resalte la sección activa o una barra de progreso de lectura con CSS Scroll-Driven Animations (animation-timeline: scroll()) y fallback seguro.',
      },
    ],
  },
  {
    id: 'proj-2-vanilla-kanban',
    number: 2,
    phaseId: 'phase-2',
    ldswEquivalent: 'Proyecto II–III — Programación Web',
    title: 'App CRUD y Tablero Kanban en Vanilla JS Puro',
    tagline:
      'Gestor de tareas y tablero Kanban interactivo con arquitectura modular en ES Modules y persistencia local.',
    description:
      'Construye una aplicación de productividad de página única sin frameworks ni librerías externas. Permite crear, editar, filtrar, ordenar, archivar y mover tarjetas entre columnas (Pendiente, En progreso, Revisión, Hecho) con actualización sincronizada del DOM, estado centralizado, historial de deshacer y persistencia robusta en localStorage.',
    difficulty: 'Intermedio',
    estimatedHours: 36,
    allowedStack: [
      'HTML5 + CSS3',
      'JavaScript ES2022+ (ES Modules nativos con type="module")',
      'Web APIs nativas (localStorage, Drag & Drop API, Dialog API, Crypto.randomUUID)',
      'URLSearchParams / History API para filtros compartibles',
      'Vitest opcional o pruebas unitarias con node:test para funciones puras',
      'Git + despliegue estático (GitHub Pages o Netlify)',
    ],
    forbiddenShortcuts: [
      'Frameworks o librerías de UI/estado (React, Vue, Svelte, Alpine, jQuery)',
      'Librerías externas de Drag & Drop (SortableJS, dnd-kit, Dragula)',
      'Manipulación de estado mezclada en atributos inline onclick/onchange',
      'Concatenar strings con innerHTML usando datos del usuario (riesgo XSS)',
      'Guardar todo en variables globales o en un único archivo script.js monolítico',
    ],
    rubric: [
      {
        id: 'proj-2-vanilla-kanban-r1',
        category: 'Arquitectura Modular',
        label:
          'Separación clara en ES Modules (store/estado, persistencia, renderizadores de vista, validaciones y utilidades puras) sin estado global mutable ni dependencias circulares.',
      },
      {
        id: 'proj-2-vanilla-kanban-r2',
        category: 'Estado y Persistencia',
        label:
          'CRUD completo de tareas (título, descripción, prioridad, etiqueta, fecha límite, columna) con validación, migración/validación al leer localStorage y manejo de JSON corrupto o QuotaExceededError.',
      },
      {
        id: 'proj-2-vanilla-kanban-r3',
        category: 'DOM y Eventos',
        label:
          'Delegación de eventos en contenedores padre para todas las acciones de tarjetas y columnas (sin registrar un listener por cada botón dinámico) y renderizado seguro con textContent o <template>.',
      },
      {
        id: 'proj-2-vanilla-kanban-r4',
        category: 'Interacción Kanban',
        label:
          'Movimiento de tareas entre columnas y reordenamiento con Drag & Drop nativo más alternativa accesible por teclado o botones de acción para usuarios sin puntero.',
      },
      {
        id: 'proj-2-vanilla-kanban-r5',
        category: 'Búsqueda y Filtros',
        label:
          'Búsqueda instantánea con debounce real, filtros combinables por prioridad/etiqueta/estado, ordenamiento múltiple y sincronización de filtros activos en la URL (query params).',
      },
      {
        id: 'proj-2-vanilla-kanban-r6',
        category: 'Accesibilidad y Modales',
        label:
          'Formularios de creación/edición en <dialog> nativo con gestión de foco, cierre con tecla Escape y anuncios de cambios relevantes mediante aria-live="polite".',
      },
      {
        id: 'proj-2-vanilla-kanban-r7',
        category: 'Resiliencia UX',
        label:
          'Estados vacíos claros (tablero vacío vs. sin resultados de filtro), confirmación antes de eliminar y acción Undo (Deshacer) temporal mediante toast interactivo.',
      },
      {
        id: 'proj-2-vanilla-kanban-r8',
        category: 'Calidad de Código',
        label:
          'Cero errores en consola, funciones puras para selectores/filtros/estadísticas (conteo por columna, tareas vencidas) y README documentando el flujo de datos unidireccional.',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-2-vanilla-kanban-b1',
        label:
          'Implementar exportación e importación de tableros en JSON con validación estricta de esquema, vista previa de cambios y opción de combinar o reemplazar datos.',
      },
      {
        id: 'proj-2-vanilla-kanban-b2',
        label:
          'Sincronización en tiempo real entre dos pestañas abiertas del navegador escuchando el evento window "storage" o usando BroadcastChannel API.',
      },
      {
        id: 'proj-2-vanilla-kanban-b3',
        label:
          'Atajos de teclado estilo herramienta profesional (n nueva tarea, / enfocar búsqueda, ? abrir modal de ayuda, Ctrl+Z deshacer) ignorando pulsaciones dentro de inputs.',
      },
    ],
  },
  {
    id: 'proj-3-design-system',
    number: 3,
    phaseId: 'phase-3',
    ldswEquivalent: 'Proyecto IV — Diseño de Interfaces',
    title: 'Design System y Playground Interactivo de Componentes',
    tagline:
      'Biblioteca documentada de componentes accesibles con design tokens, tematización claro/oscuro y micro-interacciones a 60fps.',
    description:
      'Crea un sistema de diseño cohesivo junto con un sitio playground donde se documenta cada primitiva, variante, estado y regla de uso. Combina arquitectura de tokens semánticos, Tailwind CSS bien estructurado, accesibilidad tipo WAI-ARIA para componentes compuestos y animaciones fluidas respetando el rendimiento del compositor del navegador.',
    difficulty: 'Intermedio',
    estimatedHours: 40,
    allowedStack: [
      'React + TypeScript (o Vite + TSX)',
      'Tailwind CSS + CSS Custom Properties (design tokens)',
      'Framer Motion (motion/react) para micro-interacciones',
      'class-variance-authority (CVA) o patrón de variantes tipado',
      'clsx / tailwind-merge',
      'Radix Primitives opcional SOLO para comparar (o implementación propia accesible)',
      'Lucide Icons',
    ],
    forbiddenShortcuts: [
      'Instalar suites completas preestilizadas (MUI, Chakra, Ant Design, DaisyUI)',
      'Copiar y pegar shadcn/ui entero sin entender ni documentar los tokens, variantes y ARIA propios',
      'Animar propiedades costosas de layout (top, left, width, height) en lugar de transform/opacity',
      'Hardcodear colores hexadecimales sueltos dentro de los componentes en lugar de tokens semánticos',
      'Omitir estados interactivos (hover, active, focus-visible, disabled, loading, error)',
    ],
    rubric: [
      {
        id: 'proj-3-design-system-r1',
        category: 'Design Tokens',
        label:
          'Arquitectura de tokens en capas (primitivos -> semánticos -> componente) para color, tipografía, espaciado, radios, sombras y z-index definidos en CSS Custom Properties e integrados en la configuración de Tailwind.',
      },
      {
        id: 'proj-3-design-system-r2',
        category: 'Theming Accesible',
        label:
          'Modo claro/oscuro sin flash inicial (FOUC), verificando contraste WCAG AA en ambos temas para texto principal, secundario, bordes interactivos, estados de error/éxito y focus rings.',
      },
      {
        id: 'proj-3-design-system-r3',
        category: 'Catálogo de Componentes',
        label:
          'Mínimo 10 componentes reutilizables y tipados (Button, Input/Field, Select o Combobox, Badge, Card, Tabs, Modal/Dialog, Toast, Tooltip/Popover, Skeleton/Alert) con variantes, tamaños y estados completos.',
      },
      {
        id: 'proj-3-design-system-r4',
        category: 'Patrones WAI-ARIA',
        label:
          'Componentes interactivos compuestos cumplen patrones ARIA: focus trap y cierre con Escape en Modal, roving tabindex y flechas en Tabs, aria-describedby en errores de formulario y roles adecuados.',
      },
      {
        id: 'proj-3-design-system-r5',
        category: 'Movimiento a 60fps',
        label:
          'Transiciones con Framer Motion (layoutId en Tabs/indicadores, AnimatePresence en Modal/Toast, springs calibrados) animando únicamente compositor-friendly properties y envueltas en <MotionConfig reducedMotion="user">.',
      },
      {
        id: 'proj-3-design-system-r6',
        category: 'Playground Interactivo',
        label:
          'Documentación viva que permite cambiar props en tiempo real (variante, tamaño, estado disabled/loading, contenido), visualizar la matriz de estados y copiar el snippet TSX generado.',
      },
      {
        id: 'proj-3-design-system-r7',
        category: 'Composición y API',
        label:
          'API ergonómica con forwardRef/props nativas extendidas, soporte para className override seguro con tailwind-merge y subcomponentes compuestos donde aplica (ej. Card.Header, Tabs.Trigger).',
      },
      {
        id: 'proj-3-design-system-r8',
        category: 'Guía Visual',
        label:
          'Página de fundamentos que muestra la escala tipográfica, paleta con ratios de contraste calculados, grilla de espaciado y ejemplos claros de "Hacer / No hacer" (Do / Don\'t).',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-3-design-system-b1',
        label:
          'Añadir un selector de densidad (compacta / cómoda) y un tema de acento alternativo (mínimo 3 marcas) que reconfiguren todo el playground en caliente vía tokens semánticos.',
      },
      {
        id: 'proj-3-design-system-b2',
        label:
          'Construir un verificador automático de contraste WCAG integrado en la sección de paleta de colores que reporte AA/AAA para cada par superficie/texto.',
      },
      {
        id: 'proj-3-design-system-b3',
        label:
          'Implementar una vista Command Palette (Cmd/Ctrl+K) usando los propios tokens y primitivas del sistema para navegar entre componentes y cambiar el tema.',
      },
    ],
  },
  {
    id: 'proj-4-react-ts-hub',
    number: 4,
    phaseId: 'phase-4',
    ldswEquivalent: 'Proyecto V–VI — Desarrollo Web Avanzado',
    title: 'Plataforma de Gestión de Recursos con React, TypeScript y API REST',
    tagline:
      'Aplicación cliente-servidor con contratos tipados estrictos, caché, paginación, cancelación de peticiones y Optimistic UI.',
    description:
      'Desarrolla un hub de gestión de recursos técnicos (documentos, bookmarks, repositorios o catálogo de cursos) conectado a una API REST real o mockeada con MSW/JSON Server con latencia y fallos simulados. Demuestra dominio de arquitectura frontend en React y TypeScript estricto: separación de estado de servidor vs. estado de UI, hooks reutilizables, formularios validados y resiliencia ante errores de red.',
    difficulty: 'Avanzado',
    estimatedHours: 52,
    allowedStack: [
      'React 18/19 + TypeScript (strict: true)',
      'Vite',
      'React Router (rutas anidadas, loaders/params)',
      'Fetch API o TanStack Query (si se usa Fetch manual, implementar caché SWR propia)',
      'React Hook Form + Zod (o validación controlada con Zod)',
      'MSW (Mock Service Worker) o json-server / API pública real con CRUD',
      'Tailwind CSS',
    ],
    forbiddenShortcuts: [
      'Usar any, as unknown as T o ts-ignore para silenciar errores de compilación',
      'Ignorar condiciones de carrera en búsquedas/filtros (sin AbortController ni cancelación)',
      'Hacer fetch directamente dentro de componentes presentacionales o duplicar lógica de carga en cada vista',
      'Ocultar errores de red con console.log sin feedback accionable ni botón de reintento al usuario',
      'Validar formularios únicamente en el cliente sin mapear ni mostrar errores simulados del servidor',
    ],
    rubric: [
      {
        id: 'proj-4-react-ts-hub-r1',
        category: 'TypeScript Estricto',
        label:
          'Contratos de dominio y DTOs de API validados en tiempo de ejecución con Zod (tipos inferidos con z.infer), uniones discriminadas para estados async (idle/loading/success/error) y cero any.',
      },
      {
        id: 'proj-4-react-ts-hub-r2',
        category: 'Capa de Datos y Hooks',
        label:
          'Cliente HTTP tipado y custom hooks reutilizables (ej. useResources, useResourceMutations, useDebouncedValue) con manejo de headers, timeouts, mapeo consistente de errores HTTP (400/404/409/500).',
      },
      {
        id: 'proj-4-react-ts-hub-r3',
        category: 'Cancelación y Caché',
        label:
          'Uso real de AbortController para abortar peticiones obsoletas al cambiar filtros/búsqueda rápido, más caché en memoria con invalidación selectiva y estrategia stale-while-revalidate.',
      },
      {
        id: 'proj-4-react-ts-hub-r4',
        category: 'Paginación y URL State',
        label:
          'Paginación, búsqueda, filtros y ordenamiento sincronizados en la URL mediante search params, permitiendo compartir enlaces, recargar la página y usar Atrás/Adelante sin perder contexto.',
      },
      {
        id: 'proj-4-react-ts-hub-r5',
        category: 'Optimistic UI',
        label:
          'Al menos 2 mutaciones (ej. alternar favorito/estado y eliminar o reetiquetar) con actualización optimista inmediata y rollback automático con notificación clara cuando el servidor devuelve error.',
      },
      {
        id: 'proj-4-react-ts-hub-r6',
        category: 'Formularios Validados',
        label:
          'Formularios de creación y edición con React Hook Form + Zod, validación inline accesible, detección de cambios sin guardar (dirty state) y mapeo de errores de validación por campo.',
      },
      {
        id: 'proj-4-react-ts-hub-r7',
        category: 'Ruteo y Resiliencia',
        label:
          'Rutas anidadas (listado, detalle /resources/:id, creación/edición, 404), Error Boundaries granulares, Skeleton screens coherentes con el layout final y manejo elegante de estado offline.',
      },
      {
        id: 'proj-4-react-ts-hub-r8',
        category: 'Arquitectura de Carpetas',
        label:
          'Organización modular orientada a funcionalidades (features/resources, shared/api, shared/ui), separación clara entre componentes contenedores y presentacionales, y cero re-renders innecesarios evidentes.',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-4-react-ts-hub-b1',
        label:
          'Incorporar un panel de control de red en modo desarrollo (vía MSW) que permita inyectar latencia configurable (0–3000ms) y tasa de errores 500 para demostrar visualmente el rollback optimista y AbortController.',
      },
      {
        id: 'proj-4-react-ts-hub-b2',
        label:
          'Implementar prefetching al pasar el cursor (hover/focus) sobre un recurso del listado o sobre la página siguiente de la paginación para lograr navegación casi instantánea.',
      },
      {
        id: 'proj-4-react-ts-hub-b3',
        label:
          'Agregar selección múltiple con acciones en lote (archivar, asignar etiqueta o eliminar N recursos) usando Promise.allSettled y resumen detallado de éxitos y fallos parciales.',
      },
    ],
  },
  {
    id: 'proj-5-prod-dashboard',
    number: 5,
    phaseId: 'phase-5',
    ldswEquivalent: 'Proyecto VII — Proyecto Integrador Final',
    title: 'Dashboard Full-Frontend en Producción con Testing, Performance y CI/CD',
    tagline:
      'Panel analítico completo listo para producción con suite de pruebas, optimización de Core Web Vitals, endurecimiento de seguridad y despliegue automatizado.',
    description:
      'Integra todas las disciplinas del desarrollo frontend moderno en un dashboard analítico y operativo (ej. telemetría SaaS, observabilidad de proyectos o métricas académicas). Más allá de las gráficas y vistas interactivas, el criterio de aprobación exige ingeniería de producción real: testing automatizado de flujos críticos, auditoría de bundle y Core Web Vitals, higiene de seguridad en cliente y un pipeline CI/CD reproducible en GitHub Actions con despliegue público en vivo.',
    difficulty: 'Avanzado',
    estimatedHours: 64,
    allowedStack: [
      'React 18/19 + TypeScript (strict: true)',
      'Vite con análisis de bundle (rollup-plugin-visualizer)',
      'Vitest + React Testing Library + user-event',
      'MSW para mocking de API en tests y entorno demo',
      'Playwright (opcional para E2E o bonus)',
      'Recharts / Apache ECharts / SVG accesible para visualizaciones',
      'ESLint + Prettier + GitHub Actions',
      'Deploy real (Vercel, Netlify o GitHub Pages)',
    ],
    forbiddenShortcuts: [
      'Tests superficiales centrados en detalles internos (testear estados internos o snapshots gigantes sin aserciones de usuario)',
      'Deshabilitar reglas de ESLint/TypeScript o el paso de tests en CI para conseguir el deploy verde',
      'Subir secretos, tokens privados o archivos .env al repositorio Git',
      'Renderizar HTML no sanitizado con dangerouslySetInnerHTML ni omitir revisión de URLs dinámicas (javascript:)',
      'Presentar únicamente capturas locales sin URL pública en producción ni ejecuciones reales de GitHub Actions',
    ],
    rubric: [
      {
        id: 'proj-5-prod-dashboard-r1',
        category: 'Funcionalidad e Integración',
        label:
          'Dashboard multipágina (Resumen KPI, Analítica con filtros por rango de fechas, Tabla ordenable/filtrable, Detalle y Configuración) con datos consistentes, modo claro/oscuro y diseño responsivo de móvil a escritorio ancho.',
      },
      {
        id: 'proj-5-prod-dashboard-r2',
        category: 'Testing Unitario y de Integración',
        label:
          'Suite con Vitest + React Testing Library + MSW cubriendo utilidades críticas (formateadores, agregaciones) y flujos reales de usuario (filtros, paginación, formularios, manejo de error 500), usando queries accesibles (getByRole/getByLabelText).',
      },
      {
        id: 'proj-5-prod-dashboard-r3',
        category: 'Performance y Code Splitting',
        label:
          'Lazy loading de rutas y gráficas pesadas (React.lazy + Suspense), división inteligente de chunks, análisis de bundle documentado con captura antes/después y eliminación de re-renders costosos con React Profiler.',
      },
      {
        id: 'proj-5-prod-dashboard-r4',
        category: 'Core Web Vitals',
        label:
          'Cumplimiento medido en build de producción (no dev server): LCP < 2.5s, CLS < 0.1, INP bajo y puntaje Lighthouse ≥ 90 en Performance, Accessibility, Best Practices y SEO.',
      },
      {
        id: 'proj-5-prod-dashboard-r5',
        category: 'Seguridad Frontend',
        label:
          'Prevención explícita de XSS (sanitización con DOMPurify si existe rich text y validación de protocolos http/https), variables de entorno tipadas con .env.example (sin secretos en bundle) y cabeceras HTTP de seguridad (CSP básica, Referrer-Policy, X-Content-Type-Options) configuradas en el hosting.',
      },
      {
        id: 'proj-5-prod-dashboard-r6',
        category: 'Accesibilidad de Datos',
        label:
          'Visualizaciones acompañadas de tabla alternativa o resumen textual accesible, tooltips operables con foco/teclado, paleta segura para daltonismo y soporte prefers-reduced-motion.',
      },
      {
        id: 'proj-5-prod-dashboard-r7',
        category: 'CI/CD en GitHub Actions',
        label:
          'Workflow automatizado en PR y push a main que ejecuta: npm ci, lint, typecheck, test --run y build; el despliegue automático a producción solo corre si todos los checks previos pasan.',
      },
      {
        id: 'proj-5-prod-dashboard-r8',
        category: 'Documentación de Ingeniería',
        label:
          'README profesional con arquitectura (diagrama simple), decisiones técnicas (ADR breve), métricas Lighthouse/bundle, guía local, variables de entorno y enlace público verificado.',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-5-prod-dashboard-b1',
        label:
          'Agregar pruebas End-to-End con Playwright en CI (flujo feliz de filtrado/navegación + regresión visual o verificación de accesibilidad con @axe-core/playwright).',
      },
      {
        id: 'proj-5-prod-dashboard-b2',
        label:
          'Configurar presupuestos de rendimiento automatizados (size-limit o Lighthouse CI) que rompan el pull request si el bundle inicial o LCP regresan por encima del umbral.',
      },
      {
        id: 'proj-5-prod-dashboard-b3',
        label:
          'Implementar exportación de reportes CSV segura (mitigando CSV Formula Injection) y vista imprimible ejecutiva, más reporte real de métricas web-vitals en consola/endpoint simulado.',
      },
    ],
  },
];
