import type { Phase, Topic } from '../types/curriculum';

export const CURRICULUM_PHASES: Phase[] = [
  {
    id: 'phase-1',
    number: 1,
    title: 'Arquitectura Web, Semántica y Maquetación Moderna',
    shortTitle: 'Arquitectura y CSS',
    subtitle: 'Cómo renderiza el navegador, HTML accesible y layouts declarativos sin hacks',
    ldswArea: 'Área de Fundamentos Web',
    radarAxis: 'HTML/CSS',
    accent: 'cyan',
    description:
      'Antes de escribir una sola línea de React, un ingeniero frontend entiende qué ocurre entre la barra de direcciones y el primer píxel pintado. Esta fase consolida la arquitectura de la web, el marcado semántico accesible y las capacidades modernas de CSS3.',
    topics: [
      {
        id: 'p1-web-architecture',
        phaseId: 'phase-1',
        order: 1,
        title: 'Fundamentos de la Web y Critical Rendering Path',
        summary:
          'Recorrido completo de una petición web: resolución DNS, handshake TCP/TLS, ciclo HTTP/HTTPS (métodos, códigos de estado, cabeceras de caché) y cómo el navegador transforma HTML y CSS en píxeles mediante DOM, CSSOM, Render Tree, Layout (reflow), Paint (repaint) y Composite.',
        ldswConnection:
          'En el Área de Fundamentos Web de la LDSW se introduce la arquitectura cliente-servidor y el protocolo HTTP. Aquí se aterriza ese modelo teórico al pipeline interno del motor de renderizado (Blink/WebKit/Gecko) para tomar decisiones reales de rendimiento desde el primer prototipo.',
        industryContext:
          'En producción, los cuellos de botella más caros suelen nacer de peticiones bloqueantes de renderizado, cascades innecesarios y layout thrashing. Dominar el Critical Rendering Path permite diagnosticar LCP lentos, evitar parpadeos (FOUC) y optimizar animaciones a 60fps.',
        difficulty: 'Básico',
        estimatedHours: 6,
        subSkills: [
          {
            id: 'p1-web-architecture-s1',
            label: 'Trazar el ciclo completo DNS → TCP/TLS → HTTP → respuesta HTML desde la pestaña Network.',
          },
          {
            id: 'p1-web-architecture-s2',
            label: 'Distinguir qué códigos de estado HTTP (2xx, 3xx, 4xx, 5xx) y cabeceras (Cache-Control, ETag, Content-Type) corresponden a cada escenario.',
          },
          {
            id: 'p1-web-architecture-s3',
            label: 'Explicar la construcción del DOM, CSSOM y Render Tree e identificar scripts bloqueantes frente a defer/async.',
          },
          {
            id: 'p1-web-architecture-s4',
            label: 'Diferenciar propiedades CSS que disparan Layout (reflow), Paint (repaint) o solo Composite (transform, opacity).',
          },
        ],
        miniChallenge: {
          title: 'Auditoría de carga de una landing estática',
          description:
            'Construye una página HTML con CSS externo y dos scripts, mide su carga con throttling Fast 3G en DevTools y reordena la carga de recursos (defer, preload de fuente crítica y CSS mínimo) para reducir el tiempo hasta el primer pintado.',
          acceptanceCriteria: [
            'Ningún <script> no crítico bloquea el parseo del DOM antes del cierre de <body> o carece de defer/async.',
            'El waterfall en Network evidencia reducción medible entre el estado inicial y el optimizado en DOMContentLoaded.',
            'Incluye una nota técnica breve identificando qué cambios afectaron Layout vs Composite.',
          ],
        },
        tags: ['HTTP/HTTPS', 'DNS', 'CRP', 'Reflow/Repaint', 'Browser'],
      },
      {
        id: 'p1-semantic-a11y',
        phaseId: 'phase-1',
        order: 2,
        title: 'HTML5 Semántico Avanzado, Formularios Robustos y Accesibilidad Web',
        summary:
          'Estructuración del documento con landmarks nativos (header, nav, main, article, section, aside, footer), jerarquía de encabezados, formularios con validación nativa y atributos ARIA bien aplicados. Cobertura práctica de WCAG 2.1 nivel AA, foco visible y navegación completa con teclado.',
        ldswConnection:
          'Conecta con los entregables de maquetación y estándares web de la LDSW, elevando el HTML más allá de "divs que se ven bien" hacia documentos interoperables que cumplen requerimientos de calidad, SEO técnico e inclusión.',
        industryContext:
          'Los equipos profesionales auditan accesibilidad en PRs y exigen compatibilidad con lectores de pantalla y teclado (especialmente en banca, salud, gobierno y SaaS). Usar HTML semántico reduce código JS defensivo y previene deuda técnica y riesgos legales.',
        difficulty: 'Básico',
        estimatedHours: 8,
        subSkills: [
          {
            id: 'p1-semantic-a11y-s1',
            label: 'Elegir landmarks y etiquetas semánticas correctas manteniendo un solo <h1> lógico y jerarquía de encabezados sin saltos.',
          },
          {
            id: 'p1-semantic-a11y-s2',
            label: 'Construir formularios con <label for>, <fieldset>/<legend>, autocomplete y tipos/atributos de validación nativa (required, pattern, minlength).',
          },
          {
            id: 'p1-semantic-a11y-s3',
            label: 'Aplicar atributos ARIA (aria-expanded, aria-controls, aria-live, aria-describedby) solo cuando el HTML nativo no baste.',
          },
          {
            id: 'p1-semantic-a11y-s4',
            label: 'Garantizar navegación íntegra por teclado (Tab, Shift+Tab, Enter, Escape, :focus-visible) y contraste mínimo 4.5:1 (WCAG 2.1 AA).',
          },
          {
            id: 'p1-semantic-a11y-s5',
            label: 'Detectar y corregir errores reales en el árbol de accesibilidad usando Chrome DevTools y Lighthouse.',
          },
        ],
        miniChallenge: {
          title: 'Formulario de registro accesible sin JavaScript para validación base',
          description:
            'Maqueta un formulario de inscripción a un curso con datos personales, selección de modalidad y confirmación de términos, usando exclusivamente HTML semántico, validación nativa, enlaces skip-to-content y mensajes de error accesibles.',
          acceptanceCriteria: [
            '100% navegable y enviable solo con teclado, con estado :focus-visible claro en cada control.',
            'Cada campo cuenta con <label> explícito, autocomplete apropiado y contraste >= 4.5:1 en texto normal.',
            'El árbol de accesibilidad en DevTools expone roles, nombres y estados coherentes sin warnings críticos.',
          ],
        },
        tags: ['HTML5', 'WCAG 2.1 AA', 'ARIA', 'A11y', 'Formularios'],
      },
      {
        id: 'p1-css-cascade-layout',
        phaseId: 'phase-1',
        order: 3,
        title: 'CSS3 a Fondo: Cascada, Especificidad, Box Model, Flexbox y CSS Grid Avanzado',
        summary:
          'Dominio real del algoritmo de la cascada (origen, @layer, especificidad e importancia), box-sizing, contextos de apilamiento (stacking context) y maquetación bidimensional con Flexbox y CSS Grid (fr, minmax(), auto-fit/auto-fill, grid-template-areas y subgrid).',
        ldswConnection:
          'En la LDSW se aprende a estilizar vistas web; este tema sistematiza el modelo mental de CSS para evitar guerras de !important, desbordamientos inesperados y layouts frágiles al crecer los proyectos integradores.',
        industryContext:
          'Las interfaces SaaS modernas combinan shells en Grid, barras internas en Flexbox y capas explícitas con @layer para convivir con librerías de terceros o utilidades. Quien domina layout puro construye UIs robustas en una fracción del tiempo.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        subSkills: [
          {
            id: 'p1-css-cascade-layout-s1',
            label: 'Predecir qué regla gana calculando especificidad y ordenando estilos con @layer (reset, base, components, utilities).',
          },
          {
            id: 'p1-css-cascade-layout-s2',
            label: 'Controlar Box Model, colapso de márgenes y creación de nuevos stacking contexts (z-index, transform, opacity, isolation).',
          },
          {
            id: 'p1-css-cascade-layout-s3',
            label: 'Resolver alineaciones unidimensionales en Flexbox manejando flex-grow, flex-shrink, flex-basis y min-width: 0.',
          },
          {
            id: 'p1-css-cascade-layout-s4',
            label: 'Diseñar cuadrículas adaptables con CSS Grid usando repeat(auto-fit, minmax()), áreas nombradas y alineación de internos con subgrid.',
          },
        ],
        miniChallenge: {
          title: 'Panel editorial con rejilla asimétrica y subgrid',
          description:
            'Crea una vista tipo revista/dashboard con sidebar fijo, cabecera persistente y una galería de tarjetas donde títulos, descripciones y botones de acción queden perfectamente alineados horizontalmente aunque el contenido tenga longitudes distintas.',
          acceptanceCriteria: [
            'Usa @layer para separar reset, tokens base y layout sin recurrir a !important ni selectores de ID.',
            'Las tarjetas alinean encabezados y pies usando subgrid o Flexbox vertical sin alturas fijas en píxeles.',
            'No existe overflow horizontal entre 320px y 1600px de ancho de viewport.',
          ],
        },
        tags: ['CSS3', 'Flexbox', 'CSS Grid', 'Subgrid', '@layer'],
      },
      {
        id: 'p1-responsive-modern',
        phaseId: 'phase-1',
        order: 4,
        title: 'Variables CSS, Container Queries y Diseño Responsivo Real',
        summary:
          'Diseño intrínseco moderno con Custom Properties dinámicas, funciones matemáticas (clamp(), min(), max(), calc()), tipografía y espaciado fluidos, Container Queries (@container y unidades cqi/cqw) y media queries de preferencia del usuario (prefers-color-scheme, prefers-reduced-motion).',
        ldswConnection:
          'Extiende el enfoque clásico de "media queries para móvil y escritorio" enseñado en cursos introductorios hacia un diseño responsivo basado en el tamaño real del componente, clave para proyectos modulares de la LDSW.',
        industryContext:
          'En design systems reales, un mismo componente (card, filtro, widget) vive en un sidebar estrecho o en un hero amplio. Container Queries y escalas fluidas con clamp() eliminan decenas de breakpoints acoplados al viewport.',
        difficulty: 'Intermedio',
        estimatedHours: 7,
        subSkills: [
          {
            id: 'p1-responsive-modern-s1',
            label: 'Definir escalas de color, espaciado y tipografía mediante Custom Properties reutilizables y con fallback seguro.',
          },
          {
            id: 'p1-responsive-modern-s2',
            label: 'Implementar tipografía y paddings fluidos con clamp() manteniendo legibilidad en móvil y ultrawide.',
          },
          {
            id: 'p1-responsive-modern-s3',
            label: 'Usar container-type: inline-size y @container para cambiar la disposición de un componente según su padre.',
          },
          {
            id: 'p1-responsive-modern-s4',
            label: 'Respetar preferencias del sistema (prefers-reduced-motion, prefers-contrast) y media queries de interacción (hover: hover, pointer: fine).',
          },
        ],
        miniChallenge: {
          title: 'Tarjeta de producto polimórfica con @container',
          description:
            'Construye una única clase .product-card y colócala simultáneamente dentro de un contenedor estrecho (280px), uno mediano (480px) y uno ancho (760px) para que cambie su estructura, tamaño tipográfico y distribución de imagen sin una sola @media query.',
          acceptanceCriteria: [
            'La misma tarjeta pasa de vertical compacta a horizontal detallada usando exclusivamente @container.',
            'El título y el espaciado interno escalan suavemente con clamp() y unidades de contenedor.',
            'Las transiciones de hover se desactivan o suavizan bajo @media (prefers-reduced-motion: reduce).',
          ],
        },
        tags: ['Container Queries', 'Custom Properties', 'clamp()', 'Responsive', 'CSS Moderno'],
      },
    ],
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'Lógica, Estructuras y JavaScript Puro (Core JS)',
    shortTitle: 'Core JS',
    subtitle: 'Dominio del lenguaje, DOM, asincronía real y depuración sin depender de frameworks',
    ldswArea: 'Área de Programación',
    radarAxis: 'Core JS',
    accent: 'emerald',
    description:
      'Los frameworks cambian cada pocos años; el lenguaje y el runtime del navegador permanecen. Esta fase fortalece la base lógica de JavaScript moderno, la interacción eficiente con el DOM, el Event Loop y la depuración metódica en DevTools.',
    topics: [
      {
        id: 'p2-js-core',
        phaseId: 'phase-2',
        order: 1,
        title: 'Fundamentos Sólidos sin Frameworks',
        summary:
          'Cómo ejecuta JavaScript tu código: contexto de ejecución, Scope léxico, Hoisting y Temporal Dead Zone (TDZ), Closures, reglas de enlace de `this`, cadena de prototipos, inmutabilidad y sintaxis ES6+ (destructuring, spread/rest, optional chaining, nullish coalescing, módulos ES, Map/Set).',
        ldswConnection:
          'Profundiza en los conceptos del Área de Programación de la LDSW (variables, estructuras de datos, funciones, POO y modularidad), traduciéndolos al modelo multiparadigma y basado en prototipos propio de JavaScript.',
        industryContext:
          'Las entrevistas técnicas y los bugs más sutiles en producción (closures obsoletos, pérdida de `this`, mutaciones accidentales de referencias) se resuelven entendiendo el lenguaje puro, no memorizando sintaxis de un framework.',
        difficulty: 'Intermedio',
        estimatedHours: 12,
        subSkills: [
          {
            id: 'p2-js-core-s1',
            label: 'Explicar la diferencia entre scope de bloque, función y léxico, así como var vs let/const y la Temporal Dead Zone.',
          },
          {
            id: 'p2-js-core-s2',
            label: 'Utilizar Closures para encapsular estado privado, fábricas de funciones y memoización sin contaminar el scope global.',
          },
          {
            id: 'p2-js-core-s3',
            label: 'Predecir el valor de `this` según invocación (método, constructor, call/apply/bind y arrow functions) y rastrear la cadena de prototipos.',
          },
          {
            id: 'p2-js-core-s4',
            label: 'Manipular colecciones de forma inmutable combinando map, filter, reduce, Object.entries, structuredClone, Map y Set.',
          },
          {
            id: 'p2-js-core-s5',
            label: 'Organizar utilidades con módulos ES (import/export nombrados y por defecto) evitando efectos secundarios al importar.',
          },
        ],
        miniChallenge: {
          title: 'Motor de caché con Closures y Map',
          description:
            'Implementa una función utilitaria `createCache(ttlMs)` en ES Modules que almacene resultados por clave usando un Map privado dentro de un closure, expire entradas por tiempo y permita consultar aciertos/fallos sin exponer el estado interno.',
          acceptanceCriteria: [
            'El almacenamiento interno no es accesible directamente desde fuera del closure.',
            'Las entradas expiradas se limpian correctamente al consultarse y actualizan el contador de misses.',
            'Incluye un pequeño script de pruebas con casos de valores falsy (0, false, "") y claves repetidas.',
          ],
        },
        tags: ['JavaScript', 'Closures', 'Scope', 'Prototipos', 'ES6+'],
      },
      {
        id: 'p2-dom-events-storage',
        phaseId: 'phase-2',
        order: 2,
        title: 'Manipulación del DOM, Delegación de Eventos, Formularios y Almacenamiento Local',
        summary:
          'Selección y actualización eficiente del DOM (DocumentFragment, dataset, classList), fases de captura y burbujeo (Event Bubbling), delegación de eventos en contenedores dinámicos, lectura estructurada con FormData y persistencia segura en localStorage/sessionStorage con serialización JSON y manejo de errores.',
        ldswConnection:
          'Es el puente directo entre la lógica de programación y las interfaces interactivas que exige la LDSW en sus prácticas y proyectos web iniciales, antes de introducir librerías reactivas.',
        industryContext:
          'Entender cómo propagan los eventos y cuánto cuesta mutar el DOM explica por qué React usa Synthetic Events y Virtual DOM, y permite construir widgets ultraligeros (analítica, embeds, extensiones) sin bundles pesados.',
        difficulty: 'Intermedio',
        estimatedHours: 9,
        subSkills: [
          {
            id: 'p2-dom-events-storage-s1',
            label: 'Renderizar listas dinámicas usando DocumentFragment o nodos seguros (textContent) evitando XSS por innerHTML.',
          },
          {
            id: 'p2-dom-events-storage-s2',
            label: 'Implementar delegación de eventos con event.target.closest() para manejar elementos añadidos dinámicamente con un solo listener.',
          },
          {
            id: 'p2-dom-events-storage-s3',
            label: 'Procesar formularios complejos con new FormData(form), Object.fromEntries y validación programática sin depender de múltiples querySelectors.',
          },
          {
            id: 'p2-dom-events-storage-s4',
            label: 'Persistir estado en localStorage/sessionStorage envolviendo JSON.parse/stringify en try/catch y manejando cuotas y esquemas versionados.',
          },
        ],
        miniChallenge: {
          title: 'Lista de tareas con delegación y persistencia versionada',
          description:
            'Construye una lista de tareas en JavaScript puro con creación mediante FormData, filtrado, edición/eliminación usando un único listener delegado en la lista y guardado automático en localStorage.',
          acceptanceCriteria: [
            'Ningún botón de fila registra un addEventListener individual; toda interacción pasa por delegación con closest().',
            'El texto introducido por el usuario se inserta con textContent para impedir inyección HTML.',
            'Si el valor en localStorage está corrupto o es inválido, la app se recupera sin lanzar excepción no capturada.',
          ],
        },
        tags: ['DOM', 'Eventos', 'Delegación', 'FormData', 'localStorage'],
      },
      {
        id: 'p2-async-eventloop',
        phaseId: 'phase-2',
        order: 3,
        title: 'Asincronía a Profundidad',
        summary:
          'Funcionamiento interno del Event Loop en el navegador: Call Stack, Web APIs, cola de Macrotasks (setTimeout, eventos) y cola de Microtasks (Promises, queueMicrotask). Uso idiomático de Promises (all, allSettled, race), async/await, fetch API, manejo explícito de errores HTTP y cancelación de peticiones con AbortController.',
        ldswConnection:
          'Prepara al estudiante de la LDSW para integrar aplicaciones cliente con servicios REST y APIs de terceros sin caer en callback hell, respuestas fuera de orden ni interfaces congeladas.',
        industryContext:
          'El frontend moderno vive coordinando peticiones concurrentes, reintentos y cancelaciones. No manejar AbortController ni race conditions en búsquedas en vivo es una de las causas más frecuentes de datos inconsistentes en producción.',
        difficulty: 'Avanzado',
        estimatedHours: 11,
        subSkills: [
          {
            id: 'p2-async-eventloop-s1',
            label: 'Predecir el orden exacto de ejecución combinando código síncrono, Promises (.then), async/await y setTimeout.',
          },
          {
            id: 'p2-async-eventloop-s2',
            label: 'Elegir entre Promise.all, Promise.allSettled y Promise.race según la tolerancia a fallos de cada flujo.',
          },
          {
            id: 'p2-async-eventloop-s3',
            label: 'Envolver fetch verificando response.ok (ya que 404/500 no rechazan la promesa) y normalizando errores de red vs servidor.',
          },
          {
            id: 'p2-async-eventloop-s4',
            label: 'Cancelar peticiones obsoletas con AbortController (y AbortSignal.timeout) distinguiendo AbortError de errores reales.',
          },
        ],
        miniChallenge: {
          title: 'Cliente de búsqueda tolerante a race conditions',
          description:
            'Programa un buscador que consulte una API pública (o mock con latencia aleatoria) con debounce de 300ms, cancele la petición anterior con AbortController y muestre estados diferenciados de carga, vacío, error de red y resultado.',
          acceptanceCriteria: [
            'Escribir rápidamente nunca permite que una respuesta vieja sobrescriba una consulta más reciente.',
            'Las cancelaciones AbortError no se muestran como mensajes de error al usuario.',
            'Respuestas HTTP 4xx/5xx se capturan explícitamente verificando response.ok.',
          ],
        },
        tags: ['Event Loop', 'Promises', 'async/await', 'fetch', 'AbortController'],
      },
      {
        id: 'p2-devtools-debugging',
        phaseId: 'phase-2',
        order: 4,
        title: 'Depuración Profesional con Chrome DevTools',
        summary:
          'Metodología sistemática para cazar bugs y cuellos de botella: breakpoints condicionales y logpoints en Sources, inspección de Call Stack y Scope, depuración de tráfico en Network (filtros, throttling, payloads, Replay XHR), trazas de CPU/frames en Performance y comandos avanzados de Console.',
        ldswConnection:
          'Ahorra horas en las entregas y proyectos integradores de la LDSW al sustituir el ensayo-error con console.log dispersos por hipótesis verificables directamente en el runtime del navegador.',
        industryContext:
          'Un desarrollador junior adivina; uno sólido instrumenta y reproduce. En equipos reales se espera que sepas aislar un memory leak, un layout shift o un payload erróneo en minutos antes de escalar el ticket.',
        difficulty: 'Intermedio',
        estimatedHours: 6,
        subSkills: [
          {
            id: 'p2-devtools-debugging-s1',
            label: 'Usar breakpoints condicionales, logpoints, Watch expressions y DOM breakpoints para inspeccionar mutaciones en tiempo real.',
          },
          {
            id: 'p2-devtools-debugging-s2',
            label: 'Diagnosticar peticiones lentas, CORS y encabezados incorrectos desde Network aplicando filtros y throttling de red/CPU.',
          },
          {
            id: 'p2-devtools-debugging-s3',
            label: 'Grabar una traza en Performance para identificar Long Tasks (>50ms), forced reflows y caídas por debajo de 60fps.',
          },
          {
            id: 'p2-devtools-debugging-s4',
            label: 'Aprovechar console.table, console.groupCollapsed, console.time y assert para registros estructurados y limpios.',
          },
        ],
        miniChallenge: {
          title: 'Investigación forense de una app con tres bugs',
          description:
            'Toma una pequeña app propia o un sandbox con render lento, una mutación de DOM inesperada y una petición fallida; documéntalos con capturas o notas usando Sources, Network y Performance sin dejar console.log en el código final.',
          acceptanceCriteria: [
            'Se utiliza al menos un breakpoint condicional o logpoint en lugar de modificar el código fuente para inspeccionar estado.',
            'Se identifica la Long Task o el reflow forzado en una grabación de Performance con CPU throttling 4x.',
            'El reporte final vincula cada síntoma con su causa raíz exacta y su fix verificado.',
          ],
        },
        tags: ['DevTools', 'Debugging', 'Network', 'Performance', 'Console'],
      },
    ],
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'Diseño de Interfaces (UI/UX) y Sistemas de Diseño',
    shortTitle: 'UI/UX y Sistemas',
    subtitle: 'Criterio visual, heurísticas de usabilidad, tokens escalables y theming accesible',
    ldswArea: 'Área de Interfaces e Interacción',
    radarAxis: 'UI/UX',
    accent: 'indigo',
    description:
      'Escribir buen código no basta si la interfaz confunde o fatiga. Esta fase conecta los fundamentos de interacción humano-computadora con sistemas de diseño implementables en código: tokens, Tailwind CSS, microinteracciones fluidas y theming accesible.',
    topics: [
      {
        id: 'p3-ux-heuristics',
        phaseId: 'phase-3',
        order: 1,
        title: 'Principios de Usabilidad, Heurísticas de Nielsen, Jerarquía Visual, Tipografía y Teoría del Color',
        summary:
          'Evaluación práctica mediante las 10 heurísticas de Jakob Nielsen, leyes clave de UX (Fitts, Hick, proximidad/Gestalt), jerarquía tipográfica modular (peso, tracking, line-height, medida de línea 45–75ch) y construcción de paletas funcionales en espacios perceptuales (HSL/OKLCH) con contraste AA/AAA.',
        ldswConnection:
          'Traduce directamente las materias de usabilidad, diseño centrado en el usuario e interacción humano-computadora de la LDSW en decisiones concretas de pantalla verificables antes de programar.',
        industryContext:
          'En equipos pequeños y startups el frontend suele carecer de un diseñador dedicado para cada estado (vacío, error, cargando, texto largo). Tener criterio de UX/UI evita retrabajo y eleva inmediatamente la calidad del producto.',
        difficulty: 'Básico',
        estimatedHours: 7,
        subSkills: [
          {
            id: 'p3-ux-heuristics-s1',
            label: 'Auditar un flujo existente identificando violaciones concretas a las heurísticas de Nielsen (visibilidad del estado, prevención de errores, consistencia).',
          },
          {
            id: 'p3-ux-heuristics-s2',
            label: 'Establecer jerarquía clara combinando máximo dos familias tipográficas, escala modular y ritmo vertical de espaciado (sistema 4px/8px).',
          },
          {
            id: 'p3-ux-heuristics-s3',
            label: 'Construir una paleta semántica (superficies, texto primario/secundario, borde, acento, estados success/warning/danger) validando contraste.',
          },
          {
            id: 'p3-ux-heuristics-s4',
            label: 'Diseñar todos los estados de una vista: ideal, carga (skeleton), vacío accionable, error recuperable y texto desbordado.',
          },
        ],
        miniChallenge: {
          title: 'Rediseño heurístico de una vista crítica',
          description:
            'Elige una pantalla administrativa o académica real (por ejemplo, registro de materias o filtros de búsqueda), documenta 5 fricciones de usabilidad bajo Nielsen y construye su versión mejorada en HTML/CSS priorizando escaneabilidad.',
          acceptanceCriteria: [
            'Cada mejora se vincula explícitamente con una heurística de Nielsen o ley de UX.',
            'La longitud de línea de párrafos se mantiene entre 45 y 75 caracteres y el contraste cumple WCAG AA.',
            'La interfaz incluye estados de vacío y error con una acción clara de recuperación.',
          ],
        },
        tags: ['UX', 'Heurísticas de Nielsen', 'Tipografía', 'Teoría del Color', 'Jerarquía'],
      },
      {
        id: 'p3-design-systems-tailwind',
        phaseId: 'phase-3',
        order: 2,
        title: 'Arquitectura CSS Escalable: Tailwind CSS, Design Tokens y Animaciones a 60fps',
        summary:
          'Separación de tokens primitivos, semánticos y de componente; configuración limpia de Tailwind CSS (theme, escalas, fuentes, utilidades) para evitar valores mágicos; composición de estilos sin duplicación y animaciones respetuosas del rendimiento con transform/opacity y Framer Motion (AnimatePresence, layout animations).',
        ldswConnection:
          'Aporta una metodología profesional para mantener hojas de estilo consistentes a medida que los sistemas web de la LDSW crecen de 2 páginas a decenas de vistas interconectadas.',
        industryContext:
          'Tailwind CSS + tokens semánticos + Framer Motion se ha convertido en el estándar de facto para productos SaaS y herramientas de desarrollo porque acelera la iteración sin sacrificar consistencia visual ni tamaño de bundle.',
        difficulty: 'Intermedio',
        estimatedHours: 9,
        subSkills: [
          {
            id: 'p3-design-systems-tailwind-s1',
            label: 'Estructurar tokens en tres capas (primitivo → semántico → componente) mapeados en CSS Variables y tailwind.config.',
          },
          {
            id: 'p3-design-systems-tailwind-s2',
            label: 'Evitar valores arbitrarios innecesarios en Tailwind aplicando la escala del sistema y extrayendo componentes reutilizables en lugar de @apply abusivo.',
          },
          {
            id: 'p3-design-systems-tailwind-s3',
            label: 'Construir transiciones CSS y animaciones de Framer Motion (spring, AnimatePresence, layoutId) animando solo propiedades de Composite.',
          },
          {
            id: 'p3-design-systems-tailwind-s4',
            label: 'Respetar prefers-reduced-motion usando MotionConfig o media queries para garantizar confort visual.',
          },
        ],
        miniChallenge: {
          title: 'Mini kit de tokens y microinteracciones',
          description:
            'Configura tokens semánticos en Tailwind para un panel en dark mode e implementa un conjunto de Tabs con indicador animado (`layoutId`), un modal con entrada/salida (`AnimatePresence`) y botones con feedback táctil sutil.',
          acceptanceCriteria: [
            'No hay códigos hexadecimales sueltos repetidos en los componentes; todos consumen tokens.',
            'Todas las animaciones corren sobre transform/opacity sin provocar reflow en Performance.',
            'Con prefers-reduced-motion activo, el contenido aparece sin desplazamientos bruscos.',
          ],
        },
        tags: ['Tailwind CSS', 'Design Tokens', 'Framer Motion', '60fps', 'UI Engineering'],
      },
      {
        id: 'p3-component-theming',
        phaseId: 'phase-3',
        order: 3,
        title: 'Componentización, Layouts Responsivos Complejos y Theming Accesible (Dark/Light)',
        summary:
          'Diseño de primitivas reutilizables con APIs claras (variantes, tamaños, slots, estados disabled/loading), shells responsivos complejos (sidebar colapsable, drawer móvil, header sticky, tablas adaptables) e implementación de Dark/Light theme basado en variables semánticas sin flash de tema incorrecto y cuidando elevación y contraste.',
        ldswConnection:
          'Materializa el principio de reutilización y bajo acoplamiento visto en ingeniería de software de la LDSW dentro de la capa de presentación.',
        industryContext:
          'Los dark modes mal hechos simplemente invierten colores y destruyen la legibilidad. En equipos de producto se espera theming estructurado mediante elevación de superficies, bordes sutiles y primitivos componibles listos para escalar.',
        difficulty: 'Intermedio',
        estimatedHours: 8,
        subSkills: [
          {
            id: 'p3-component-theming-s1',
            label: 'Diseñar APIs de componentes base (Button, Badge, Card, Dialog, Input) con variantes predecibles y soporte de atributos nativos.',
          },
          {
            id: 'p3-component-theming-s2',
            label: 'Resolver layouts complejos (app shell con sidebar, drawer en móvil, header sticky y contenido desplazable) sin doble scroll incómodo.',
          },
          {
            id: 'p3-component-theming-s3',
            label: 'Implementar theming Dark/Light con tokens semánticos sobre :root y clase .dark, garantizando contraste >= 4.5:1 en ambos modos.',
          },
          {
            id: 'p3-component-theming-s4',
            label: 'Prevenir FOUC de tema aplicando la preferencia persistida (o prefers-color-scheme) antes del primer render de la UI.',
          },
        ],
        miniChallenge: {
          title: 'App Shell adaptable con alternador de tema accesible',
          description:
            'Construye un shell de aplicación con sidebar fijo en escritorio, drawer accesible en móvil (cierra con Escape y restaura el foco), tabla de datos con scroll seguro y switch Dark/Light/System usando tokens semánticos.',
          acceptanceCriteria: [
            'El contraste de texto primario, secundario y bordes de foco cumple AA tanto en tema claro como en oscuro.',
            'La preferencia de tema persiste en localStorage y no parpadea al recargar la página.',
            'En 375px el drawer abre/cierra por teclado y el contenido principal nunca desborda horizontalmente.',
          ],
        },
        tags: ['Componentización', 'Theming', 'Dark/Light', 'App Shell', 'A11y'],
      },
    ],
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'Ecosistema Moderno (TypeScript + React)',
    shortTitle: 'React + TS',
    subtitle: 'Tipado estricto, modelo mental de renderizado, estado, formularios y datos remotos',
    ldswArea: 'Área de Desarrollo Web Avanzado',
    radarAxis: 'React/TS',
    accent: 'cyan',
    description:
      'Con bases sólidas de web, JS y diseño, esta fase aborda el stack dominante de la industria frontend: TypeScript aplicado y React moderno, priorizando arquitectura clara, ausencia de `any`, estado predecible y excelente UX de datos.',
    topics: [
      {
        id: 'p4-ts-frontend',
        phaseId: 'phase-4',
        order: 1,
        title: 'TypeScript Aplicado al Frontend',
        summary:
          'Tipado estático orientado a producto: strict mode, inferencia, discriminated unions para modelar estados imposibles de romper, narrowing con type guards, genéricos útiles, utility types (Partial, Pick, Omit, Record, ReturnType), tipado correcto de eventos del DOM/React y validación de contratos de API con unknown.',
        ldswConnection:
          'Conecta con el rigor de tipado y modelado de contratos que se fomenta en materias de programación estructurada y POO de la LDSW, trasladándolo a aplicaciones web dinámicas.',
        industryContext:
          'Hoy prácticamente toda vacante frontend exige TypeScript en modo estricto. Saber modelar estados con uniones discriminadas y erradicar `any` reduce drásticamente los errores en tiempo de ejecución y hace refactorings seguros.',
        difficulty: 'Intermedio',
        estimatedHours: 11,
        subSkills: [
          {
            id: 'p4-ts-frontend-s1',
            label: 'Modelar estados asíncronos y variantes de componentes con discriminated unions eliminando combinaciones booleanas inválidas.',
          },
          {
            id: 'p4-ts-frontend-s2',
            label: 'Aplicar type narrowing (typeof, in, instanceof, type predicates) y verificación exhaustiva con never.',
          },
          {
            id: 'p4-ts-frontend-s3',
            label: 'Escribir funciones y componentes genéricos con restricciones (extends) y transformar tipos existentes con Pick, Omit, Partial y Record.',
          },
          {
            id: 'p4-ts-frontend-s4',
            label: 'Tratar respuestas externas de API como unknown hasta validarlas (type guard o esquema) y tipar eventos de formulario sin recurrir a any ni as innecesarios.',
          },
        ],
        miniChallenge: {
          title: 'Componente Select<T> estrictamente tipado',
          description:
            'Implementa un componente reutilizable `<Select<T>>` que acepte cualquier arreglo de ítems, funciones `getValue`/`getLabel` inferidas y un callback `onChange(item: T)` junto con un helper de respuesta de API modelado con discriminated union.',
          acceptanceCriteria: [
            'Compila con strict: true, noUnusedLocals y noUnusedParameters sin ningún `any` ni `@ts-ignore`.',
            'Al pasar un arreglo de objetos, TypeScript infiere automáticamente las propiedades de `item` en `onChange`.',
            'El render de estado de API usa un switch exhaustivo verificado con `never`.',
          ],
        },
        tags: ['TypeScript', 'Genéricos', 'Narrowing', 'Utility Types', 'Strict Mode'],
      },
      {
        id: 'p4-react-mental-model',
        phaseId: 'phase-4',
        order: 2,
        title: 'React Moderno: Modelo Mental de Renderizado, Hooks y Composición',
        summary:
          'Cómo piensa React: UI como función del estado, reconciliación, inmutabilidad y claves estables (`key`). Uso disciplinado de `useState`, `useEffect` (y cuándo NO usarlo), `useRef`, `useMemo`, `useCallback`, extracción de Custom Hooks y composición de componentes (children, slots, compound components).',
        ldswConnection:
          'Eleva las arquitecturas web de la LDSW hacia interfaces declarativas basadas en componentes, sustituyendo la manipulación imperativa del DOM por flujos unidireccionales predecibles.',
        industryContext:
          'La mayoría de bugs de rendimiento y loops infinitos en código React provienen de efectos mal sincronizados, estado derivado duplicado y optimizaciones prematuras. Dominar cuándo renderiza un componente distingue a un dev maduro.',
        difficulty: 'Intermedio',
        estimatedHours: 14,
        subSkills: [
          {
            id: 'p4-react-mental-model-s1',
            label: 'Explicar por qué se dispara un re-render, cómo funcionan el batching y el estado derivado calculado en render sin useEffect.',
          },
          {
            id: 'p4-react-mental-model-s2',
            label: 'Usar useEffect exclusivamente para sincronizar sistemas externos, con dependencias honestas y función de limpieza (cleanup).',
          },
          {
            id: 'p4-react-mental-model-s3',
            label: 'Diferenciar referencias mutables sin re-render (useRef) de memoización justificada (useMemo, useCallback, React.memo).',
          },
          {
            id: 'p4-react-mental-model-s4',
            label: 'Extraer lógica reutilizable en Custom Hooks tipados y evitar prop drilling excesivo mediante composición con children.',
          },
        ],
        miniChallenge: {
          title: 'Refactor de un módulo con efectos innecesarios',
          description:
            'Construye un panel filtrable con búsqueda, ordenamiento y cronómetro de sesión usando un Custom Hook (`useSessionTimer` sin stale closures) y elimina cualquier `useEffect` usado para derivar datos filtrados u ordenados.',
          acceptanceCriteria: [
            'La lista filtrada y ordenada se calcula desde el estado fuente sin duplicarse en otro useState.',
            'El temporizador limpia su intervalo al desmontar y nunca congela el conteo por stale closure.',
            'Las claves (`key`) de cada ítem provienen de un identificador estable, no del índice del arreglo.',
          ],
        },
        tags: ['React 18', 'Hooks', 'Renderizado', 'Custom Hooks', 'Composición'],
      },
      {
        id: 'p4-state-routing-forms',
        phaseId: 'phase-4',
        order: 3,
        title: 'Estado Global, Enrutamiento y Formularios Complejos',
        summary:
          'Clasificación pragmática del estado (local, URL, cliente global, servidor). Patrones con Context + useReducer o stores ligeros (Zustand), enrutamiento SPA con rutas anidadas, parámetros dinámicos y carga diferida (React Router / HashRouter para hosting estático), y formularios multipaso/validados con esquemas.',
        ldswConnection:
          'Resuelve el reto clásico de los proyectos integradores de la LDSW: conectar múltiples vistas, filtros persistentes en URL, autenticación de interfaz y formularios extensos sin convertir el código en un monolito.',
        industryContext:
          'Los equipos modernos ya no meten todo en Redux por defecto: el estado filtrable vive en la URL, los datos remotos en caché de servidor y el estado global de UI en Context/Zustand con selectores granulares.',
        difficulty: 'Avanzado',
        estimatedHours: 12,
        subSkills: [
          {
            id: 'p4-state-routing-forms-s1',
            label: 'Decidir correctamente dónde vive cada pieza de estado: local, elevado, search params de URL, Context/store global o caché de servidor.',
          },
          {
            id: 'p4-state-routing-forms-s2',
            label: 'Configurar rutas anidadas, parámetros dinámicos, layouts compartidos, rutas protegidas de UI y página 404.',
          },
          {
            id: 'p4-state-routing-forms-s3',
            label: 'Reducir re-renders globales separando contextos o usando selectores atómicos en stores tipo Zustand.',
          },
          {
            id: 'p4-state-routing-forms-s4',
            label: 'Gestionar formularios complejos con validación declarativa por esquema, campos dinámicos, estados dirty/submitting y errores por campo accesibles.',
          },
        ],
        miniChallenge: {
          title: 'Catálogo con filtros sincronizados en URL y formulario validado',
          description:
            'Implementa una mini SPA con rutas de listado, detalle y edición donde búsqueda, categoría y orden se sincronicen con query params (`?q=&cat=&sort=`) y el formulario de edición valide reglas cruzadas con feedback claro.',
          acceptanceCriteria: [
            'Compartir o recargar la URL preserva exactamente los filtros y la vista activa.',
            'El formulario bloquea envíos duplicados, muestra errores por campo vinculados con aria-describedby y permite deshacer cambios.',
            'El estado global no provoca re-renders innecesarios en componentes no suscritos a la slice modificada.',
          ],
        },
        tags: ['Estado Global', 'Routing', 'URL State', 'Formularios', 'Validación'],
      },
      {
        id: 'p4-rest-apis-ux',
        phaseId: 'phase-4',
        order: 4,
        title: 'Consumo Eficiente de APIs REST',
        summary:
          'Capa de datos resiliente para APIs REST: cliente HTTP tipado, caché en memoria con invalidación y stale-while-revalidate (patrones de TanStack Query), estados completos de carga/error/vacío, paginación y filtros sin parpadeos, manejo de reintentos y Optimistic UI con rollback seguro ante fallos.',
        ldswConnection:
          'Integra el frontend desarrollado en la LDSW con los servicios backend y bases de datos construidos en paralelo, cuidando que la experiencia siga siendo clara incluso con redes lentas o errores del servidor.',
        industryContext:
          'Una app profesional no muestra pantallas en blanco ni pierde lo que el usuario acaba de editar. Entender caché de servidor, dedupe de peticiones y Optimistic UI con rollback es clave en productos colaborativos y dashboards.',
        difficulty: 'Avanzado',
        estimatedHours: 11,
        subSkills: [
          {
            id: 'p4-rest-apis-ux-s1',
            label: 'Separar la capa de acceso a API (DTOs, mappers, manejo centralizado de errores HTTP y tokens) de los componentes visuales.',
          },
          {
            id: 'p4-rest-apis-ux-s2',
            label: 'Implementar o configurar caché con staleTime, deduplicación, invalidación tras mutaciones y reintentos con backoff.',
          },
          {
            id: 'p4-rest-apis-ux-s3',
            label: 'Diseñar paginación (cursor/offset) o carga incremental manteniendo visibles los datos previos mientras llega la siguiente página.',
          },
          {
            id: 'p4-rest-apis-ux-s4',
            label: 'Ejecutar actualizaciones optimistas (Optimistic UI) guardando snapshot previo para hacer rollback y notificar al usuario si la mutación falla.',
          },
        ],
        miniChallenge: {
          title: 'Panel de incidencias con caché y toggle optimista',
          description:
            'Conecta un listado paginado a un mock REST con latencia variable y 25% de errores simulados. Implementa caché por página y un cambio de estado optimista (toggle/resolución) que revierta limpiamente si el servidor responde 500.',
          acceptanceCriteria: [
            'Volver a una página visitada recientemente muestra datos cacheados al instante antes de revalidar en segundo plano.',
            'Un toggle fallido revierte el estado exacto del ítem afectado y muestra feedback claro sin congelar la tabla.',
            'Cambios rápidos sucesivos no dejan la UI desincronizada respecto al estado final del servidor.',
          ],
        },
        tags: ['REST API', 'Caché', 'Paginación', 'Optimistic UI', 'TanStack Query'],
      },
    ],
  },
  {
    id: 'phase-5',
    number: 5,
    title: 'Ingeniería Frontend, Calidad y Despliegue',
    shortTitle: 'Ing. y Deploy',
    subtitle: 'Git profesional, testing automatizado, Core Web Vitals, seguridad y CI/CD',
    ldswArea: 'Área de Proyectos Integradores',
    radarAxis: 'Ing./Deploy',
    accent: 'emerald',
    description:
      'Cerrar el ciclo de ingeniería significa entregar software verificable, rápido, seguro y desplegable de forma repetible. Esta fase convierte un proyecto estudiantil de la LDSW en un repositorio con estándares de producción.',
    topics: [
      {
        id: 'p5-git-workflow',
        phaseId: 'phase-5',
        order: 1,
        title: 'Control de Versiones Profesional con Git y GitHub',
        summary:
          'Flujo colaborativo real: branching strategy (trunk-based / feature branches), commits atómicos siguiendo Conventional Commits, rebase vs merge con criterio, resolución segura de conflictos, pull requests revisables con checklist, protección de ramas y uso básico de git bisect/stash/revert.',
        ldswConnection:
          'Aporta disciplina real de trabajo en equipo para los Proyectos Integradores de la LDSW, evitando los clásicos repositorios llenos de commits "final-final-2" o código sobrescrito entre compañeros.',
        industryContext:
          'Tu historial de Git es parte de tu carta de presentación técnica. En equipos de ingeniería, los PRs pequeños, atómicos y bien descritos aceleran code reviews y permiten revertir regresiones en segundos.',
        difficulty: 'Básico',
        estimatedHours: 5,
        subSkills: [
          {
            id: 'p5-git-workflow-s1',
            label: 'Trabajar en ramas cortas por feature/fix y redactar commits atómicos siguiendo Conventional Commits (feat, fix, refactor, chore, docs).',
          },
          {
            id: 'p5-git-workflow-s2',
            label: 'Resolver conflictos de merge/rebase entendiendo el código de ambos lados y verificar el build antes de completar la integración.',
          },
          {
            id: 'p5-git-workflow-s3',
            label: 'Abrir Pull Requests claros con contexto, impacto, evidencia visual (antes/después) y pasos de prueba.',
          },
          {
            id: 'p5-git-workflow-s4',
            label: 'Recuperar errores de forma segura con git stash, git restore y git revert (sin force-push destructivo sobre main).',
          },
        ],
        miniChallenge: {
          title: 'Simulación de PR y resolución de conflicto real',
          description:
            'Crea dos ramas que modifiquen las mismas líneas de un componente en un repositorio de prueba, integra la primera en main vía Pull Request, resuelve el conflicto de la segunda manteniendo la funcionalidad de ambas y documenta la revisión.',
          acceptanceCriteria: [
            'El historial de commits sigue Conventional Commits y cada commit deja el proyecto compilando.',
            'No quedan marcadores de conflicto ni regresiones al correr typecheck y build después de integrar.',
            'El PR describe qué cambió, por qué y cómo se verificó.',
          ],
        },
        tags: ['Git', 'GitHub', 'Pull Requests', 'Conventional Commits', 'Workflow'],
      },
      {
        id: 'p5-frontend-testing',
        phaseId: 'phase-5',
        order: 2,
        title: 'Testing Frontend: Pruebas Unitarias, de Componentes y Nociones de E2E',
        summary:
          'Estrategia práctica de pruebas guiada por el Testing Trophy: pruebas unitarias rápidas con Vitest (lógica pura, hooks, edge cases), pruebas de integración de componentes con React Testing Library centradas en el comportamiento del usuario (roles, labels, userEvent) y fundamentos de E2E con Playwright para flujos críticos.',
        ldswConnection:
          'Refuerza las actividades de aseguramiento de calidad y validación de requerimientos de la LDSW, transformando pruebas manuales repetitivas en verificaciones automáticas reproducibles.',
        industryContext:
          'Los equipos valoran pruebas que no se rompen con cada refactor interno: consultar por `getByRole` y probar contratos reales del usuario da confianza para desplegar varias veces al día sin miedo a regresiones.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        subSkills: [
          {
            id: 'p5-frontend-testing-s1',
            label: 'Escribir pruebas unitarias deterministas en Vitest cubriendo casos límite, errores y utilidades puras.',
          },
          {
            id: 'p5-frontend-testing-s2',
            label: 'Probar componentes en React Testing Library usando queries accesibles (getByRole, getByLabelText) y @testing-library/user-event.',
          },
          {
            id: 'p5-frontend-testing-s3',
            label: 'Aislar llamadas de red y timers con mocks controlados (vi.fn / MSW) evitando probar detalles de implementación interna.',
          },
          {
            id: 'p5-frontend-testing-s4',
            label: 'Identificar qué flujos críticos merecen un test E2E (login, checkout, guardado principal) con Playwright.',
          },
        ],
        miniChallenge: {
          title: 'Suite de pruebas para un flujo de formulario y tabla',
          description:
            'Escribe pruebas con Vitest y React Testing Library para un flujo real de alta/filtrado/eliminación verificando validaciones de error, persistencia o mock de API, y define la lista mínima de 3 escenarios E2E prioritarios.',
          acceptanceCriteria: [
            'Ninguna prueba busca nodos por clases CSS internas ni estado privado del componente.',
            'Se cubren el camino feliz, al menos un estado de error y un caso borde (entrada vacía o texto extremo).',
            'Todas las pruebas pasan de forma determinista ejecutándose con un solo comando CLI.',
          ],
        },
        tags: ['Testing', 'Vitest', 'RTL', 'Playwright', 'QA'],
      },
      {
        id: 'p5-perf-security',
        phaseId: 'phase-5',
        order: 3,
        title: 'Optimización y Seguridad Web',
        summary:
          'Medición y mejora de Core Web Vitals (LCP, INP, CLS), code splitting con React.lazy/Suspense, lazy loading de imágenes y optimización de assets/fuentes. Fundamentos defensivos de seguridad frontend: prevención de XSS (sanitización y CSP), riesgos de CSRF y SameSite, comprensión correcta de CORS y manejo seguro de tokens (HttpOnly cookies vs storage).',
        ldswConnection:
          'Consolida los atributos no funcionales (rendimiento y seguridad) exigidos en los proyectos integradores de la LDSW para que el sistema sea viable fuera de localhost.',
        industryContext:
          'Un segundo extra en LCP o una vulnerabilidad XSS impactan directamente en negocio, SEO y reputación. Todo frontend de nivel productivo conoce cómo proteger la sesión del usuario y mantener el bundle bajo presupuesto.',
        difficulty: 'Avanzado',
        estimatedHours: 10,
        subSkills: [
          {
            id: 'p5-perf-security-s1',
            label: 'Diagnosticar y optimizar LCP (prioridad de imagen hero/fuentes), INP (reducir Long Tasks) y CLS (reservar width/height y aspect-ratio).',
          },
          {
            id: 'p5-perf-security-s2',
            label: 'Aplicar Code Splitting por ruta o módulo pesado con React.lazy/import() dinámico y analizar el bundle generado por Vite.',
          },
          {
            id: 'p5-perf-security-s3',
            label: 'Prevenir XSS evitando inserción de HTML no confiable, entendiendo Content-Security-Policy (CSP) y saneando cuando sea inevitable.',
          },
          {
            id: 'p5-perf-security-s4',
            label: 'Explicar CORS (preflight OPTIONS, orígenes permitidos), mitigación de CSRF (SameSite, tokens) y por qué las cookies HttpOnly son más seguras que guardar JWT sensibles en localStorage.',
          },
        ],
        miniChallenge: {
          title: 'Auditoría de Core Web Vitals y hardening básico',
          description:
            'Analiza el build de producción de una app React + Vite, divide una ruta o librería de gráficas pesada con import() dinámico, corrige cualquier salto de layout (CLS) y revisa el código frente a riesgos XSS y manejo de secretos.',
          acceptanceCriteria: [
            'El chunk principal de Vite se reduce de forma verificable tras aplicar code splitting.',
            'No existen usos inseguros de dangerouslySetInnerHTML ni secretos privados expuestos con prefijo VITE_.',
            'CLS <= 0.1 y los hallazgos de seguridad/rendimiento quedan documentados con su mitigación.',
          ],
        },
        tags: ['Core Web Vitals', 'Code Splitting', 'XSS/CSRF', 'CORS', 'Seguridad'],
      },
      {
        id: 'p5-cicd-deploy',
        phaseId: 'phase-5',
        order: 4,
        title: 'Despliegue y CI/CD Moderno',
        summary:
          'Entrega continua para aplicaciones frontend estáticas y SPA: comparación práctica entre GitHub Pages, Cloudflare Pages y Vercel; configuración correcta de `base` y fallback SPA en subrutas; pipelines automatizados con GitHub Actions (typecheck, lint, test, build y deploy) y gestión responsable de variables de entorno por ambiente.',
        ldswConnection:
          'Cierra el ciclo completo de desarrollo de la LDSW: el proyecto deja de vivir únicamente en la máquina local para publicarse en una URL real, reproducible y verificada automáticamente en cada push.',
        industryContext:
          'Saber configurar un pipeline básico de CI/CD, diagnosticar un build roto en Linux (case sensitivity de rutas) y separar secretos de variables públicas son habilidades esenciales desde el primer empleo frontend.',
        difficulty: 'Intermedio',
        estimatedHours: 7,
        subSkills: [
          {
            id: 'p5-cicd-deploy-s1',
            label: 'Elegir plataforma adecuada (GitHub Pages, Cloudflare Pages, Vercel) y configurar Vite (`base`) y rutas para evitar errores 404 en subrutas.',
          },
          {
            id: 'p5-cicd-deploy-s2',
            label: 'Escribir un workflow de GitHub Actions que ejecute `npm ci`, typecheck, build y publique el artefacto `./dist`.',
          },
          {
            id: 'p5-cicd-deploy-s3',
            label: 'Separar variables públicas de cliente (`VITE_*`) de secretos de CI/backend y documentar la plantilla con `.env.example`.',
          },
          {
            id: 'p5-cicd-deploy-s4',
            label: 'Depurar fallos comunes de deploy (permisos de Pages, concurrencia, diferencias de mayúsculas/minúsculas en imports).',
          },
        ],
        miniChallenge: {
          title: 'Pipeline CI/CD completo en GitHub Pages',
          description:
            'Configura un workflow `.github/workflows/deploy.yml` que valide TypeScript y compile la app con Vite en cada push a `main`, suba el artefacto `./dist` y publique automáticamente el sitio verificando assets en subruta.',
          acceptanceCriteria: [
            'El workflow corre `npm ci`, `npm run typecheck` y `npm run build` antes de ejecutar el deploy.',
            'El sitio desplegado carga JS, CSS y fuentes sin errores 404 ni errores en consola en su subruta pública.',
            'Ningún archivo `.env` real ni secreto está versionado en el repositorio.',
          ],
        },
        tags: ['CI/CD', 'GitHub Actions', 'GitHub Pages', 'Vercel', 'Env Vars'],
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
