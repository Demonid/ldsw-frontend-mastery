import { PROGRESS_SCHEMA_VERSION, getTodayKey } from '../hooks/useProgress';
import type {
  ActivityLog,
  ChallengeCategory,
  ChallengeProgress,
  ProgressState,
  ProjectProgress,
  TopicProgress,
} from '../types';
import { CHALLENGES } from './challenges';
import { CURRICULUM_PHASES } from './curriculum';
import { CAPSTONE_PROJECTS } from './projects';

const PHASE_1_NOTES: readonly string[] = [
  'Repasé arquitectura cliente-servidor, DNS, HTTP/HTTPS y Critical Rendering Path evitando forced reflows en DevTools.',
  'Validé formularios nativos con Constraint Validation API y navegación completa con teclado y atributos ARIA.',
  'Estructuré cascada con @layer, composición visual responsiva, Flexbox y CSS Grid con minmax(0, 1fr) sin overflow.',
  'Documenté flujos UX, heurísticas de Nielsen y prototipos interactivos de alta fidelidad con contraste WCAG AA.',
  'Optimicé imágenes (WebP/AVIF, srcset) y medios de audio/video con preload adecuado y dimensiones explícitas para evitar CLS.',
];

const PHASE_2_MASTERED_NOTES: readonly string[] = [
  'Reforcé fundamentos de programación: closures, scope léxico, estructuras de datos, prototipos y sintaxis ES6+.',
  'Sustituí listeners individuales por delegación de eventos en contenedores y persistí estado validado en localStorage.',
  'Consolidé Event Loop, microtasks/macrotasks, manejo de errores en async/await y cancelación con AbortController.',
];

const PHASE_2_STUDYING_NOTE =
  'Tipando componentes genéricos y discriminación de estados en React + TypeScript antes de pasar a optimización multidispositivo.';

const PHASE_3_MASTERED_NOTE =
  'Implementé APIs REST con validación de entrada, manejo centralizado de errores y separación por capas en Back End.';

const PHASE_3_DEV_ENV_NOTE =
  'Configurando contenedores Docker, variables de entorno y scripts reproducibles para desarrollo local y staging.';

const PHASE_3_CMS_NOTE =
  'Evaluando modelado de colecciones y webhooks en Headless CMS para integrar contenido estructurado al frontend.';

const PHASE_4_MYSQL_NOTE =
  'Diseñé esquemas normalizados (3FN), índices compuestos y revisé planes de ejecución con EXPLAIN en MySQL.';

const PHASE_4_MONGO_NOTE =
  'Comparando documentos embebidos vs referencias en MongoDB y construyendo pipelines de agregación con $match y $group.';

const PHASE_5_MOBILE_NOTE =
  'Avanzando en patrones offline-first, navegación móvil táctil y gestión de permisos y almacenamiento en PWA.';

const PHASE_6_SECURITY_NOTE =
  'Revisé mitigación de XSS, CSRF, CORS, validación estricta en servidor y buenas prácticas de manejo seguro de tokens.';

const PHASE_6_CLOUD_NOTE =
  'Modelando arquitectura base en la nube con despliegue automatizado, monitoreo y configuración segura de entornos.';

const SOLVED_CHALLENGE_NOTES: readonly string[] = [
  'Delegación resuelta con closest() y verificación de pertenencia al tbody para ignorar clics fuera de las acciones.',
  'Implementado debounce manual con cleanup del temporizador y abort() de peticiones previas para evitar race conditions.',
  'Layout fluido sin scroll horizontal agregando min-width: 0 en los tracks y contenido flexible de CSS Grid.',
  'Corregido el stale closure usando actualización funcional de estado y referencia sincronizada.',
  'Componente genérico tipado con <T> e inferencia estricta para evitar any y mantener autocompletado en onChange.',
  'Consulta MySQL optimizada sustituyendo subconsulta correlacionada por JOIN con índice compuesto.',
  'Pipeline de agregación en MongoDB estructurado con $match temprano, $group y $project limpio.',
  'Reconexión IoT implementada con backoff exponencial, jitter aleatorio y validación de payload antes de emitir.',
];

const IN_PROGRESS_CHALLENGE_NOTES: readonly {
  revealedHints: number;
  note: string;
}[] = [
  {
    revealedHints: 1,
    note: 'Refactorizando endpoint REST con consultas parametrizadas y DTO de salida para no filtrar campos sensibles.',
  },
  {
    revealedHints: 2,
    note: 'Cola offline-first avanzando; falta asegurar idempotencia usando claves únicas por operación al reconectar.',
  },
];

// Patrón de actividad para las últimas 16 semanas (días hacia atrás desde hoy).
// Días 0..7 forman una racha activa exacta de 8 días consecutivos; el día 8 queda vacío.
const RECENT_STREAK_COUNTS: readonly [daysAgo: number, count: number][] = [
  [0, 4],
  [1, 3],
  [2, 5],
  [3, 2],
  [4, 4],
  [5, 3],
  [6, 1],
  [7, 2],
];

const HISTORICAL_ACTIVITY: readonly [daysAgo: number, count: number][] = [
  [10, 2],
  [11, 4],
  [12, 3],
  [14, 1],
  [16, 3],
  [17, 5],
  [18, 2],
  [20, 2],
  [22, 4],
  [23, 3],
  [25, 1],
  [27, 2],
  [28, 3],
  [29, 4],
  [31, 2],
  [33, 5],
  [34, 3],
  [36, 1],
  [38, 2],
  [40, 4],
  [41, 2],
  [43, 3],
  [45, 2],
  [46, 5],
  [48, 1],
  [50, 3],
  [52, 2],
  [53, 4],
  [55, 2],
  [57, 3],
  [59, 1],
  [61, 4],
  [62, 2],
  [64, 3],
  [67, 2],
  [69, 4],
  [70, 5],
  [72, 1],
  [74, 3],
  [76, 2],
  [79, 4],
  [81, 2],
  [83, 3],
  [85, 1],
  [88, 2],
  [90, 4],
  [92, 3],
  [95, 2],
  [97, 5],
  [99, 1],
  [102, 3],
  [104, 2],
  [106, 4],
  [109, 2],
];

function createOffsetDate(referenceDate: Date, daysAgo: number): Date {
  return new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate() - daysAgo,
  );
}

function createOffsetIso(referenceDate: Date, daysAgo: number): string {
  const date = createOffsetDate(referenceDate, daysAgo);
  date.setHours(18, 30, 0, 0);
  return date.toISOString();
}

export function createDemoProgressState(
  referenceDate: Date = new Date(),
): ProgressState {
  const topics: Record<string, TopicProgress> = {};
  const challenges: Record<string, ChallengeProgress> = {};
  const projects: Record<string, ProjectProgress> = {};
  const activity: ActivityLog = {};

  // Fase 1 (Web & UI/UX): 100% dominada (5/5 temas)
  const phase1 = CURRICULUM_PHASES[0];
  if (phase1) {
    phase1.topics.forEach((topic, index) => {
      topics[topic.id] = {
        status: 'mastered',
        completedSubSkills: topic.subSkills.map((sub) => sub.id),
        notes: PHASE_1_NOTES[index] ?? `Tema dominado: ${topic.title}.`,
        updatedAt: createOffsetIso(referenceDate, 40 - index * 3),
      };
    });
  }

  // Fase 2 (Frontend): ~70% (3 dominados + 1 en estudio con 2/4 sub-habilidades + 1 pendiente)
  const phase2 = CURRICULUM_PHASES[1];
  if (phase2) {
    phase2.topics.forEach((topic, index) => {
      if (index < 3) {
        topics[topic.id] = {
          status: 'mastered',
          completedSubSkills: topic.subSkills.map((sub) => sub.id),
          notes:
            PHASE_2_MASTERED_NOTES[index] ?? `Tema dominado: ${topic.title}.`,
          updatedAt: createOffsetIso(referenceDate, 22 - index * 4),
        };
      } else if (index === 3) {
        topics[topic.id] = {
          status: 'studying',
          completedSubSkills: topic.subSkills.slice(0, 2).map((sub) => sub.id),
          notes: PHASE_2_STUDYING_NOTE,
          updatedAt: createOffsetIso(referenceDate, 1),
        };
      } else {
        topics[topic.id] = {
          status: 'pending',
          completedSubSkills: [],
          notes: '',
          updatedAt: createOffsetIso(referenceDate, 18),
        };
      }
    });
  }

  // Fase 3 (Backend & CMS): 50% (1 dominado + 1 en estudio 3/4 + 1 en estudio 1/4 + 1 pendiente)
  const phase3 = CURRICULUM_PHASES[2];
  if (phase3) {
    phase3.topics.forEach((topic, index) => {
      if (index === 0) {
        topics[topic.id] = {
          status: 'mastered',
          completedSubSkills: topic.subSkills.map((sub) => sub.id),
          notes: PHASE_3_MASTERED_NOTE,
          updatedAt: createOffsetIso(referenceDate, 16),
        };
      } else if (index === 1) {
        topics[topic.id] = {
          status: 'studying',
          completedSubSkills: topic.subSkills.slice(0, 3).map((sub) => sub.id),
          notes: PHASE_3_DEV_ENV_NOTE,
          updatedAt: createOffsetIso(referenceDate, 3),
        };
      } else if (index === 2) {
        topics[topic.id] = {
          status: 'studying',
          completedSubSkills: topic.subSkills.slice(0, 1).map((sub) => sub.id),
          notes: PHASE_3_CMS_NOTE,
          updatedAt: createOffsetIso(referenceDate, 2),
        };
      } else {
        topics[topic.id] = {
          status: 'pending',
          completedSubSkills: [],
          notes: '',
          updatedAt: createOffsetIso(referenceDate, 25),
        };
      }
    });
  }

  // Fase 4 (Datos & Big Data): ~42% (1 dominado + 1 en estudio 1/4 + 1 pendiente)
  const phase4 = CURRICULUM_PHASES[3];
  if (phase4) {
    phase4.topics.forEach((topic, index) => {
      if (index === 0) {
        topics[topic.id] = {
          status: 'mastered',
          completedSubSkills: topic.subSkills.map((sub) => sub.id),
          notes: PHASE_4_MYSQL_NOTE,
          updatedAt: createOffsetIso(referenceDate, 12),
        };
      } else if (index === 1) {
        topics[topic.id] = {
          status: 'studying',
          completedSubSkills: topic.subSkills.slice(0, 1).map((sub) => sub.id),
          notes: PHASE_4_MONGO_NOTE,
          updatedAt: createOffsetIso(referenceDate, 2),
        };
      } else {
        topics[topic.id] = {
          status: 'pending',
          completedSubSkills: [],
          notes: '',
          updatedAt: createOffsetIso(referenceDate, 28),
        };
      }
    });
  }

  // Fase 5 (Móvil & IoT): 25% (1 en estudio 3/4 + 2 pendientes)
  const phase5 = CURRICULUM_PHASES[4];
  if (phase5) {
    phase5.topics.forEach((topic, index) => {
      if (index === 0) {
        topics[topic.id] = {
          status: 'studying',
          completedSubSkills: topic.subSkills.slice(0, 3).map((sub) => sub.id),
          notes: PHASE_5_MOBILE_NOTE,
          updatedAt: createOffsetIso(referenceDate, 4),
        };
      } else {
        topics[topic.id] = {
          status: 'pending',
          completedSubSkills: [],
          notes: '',
          updatedAt: createOffsetIso(referenceDate, 30),
        };
      }
    });
  }

  // Fase 6 (Cloud & Sec.): ~38% (1 dominado + 1 en estudio 2/4 + 2 pendientes)
  const phase6 = CURRICULUM_PHASES[5];
  if (phase6) {
    phase6.topics.forEach((topic, index) => {
      if (index === 0) {
        topics[topic.id] = {
          status: 'mastered',
          completedSubSkills: topic.subSkills.map((sub) => sub.id),
          notes: PHASE_6_SECURITY_NOTE,
          updatedAt: createOffsetIso(referenceDate, 9),
        };
      } else if (index === 1) {
        topics[topic.id] = {
          status: 'studying',
          completedSubSkills: topic.subSkills.slice(0, 2).map((sub) => sub.id),
          notes: PHASE_6_CLOUD_NOTE,
          updatedAt: createOffsetIso(referenceDate, 1),
        };
      } else {
        topics[topic.id] = {
          status: 'pending',
          completedSubSkills: [],
          notes: '',
          updatedAt: createOffsetIso(referenceDate, 32),
        };
      }
    });
  }

  // Retos: 8 resueltos repartidos entre las 6 categorías + 2 en progreso con pistas (1 y 2)
  const categoriesOrder: readonly ChallengeCategory[] = [
    'vanilla-js',
    'css-layout',
    'debugging',
    'react-ts',
    'backend-db',
    'mobile-iot-cloud',
  ];

  const byCategory = new Map<ChallengeCategory, typeof CHALLENGES>();
  for (const category of categoriesOrder) {
    byCategory.set(
      category,
      CHALLENGES.filter((challenge) => challenge.category === category),
    );
  }

  const solvedChallenges = [
    ...(byCategory.get('vanilla-js')?.slice(0, 2) ?? []),
    ...(byCategory.get('css-layout')?.slice(0, 1) ?? []),
    ...(byCategory.get('debugging')?.slice(0, 1) ?? []),
    ...(byCategory.get('react-ts')?.slice(0, 1) ?? []),
    ...(byCategory.get('backend-db')?.slice(0, 2) ?? []),
    ...(byCategory.get('mobile-iot-cloud')?.slice(0, 1) ?? []),
  ];

  const solvedIds = new Set<string>();
  solvedChallenges.forEach((challenge, index) => {
    solvedIds.add(challenge.id);
    challenges[challenge.id] = {
      solved: true,
      revealedHints: index % 2 === 0 ? 0 : 1,
      checkedItems: challenge.checklist.map((item) => item.id),
      notes:
        SOLVED_CHALLENGE_NOTES[index] ??
        `Reto completado y verificado: ${challenge.title}.`,
      solvedAt: createOffsetIso(referenceDate, 20 - index * 2),
    };
  });

  const inProgressCandidates = CHALLENGES.filter(
    (challenge) => !solvedIds.has(challenge.id),
  );
  const inProgressChallenges = [
    inProgressCandidates.find((c) => c.category === 'backend-db'),
    inProgressCandidates.find((c) => c.category === 'mobile-iot-cloud'),
  ].filter((c): c is NonNullable<typeof c> => c !== undefined);

  inProgressChallenges.forEach((challenge, index) => {
    const config = IN_PROGRESS_CHALLENGE_NOTES[index];
    challenges[challenge.id] = {
      solved: false,
      revealedHints: config?.revealedHints ?? 1,
      checkedItems: challenge.checklist.slice(0, 1).map((item) => item.id),
      notes: config?.note ?? 'En progreso, probando casos borde.',
    };
  });

  // Proyectos: I y II completos (con URLs de ejemplo); III y IV parcialmente avanzados
  const project1 = CAPSTONE_PROJECTS[0];
  if (project1) {
    projects[project1.id] = {
      completedRubric: project1.rubric.map((item) => item.id),
      completedBonus: project1.bonusChallenges.slice(0, 2).map((b) => b.id),
      repoUrl: 'https://github.com/demonid/ldsw-p1-editorial',
      liveUrl: 'https://demonid.github.io/ldsw-p1-editorial/',
      notes:
        'Desplegado con HTML5 semántico, CSS Grid/Container Queries y accesibilidad WCAG AA verificada por teclado.',
      updatedAt: createOffsetIso(referenceDate, 34),
    };
  }

  const project2 = CAPSTONE_PROJECTS[1];
  if (project2) {
    projects[project2.id] = {
      completedRubric: project2.rubric.map((item) => item.id),
      completedBonus: project2.bonusChallenges.slice(0, 2).map((b) => b.id),
      repoUrl: 'https://github.com/demonid/ldsw-p2-ux-media',
      liveUrl: 'https://demonid.github.io/ldsw-p2-ux-media/',
      notes:
        'Prototipo UX/UI completo, identidad gráfica web optimizada y checklist de seguridad base aplicado.',
      updatedAt: createOffsetIso(referenceDate, 21),
    };
  }

  const project3 = CAPSTONE_PROJECTS[2];
  if (project3) {
    const completedCount = Math.max(
      1,
      Math.round(project3.rubric.length * 0.6),
    );
    projects[project3.id] = {
      completedRubric: project3.rubric
        .slice(0, completedCount)
        .map((item) => item.id),
      completedBonus: [],
      repoUrl: 'https://github.com/demonid/ldsw-p3-fullstack-mysql',
      liveUrl: '',
      notes:
        'Esquema MySQL, endpoints CRUD y optimización de imágenes listos; faltan pruebas de integración y documentación de API.',
      updatedAt: createOffsetIso(referenceDate, 3),
    };
  }

  const project4 = CAPSTONE_PROJECTS[3];
  if (project4) {
    const completedCount = Math.max(
      1,
      Math.round(project4.rubric.length * 0.45),
    );
    projects[project4.id] = {
      completedRubric: project4.rubric
        .slice(0, completedCount)
        .map((item) => item.id),
      completedBonus: [],
      repoUrl: 'https://github.com/demonid/ldsw-p4-frontend-spa',
      liveUrl: '',
      notes:
        'Arquitectura base React + TypeScript y estado de reproducción multimedia implementados; pendiente lazy loading y pruebas de accesibilidad.',
      updatedAt: createOffsetIso(referenceDate, 0),
    };
  }

  // Actividad real distribuida en las últimas 16 semanas con racha activa de 8 días
  for (const [daysAgo, count] of [...HISTORICAL_ACTIVITY, ...RECENT_STREAK_COUNTS]) {
    const key = getTodayKey(createOffsetDate(referenceDate, daysAgo));
    activity[key] = count;
  }

  return {
    version: PROGRESS_SCHEMA_VERSION,
    topics,
    challenges,
    projects,
    activity,
    updatedAt: referenceDate.toISOString(),
  };
}
