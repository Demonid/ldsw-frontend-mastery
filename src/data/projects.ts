import type { CapstoneProject } from '../types';

export const CAPSTONE_PROJECTS: CapstoneProject[] = [
  {
    id: 'proj-1-semantic-editorial',
    number: 1,
    phaseId: 'phase-1',
    ldswEquivalent: 'Proyecto I — 1er Semestre',
    title: 'Sitio Editorial y Portafolio Semántico Accesible',
    tagline:
      'Publicación editorial multipágina y portafolio personal construidos únicamente con HTML5 semántico y CSS moderno.',
    description:
      'Diseña y maqueta un sitio editorial de artículos técnicos junto con una sección de portafolio académico. Representa el primer entregable oficial de la LDSW UDGVirtual: dominar la estructura documental nativa, la cascada, el modelo de caja, layouts adaptativos con Grid, Flexbox y Container Queries, y accesibilidad real desde la base sin depender de frameworks CSS ni JavaScript para la presentación.',
    difficulty: 'Básico',
    estimatedHours: 24,
    allowedStack: [
      'HTML5 semántico',
      'CSS3 moderno (Custom Properties, Grid, Flexbox, Subgrid)',
      'Container Queries (@container) y clamp()',
      'SVG inline optimizado',
      'Imágenes responsivas (<picture>, srcset, sizes)',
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
          'Uso apropiado de elementos editoriales (<figure>/<figcaption>, <time datetime>, <blockquote>/<cite>, <details>/<summary>) y formulario de contacto con <label>, autocomplete y validación HTML nativa.',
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
          'Maquetación editorial responsiva móvil-primero con CSS Grid (áreas nombradas) y Flexbox, incluyendo al menos una tarjeta gobernada por Container Queries (@container).',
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
          'Implementar una hoja @media print editorial para imprimir artículos limpios sin navegación, con URLs visibles en enlaces y saltos de página controlados.',
      },
      {
        id: 'proj-1-semantic-editorial-b2',
        label:
          'Construir un conmutador de tema claro/oscuro con CSS puro usando :has() y radio buttons accesibles respetando prefers-color-scheme.',
      },
      {
        id: 'proj-1-semantic-editorial-b3',
        label:
          'Añadir una barra de progreso de lectura con CSS Scroll-Driven Animations (animation-timeline: scroll()) y fallback seguro.',
      },
    ],
  },
  {
    id: 'proj-2-ux-media-brand',
    number: 2,
    phaseId: 'phase-1',
    ldswEquivalent: 'Proyecto II — 2do Semestre',
    title: 'Prototipo UX/UI, Identidad Gráfica Web y Seguridad Base',
    tagline:
      'Investigación de usuarios, sistema de identidad visual optimizada para web y prototipo interactivo con principios de seguridad base.',
    description:
      'Traduce un problema real en un producto digital bien fundamentado. Integra los aprendizajes de experiencia de usuario, diseño de prototipos interactivos, producción de imágenes gráficas vectoriales/raster optimizadas y fundamentos de seguridad web (privacidad de datos, validación de formularios y cabeceras HTTP seguras) en una landing y prototipo navegable.',
    difficulty: 'Básico',
    estimatedHours: 32,
    allowedStack: [
      'Figma (wireframes, design tokens y prototipo interactivo)',
      'HTML5 + CSS3 moderno',
      'SVG optimizado (SVGO) y WebP/AVIF',
      'JavaScript modular mínimo para interacciones del prototipo',
      'Documentación en Markdown (ADR / Guía de marca / Checklist OWASP)',
      'Git + GitHub Pages',
    ],
    forbiddenShortcuts: [
      'Exportar pantallas completas de Figma como imágenes JPG/PNG en lugar de maquetar código real',
      'Usar logotipos o iconos rasterizados de baja resolución donde corresponde SVG vectorial',
      'Omitir pruebas de usabilidad o inventar métricas de usuario sin documentar supuestos reales',
      'Almacenar contraseñas o tokens simulados en texto plano dentro de localStorage o URLs',
    ],
    rubric: [
      {
        id: 'proj-2-ux-media-brand-r1',
        category: 'Investigación UX',
        label:
          'Definición clara del problema, 2 user personas, mapa de empatía y user flows críticos documentados antes de diseñar la interfaz de alta fidelidad.',
      },
      {
        id: 'proj-2-ux-media-brand-r2',
        category: 'Prototipado',
        label:
          'Wireframes de baja fidelidad y prototipo interactivo navegable en Figma cubriendo estados vacío, carga, éxito y error en vistas móvil (390px) y escritorio (1440px).',
      },
      {
        id: 'proj-2-ux-media-brand-r3',
        category: 'Identidad Gráfica Web',
        label:
          'Manual ligero de identidad visual: logotipo vectorial en SVG limpio (<5KB), paleta cromática con ratios WCAG AA documentados, jerarquía tipográfica y sistema iconográfico coherente.',
      },
      {
        id: 'proj-2-ux-media-brand-r4',
        category: 'Optimización de Imágenes',
        label:
          'Pipeline de activos gráficos en WebP/AVIF con resoluciones 1x/2x, recorte responsive con <picture>, SVGO aplicado a vectores y peso total de página inicial menor a 500 KB.',
      },
      {
        id: 'proj-2-ux-media-brand-r5',
        category: 'Usabilidad y Heurísticas',
        label:
          'Evaluación heurística de Nielsen documentada y al menos 3 hallazgos de prueba con usuarios reales incorporados en una iteración final del prototipo.',
      },
      {
        id: 'proj-2-ux-media-brand-r6',
        category: 'Seguridad Base',
        label:
          'Maqueta funcional de flujo de acceso/contacto con aviso de privacidad, validación HTML5 + JS segura (sin innerHTML con entrada de usuario), política de contraseñas clara y enlaces externos con rel="noopener noreferrer".',
      },
      {
        id: 'proj-2-ux-media-brand-r7',
        category: 'Entrega Técnica',
        label:
          'Sitio interactivo desplegado en vivo con README que vincula Figma, guía de marca, informe de pruebas UX y checklist básico OWASP Top 10 verificado.',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-2-ux-media-brand-b1',
        label:
          'Exportar automáticamente los design tokens de Figma a variables CSS (:root) y demostrar dos temas de marca intercambiables sin duplicar componentes.',
      },
      {
        id: 'proj-2-ux-media-brand-b2',
        label:
          'Configurar una cabecera Content-Security-Policy (CSP) y Referrer-Policy estrictas en el hosting y comprobar calificación A en Security Headers.',
      },
      {
        id: 'proj-2-ux-media-brand-b3',
        label:
          'Realizar y documentar una prueba de navegación completa con lector de pantalla (NVDA o VoiceOver) corrigiendo anuncios ambiguos.',
      },
    ],
  },
  {
    id: 'proj-3-fullstack-mysql',
    number: 3,
    phaseId: 'phase-4',
    ldswEquivalent: 'Proyecto III — 3er Semestre',
    title: 'Sistema Web Back End + Base de Datos Relacional (MySQL) y Medios Optimizados',
    tagline:
      'API REST segura conectada a MySQL 8 normalizado con transacciones ACID, migraciones reproducibles y gestión de recursos multimedia.',
    description:
      'Construye el núcleo servidor y relacional de un sistema web completo (por ejemplo, reservas, catálogo académico o control de inventarios). Abarca modelado entidad-relación en 3FN, índices compuestos analizados con EXPLAIN, API REST en Node.js + TypeScript con prepared statements, autenticación segura y carga/optimización de imágenes de usuario.',
    difficulty: 'Intermedio',
    estimatedHours: 48,
    allowedStack: [
      'Node.js + TypeScript (Express o Fastify)',
      'MySQL 8 (InnoDB) con Docker Compose',
      'mysql2/promise (prepared statements) o Prisma/Drizzle con SQL revisado',
      'Zod para validación de payloads y variables de entorno',
      'Argon2 o bcrypt para hash de contraseñas + JWT/sesiones HttpOnly',
      'Sharp para redimensionar y convertir imágenes subidas a WebP',
    ],
    forbiddenShortcuts: [
      'Concatenar strings con parámetros de usuario dentro de consultas SQL',
      'Usar SELECT * en endpoints públicos o exponer password_hash/tokens en respuestas JSON',
      'Subir archivos sin validar tipo MIME real (magic bytes), tamaño máximo ni sanitizar el nombre',
      'Dejar credenciales de MySQL o secretos JWT hardcodeados en el repositorio Git',
    ],
    rubric: [
      {
        id: 'proj-3-fullstack-mysql-r1',
        category: 'Modelado Relacional',
        label:
          'Diagrama E-R en 3FN con llaves primarias, foráneas con políticas ON DELETE/UPDATE explícitas, restricciones CHECK/UNIQUE y scripts de migración + seed reproducibles.',
      },
      {
        id: 'proj-3-fullstack-mysql-r2',
        category: 'Optimización MySQL',
        label:
          'Índices compuestos alineados a las consultas principales del negocio (filtrados y ordenamientos), verificados con EXPLAIN/EXPLAIN ANALYZE sin full table scans críticos.',
      },
      {
        id: 'proj-3-fullstack-mysql-r3',
        category: 'Integridad y Transacciones',
        label:
          'Al menos una operación crítica (ej. reserva, pedido o asignación de cupo) encapsulada en transacción ACID con rollback garantizado ante error y prevención de condiciones de carrera.',
      },
      {
        id: 'proj-3-fullstack-mysql-r4',
        category: 'API REST y Validación',
        label:
          'Endpoints CRUD con paginación por cursor o limit/offset acotado, validación estricta con Zod, DTOs públicos explícitos y códigos HTTP semánticos (200, 201, 204, 400, 401, 403, 404, 409).',
      },
      {
        id: 'proj-3-fullstack-mysql-r5',
        category: 'Seguridad Back End',
        label:
          'Prepared statements en el 100% de las consultas, contraseñas hasheadas con bcrypt/argon2, rate limiting básico, CORS restringido y manejo centralizado de errores sin fuga de stack traces.',
      },
      {
        id: 'proj-3-fullstack-mysql-r6',
        category: 'Gestión de Medios',
        label:
          'Carga de imágenes validando tamaño y firma MIME real, conversión automática a WebP con Sharp en múltiples tamaños y eliminación limpia de archivos huérfanos.',
      },
      {
        id: 'proj-3-fullstack-mysql-r7',
        category: 'Documentación y Pruebas',
        label:
          'Colección OpenAPI/Swagger o Bruno/Postman ejecutable, archivo .env.example completo y pruebas de integración para rutas CRUD, autenticación y rechazo de SQL Injection.',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-3-fullstack-mysql-b1',
        label:
          'Implementar rotación de refresh tokens con revocación en base de datos y cookie HttpOnly + Secure + SameSite=Strict.',
      },
      {
        id: 'proj-3-fullstack-mysql-b2',
        label:
          'Añadir auditoría inmutable (tabla audit_logs) registrando quién creó, modificó o eliminó cada entidad con payload diferencial.',
      },
      {
        id: 'proj-3-fullstack-mysql-b3',
        label:
          'Documentar un benchmark comparativo antes y después de añadir índices compuestos sobre 100,000 filas generadas por script.',
      },
    ],
  },
  {
    id: 'proj-4-frontend-multimedia',
    number: 4,
    phaseId: 'phase-2',
    ldswEquivalent: 'Proyecto IV — 4to Semestre',
    title: 'Aplicación SPA Front End Moderna (React + TypeScript) con Audio/Video Optimizado',
    tagline:
      'Single Page Application interactiva de cursos o catálogo multimedia con estado tipado estricto, reproductor accesible y streaming adaptativo.',
    description:
      'Desarrolla una aplicación SPA moderna en React y TypeScript estricto orientada a contenido audiovisual (ej. plataforma de micro-cursos, podcast técnico o videoteca interactiva). Demuestra arquitectura modular por features, integración tipada con API REST, cancelación de peticiones con AbortController, subtítulos/transcripciones accesibles y optimización de audio y video para la web.',
    difficulty: 'Intermedio',
    estimatedHours: 50,
    allowedStack: [
      'React 18/19 + TypeScript (strict: true)',
      'Vite + React Router',
      'Tailwind CSS + Framer Motion (motion/react)',
      'Zod + React Hook Form',
      'HTML5 <video>/<audio> nativo (WebVTT, HLS opcional vía hls.js)',
      'MSW o API REST del Proyecto III',
    ],
    forbiddenShortcuts: [
      'Usar any, as unknown as T o @ts-ignore para evadir errores de tipos',
      'Embeber archivos MP4/WAV sin comprimir de decenas de megas en el repositorio Git',
      'Omitir subtítulos (.vtt), controles por teclado o respeto a prefers-reduced-motion en elementos multimedia',
      'Disparar fetch directamente en componentes presentacionales sin cancelar peticiones obsoletas',
    ],
    rubric: [
      {
        id: 'proj-4-frontend-multimedia-r1',
        category: 'Arquitectura React + TS',
        label:
          'Estructura modular por funcionalidades (features/, shared/), contratos DTO validados en runtime con Zod, uniones discriminadas para estados async y cero any.',
      },
      {
        id: 'proj-4-frontend-multimedia-r2',
        category: 'Estado y Red Resiliente',
        label:
          'Búsqueda con debounce, filtros sincronizados en URLSearchParams, cancelación real con AbortController y al menos una mutación optimista (favoritos/progreso) con rollback ante error.',
      },
      {
        id: 'proj-4-frontend-multimedia-r3',
        category: 'Optimización de Audio/Video',
        label:
          'Activos multimedia comprimidos (MP4 H.264/WebM o HLS, audio AAC/Opus), atributo poster optimizado en WebP, preload="metadata" y carga diferida de reproductores fuera del viewport.',
      },
      {
        id: 'proj-4-frontend-multimedia-r4',
        category: 'Accesibilidad Multimedia',
        label:
          'Subtítulos sincronizados WebVTT (<track>), transcripción interactiva navegable por clic/teclado, controles accesibles (Espacio/M/F/flechas) y respeto de preferencias de movimiento reducido.',
      },
      {
        id: 'proj-4-frontend-multimedia-r5',
        category: 'Diseño e Interacción',
        label:
          'Interfaz responsiva con design tokens semánticos, micro-interacciones fluidas a 60fps (transform/opacity) con Framer Motion y estados skeleton/vacío/error cuidados.',
      },
      {
        id: 'proj-4-frontend-multimedia-r6',
        category: 'Formularios y Ruteo',
        label:
          'Rutas anidadas (catálogo, detalle/reproductor, biblioteca, 404), Error Boundaries granulares y formularios de notas/reseñas validados inline con React Hook Form + Zod.',
      },
      {
        id: 'proj-4-frontend-multimedia-r7',
        category: 'Persistencia de Progreso',
        label:
          'Reanudación exacta de reproducción (timestamp guardado con throttle) sincronizada con la API o persistencia local validada por esquema.',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-4-frontend-multimedia-b1',
        label:
          'Implementar streaming adaptativo HLS (m3u8 con múltiples bitrates) usando hls.js y selector manual de calidad más indicador de ancho de banda.',
      },
      {
        id: 'proj-4-frontend-multimedia-b2',
        label:
          'Construir un visualizador de onda de audio ligero con Web Audio API + Canvas accesible para episodios tipo podcast.',
      },
      {
        id: 'proj-4-frontend-multimedia-b3',
        label:
          'Agregar soporte de Picture-in-Picture y Media Session API para controlar la reproducción desde los controles multimedia del sistema operativo.',
      },
    ],
  },
  {
    id: 'proj-5-cloud-cms',
    number: 5,
    phaseId: 'phase-3',
    ldswEquivalent: 'Proyecto V — 5to Semestre',
    title: 'Plataforma Headless CMS Contenedorizada y Desplegada en la Nube',
    tagline:
      'Portal editorial desacoplado con Headless CMS, flujos de publicación por roles, Docker multi-stage y despliegue reproducible en cloud.',
    description:
      'Integra gestión de contenido profesional con infraestructura moderna en la nube. Modela colecciones editoriales en un Headless CMS (Strapi, Directus o Payload), sepáralas de un frontend consumidor rápido con cacheo/revalidación, empaqueta todo en contenedores Docker reproducibles y despliega con HTTPS, variables de entorno seguras, respaldos y observabilidad básica.',
    difficulty: 'Avanzado',
    estimatedHours: 54,
    allowedStack: [
      'Headless CMS (Strapi, Directus o Payload CMS)',
      'Docker + Docker Compose (builds multi-stage)',
      'PostgreSQL o MySQL gestionado en la nube',
      'Almacenamiento de objetos compatible con S3 / Cloudinary',
      'Frontend consumidor (React/Vite o Astro/Next.js) con TypeScript',
      'Cloud hosting (Railway, Render, Fly.io, AWS o GCP) + CDN',
    ],
    forbiddenShortcuts: [
      'Exponer el panel administrador del CMS sin HTTPS, sin contraseñas robustas o con usuario admin por defecto',
      'Guardar archivos multimedia locales efímeros dentro del contenedor en producción (se pierden al redeployar)',
      'Correr contenedores finales como usuario root o incluir node_modules de desarrollo en la imagen final',
      'Committear claves S3, JWT_SECRET o credenciales cloud al repositorio',
    ],
    rubric: [
      {
        id: 'proj-5-cloud-cms-r1',
        category: 'Modelado Headless CMS',
        label:
          'Tipos de contenido estructurados (Artículos, Autores, Categorías, Páginas dinámicas, Bloques reutilizables), relaciones bien definidas, metadatos SEO y estados borrador/revisión/publicado.',
      },
      {
        id: 'proj-5-cloud-cms-r2',
        category: 'Roles y Flujo Editorial',
        label:
          'Control de acceso basado en roles (RBAC): Redactor, Editor y Administrador con permisos diferenciados, más tokens API de solo lectura con mínimo privilegio para el frontend público.',
      },
      {
        id: 'proj-5-cloud-cms-r3',
        category: 'Contenedorización Docker',
        label:
          'Dockerfile multi-stage optimizado (imagen ligera, usuario no root, .dockerignore correcto, healthchecks) y docker-compose.yml para levantar CMS + BD + frontend en un solo comando.',
      },
      {
        id: 'proj-5-cloud-cms-r4',
        category: 'Cloud y Almacenamiento',
        label:
          'Despliegue público en la nube con HTTPS automático, activos multimedia servidos desde bucket S3/CDN externo (persistentes entre reinicios) y secretos inyectados por plataforma.',
      },
      {
        id: 'proj-5-cloud-cms-r5',
        category: 'Caché y Webhooks',
        label:
          'Webhook firmado desde el CMS que dispara revalidación de caché o rebuild automático del frontend al publicar o actualizar contenido.',
      },
      {
        id: 'proj-5-cloud-cms-r6',
        category: 'Resiliencia y Backups',
        label:
          'Script documentado de respaldo y restauración de base de datos, logs estructurados accesibles y endpoint /health verificado.',
      },
      {
        id: 'proj-5-cloud-cms-r7',
        category: 'Frontend Consumidor',
        label:
          'Interfaz rápida y responsiva que consume el contenido vía REST o GraphQL tipado, renderiza rich text sanitizado (anti-XSS) y genera sitemap/OpenGraph dinámicos.',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-5-cloud-cms-b1',
        label:
          'Implementar vista previa en vivo (Draft Preview) protegida con token temporal para que los editores revisen cambios antes de publicar.',
      },
      {
        id: 'proj-5-cloud-cms-b2',
        label:
          'Añadir soporte multi-idioma (i18n ES/EN) desde el CMS con rutas localizadas y etiquetas hreflang automáticas.',
      },
      {
        id: 'proj-5-cloud-cms-b3',
        label:
          'Definir la infraestructura clave como código (Terraform o manifest declarativo de Fly/Render) y documentar estimación mensual de costos cloud.',
      },
    ],
  },
  {
    id: 'proj-6-mobile-nosql',
    number: 6,
    phaseId: 'phase-5',
    ldswEquivalent: 'Proyecto VI — 6to Semestre',
    title: 'Aplicación Móvil / PWA Multidispositivo con MongoDB (NoSQL) Offline-First',
    tagline:
      'Experiencia móvil instalable con soporte offline real, cola de sincronización idempotente y backend documental en MongoDB.',
    description:
      'Diseña y construye una aplicación pensada para múltiples dispositivos (móvil, tablet y escritorio) que siga funcionando sin conexión a internet (ej. bitácora de campo, gestión de entregas o tracker de hábitos/estudio). Combina capacidades PWA/móvil modernas (Service Worker, IndexedDB, sincronización idempotente) con modelado documental estratégico y pipelines de agregación en MongoDB.',
    difficulty: 'Avanzado',
    estimatedHours: 58,
    allowedStack: [
      'React + TypeScript + Vite PWA Plugin (Workbox) o React Native/Expo',
      'IndexedDB (idb) para almacenamiento offline estructurado',
      'Node.js + TypeScript + MongoDB Atlas / MongoDB 7',
      'Mongoose o driver oficial de MongoDB (Aggregation Framework)',
      'Web App Manifest, Service Worker, Push Notifications opcionales',
      'Zod para contratos compartidos cliente-servidor',
    ],
    forbiddenShortcuts: [
      'Guardar grandes colecciones offline únicamente en localStorage síncrono (límite ~5 MB y bloquea el hilo principal)',
      'Ejecutar $lookup indiscriminados en MongoDB ignorando patrones de datos embebidos',
      'Descartar ediciones del usuario cuando falla la red o duplicar registros al reconectar',
      'Omitir estrategia de resolución de conflictos cuando el mismo documento cambia en dos dispositivos',
    ],
    rubric: [
      {
        id: 'proj-6-mobile-nosql-r1',
        category: 'Experiencia Multidispositivo / PWA',
        label:
          'Diseño móvil-primero adaptable a teléfono, tablet y escritorio, Web App Manifest válido (instalable en pantalla de inicio), iconos maskable y safe-area insets respetados.',
      },
      {
        id: 'proj-6-mobile-nosql-r2',
        category: 'Arquitectura Offline-First',
        label:
          'Service Worker con estrategias diferenciadas (Cache-First para estáticos, Stale-While-Revalidate para lecturas) y datos operativos persistidos en IndexedDB para uso sin red.',
      },
      {
        id: 'proj-6-mobile-nosql-r3',
        category: 'Cola de Sincronización',
        label:
          'Cola FIFO persistente con claves de idempotencia (UUID), exclusión mutua para evitar envíos duplicados al dispararse online y manejo separado de errores transitorios vs. permanentes.',
      },
      {
        id: 'proj-6-mobile-nosql-r4',
        category: 'Resolución de Conflictos',
        label:
          'Control optimista de versiones (updatedAt / revision) en servidor para detectar colisiones entre dispositivos y UI clara para resolver o conservar la versión más reciente.',
      },
      {
        id: 'proj-6-mobile-nosql-r5',
        category: 'Modelado NoSQL (MongoDB)',
        label:
          'Esquema documental justificado (documentos embebidos vs. referencias extendidas), validadores JSON Schema en MongoDB e índices compuestos alineados a los patrones de lectura.',
      },
      {
        id: 'proj-6-mobile-nosql-r6',
        category: 'Aggregation Framework',
        label:
          'Al menos un reporte analítico ejecutado en servidor mediante pipeline ($match temprano, $group, $project) sin traer colecciones completas a memoria de Node.js.',
      },
      {
        id: 'proj-6-mobile-nosql-r7',
        category: 'Estado de Conectividad UX',
        label:
          'Indicadores visibles de estado (En línea / Sin conexión / Sincronizando N pendientes / Error recuperable), gestos táctiles cómodos (targets ≥ 44×44px) y pruebas en emulación móvil real.',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-6-mobile-nosql-b1',
        label:
          'Integrar Background Sync API (con fallback al evento online) para vaciar mutaciones pendientes incluso después de cerrar la pestaña.',
      },
      {
        id: 'proj-6-mobile-nosql-b2',
        label:
          'Añadir notificaciones Push web (VAPID) para alertar recordatorios o cambios asignados desde otro dispositivo.',
      },
      {
        id: 'proj-6-mobile-nosql-b3',
        label:
          'Implementar captura de fotografía/ubicación opcional en la app con compresión en cliente antes de encolar la sincronización.',
      },
    ],
  },
  {
    id: 'proj-7-bigdata-iot-services',
    number: 7,
    phaseId: 'phase-5',
    ldswEquivalent: 'Proyecto VII — 7mo Semestre',
    title: 'Plataforma de Interoperabilidad IoT con Telemetría en Tiempo Real y Analítica Big Data',
    tagline:
      'Ecosistema de ingesta de sensores (MQTT/WebSocket), ventanas de agregación temporal, detección de anomalías y panel operativo en vivo.',
    description:
      'Conecta dispositivos físicos o simuladores digitales a través de protocolos de interoperabilidad estándar (MQTT, WebSockets, REST/JSON). Construye un pipeline de ingesta tolerante a fallos con deduplicación, agregación por ventanas de tiempo y detección de anomalías estadísticas (z-score y tasas de error), visualizado en un panel analítico en tiempo real.',
    difficulty: 'Avanzado',
    estimatedHours: 64,
    allowedStack: [
      'Broker MQTT (Eclipse Mosquitto en Docker) o WebSockets seguros (wss://)',
      'Node.js + TypeScript para servicio de ingesta y agregación',
      'MongoDB Time Series / TimescaleDB o PostgreSQL particionado',
      'Simulador de flota IoT en TypeScript (configurable en frecuencia y ruido)',
      'React + TypeScript + Recharts / ECharts para series temporales',
      'Docker Compose para orquestar broker, ingesta, BD y dashboard',
    ],
    forbiddenShortcuts: [
      'Aceptar payloads MQTT/JSON sin validación de esquema ni rangos físicos (riesgo de envenenar métricas)',
      'Reconectar dispositivos con intervalo fijo sin backoff exponencial ni jitter',
      'Renderizar en React un setState por cada mensaje crudo individual a alta frecuencia (congela la UI)',
      'Almacenar credenciales del broker o llaves de dispositivo compartidas globalmente sin ACL por tópico',
    ],
    rubric: [
      {
        id: 'proj-7-bigdata-iot-services-r1',
        category: 'Interoperabilidad y Protocolos',
        label:
          'Arquitectura desacoplada con broker MQTT (tópicos jerárquicos ej. planta/{zona}/{deviceId}/telemetry), autenticación/ACL básica y contrato JSON versionado (v1) documentado.',
      },
      {
        id: 'proj-7-bigdata-iot-services-r2',
        category: 'Resiliencia de Telemetría',
        label:
          'Clientes y consumidor con reconexión exponencial + full jitter, limpieza adecuada al desmontar, validación estricta en runtime y envío de mensajes corruptos a cola dead-letter.',
      },
      {
        id: 'proj-7-bigdata-iot-services-r3',
        category: 'Procesamiento Big Data',
        label:
          'Pipeline de agregación en ventanas tumbling (ej. 1 min / 5 min) con deduplicación por eventId (entrega at-least-once), cálculo de promedio, P95, mínimo/máximo y tasa de error.',
      },
      {
        id: 'proj-7-bigdata-iot-services-r4',
        category: 'Detección de Anomalías',
        label:
          'Motor de alertas configurable que combina umbral estático, z-score sobre línea base histórica y ventanas de enfriamiento (cooldown) para evitar tormentas de notificaciones.',
      },
      {
        id: 'proj-7-bigdata-iot-services-r5',
        category: 'Almacenamiento Temporal',
        label:
          'Colección Time Series (MongoDB) o hypertable (TimescaleDB) con política de retención/TTL documentada para históricos crudos vs. resúmenes agregados.',
      },
      {
        id: 'proj-7-bigdata-iot-services-r6',
        category: 'Dashboard en Tiempo Real',
        label:
          'Interfaz con buffering/throttling de updates en cliente (60fps estables con ≥100 eventos/s simulados), filtros por dispositivo/zona/rango y tabla accesible alternativa a las gráficas.',
      },
      {
        id: 'proj-7-bigdata-iot-services-r7',
        category: 'Pruebas de Carga y Docs',
        label:
          'Script simulador que reproduce picos, pérdida de conexión y datos corruptos, más diagrama de arquitectura y métricas de throughput/latencia medidas en README.',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-7-bigdata-iot-services-b1',
        label:
          'Conectar un dispositivo físico real (ESP32/Arduino o Raspberry Pi) enviando lecturas reales por MQTT con TLS o WebSocket seguro.',
      },
      {
        id: 'proj-7-bigdata-iot-services-b2',
        label:
          'Implementar exportación segura de series históricas en CSV/JSON (mitigando CSV Formula Injection) con descarga por streaming.',
      },
      {
        id: 'proj-7-bigdata-iot-services-b3',
        label:
          'Agregar comandos bidireccionales de control (downlink) con confirmación de ejecución (ACK) y registro de auditoría.',
      },
    ],
  },
  {
    id: 'proj-8-capstone-ldsw',
    number: 8,
    phaseId: 'phase-6',
    ldswEquivalent: 'Proyecto VIII — 8vo Semestre (Titulación)',
    title: 'Sistema Web Integral en Producción (Full-Stack, Ciberseguridad, Testing, CI/CD y Gestión)',
    tagline:
      'Producto final de grado listo para usuarios reales: arquitectura completa, ciberseguridad auditada, suite de pruebas automatizadas, CI/CD y defensa ejecutiva.',
    description:
      'Culminación oficial de los 8 semestres de la LDSW UDGVirtual. Integra un problema de impacto real de principio a fin: descubrimiento y gestión profesional del proyecto, arquitectura full-stack (frontend React/TS + backend seguro + persistencia relacional y/o NoSQL), endurecimiento de ciberseguridad, testing automatizado (unitario, integración y E2E), optimización de Core Web Vitals y pipeline CI/CD con despliegue en producción verificado.',
    difficulty: 'Avanzado',
    estimatedHours: 80,
    allowedStack: [
      'Frontend: React 18/19 + TypeScript (strict: true) + Vite + Tailwind CSS',
      'Backend: Node.js + TypeScript con API REST/WebSocket documentada (OpenAPI)',
      'Datos: MySQL 8 / PostgreSQL y/o MongoDB según necesidades justificadas',
      'Testing: Vitest + React Testing Library + MSW + Playwright (E2E)',
      'Infraestructura: Docker, GitHub Actions (CI/CD), HTTPS, CDN y monitoreo',
      'Gestión: Roadmap, ADRs, tablero de sprints, informe técnico y demo ejecutiva',
    ],
    forbiddenShortcuts: [
      'Deshabilitar reglas de TypeScript, ESLint o pruebas en CI para forzar un deploy en verde',
      'Presentar únicamente capturas locales sin URL pública activa ni pipeline real de GitHub Actions',
      'Omitir auditoría de seguridad (OWASP, dependencias npm audit, secretos, cabeceras CSP/HSTS)',
      'Carecer de evidencia de gestión de proyecto, decisiones técnicas (ADRs) y defensa oral clara',
    ],
    rubric: [
      {
        id: 'proj-8-capstone-ldsw-r1',
        category: 'Solución Full-Stack en Producción',
        label:
          'Sistema completo desplegado en vivo con dominio/URL pública, autenticación y roles, CRUD crítico persistente, diseño responsivo WCAG AA y experiencia cuidada en todos los estados.',
      },
      {
        id: 'proj-8-capstone-ldsw-r2',
        category: 'Arquitectura y Calidad de Código',
        label:
          'Separación limpia de capas (UI, dominio, API, datos), contratos tipados end-to-end (cero any), registros ADR documentando las decisiones clave (SQL vs NoSQL, despliegue, estado).',
      },
      {
        id: 'proj-8-capstone-ldsw-r3',
        category: 'Ciberseguridad Aplicada',
        label:
          'Auditoría OWASP Top 10 verificada: prevención XSS/SQLi/CSRF/IDOR, rate limiting, sanitización, gestión de secretos fuera de Git, cabeceras CSP/HSTS y revisión limpia de vulnerabilidades críticas en dependencias.',
      },
      {
        id: 'proj-8-capstone-ldsw-r4',
        category: 'Testing Automatizado',
        label:
          'Suite reproducible con Vitest + React Testing Library (flujos de usuario y utilidades críticas), pruebas de integración de API y al menos 2 flujos E2E en Playwright ejecutados en CI.',
      },
      {
        id: 'proj-8-capstone-ldsw-r5',
        category: 'Performance y Core Web Vitals',
        label:
          'Code splitting de rutas y librerías pesadas, análisis de bundle documentado antes/después, LCP < 2.5s, CLS < 0.1 y Lighthouse ≥ 90 en las 4 categorías en build de producción.',
      },
      {
        id: 'proj-8-capstone-ldsw-r6',
        category: 'CI/CD y Observabilidad',
        label:
          'Workflow automatizado en GitHub Actions (lint, typecheck, test, build y deploy condicional), endpoint /health, logs estructurados y procedimiento de rollback documentado.',
      },
      {
        id: 'proj-8-capstone-ldsw-r7',
        category: 'Comunicación y Gestión Profesional',
        label:
          'Documentación ejecutiva completa: caso de negocio, estimación/retrospectiva de sprints, manual de despliegue/usuario, métricas reales de impacto y presentación de defensa técnica de 10 minutos.',
      },
      {
        id: 'proj-8-capstone-ldsw-r8',
        category: 'Accesibilidad e Inclusión',
        label:
          'Navegación íntegra por teclado, verificación automatizada con axe/Playwright sin violaciones críticas, soporte prefers-reduced-motion y contraste AA en tema claro/oscuro.',
      },
    ],
    bonusChallenges: [
      {
        id: 'proj-8-capstone-ldsw-b1',
        label:
          'Integrar monitoreo real de errores y métricas Web Vitals en producción (Sentry/OpenTelemetry o dashboard propio) con alertas automáticas.',
      },
      {
        id: 'proj-8-capstone-ldsw-b2',
        label:
          'Configurar presupuestos automáticos de rendimiento (size-limit o Lighthouse CI) que bloqueen pull requests con regresiones.',
      },
      {
        id: 'proj-8-capstone-ldsw-b3',
        label:
          'Publicar un post-mortem técnico o caso de estudio público del proyecto con métricas de usuarios reales, lecciones aprendidas y hoja de ruta v2.',
      },
    ],
  },
];
