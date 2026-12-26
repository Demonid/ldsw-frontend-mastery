import type { Phase, Topic } from '../types/curriculum';

export const CURRICULUM_PHASES: Phase[] = [
  {
    id: 'phase-1',
    number: 1,
    title: 'Fundamentos Web, Diseño Visual, UX y Medios Digitales',
    shortTitle: 'Web y UI/UX',
    subtitle: 'Protocolos web, semántica accesible, composición visual, prototipado UX y optimización multimedia',
    ldswArea: 'Formación Básica Común y Particular',
    radarAxis: 'Web & UI/UX',
    accent: 'cyan',
    semestersRange: 'Semestres 1–4',
    description:
      'Construye las bases arquitectónicas, visuales y de experiencia de usuario de la web moderna. Desde el viaje de una petición HTTP y el renderizado en el navegador hasta HTML accesible, sistemas de diseño en CSS, prototipos UX validados con usuarios y optimización de imágenes, audio y video para la web.',
    topics: [
      {
        id: 'p1-web-architecture',
        phaseId: 'phase-1',
        order: 1,
        title: 'Arquitectura de Internet, Protocolo HTTP y Visión Sistémica',
        summary:
          'Recorrido integral de una petición en la red: resolución DNS, handshake TCP/TLS, ciclo HTTP/HTTPS (métodos, códigos de estado, cabeceras de caché), modelos cliente-servidor y cómo el navegador transforma HTML y CSS en píxeles mediante DOM, CSSOM, Render Tree, Layout, Paint y Composite.',
        ldswConnection:
          'Aterriza las bases de las materias iniciales de la LDSW sobre infraestructura de Internet y pensamiento sistémico. Entender la relación entre red, servidor y motor de renderizado permite diseñar soluciones web coherentes antes de elegir un stack o framework.',
        industryContext:
          'En producción, la mayoría de los problemas graves de rendimiento, CORS o caché nacen de no comprender HTTP ni el Critical Rendering Path. Dominar estas bases acelera la depuración en Network y ayuda a reducir métricas como TTFB, FCP y LCP.',
        difficulty: 'Básico',
        estimatedHours: 6,
        semester: 1,
        officialCourse: 'Fundamentación de la Internet / Visión sistémica de las tecnologías',
        formationArea: 'Formación básica común',
        subSkills: [
          {
            id: 'p1-web-architecture-s1',
            label: 'Trazar el ciclo completo DNS → TCP/TLS → HTTP/HTTPS → respuesta HTML desde la pestaña Network.',
          },
          {
            id: 'p1-web-architecture-s2',
            label: 'Distinguir métodos HTTP (GET, POST, PUT, PATCH, DELETE), códigos de estado (2xx–5xx) y cabeceras clave (Cache-Control, ETag, Content-Type).',
          },
          {
            id: 'p1-web-architecture-s3',
            label: 'Explicar la construcción de DOM, CSSOM y Render Tree e identificar scripts bloqueantes frente a defer y async.',
          },
          {
            id: 'p1-web-architecture-s4',
            label: 'Diferenciar propiedades CSS que disparan Layout (reflow), Paint (repaint) o únicamente Composite (transform, opacity).',
          },
          {
            id: 'p1-web-architecture-s5',
            label: 'Mapear los subsistemas de una aplicación web (cliente, DNS, CDN, API, base de datos) en un diagrama de arquitectura sistémica.',
          },
        ],
        miniChallenge: {
          title: 'Auditoría de carga y mapa sistémico de una landing estática',
          description:
            'Construye una página HTML con CSS externo y dos scripts, diagrama su arquitectura cliente-servidor y mide su carga con throttling Fast 3G en DevTools. Reordena recursos con defer y preload de activos críticos para mejorar el primer pintado.',
          acceptanceCriteria: [
            'Ningún script no crítico bloquea el parseo del DOM antes del cierre de <body> o sin defer/async.',
            'El waterfall de Network demuestra una mejora medible en DOMContentLoaded entre la versión inicial y la optimizada.',
            'Incluye un diagrama breve de capas (navegador, red, servidor) y una nota diferenciando cambios de Layout vs Composite.',
          ],
        },
        tags: ['HTTP/HTTPS', 'DNS', 'CRP', 'Arquitectura Web', 'Sistemas'],
      },
      {
        id: 'p1-semantic-a11y',
        phaseId: 'phase-1',
        order: 2,
        title: 'HTML5 Semántico, Formularios Robustos y Accesibilidad Web',
        summary:
          'Estructuración de documentos con landmarks nativos (header, nav, main, article, section, aside, footer), jerarquía de encabezados, formularios con validación nativa y atributos ARIA bien aplicados bajo WCAG 2.1 nivel AA, foco visible y navegación completa con teclado.',
        ldswConnection:
          'Fortalece directamente los entregables del Proyecto I en la LDSW al transformar maquetación básica en documentos interoperables, pensados para lectores de pantalla, motores de búsqueda y mantenimiento a largo plazo.',
        industryContext:
          'En banca, salud, gobierno y SaaS internacional la accesibilidad es requisito contractual y legal. Un DOM semántico reduce código JavaScript defensivo, mejora el SEO técnico y facilita las pruebas automatizadas con selectores por rol.',
        difficulty: 'Básico',
        estimatedHours: 8,
        semester: 1,
        officialCourse: 'Principios de diseño web',
        formationArea: 'Formación básica común',
        subSkills: [
          {
            id: 'p1-semantic-a11y-s1',
            label: 'Elegir landmarks y etiquetas semánticas apropiadas manteniendo un <h1> lógico y jerarquía de encabezados sin saltos.',
          },
          {
            id: 'p1-semantic-a11y-s2',
            label: 'Construir formularios con <label for>, <fieldset>/<legend>, autocomplete y validación nativa (required, pattern, minlength).',
          },
          {
            id: 'p1-semantic-a11y-s3',
            label: 'Aplicar atributos ARIA (aria-expanded, aria-controls, aria-live, aria-describedby) solo cuando el HTML nativo no baste.',
          },
          {
            id: 'p1-semantic-a11y-s4',
            label: 'Garantizar navegación por teclado (Tab, Shift+Tab, Enter, Escape, :focus-visible) y contraste mínimo 4.5:1 (WCAG 2.1 AA).',
          },
          {
            id: 'p1-semantic-a11y-s5',
            label: 'Inspeccionar el árbol de accesibilidad en DevTools y corregir hallazgos críticos de Lighthouse.',
          },
        ],
        miniChallenge: {
          title: 'Portal académico y formulario accesible sin JavaScript',
          description:
            'Maqueta un formulario de inscripción con datos personales, selector de modalidad y aceptación de términos usando exclusivamente HTML5 semántico, enlace skip-to-content, validación nativa y mensajes descriptivos enlazados con aria-describedby.',
          acceptanceCriteria: [
            '100% navegable y enviable únicamente con teclado, mostrando un indicador :focus-visible nítido en cada control.',
            'Cada entrada posee <label> explícito, autocomplete correcto y contraste >= 4.5:1 en texto normal.',
            'El árbol de accesibilidad de DevTools expone roles, nombres y estados coherentes sin advertencias críticas.',
          ],
        },
        tags: ['HTML5', 'WCAG 2.1 AA', 'ARIA', 'A11y', 'Formularios'],
      },
      {
        id: 'p1-css-cascade-layout',
        phaseId: 'phase-1',
        order: 3,
        title: 'Composición Visual, Diseño Gráfico Web y Layouts CSS Modernos',
        summary:
          'Principios de diseño gráfico aplicados a pantalla (retícula, jerarquía tipográfica, color, contraste, ritmo y espacio en blanco) unidos al dominio real de la cascada CSS (@layer, especificidad, box model, stacking context), Flexbox, CSS Grid avanzado y variables CSS.',
        ldswConnection:
          'Integra el criterio estético de las materias de diseño gráfico y composición web de 2do semestre con técnicas modernas de maquetación que evitan hacks, !important innecesarios y hojas de estilo imposibles de escalar.',
        industryContext:
          'Los sistemas de diseño en empresas de producto combinan retículas de 12 columnas en CSS Grid, micro-layouts en Flexbox y tokens tipográficos/cromáticos en custom properties para lograr consistencia visual entre marca y código.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        semester: 2,
        officialCourse: 'Técnicas de composición y diseño web / Fundamentación de diseño gráfico para la web',
        formationArea: 'Formación básica común',
        subSkills: [
          {
            id: 'p1-css-cascade-layout-s1',
            label: 'Aplicar reglas de composición gráfica (escala tipográfica modular, armonía cromática, alineación y peso visual) en vistas web.',
          },
          {
            id: 'p1-css-cascade-layout-s2',
            label: 'Predecir conflictos de estilos mediante el algoritmo de cascada, especificidad, herencia y capas explícitas con @layer.',
          },
          {
            id: 'p1-css-cascade-layout-s3',
            label: 'Maquetar shells bidimensionales con CSS Grid (fr, minmax(), auto-fit/auto-fill, grid-template-areas) y barras internas con Flexbox.',
          },
          {
            id: 'p1-css-cascade-layout-s4',
            label: 'Definir design tokens con custom properties (:root) para colores, espaciado, radios y tipografía adaptable con clamp().',
          },
        ],
        miniChallenge: {
          title: 'Editorial digital con retícula asimétrica y tokens CSS',
          description:
            'Diseña y maqueta la portada de una revista digital usando un sistema de tokens en :root, escala tipográfica fluida con clamp(), una retícula principal en CSS Grid y tarjetas alineadas internamente con Flexbox.',
          acceptanceCriteria: [
            'La hoja de estilos usa @layer y custom properties, con cero declaraciones !important.',
            'El layout se adapta fluidamente desde 360px hasta 1440px sin desbordamiento horizontal.',
            'Existe jerarquía tipográfica clara y relación de contraste verificada entre fondo, texto primario y acentos.',
          ],
        },
        tags: ['CSS Grid', 'Flexbox', 'Diseño Gráfico', 'Design Tokens', 'Tipografía'],
      },
      {
        id: 'p1-ux-prototyping',
        phaseId: 'phase-1',
        order: 4,
        title: 'Investigación UX, Arquitectura de Información y Prototipado UI',
        summary:
          'Proceso centrado en el usuario: descubrimiento con entrevistas y proto-personas, user journeys, arquitectura de información (card sorting, sitemaps), wireframing de baja fidelidad, prototipos interactivos en Figma con Auto Layout/componentes y pruebas de usabilidad guiadas por heurísticas de Nielsen.',
        ldswConnection:
          'Alinea los entregables de UX y prototipado de 2do semestre con la práctica de ingeniería: validar flujos antes de programar evita retrabajos costosos en el Front End y mejora la calidad del Proyecto II.',
        industryContext:
          'Los equipos de producto trabajan en tríadas (PM, UX/UI y Desarrollo). Traducir requisitos ambiguos en flujos probados y handoffs claros en Figma es una de las habilidades diferenciales de un desarrollador full-stack orientado a producto.',
        difficulty: 'Intermedio',
        estimatedHours: 9,
        semester: 2,
        officialCourse: 'Experiencia de usuario y diseño / Diseño de prototipo de interfaz de usuario',
        formationArea: 'Formación básica común / particular',
        subSkills: [
          {
            id: 'p1-ux-prototyping-s1',
            label: 'Redactar proto-personas, mapas de empatía y user journeys para identificar fricciones y tareas críticas.',
          },
          {
            id: 'p1-ux-prototyping-s2',
            label: 'Estructurar arquitectura de información mediante sitemap, flujos de tareas (user flows) y jerarquía de navegación clara.',
          },
          {
            id: 'p1-ux-prototyping-s3',
            label: 'Construir wireframes y prototipos interactivos reutilizando componentes, variantes y Auto Layout con estados (empty, loading, error).',
          },
          {
            id: 'p1-ux-prototyping-s4',
            label: 'Evaluar interfaces aplicando las 10 heurísticas de usabilidad de Jakob Nielsen y sesiones breves de prueba con usuarios.',
          },
        ],
        miniChallenge: {
          title: 'Prototipo UX validado para un flujo de reserva web',
          description:
            'Define el user flow de una reserva en línea (búsqueda, selección, pago simulado y confirmación), crea el prototipo interactivo incluyendo estados de error/vacío y documenta una evaluación heurística con tres mejoras priorizadas.',
          acceptanceCriteria: [
            'Incluye diagrama de flujo completo cubriendo el camino feliz y al menos dos escenarios de error o cancelación.',
            'El prototipo muestra componentes consistentes y contempla estados vacío, cargando y confirmación.',
            'Documenta 3 hallazgos de usabilidad vinculados a heurísticas de Nielsen con su corrección aplicada.',
          ],
        },
        tags: ['UX Research', 'Prototipado', 'Figma', 'Heurísticas', 'UI Design'],
      },
      {
        id: 'p1-media-optimization',
        phaseId: 'phase-1',
        order: 5,
        title: 'Optimización de Medios Digitales: Gráficos, Audio y Video Web',
        summary:
          'Selección, compresión y entrega eficiente de recursos multimedia en la web: gráficos vectoriales (SVG optimizado) vs rasterizados (AVIF, WebP, JPEG, PNG), imágenes responsivas (srcset, sizes, <picture>), prevención de CLS, códecs de audio (Opus/AAC) y video (H.264/VP9/AV1), subtítulos WebVTT y streaming adaptativo (HLS/DASH).',
        ldswConnection:
          'Unifica los aprendizajes de optimización de imágenes gráficas, audio y video de 3er semestre en prácticas medibles de rendimiento web y accesibilidad multimedia.',
        industryContext:
          'Los activos multimedia suelen representar más del 65% del peso de una página comercial. Optimizar imágenes y video impacta directamente en Core Web Vitals (LCP y CLS), costos de ancho de banda/CDN y conversión en conexiones móviles.',
        difficulty: 'Intermedio',
        estimatedHours: 8,
        semester: 3,
        officialCourse: 'Optimización de medios digitales para la Web: Imágenes gráficas / Audio y Video',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p1-media-optimization-s1',
            label: 'Elegir el formato gráfico óptimo (SVG, AVIF, WebP, PNG) y aplicar compresión con y sin pérdida equilibrando nitidez y peso.',
          },
          {
            id: 'p1-media-optimization-s2',
            label: 'Implementar imágenes responsivas con <picture>, srcset, sizes, width/height explícitos, loading="lazy" y fetchpriority="high" en LCP.',
          },
          {
            id: 'p1-media-optimization-s3',
            label: 'Codificar y embeber audio y video web (MP4/H.264, WebM/VP9, Opus) con poster, preload adecuado y subtítulos <track> en WebVTT.',
          },
          {
            id: 'p1-media-optimization-s4',
            label: 'Explicar cuándo usar streaming adaptativo (HLS/DASH) y políticas de CDN/caché para contenido multimedia de alto tráfico.',
          },
        ],
        miniChallenge: {
          title: 'Galería multimedia ligera con métricas de Core Web Vitals',
          description:
            'Construye una página de exhibición con una imagen hero, galería fotográfica, un clip de audio y un video con subtítulos. Optimiza todos los activos comparando el peso total antes y después en DevTools.',
          acceptanceCriteria: [
            'La imagen hero usa <picture>/srcset con formatos modernos (WebP/AVIF) y atributos width/height para lograr CLS = 0.',
            'Las imágenes fuera de pantalla emplean loading="lazy", mientras la imagen LCP prioriza su carga.',
            'El video incluye atributo poster, al menos dos fuentes o compresión optimizada y pista de subtítulos WebVTT funcional.',
          ],
        },
        tags: ['Imágenes Web', 'AVIF/WebP', 'SVG', 'Audio/Video', 'Core Web Vitals'],
      },
    ],
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'Programación Core, Frontend Moderno y Multidispositivo',
    shortTitle: 'Frontend',
    subtitle: 'Lógica de programación, DOM, asincronía, React + TypeScript y optimización multidispositivo',
    ldswArea: 'Programación y Desarrollo Front End',
    radarAxis: 'Frontend',
    accent: 'emerald',
    semestersRange: 'Semestres 1, 4 y 6',
    description:
      'Recorre el camino completo desde los fundamentos algorítmicos y JavaScript moderno hasta aplicaciones SPA robustas con React, TypeScript y frameworks contemporáneos, cerrando con estrategias de diseño adaptativo y rendimiento para múltiples dispositivos.',
    topics: [
      {
        id: 'p2-js-core',
        phaseId: 'phase-2',
        order: 1,
        title: 'Fundamentos de Programación y JavaScript Moderno (ES2023+)',
        summary:
          'Pensamiento algorítmico, estructuras de control, funciones puras, tipos y coerción, scope léxico, closures, estructuras de datos (arrays, objetos, Map, Set), destructuring, módulos ES y métodos funcionales (map, filter, reduce) como cimiento de todo el desarrollo web.',
        ldswConnection:
          'Corresponde a la base algorítmica de 1er semestre en la LDSW, aterrizada directamente en JavaScript moderno para que la transición hacia Front End y Node.js sea natural y libre de malas prácticas.',
        industryContext:
          'Las entrevistas técnicas y las code reviews diarias evalúan claridad algorítmica, manejo de inmutabilidad y dominio real de closures, referencias y colecciones más que memorizar APIs de moda.',
        difficulty: 'Básico',
        estimatedHours: 10,
        semester: 1,
        officialCourse: 'Fundamentos de programación',
        formationArea: 'Formación básica común',
        subSkills: [
          {
            id: 'p2-js-core-s1',
            label: 'Descomponer problemas en algoritmos con condicionales, ciclos, funciones puras y casos borde bien manejados.',
          },
          {
            id: 'p2-js-core-s2',
            label: 'Dominar scope léxico, hoisting, closures, igualdad estricta (===) y la diferencia entre copia por valor y por referencia.',
          },
          {
            id: 'p2-js-core-s3',
            label: 'Transformar colecciones de forma inmutable con map, filter, reduce, find, some, every y spread/rest.',
          },
          {
            id: 'p2-js-core-s4',
            label: 'Elegir entre Array, Object, Map y Set según complejidad de búsqueda y unicidad de claves.',
          },
          {
            id: 'p2-js-core-s5',
            label: 'Organizar utilidades reutilizables usando módulos ES (import/export) sin variables globales contaminantes.',
          },
        ],
        miniChallenge: {
          title: 'Motor de estadísticas académicas con funciones puras',
          description:
            'Escribe un módulo ES que procese un arreglo de calificaciones de materias LDSW y calcule promedios por semestre, créditos aprobados, distribución por dificultad y ranking sin mutar los datos de entrada.',
          acceptanceCriteria: [
            'Todas las funciones son puras y no mutan el arreglo u objetos originales recibidos como parámetro.',
            'Maneja entradas vacías, notas faltantes y duplicados de forma predecible sin lanzar excepciones no controladas.',
            'Incluye al menos 5 aserciones verificables ejecutadas en Node.js con resultados esperados.',
          ],
        },
        tags: ['Algoritmos', 'JavaScript', 'ES2023', 'Closures', 'Programación Funcional'],
      },
      {
        id: 'p2-dom-events-storage',
        phaseId: 'phase-2',
        order: 2,
        title: 'Manipulación del DOM, Eventos y Almacenamiento en Navegador',
        summary:
          'Selección y actualización eficiente del DOM, propagación de eventos (captura, burbujeo, delegación), prevención de XSS usando textContent en lugar de innerHTML inseguro, gestión de formularios dinámicos y persistencia cliente con localStorage, sessionStorage e IndexedDB.',
        ldswConnection:
          'Sienta las bases prácticas de la materia Desarrollo para Front End en 4to semestre, mostrando cómo interactúa JavaScript con el navegador antes de abstraer esa mecánica mediante librerías reactivas.',
        industryContext:
          'Entender la delegación de eventos, la sanitización contra XSS y los límites de Web Storage es indispensable para mantener aplicaciones heredadas, construir widgets livianos y depurar errores de sincronización de estado.',
        difficulty: 'Intermedio',
        estimatedHours: 8,
        semester: 4,
        officialCourse: 'Desarrollo para Front End',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p2-dom-events-storage-s1',
            label: 'Crear, actualizar y eliminar nodos con DocumentFragment y textContent evitando reflujos innecesarios y XSS.',
          },
          {
            id: 'p2-dom-events-storage-s2',
            label: 'Implementar delegación de eventos en contenedores padre comprendiendo target, currentTarget, bubbling y preventDefault.',
          },
          {
            id: 'p2-dom-events-storage-s3',
            label: 'Sincronizar formularios dinámicos con estado en memoria y validación personalizada en tiempo real.',
          },
          {
            id: 'p2-dom-events-storage-s4',
            label: 'Elegir entre localStorage, sessionStorage e IndexedDB aplicando versionado y try/catch frente a JSON corrupto o cuota llena.',
          },
        ],
        miniChallenge: {
          title: 'Gestor de tareas filtrable con delegación y persistencia segura',
          description:
            'Construye una lista de tareas en JavaScript puro con creación, edición en línea, filtros por estado y persistencia en localStorage tolerante a datos corruptos, usando un único listener delegado en la lista.',
          acceptanceCriteria: [
            'Todas las acciones de los ítems (completar, editar, borrar) se gestionan mediante delegación de eventos.',
            'El renderizado usa createElement/textContent de modo que ingresar <img src=x onerror=alert(1)> se muestra como texto plano.',
            'Al recargar o corromper manualmente el JSON en localStorage, la app se recupera sin romperse y muestra estado válido.',
          ],
        },
        tags: ['DOM', 'Eventos', 'Web Storage', 'Seguridad XSS', 'Vanilla JS'],
      },
      {
        id: 'p2-async-eventloop',
        phaseId: 'phase-2',
        order: 3,
        title: 'Asincronía, Event Loop, Fetch API y Manejo de Estados',
        summary:
          'Modelo de concurrencia de JavaScript (Call Stack, Web APIs, Microtask Queue y Macrotask Queue), Promesas, async/await, paralelismo controlado con Promise.all/allSettled, cancelación de peticiones con AbortController y gestión explícita de estados loading, success, empty y error.',
        ldswConnection:
          'Conecta el Front End de 4to semestre con las APIs creadas en Back End (3er y 5to semestre), garantizando una comunicación resiliente ante latencia, respuestas HTTP de error y condiciones de carrera.',
        industryContext:
          'Las apps modernas viven de llamadas HTTP concurrentes. Los bugs de race conditions (mostrar resultados viejos al teclear rápido en un buscador) o peticiones huérfanas al cambiar de ruta se previenen dominando AbortController y el Event Loop.',
        difficulty: 'Intermedio',
        estimatedHours: 9,
        semester: 4,
        officialCourse: 'Desarrollo para Front End',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p2-async-eventloop-s1',
            label: 'Predecir el orden de ejecución entre código síncrono, microtareas (Promise.then) y macrotareas (setTimeout).',
          },
          {
            id: 'p2-async-eventloop-s2',
            label: 'Encadenar peticiones con async/await y elegir adecuadamente entre Promise.all, Promise.allSettled y Promise.race.',
          },
          {
            id: 'p2-async-eventloop-s3',
            label: 'Consumir APIs con fetch verificando response.ok, parseando JSON de forma segura y gestionando timeouts y errores de red.',
          },
          {
            id: 'p2-async-eventloop-s4',
            label: 'Cancelar peticiones obsoletas usando AbortController para evitar condiciones de carrera y fugas al desmontar vistas.',
          },
        ],
        miniChallenge: {
          title: 'Buscador instantáneo con debounce y AbortController',
          description:
            'Implementa un buscador conectado a una API pública o mock con latencia aleatoria, aplicando debounce de 300ms, cancelación de la petición anterior y renderizado explícito de estados loading, error, vacío y resultados.',
          acceptanceCriteria: [
            'Escribir rápidamente nunca provoca que una respuesta lenta anterior sobrescriba los resultados más recientes.',
            'Valida response.ok y ofrece un botón de reintento funcional cuando ocurre un fallo simulado 500 o de red.',
            'No hay timers ni listeners activos tras limpiar el componente o vaciar la búsqueda.',
          ],
        },
        tags: ['Event Loop', 'Async/Await', 'Fetch API', 'AbortController', 'Concurrencia'],
      },
      {
        id: 'p2-ts-react-frameworks',
        phaseId: 'phase-2',
        order: 4,
        title: 'TypeScript, React Moderno y Frameworks de Desarrollo Web',
        summary:
          'Tipado estático con TypeScript (interfaces, uniones discriminadas, genéricos, narrowing) integrado con arquitectura de componentes en React (props, estado, efectos limpios, custom hooks, Context API y renderizado eficiente), además de una panorámica comparativa de frameworks modernos (Vite, Next.js, Astro, Vue/Angular).',
        ldswConnection:
          'Responde tanto al núcleo de Desarrollo para Front End como a los Tópicos Selectos de Frameworks, preparando al estudiante para construir el Proyecto IV y evaluar cuándo conviene SPA, SSR o SSG.',
        industryContext:
          'La combinación TypeScript + React (o ecosistemas similares basados en componentes) lidera la demanda laboral frontend. El tipado estricto elimina errores en tiempo de ejecución y habilita refactors seguros en equipos grandes.',
        difficulty: 'Avanzado',
        estimatedHours: 14,
        semester: 4,
        officialCourse: 'Desarrollo para Front End / Tópicos Selectos Entornos de Desarrollo: Frameworks',
        formationArea: 'Formación particular / optativa abierta',
        subSkills: [
          {
            id: 'p2-ts-react-frameworks-s1',
            label: 'Modelar estados y contratos de API con uniones discriminadas, genéricos y utility types (Partial, Pick, Omit, Record) sin usar any.',
          },
          {
            id: 'p2-ts-react-frameworks-s2',
            label: 'Diseñar componentes cohesivos en React aplicando composición, flujo unidireccional de datos y lifting state up.',
          },
          {
            id: 'p2-ts-react-frameworks-s3',
            label: 'Usar useState, useEffect (con cleanup), useReducer, useMemo y custom hooks sin dependencias rotas ni efectos innecesarios.',
          },
          {
            id: 'p2-ts-react-frameworks-s4',
            label: 'Comparar estrategias de renderizado y routing en frameworks modernos: CSR (SPA/Vite), SSR/RSC (Next.js) e islas estáticas (Astro).',
          },
        ],
        miniChallenge: {
          title: 'Panel de catálogo tipado con custom hooks en React + TypeScript',
          description:
            'Construye un tablero interactivo con filtros combinados, vista de detalle y favoritos persistentes usando React y TypeScript estricto, extrayendo la lógica de filtros y persistencia en custom hooks reutilizables.',
          acceptanceCriteria: [
            'Compila con strict: true y cero usos de any o supresiones @ts-ignore.',
            'El estado asíncrono se modela con una unión discriminada (idle | loading | success | error).',
            'Documenta brevemente por qué SPA con Vite encaja aquí frente a una arquitectura SSR como Next.js.',
          ],
        },
        tags: ['TypeScript', 'React', 'Hooks', 'Frameworks', 'SPA/SSR'],
      },
      {
        id: 'p2-responsive-multidevice',
        phaseId: 'phase-2',
        order: 5,
        title: 'Optimización de Diseño para Múltiples Dispositivos y PWA',
        summary:
          'Diseño mobile-first avanzado con Container Queries, unidades dinámicas de viewport (dvh, svh), interacción táctil y áreas seguras (safe-area-inset), adaptación a preferencias del sistema (prefers-color-scheme, prefers-reduced-motion), densidad de píxeles y fundamentos de Progressive Web Apps (manifest y service worker).',
        ldswConnection:
          'Cubre la materia de 6to semestre enfocada en múltiples dispositivos, uniendo la maquetación fluida de la Fase 1 con la capacidad de ofrecer experiencias consistentes en teléfonos, tablets, laptops y pantallas ultrawide.',
        industryContext:
          'Más de la mitad del tráfico web global proviene de smartphones con pantallas variadas, teclados virtuales y conexiones inestables. Las interfaces que solo se prueban en un monitor de 27 pulgadas fallan en usabilidad y retención.',
        difficulty: 'Intermedio',
        estimatedHours: 8,
        semester: 6,
        officialCourse: 'Optimización de diseño para múltiples dispositivos',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p2-responsive-multidevice-s1',
            label: 'Aplicar estrategia mobile-first combinando media queries con Container Queries (@container) para componentes verdaderamente reutilizables.',
          },
          {
            id: 'p2-responsive-multidevice-s2',
            label: 'Usar unidades modernas de viewport (dvh/svh), env(safe-area-inset-*) y zonas táctiles >= 44×44px en móviles.',
          },
          {
            id: 'p2-responsive-multidevice-s3',
            label: 'Respetar preferencias del usuario con prefers-color-scheme, prefers-reduced-motion y prefers-contrast.',
          },
          {
            id: 'p2-responsive-multidevice-s4',
            label: 'Configurar un Web App Manifest básico y estrategia de caché con Service Worker para comportamiento instalable y offline-ready.',
          },
        ],
        miniChallenge: {
          title: 'Tarjeta de curso adaptable con Container Queries y modo PWA base',
          description:
            'Implementa un catálogo de materias que reutilice exactamente el mismo componente de tarjeta en una barra lateral estrecha, una cuadrícula media y un héroe ancho usando @container, además de manifest válido e iconos.',
          acceptanceCriteria: [
            'La tarjeta cambia de disposición vertical a horizontal únicamente por el tamaño de su contenedor, no del viewport.',
            'No hay desbordamiento ni solapamiento en 320px, 390px, 768px, 1280px y 1920px; respeta prefers-reduced-motion.',
            'El navegador detecta correctamente el Web App Manifest sin errores en el panel Application de DevTools.',
          ],
        },
        tags: ['Responsive', 'Container Queries', 'Mobile-First', 'PWA', 'Multidispositivo'],
      },
    ],
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'Programación Backend, Entornos, CMS y Diseño de Servicios',
    shortTitle: 'Backend y CMS',
    subtitle: 'APIs REST en servidor, entornos de desarrollo, gestores de contenido (CMS) y arquitectura de servicios',
    ldswArea: 'Desarrollo Back End, Entornos y Servicios',
    radarAxis: 'Backend & CMS',
    accent: 'indigo',
    semestersRange: 'Semestres 3, 5 y 7',
    description:
      'Desarrolla la lógica de servidor que sostiene las aplicaciones web modernas: lenguajes y APIs Back End, conceptualización de entornos reproducibles, implementación profesional de CMS tradicionales y headless, y tendencias de arquitectura de servicios (microservicios, BFF, GraphQL y webhooks).',
    topics: [
      {
        id: 'p3-backend-languages',
        phaseId: 'phase-3',
        order: 1,
        title: 'Lenguajes de Programación Back End y APIs RESTful',
        summary:
          'Arquitectura en capas en servidor (rutas, controladores, servicios, repositorios), diseño de APIs RESTful (recursos, verbos, paginación, versionado), validación de entradas, manejo centralizado de errores, autenticación/autorización (sesiones, JWT, RBAC) y panorama de lenguajes Back End (Node.js/TypeScript, PHP, Python).',
        ldswConnection:
          'Atiende directamente la materia Lenguajes de programación Back End (3er semestre) y sustenta el Proyecto III al integrar el servidor con bases de datos relacionales y clientes web.',
        industryContext:
          'Un backend profesional no solo "devuelve JSON": valida contratos, protege rutas sensibles, controla concurrencia, documenta endpoints con OpenAPI y registra eventos para diagnosticar fallos en producción.',
        difficulty: 'Intermedio',
        estimatedHours: 12,
        semester: 3,
        officialCourse: 'Lenguajes de programación Back End',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p3-backend-languages-s1',
            label: 'Estructurar un servidor en capas separando transporte HTTP, reglas de negocio y acceso a datos.',
          },
          {
            id: 'p3-backend-languages-s2',
            label: 'Diseñar endpoints REST semánticos con paginación, filtrado, códigos de estado precisos (200, 201, 204, 400, 401, 403, 404, 409, 500) y formato de error uniforme.',
          },
          {
            id: 'p3-backend-languages-s3',
            label: 'Validar payloads con esquemas estrictos (por ejemplo Zod) y aplicar middleware centralizado de manejo de excepciones.',
          },
          {
            id: 'p3-backend-languages-s4',
            label: 'Comparar flujos de autenticación basados en sesiones HttpOnly vs JWT (acceso y renovación) y control de roles (RBAC).',
          },
          {
            id: 'p3-backend-languages-s5',
            label: 'Documentar una API usando especificación OpenAPI/Swagger para facilitar la integración con equipos Front End y móviles.',
          },
        ],
        miniChallenge: {
          title: 'API REST de gestión de proyectos con validación y RBAC',
          description:
            'Implementa una API RESTful (Node.js/Express o Fastify con TypeScript) para gestionar tareas de un equipo con autenticación básica por token, roles admin/member, validación de esquemas y middleware global de errores.',
          acceptanceCriteria: [
            'Las rutas protegidas rechazan peticiones sin credencial (401) o sin rol suficiente (403).',
            'Payloads inválidos retornan 400 con lista estructurada de campos erróneos sin filtrar stack traces.',
            'Incluye colección de pruebas o archivo OpenAPI cubriendo CRUD completo y paginación.',
          ],
        },
        tags: ['Back End', 'API REST', 'Node.js', 'Autenticación', 'OpenAPI'],
      },
      {
        id: 'p3-dev-environments',
        phaseId: 'phase-3',
        order: 2,
        title: 'Conceptualización de Entornos de Desarrollo de Aplicaciones y Servicios',
        summary:
          'Diseño de entornos reproducibles (desarrollo, staging, producción), control de versiones con Git (branching, pull requests, Conventional Commits), gestión de dependencias, variables de entorno y secretos, contenedores básicos con Docker/Docker Compose y linters/formatters automatizados.',
        ldswConnection:
          'Cubre la materia de 5to semestre sobre entornos de desarrollo y erradica el clásico "en mi máquina sí funciona" al preparar proyectos colaborativos más complejos en la segunda mitad de la carrera.',
        industryContext:
          'Los equipos de ingeniería miden el onboarding de un nuevo integrante en minutos gracias a entornos declarativos en contenedores, scripts consistentes y reglas automatizadas de calidad antes de cada commit.',
        difficulty: 'Intermedio',
        estimatedHours: 9,
        semester: 5,
        officialCourse: 'Conceptualización de entorno de desarrollo de aplicaciones y servicios',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p3-dev-environments-s1',
            label: 'Configurar entornos locales consistentes con .env.example, scripts npm unificados, ESLint y Prettier.',
          },
          {
            id: 'p3-dev-environments-s2',
            label: 'Aplicar flujos Git profesionales (feature branches, rebase/merge conscientes, PR reviews y Conventional Commits).',
          },
          {
            id: 'p3-dev-environments-s3',
            label: 'Escribir un Dockerfile multi-stage y un docker-compose.yml para levantar API + base de datos con un solo comando.',
          },
          {
            id: 'p3-dev-environments-s4',
            label: 'Separar configuración y secretos entre dev, staging y production siguiendo principios Twelve-Factor App.',
          },
        ],
        miniChallenge: {
          title: 'Entorno full-stack reproducible con Docker Compose',
          description:
            'Empaqueta una API de ejemplo y una base de datos MySQL en un docker-compose.yml con variables de entorno documentadas, volumen persistente, healthcheck y guía de arranque rápido en README.',
          acceptanceCriteria: [
            'docker compose up levanta ambos servicios sin intervención manual y la API espera al healthcheck de la base de datos.',
            'No existen credenciales reales en el repositorio; se incluye un .env.example completo.',
            'El repositorio incorpora ESLint/Prettier configurados y un flujo claro de ramas en el README.',
          ],
        },
        tags: ['Entornos', 'Docker', 'Git Workflow', 'Twelve-Factor', 'DevEx'],
      },
      {
        id: 'p3-cms-implementation',
        phaseId: 'phase-3',
        order: 3,
        title: 'Implementación de Sistemas de Gestión de Contenido (CMS)',
        summary:
          'Comparativa e implementación práctica entre CMS monolíticos/tradicionales (WordPress con temas/plugins seguros) y CMS Headless (Strapi, Directus, Contentful, Sanity). Modelado de tipos de contenido, roles editoriales, webhooks de reconstrucción, SEO técnico y estrategia de caché.',
        ldswConnection:
          'Se vincula directamente con la materia de 5to semestre y con el Proyecto V, permitiendo entregar plataformas editables por usuarios no técnicos sin sacrificar rendimiento ni seguridad.',
        industryContext:
          'Agencias, medios de comunicación y empresas de e-commerce usan CMS para desacoplar la edición de contenido de los despliegues de ingeniería. Saber elegir entre tradicional y headless ahorra meses de mantenimiento.',
        difficulty: 'Intermedio',
        estimatedHours: 8,
        semester: 5,
        officialCourse: 'Implementación de sistemas de gestión de contenido',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p3-cms-implementation-s1',
            label: 'Evaluar cuándo conviene un CMS monolítico (WordPress) vs un CMS Headless basado en API REST/GraphQL.',
          },
          {
            id: 'p3-cms-implementation-s2',
            label: 'Modelar content types, taxonomías, relaciones y permisos editoriales (borrador, revisión, publicación).',
          },
          {
            id: 'p3-cms-implementation-s3',
            label: 'Consumir contenido desde un Front End desacoplado gestionando metadatos SEO, URLs amigables (slugs) y vistas previas.',
          },
          {
            id: 'p3-cms-implementation-s4',
            label: 'Aplicar hardening básico de CMS (actualizaciones, mínimo privilegio, respaldo automatizado y webhooks de invalidación de caché).',
          },
        ],
        miniChallenge: {
          title: 'Blog editorial desacoplado con Headless CMS y roles',
          description:
            'Modela los tipos de contenido Artículo, Autor y Categoría en un CMS headless (o esquema JSON equivalente si trabajas sin servidor externo), define flujo borrador/publicado y consume los artículos publicados desde una vista web.',
          acceptanceCriteria: [
            'El modelo separa claramente contenido, taxonomía y metadatos SEO (meta title, description, slug único).',
            'Solo los registros en estado publicado se exponen públicamente; los borradores quedan protegidos.',
            'Incluye lista de verificación de seguridad y respaldos para despliegue en producción.',
          ],
        },
        tags: ['CMS', 'Headless CMS', 'WordPress', 'Strapi', 'SEO Técnico'],
      },
      {
        id: 'p3-service-design-trends',
        phaseId: 'phase-3',
        order: 4,
        title: 'Tendencias en Entornos de Desarrollo y Diseño de Servicios',
        summary:
          'Evolución arquitectónica de sistemas modernos: monolito modular vs microservicios, API Gateway y patrón BFF (Backend for Frontend), REST vs GraphQL vs gRPC, comunicación orientada a eventos (webhooks, colas de mensajes), observabilidad (logs estructurados, métricas, trazas) y service design centrado en el ecosistema.',
        ldswConnection:
          'Integra las dos materias de tendencias de 7mo semestre de la LDSW, dotando al estudiante de criterio arquitectónico para justificar decisiones técnicas más allá de la moda tecnológica.',
        industryContext:
          'En roles semi-senior y senior no se evalúa únicamente escribir código, sino ponderar trade-offs: latencia, acoplamiento, costo operativo, resiliencia y capacidad real del equipo para mantener microservicios o arquitecturas event-driven.',
        difficulty: 'Avanzado',
        estimatedHours: 10,
        semester: 7,
        officialCourse: 'Tendencias en entornos de desarrollo de aplicaciones y servicios / Tendencias en diseño de servicios',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p3-service-design-trends-s1',
            label: 'Comparar monolito modular, microservicios y arquitectura serverless identificando cuándo cada enfoque aporta valor real.',
          },
          {
            id: 'p3-service-design-trends-s2',
            label: 'Elegir entre REST, GraphQL, gRPC y eventos asíncronos (webhooks/colas) según patrón de comunicación y consumidores.',
          },
          {
            id: 'p3-service-design-trends-s3',
            label: 'Diseñar un API Gateway o patrón BFF para adaptar respuestas a clientes web, móviles e IoT.',
          },
          {
            id: 'p3-service-design-trends-s4',
            label: 'Definir estrategia básica de observabilidad (correlation ID, logs JSON estructurados, métricas de latencia/error y alertas).',
          },
        ],
        miniChallenge: {
          title: 'ADR y blueprint de servicios para plataforma multicanal',
          description:
            'Redacta un Architecture Decision Record (ADR) para una plataforma de entregas que atiende web, app móvil y sensores de flota, justificando si usar monolito modular o microservicios, protocolo de comunicación y estrategia de observabilidad.',
          acceptanceCriteria: [
            'Incluye diagrama de servicios mostrando BFF/Gateway, límites de dominio y flujo síncrono vs asíncrono.',
            'Compara al menos 2 alternativas arquitectónicas con ventajas, riesgos y criterios de migración futura.',
            'Define 3 indicadores clave de servicio (SLI/SLO) y esquema de logging con correlation ID.',
          ],
        },
        tags: ['Microservicios', 'GraphQL', 'BFF', 'Event-Driven', 'Observabilidad'],
      },
    ],
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'Bases de Datos Relacionales (MySQL), NoSQL (MongoDB) y Big Data',
    shortTitle: 'BD y Big Data',
    subtitle: 'Modelado relacional SQL en MySQL, diseño documental en MongoDB y analítica Big Data para decisiones',
    ldswArea: 'Gestión de Datos y Analítica',
    radarAxis: 'Datos & Big Data',
    accent: 'cyan',
    semestersRange: 'Semestres 3, 6 y 7',
    description:
      'Domina el ciclo de vida del dato en la carrera LDSW: desde modelado entidad-relación, normalización, consultas optimizadas y transacciones ACID en MySQL hasta esquemas documentales y pipelines de agregación en MongoDB, culminando con pipelines Big Data y tableros orientados a negocio.',
    topics: [
      {
        id: 'p4-mysql-relational',
        phaseId: 'phase-4',
        order: 1,
        title: 'Diseño y Gestión de Bases de Datos Relacionales (MySQL)',
        summary:
          'Modelado conceptual y lógico (diagramas ERD), normalización (1FN, 2FN, 3FN), integridad referencial con claves primarias/foráneas, consultas SQL complejas (JOIN, subconsultas, CTE, window functions), índices B-Tree compuestos, análisis con EXPLAIN, transacciones ACID y prevención de SQL Injection mediante consultas parametrizadas.',
        ldswConnection:
          'Corresponde directamente a la materia de bases de datos de 3er semestre y respalda el Proyecto III. Un buen esquema relacional previene datos duplicados y cuellos de botella en toda aplicación transaccional.',
        industryContext:
          'MySQL (y motores relacionales compatibles como PostgreSQL) sigue siendo la columna vertebral de e-commerce, ERP y SaaS. Diagnosticar consultas lentas con EXPLAIN y diseñar índices correctos reduce drásticamente costos de infraestructura.',
        difficulty: 'Intermedio',
        estimatedHours: 12,
        semester: 3,
        officialCourse: 'Diseño y gestión de bases de datos (MySQL)',
        formationArea: 'Formación básica común',
        subSkills: [
          {
            id: 'p4-mysql-relational-s1',
            label: 'Transformar requisitos de negocio en un diagrama ERD normalizado hasta 3FN con llaves foráneas y restricciones CHECK/UNIQUE.',
          },
          {
            id: 'p4-mysql-relational-s2',
            label: 'Escribir consultas SQL con INNER/LEFT JOIN, GROUP BY, HAVING, CTEs y funciones de ventana evitando N+1.',
          },
          {
            id: 'p4-mysql-relational-s3',
            label: 'Diseñar índices simples y compuestos respetando la regla del prefijo más a la izquierda y validar planes con EXPLAIN.',
          },
          {
            id: 'p4-mysql-relational-s4',
            label: 'Gestionar transacciones ACID (BEGIN, COMMIT, ROLLBACK) y ejecutar respaldos/restauraciones lógicas con mysqldump.',
          },
          {
            id: 'p4-mysql-relational-s5',
            label: 'Parametrizar todas las consultas desde el servidor (prepared statements) para eliminar vectores de SQL Injection.',
          },
        ],
        miniChallenge: {
          title: 'Esquema y optimización SQL de un sistema académico en MySQL',
          description:
            'Diseña las tablas normalizadas (alumnos, materias, inscripciones, calificaciones), inserta datos de prueba, redacta 3 reportes analíticos con JOIN/agregación y optimiza la consulta más lenta añadiendo el índice adecuado.',
          acceptanceCriteria: [
            'El esquema DDL incluye llaves primarias, foráneas con ON DELETE definido y restricciones de dominio válidas.',
            'Documenta la salida de EXPLAIN antes y después del índice mostrando eliminación de full table scan cuando aplique.',
            'Incluye al menos una transacción ACID para inscripción con control de cupo y rollback ante error.',
          ],
        },
        tags: ['MySQL', 'SQL', 'Normalización', 'Índices', 'ACID'],
      },
      {
        id: 'p4-mongodb-nosql',
        phaseId: 'phase-4',
        order: 2,
        title: 'Modelado de Bases de Datos NoSQL y Agregaciones (MongoDB)',
        summary:
          'Principios de bases de datos documentales y comparación de familias NoSQL (documento, clave-valor, columnares, grafo). Modelado orientado a patrones de lectura en MongoDB (embed vs reference, bucket pattern, schema versioning), validación JSON Schema, índices secundarios/TTL y pipelines de agregación ($match, $group, $project, $unwind, $lookup).',
        ldswConnection:
          'Cubre la materia de 6to semestre enfocada en MongoDB y se integra directamente en el Proyecto VI para aplicaciones móviles, catálogos dinámicos y registros de telemetría con esquemas evolutivos.',
        industryContext:
          'NoSQL no sustituye a SQL: lo complementa. Usar MongoDB copiando un esquema normalizado con decenas de $lookup destruye su rendimiento; el verdadero valor aparece al modelar agregados según las consultas reales.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        semester: 6,
        officialCourse: 'Modelado de bases de datos NoSQL (MongoDB)',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p4-mongodb-nosql-s1',
            label: 'Decidir con criterio entre embeber subdocumentos o referenciar colecciones según cardinalidad, crecimiento y frecuencia de actualización.',
          },
          {
            id: 'p4-mongodb-nosql-s2',
            label: 'Definir reglas de validación con JSON Schema ($jsonSchema) y versionado de documentos en MongoDB.',
          },
          {
            id: 'p4-mongodb-nosql-s3',
            label: 'Construir Aggregation Pipelines eficientes filtrando temprano con $match antes de $group, $sort y $project.',
          },
          {
            id: 'p4-mongodb-nosql-s4',
            label: 'Configurar índices compuestos, multikey, de texto y TTL (expiración automática de sesiones o logs).',
          },
        ],
        miniChallenge: {
          title: 'Modelo documental y pipeline de analítica para e-commerce',
          description:
            'Diseña colecciones en MongoDB para productos con atributos variables, pedidos históricos (snapshot de precios) y reseñas. Escribe un pipeline de agregación que reporte ventas mensuales y ticket promedio por categoría.',
          acceptanceCriteria: [
            'Justifica por escrito qué datos van embebidos (ej. ítems de pedido) y cuáles referenciados.',
            'El pipeline coloca $match y $project en las etapas óptimas y evita $lookup innecesarios.',
            'Define al menos un índice compuesto y un índice TTL documentando la consulta exacta que acelera.',
          ],
        },
        tags: ['MongoDB', 'NoSQL', 'Aggregation', 'JSON Schema', 'Modelado'],
      },
      {
        id: 'p4-bigdata-decisions',
        phaseId: 'phase-4',
        order: 3,
        title: 'Uso de Big Data y Analítica para la Toma de Decisiones',
        summary:
          'Fundamentos de las 5 V del Big Data, arquitectura de datos analíticos (OLTP vs OLAP, data warehouse, data lake, lakehouse), procesos ETL/ELT, calidad y gobernanza de datos, agregación por ventanas de tiempo, detección de anomalías y diseño de KPIs/tableros accionables para stakeholders.',
        ldswConnection:
          'Atiende la materia especializante de 7mo semestre y alimenta el Proyecto VII, conectando la recolección de datos de apps web e IoT con información verificable que apoya decisiones estratégicas.',
        industryContext:
          'Las organizaciones no pagan por acumular terabytes sin contexto: pagan por reducir incertidumbre. Un desarrollador que comprende pipelines ELT, calidad del dato y métricas de negocio colabora eficazmente con Data Engineering y BI.',
        difficulty: 'Avanzado',
        estimatedHours: 10,
        semester: 7,
        officialCourse: 'Uso de Big Data para la toma de decisiones',
        formationArea: 'Formación especializante obligatoria',
        subSkills: [
          {
            id: 'p4-bigdata-decisions-s1',
            label: 'Diferenciar cargas OLTP frente a OLAP y ubicar cuándo usar Data Warehouse, Data Lake o procesamiento por lotes vs streaming.',
          },
          {
            id: 'p4-bigdata-decisions-s2',
            label: 'Diseñar un flujo ETL/ELT básico atendiendo limpieza, deduplicación, validación de esquemas y trazabilidad de origen.',
          },
          {
            id: 'p4-bigdata-decisions-s3',
            label: 'Calcular métricas agregadas en ventanas de tiempo (tumbling/sliding) y detectar valores atípicos (outliers).',
          },
          {
            id: 'p4-bigdata-decisions-s4',
            label: 'Traducir preguntas de negocio en KPIs claros, visualizaciones honestas y recomendaciones accionables considerando privacidad.',
          },
        ],
        miniChallenge: {
          title: 'Pipeline ELT y reporte ejecutivo de eventos de plataforma',
          description:
            'Parte de un dataset simulado de eventos (clicks, sesiones, compras o lecturas IoT con registros sucios), límpialo, agrégalo por ventana horaria y produce un resumen con 3 KPIs y una decisión recomendada.',
          acceptanceCriteria: [
            'El proceso detecta y registra explícitamente registros nulos, duplicados o fuera de rango.',
            'Genera agregaciones por ventana temporal e identifica al menos una anomalía estadística justificada.',
            'Presenta 3 visualizaciones o tablas limpias acompañadas de una conclusión orientada a toma de decisiones.',
          ],
        },
        tags: ['Big Data', 'ETL/ELT', 'OLAP', 'KPIs', 'Analítica'],
      },
    ],
  },
  {
    id: 'phase-5',
    number: 5,
    title: 'Aplicaciones Móviles, Interoperabilidad y Desarrollo IoT',
    shortTitle: 'Móvil e IoT',
    subtitle: 'Diseño móvil centrado en uso real, integración de servicios con IoT y soluciones conectadas de extremo a extremo',
    ldswArea: 'Movilidad e Internet de las Cosas',
    radarAxis: 'Móvil & IoT',
    accent: 'emerald',
    semestersRange: 'Semestres 6–8',
    description:
      'Extiende las habilidades web fuera del escritorio hacia ecosistemas móviles y dispositivos físicos conectados. Abarca patrones UX/UI móviles y operación offline-first, interoperabilidad mediante protocolos ligeros como MQTT y WebSockets, y desarrollo integral de soluciones IoT.',
    topics: [
      {
        id: 'p5-mobile-apps',
        phaseId: 'phase-5',
        order: 1,
        title: 'Diseño y Arquitectura de Aplicaciones Móviles',
        summary:
          'Comparativa de enfoques móviles (nativo Swift/Kotlin, multiplataforma React Native/Flutter, híbrido y PWA), guías de diseño de plataforma (Material Design y Human Interface Guidelines), ergonomía táctil, navegación móvil, acceso a sensores/permisos, notificaciones push y sincronización offline-first con cola de reintentos idempotentes.',
        ldswConnection:
          'Corresponde a la materia especializante de 6to semestre y se materializa en el Proyecto VI junto con MongoDB, expandiendo la capacidad del estudiante para diseñar productos pensados desde el teléfono.',
        industryContext:
          'Los usuarios móviles esperan respuestas inmediatas aun en el metro o con señal intermitente. Los equipos valoran desarrolladores que comprenden permisos de privacidad, consumo de batería y reconciliación de datos offline.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        semester: 6,
        officialCourse: 'Diseño de aplicaciones móviles',
        formationArea: 'Formación especializante obligatoria',
        subSkills: [
          {
            id: 'p5-mobile-apps-s1',
            label: 'Justificar la elección entre desarrollo nativo, multiplataforma (React Native/Flutter) y PWA según presupuesto, hardware y alcance.',
          },
          {
            id: 'p5-mobile-apps-s2',
            label: 'Diseñar navegación y gestos acordes a Material 3 y HIG (bottom tabs, sheets, zonas del pulgar y feedback háptico).',
          },
          {
            id: 'p5-mobile-apps-s3',
            label: 'Implementar almacenamiento local y cola de sincronización offline-first con claves de idempotencia para evitar duplicados.',
          },
          {
            id: 'p5-mobile-apps-s4',
            label: 'Planificar solicitudes progresivas de permisos (cámara, geolocalización, notificaciones) respetando privacidad y degradación elegante.',
          },
        ],
        miniChallenge: {
          title: 'Prototipo móvil/PWA de campo con cola offline-first',
          description:
            'Diseña e implementa un cliente móvil web (o React Native) para registrar reportes en campo sin conexión: guarda registros localmente cuando no hay red, muestra insignia de pendientes y sincroniza al recuperar conectividad.',
          acceptanceCriteria: [
            'Simular modo Offline permite crear y listar reportes sin errores fatales ni pérdida al recargar.',
            'Al volver Online, la cola envía cada reporte una sola vez usando un clientRequestId idempotente.',
            'Los controles principales cumplen ergonomía táctil (>= 44px) y respetan safe-area-inset.',
          ],
        },
        tags: ['Apps Móviles', 'Offline-First', 'React Native', 'HIG/Material', 'PWA'],
      },
      {
        id: 'p5-iot-interoperability',
        phaseId: 'phase-5',
        order: 2,
        title: 'Diseño de Interoperabilidad de Servicios con IoT',
        summary:
          'Arquitecturas de integración entre dispositivos físicos y servicios en la nube: protocolos ligeros (MQTT con tópicos/QoS, CoAP, WebSockets, HTTP REST), serialización compacta (JSON, CBOR, Protobuf), descubrimiento de dispositivos, brokers de mensajería, normalización de payloads heterogéneos y contratos de API para interoperabilidad.',
        ldswConnection:
          'Prepara la base arquitectónica de la materia de 7mo semestre y del Proyecto VII, permitiendo que sensores, gateways, backends y paneles web intercambien información con estándares claros.',
        industryContext:
          'Los proyectos IoT reales rara vez usan hardware de un solo fabricante. Diseñar capas de interoperabilidad desacopladas evita quedar atrapado en un proveedor y permite escalar de 10 prototipos a miles de dispositivos.',
        difficulty: 'Avanzado',
        estimatedHours: 10,
        semester: 7,
        officialCourse: 'Diseño de interoperabilidad de servicios con IoT',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p5-iot-interoperability-s1',
            label: 'Comparar MQTT, CoAP, WebSockets y HTTP/REST según ancho de banda, consumo energético, latencia y bidireccionalidad.',
          },
          {
            id: 'p5-iot-interoperability-s2',
            label: 'Diseñar jerarquías de tópicos MQTT, niveles de QoS (0, 1, 2), mensajes retenidos y Last Will and Testament (LWT).',
          },
          {
            id: 'p5-iot-interoperability-s3',
            label: 'Definir esquemas de telemetría versionados con timestamp ISO/UTC, identificador de dispositivo, unidad de medida y validación estricta.',
          },
          {
            id: 'p5-iot-interoperability-s4',
            label: 'Integrar un broker/gateway con APIs REST y servicios de almacenamiento asegurando idempotencia y tolerancia a reenvíos.',
          },
        ],
        miniChallenge: {
          title: 'Contrato de interoperabilidad MQTT → API/Dashboard',
          description:
            'Especifica la arquitectura de interoperabilidad para dos fabricantes distintos de sensores ambientales que reportan a un broker MQTT y deben normalizarse hacia un servicio REST y un tablero web.',
          acceptanceCriteria: [
            'Define estructura clara de tópicos MQTT (ej. campus/edificio/sala/tipo) y nivel de QoS justificado por tipo de evento.',
            'Incluye esquema de payload normalizado y adaptador que rechaza lecturas corruptas o fuera de rango.',
            'Documenta cómo se detecta desconexión abrupta del nodo mediante LWT o heartbeat.',
          ],
        },
        tags: ['IoT', 'MQTT', 'Interoperabilidad', 'WebSockets', 'QoS'],
      },
      {
        id: 'p5-iot-development',
        phaseId: 'phase-5',
        order: 3,
        title: 'Desarrollo de Soluciones y Telemetría para IoT',
        summary:
          'Ciclo completo de desarrollo IoT: adquisición de datos en microcontroladores o simuladores (ESP32, Raspberry Pi), lectura de sensores/actuadores, transmisión segura con TLS/certificados por dispositivo, reconexión exponencial con jitter, almacenamiento de series temporales, alertas por umbral y actualización remota (OTA).',
        ldswConnection:
          'Culmina la línea IoT en 8vo semestre integrando hardware/simulador, conectividad, backend, analítica y visualización web en un sistema real o prototipo de titulación.',
        industryContext:
          'En industria, agricultura inteligente, logística y salud conectada, los fallos suelen ocurrir en la periferia: caídas de red, relojes desincronizados o credenciales compartidas. La resiliencia y seguridad en el borde son críticas.',
        difficulty: 'Avanzado',
        estimatedHours: 12,
        semester: 8,
        officialCourse: 'Desarrollo para IoT',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p5-iot-development-s1',
            label: 'Simular o programar nodos (ESP32/Node.js) que emitan lecturas periódicas y reaccionen a comandos de actuadores.',
          },
          {
            id: 'p5-iot-development-s2',
            label: 'Implementar estrategias de reconexión con backoff exponencial, jitter y buffer local ante pérdida temporal de conexión.',
          },
          {
            id: 'p5-iot-development-s3',
            label: 'Asegurar dispositivos con credenciales únicas por nodo, cifrado TLS y principios de actualización OTA segura.',
          },
          {
            id: 'p5-iot-development-s4',
            label: 'Visualizar series temporales en tiempo real con reglas de alerta ante umbrales críticos y detección de nodo inactivo.',
          },
        ],
        miniChallenge: {
          title: 'Simulador end-to-end de red de sensores con alertas',
          description:
            'Construye un simulador de 3 nodos IoT enviando temperatura/humedad por WebSocket o MQTT simulado hacia un panel en tiempo real, incluyendo caídas aleatorias de conexión con reconexión automática y alertas visuales por umbral.',
          acceptanceCriteria: [
            'Cada nodo usa identidad única y se reconecta con backoff exponencial + jitter sin saturar al servidor.',
            'El panel muestra última lectura, estado en línea/desconectado y dispara alerta cuando se supera un umbral configurado.',
            'El receptor descarta payloads malformados y mantiene registro auditable de errores de ingesta.',
          ],
        },
        tags: ['IoT', 'ESP32', 'Telemetría', 'Series Temporales', 'Seguridad IoT'],
      },
    ],
  },
  {
    id: 'phase-6',
    number: 6,
    title: 'Nube, Ciberseguridad, Calidad e Ingeniería Profesional',
    shortTitle: 'Cloud y Sec.',
    subtitle: 'Seguridad web avanzada, servicios cloud, testing/calidad de software y gestión profesional de proyectos',
    ldswArea: 'Nube, Ciberseguridad y Gestión Profesional',
    radarAxis: 'Cloud & Sec.',
    accent: 'indigo',
    semestersRange: 'Semestres 2, 5 y 8',
    description:
      'Integra las disciplinas transversales que convierten un prototipo académico en un producto confiable de producción: ciberseguridad desde el diseño, arquitectura de servicios en la nube y CI/CD, estrategia integral de pruebas y calidad, y habilidades de comunicación, inglés técnico y gestión profesional.',
    topics: [
      {
        id: 'p6-cybersecurity',
        phaseId: 'phase-6',
        order: 1,
        title: 'Ciberseguridad Web y Defensas Avanzadas (OWASP Top 10)',
        summary:
          'Fundamentos de tríada CIA (confidencialidad, integridad, disponibilidad), modelado de amenazas básico, mitigación práctica del OWASP Top 10 (XSS, SQLi, CSRF, SSRF, Broken Access Control), hashing seguro de contraseñas (Argon2/bcrypt), cabeceras HTTP de seguridad (CSP, HSTS, X-Content-Type-Options), gestión de secretos y auditoría de dependencias.',
        ldswConnection:
          'Agrupa la formación en ciberseguridad y ciberseguridad avanzada desde semestres tempranos para que la seguridad no sea un parche final, sino un criterio transversal en los Proyectos I–VIII.',
        industryContext:
          'Un solo incidente de fuga de credenciales o inyección cuesta reputación, multas regulatorias y confianza del cliente. Aplicar controles preventivos desde el primer PR es estándar en ingeniería moderna.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        semester: 2,
        officialCourse: 'Ciberseguridad / Ciberseguridad avanzada',
        formationArea: 'Formación particular / optativa abierta',
        subSkills: [
          {
            id: 'p6-cybersecurity-s1',
            label: 'Identificar y mitigar vulnerabilidades críticas de OWASP Top 10 (SQL Injection, XSS, CSRF, IDOR/Broken Access Control).',
          },
          {
            id: 'p6-cybersecurity-s2',
            label: 'Configurar cabeceras de seguridad HTTP (CSP, HSTS, X-Frame-Options, Referrer-Policy) y políticas CORS restrictivas.',
          },
          {
            id: 'p6-cybersecurity-s3',
            label: 'Aplicar hashing moderno de contraseñas (Argon2/bcrypt), cookies HttpOnly/Secure/SameSite y principio de mínimo privilegio.',
          },
          {
            id: 'p6-cybersecurity-s4',
            label: 'Ejecutar auditorías de dependencias (npm audit), escaneo de secretos en repositorio y respuesta ordenada ante hallazgos.',
          },
        ],
        miniChallenge: {
          title: 'Auditoría defensiva de una aplicación web vulnerable',
          description:
            'Analiza un fragmento de API y vista web con 4 fallos intencionales (concatenación SQL, innerHTML inseguro, CORS abierto con credenciales y falta de autorización por propietario), remedia cada uno y documenta el riesgo mitigado.',
          acceptanceCriteria: [
            'Todas las consultas usan parámetros preparados y toda salida en DOM se escapa o inserta con textContent.',
            'Propone una cabecera Content-Security-Policy coherente y cookies/CORS con alcance mínimo necesario.',
            'Incluye breve matriz de riesgo (impacto × probabilidad) explicando cómo verificar que la falla quedó cerrada.',
          ],
        },
        tags: ['Ciberseguridad', 'OWASP', 'CSP', 'Auth', 'AppSec'],
      },
      {
        id: 'p6-cloud-services',
        phaseId: 'phase-6',
        order: 2,
        title: 'Servicios en la Nube, Arquitectura Cloud y CI/CD',
        summary:
          'Modelos de servicio en la nube (IaaS, PaaS, SaaS, FaaS/serverless), cómputo, almacenamiento de objetos (S3/equivalentes), redes/CDN/HTTPS, bases de datos administradas, estimación básica de costos (FinOps), infraestructura como código conceptual y pipelines CI/CD automatizados (GitHub Actions) con despliegues reproducibles.',
        ldswConnection:
          'Cubre la materia de 5to semestre sobre servicios en la nube y cierra el ciclo operativo del Proyecto V y del Proyecto VIII publicando aplicaciones reales en entornos públicos seguros.',
        industryContext:
          'Desplegar manualmente por FTP quedó obsoleto. Hoy el código viaja a producción mediante workflows que ejecutan typecheck, pruebas, build y publicación controlada con rollback rápido y observabilidad básica.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        semester: 5,
        officialCourse: 'Conceptualización de servicios en la nube',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p6-cloud-services-s1',
            label: 'Diferenciar IaaS, PaaS, SaaS y Serverless (FaaS) seleccionando la opción óptima según escala, control y presupuesto.',
          },
          {
            id: 'p6-cloud-services-s2',
            label: 'Combinar CDN, almacenamiento de objetos, certificados TLS y bases de datos administradas en una arquitectura cloud segura.',
          },
          {
            id: 'p6-cloud-services-s3',
            label: 'Configurar un pipeline CI/CD en GitHub Actions que ejecute instalación limpia, typecheck, build y deploy automático.',
          },
          {
            id: 'p6-cloud-services-s4',
            label: 'Aplicar buenas prácticas de costos (presupuestos, alertas, autoescalado) y gestión de secretos en el proveedor cloud.',
          },
        ],
        miniChallenge: {
          title: 'Pipeline CI/CD y diseño de arquitectura cloud con presupuesto',
          description:
            'Configura un workflow de GitHub Actions que valide y publique una app estática (o contenedor) en cada push a main, acompañado de un diagrama cloud con estimación mensual de recursos para 5,000 usuarios activos.',
          acceptanceCriteria: [
            'El workflow ejecuta npm ci, validación de tipos y build antes de habilitar la etapa de despliegue.',
            'La aplicación publicada carga todos sus recursos JS/CSS sin errores 404 ni secretos expuestos en el bundle.',
            'Documenta los servicios cloud elegidos (cómputo, BD, storage, CDN) con justificación de costo y escalabilidad.',
          ],
        },
        tags: ['Cloud', 'CI/CD', 'GitHub Actions', 'Serverless', 'FinOps'],
      },
      {
        id: 'p6-testing-quality',
        phaseId: 'phase-6',
        order: 3,
        title: 'Calidad de Software, Estrategia de Testing y Auditoría Web',
        summary:
          'Pirámide de pruebas (unitarias con Vitest, integración de API/componentes con Testing Library, E2E con Playwright), criterios de aceptación verificables, TDD pragmático, pruebas de accesibilidad/rendimiento (Lighthouse CI) y aseguramiento de calidad transversal a lo largo de los Proyectos I–VIII.',
        ldswConnection:
          'Conecta los requisitos de calidad y pruebas que atraviesan todos los proyectos integradores de la LDSW, transformando la revisión manual de último minuto en suites automatizadas confiables.',
        industryContext:
          'Las pruebas automatizadas son la red de seguridad que permite desplegar varias veces por semana sin temor a regresiones silenciosas. El enfoque moderno prioriza comportamiento observable por el usuario sobre detalles internos.',
        difficulty: 'Avanzado',
        estimatedHours: 10,
        semester: 7,
        officialCourse: 'Calidad y Pruebas de Sistemas Web (Proyectos I–VIII)',
        formationArea: 'Formación especializante obligatoria',
        subSkills: [
          {
            id: 'p6-testing-quality-s1',
            label: 'Estructurar una estrategia de pruebas equilibrada (unitarias, integración y E2E) evitando tests frágiles o redundantes.',
          },
          {
            id: 'p6-testing-quality-s2',
            label: 'Escribir pruebas unitarias y de integración con Vitest y Testing Library consultando por roles y texto accesible.',
          },
          {
            id: 'p6-testing-quality-s3',
            label: 'Automatizar flujos críticos de negocio (login, CRUD, checkout) con Playwright y reportes de fallos.',
          },
          {
            id: 'p6-testing-quality-s4',
            label: 'Definir umbrales de calidad en CI (cobertura crítica, typecheck, lint y presupuesto de rendimiento en Lighthouse).',
          },
        ],
        miniChallenge: {
          title: 'Suite de pruebas integral para flujo crítico de la app',
          description:
            'Elige un flujo central (registro + filtro + persistencia) e implementa al menos 4 pruebas unitarias, 2 de integración de interfaz y 1 recorrido E2E documentando los criterios de aceptación cubiertos.',
          acceptanceCriteria: [
            'Las pruebas son deterministas (sin sleeps fijos) y pasan consistentemente en ejecuciones repetidas.',
            'Los selectores priorizan roles/etiquetas accesibles (getByRole, getByLabelText) sobre clases CSS.',
            'Incluye al menos un caso feliz, un caso de entrada inválida y un escenario de recuperación ante error.',
          ],
        },
        tags: ['Testing', 'Vitest', 'Playwright', 'QA', 'Lighthouse'],
      },
      {
        id: 'p6-prof-management',
        phaseId: 'phase-6',
        order: 4,
        title: 'Comunicación, Gestión Profesional, Inglés Técnico y Optativas Creativas',
        summary:
          'Gestión ágil de proyectos (Scrum/Kanban, estimación, roadmaps, gestión de riesgos y alcance), comunicación técnica efectiva (RFCs, documentación, presentaciones ejecutivas, código en inglés), portafolio profesional, preparación para entrevistas técnicas y optativas creativas como fundamentos de diseño de juegos.',
        ldswConnection:
          'Integra el cierre de 8vo semestre (Comunicación y gestión profesional y Proyecto VIII de titulación) junto con el trayecto transversal de Lengua extranjera I–IV y optativas como Diseño de juegos I–II.',
        industryContext:
          'En tecnología, crecer profesionalmente exige algo más que dominar sintaxis: liderar conversaciones técnicas, estimar riesgos con honestidad, leer documentación en inglés y explicar el impacto de negocio de lo que construyes.',
        difficulty: 'Básico',
        estimatedHours: 6,
        semester: 8,
        officialCourse: 'Comunicación y gestión profesional / Lengua extranjera I–IV / Diseño de juegos I–II',
        formationArea: 'Formación básica común / optativa abierta',
        subSkills: [
          {
            id: 'p6-prof-management-s1',
            label: 'Planificar entregables iterativos con tableros Kanban/Scrum, definición de terminado (DoD) y matriz básica de riesgos.',
          },
          {
            id: 'p6-prof-management-s2',
            label: 'Redactar documentación técnica clara (README, ADRs, guía de despliegue) y resúmenes ejecutivos orientados a clientes.',
          },
          {
            id: 'p6-prof-management-s3',
            label: 'Leer documentación oficial, redactar commits/PRs y explicar decisiones de arquitectura con soltura en inglés técnico.',
          },
          {
            id: 'p6-prof-management-s4',
            label: 'Estructurar un portafolio y defensa de titulación destacando problemas resueltos, arquitectura, métricas y aprendizajes (o prototipos lúdicos/interactivos).',
          },
        ],
        miniChallenge: {
          title: 'Dossier de titulación, README bilingüe y pitch técnico',
          description:
            'Prepara la presentación ejecutiva de tu proyecto integrador con un README bilingüe (español/inglés), roadmap de entrega en hitos, registro de 3 riesgos con mitigación y guion de demo de 5 minutos.',
          acceptanceCriteria: [
            'El README incluye resumen, arquitectura, instrucciones reproducibles de instalación y captura/enlace en vivo.',
            'Presenta un resumen técnico en inglés claro y correcto de al menos 150 palabras.',
            'El plan de gestión define hitos verificables, Definition of Done y acciones concretas ante retrasos o cambios de alcance.',
          ],
        },
        tags: ['Gestión Ágil', 'Comunicación', 'Inglés Técnico', 'Portafolio', 'Titulación'],
      },
    ],
  },
];

export const ALL_TOPICS: Topic[] = CURRICULUM_PHASES.flatMap((phase) => phase.topics);

export function getTopicById(id: string): Topic | undefined {
  return ALL_TOPICS.find((topic) => topic.id === id);
}

export function getPhaseById(id: string): Phase | undefined {
  return CURRICULUM_PHASES.find((phase) => phase.id === id);
}
