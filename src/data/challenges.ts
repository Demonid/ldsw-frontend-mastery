import type {
  Challenge,
  ChallengeCategory,
  ChallengeChecklistItem,
} from '../types/challenge';

export const CHALLENGE_CATEGORY_META: Record<
  ChallengeCategory,
  { label: string; shortLabel: string; description: string }
> = {
  'vanilla-js': {
    label: 'JavaScript Puro',
    shortLabel: 'Vanilla JS',
    description:
      'Domina el DOM, closures, asincronía y control de memoria sin depender de frameworks.',
  },
  'css-layout': {
    label: 'Maquetación y CSS Moderno',
    shortLabel: 'CSS Layout',
    description:
      'Resuelve problemas reales de Grid, Container Queries, overflow y posicionamiento sticky.',
  },
  debugging: {
    label: 'Depuración y Diagnóstico',
    shortLabel: 'Debugging',
    description:
      'Aísla bugs silenciosos de closures, Event Loop y mutabilidad antes de tocar una línea.',
  },
  'react-ts': {
    label: 'React y TypeScript Estricto',
    shortLabel: 'React + TS',
    description:
      'Diseña componentes genéricos, hooks concurrentes y estados seguros en tiempo de compilación.',
  },
  'backend-db': {
    label: 'Back End, SQL y NoSQL',
    shortLabel: 'Backend + DB',
    description:
      'Optimiza consultas en MySQL y MongoDB y blinda APIs REST contra inyección y fugas de datos.',
  },
  'mobile-iot-cloud': {
    label: 'Móvil, IoT y Big Data',
    shortLabel: 'IoT / Móvil',
    description:
      'Construye telemetría resiliente, sincronización offline-first y agregación de streams de eventos.',
  },
};

function createChecklist(challengeId: string): ChallengeChecklistItem[] {
  return [
    {
      id: `${challengeId}-c1`,
      label: 'Lo resolví sin copiar código',
    },
    {
      id: `${challengeId}-c2`,
      label: 'Entiendo por qué ocurría el error o mecanismo',
    },
    {
      id: `${challengeId}-c3`,
      label: 'Probé casos borde',
    },
  ];
}

export const CHALLENGES: Challenge[] = [
  // =========================================================================
  // VANILLA JS (3)
  // =========================================================================
  {
    id: 'ch-js-delegation-table',
    title: 'Delegación de eventos en tabla dinámica',
    category: 'vanilla-js',
    difficulty: 'Intermedio',
    estimatedMinutes: 35,
    objective:
      'Gestionar selección, edición y eliminación de filas creadas dinámicamente usando un único event listener en <tbody>.',
    prompt:
      'Tienes una tabla de inventario cuyas filas se agregan y regeneran dinámicamente tras búsquedas o filtros. Actualmente cada botón registra su propio listener al renderizar, lo cual rompe las filas nuevas y acumula listeners duplicados en memoria. Refactoriza `bindInventoryTable` para registrar un solo listener de `click` en `<tbody>`, identificar la acción mediante `data-action` y el identificador mediante `data-id` en `<tr>`, e invocar los callbacks correspondientes ignorando clics fuera de los botones o en nodos hijos internos (como iconos `<svg>` dentro del botón).',
    starterCode: `/**
 * @param {HTMLTableSectionElement} tbody
 * @param {{
 *   onSelect: (id: string) => void;
 *   onEdit: (id: string) => void;
 *   onDelete: (id: string, row: HTMLTableRowElement) => void;
 * }} handlers
 */
export function bindInventoryTable(tbody, handlers) {
  // Problema: solo enlaza filas que existen al inicio
  // y falla cuando el usuario presiona un <svg> dentro del <button>.
  const buttons = tbody.querySelectorAll('button');

  buttons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      const target = event.target;
      const action = target.dataset.action;
      const row = target.closest('tr');
      const id = row?.dataset.id;

      if (action === 'delete') {
        handlers.onDelete(id, row);
      }
      // Falta manejar 'edit' y selección de fila completa
    });
  });

  // Debe devolver una función cleanup() para remover el listener
  return () => {};
}`,
    language: 'javascript',
    hints: [
      'Cuando el usuario hace clic en un icono `<svg>` o `<path>` dentro de un `<button>`, `event.target` apunta al icono y no al botón que tiene `data-action`.',
      'Registra un único listener en `tbody`, usa `event.target.closest(\'[data-action]\')` y `event.target.closest(\'tr[data-id]\')`, y verifica con `tbody.contains(...)` antes de despachar la acción.',
    ],
    solutionExplanation:
      'La delegación de eventos aprovecha la fase de burbujeo (bubbling) del DOM: un solo listener en el ancestro estable (`tbody`) intercepta los clics de filas actuales y futuras con costo de memoria O(1). Usar `closest()` resuelve dos bugs frecuentes: clics sobre elementos internos del botón (iconos, `<span>`) y clics en celdas que no pertenecen a ninguna acción. Validar que el `<tr>` pertenezca al mismo `tbody` mediante `tbody.contains(row)` evita reaccionar a eventos mal propagados si hubiese tablas anidadas. Devolver la función de limpieza permite desmontar el módulo sin fugas de memoria y el mapa de acciones evita cadenas rígidas de `if/else`.',
    solutionCode: `/**
 * @param {HTMLTableSectionElement} tbody
 * @param {{
 *   onSelect: (id: string) => void;
 *   onEdit: (id: string) => void;
 *   onDelete: (id: string, row: HTMLTableRowElement) => void;
 * }} handlers
 */
export function bindInventoryTable(tbody, handlers) {
  /** @type {(event: MouseEvent) => void} */
  const handleClick = (event) => {
    const rawTarget = event.target;
    if (!(rawTarget instanceof Element)) return;

    const row = rawTarget.closest('tr[data-id]');
    if (!(row instanceof HTMLTableRowElement) || !tbody.contains(row)) {
      return;
    }

    const id = row.dataset.id;
    if (!id) return;

    const actionEl = rawTarget.closest('[data-action]');
    if (actionEl instanceof HTMLElement && row.contains(actionEl)) {
      if (actionEl instanceof HTMLButtonElement && actionEl.disabled) {
        return;
      }

      const action = actionEl.dataset.action;
      if (action === 'edit') {
        handlers.onEdit(id);
        return;
      }
      if (action === 'delete') {
        handlers.onDelete(id, row);
        return;
      }
      return;
    }

    // Clic sobre el cuerpo de la fila (fuera de botones de acción)
    handlers.onSelect(id);
  };

  tbody.addEventListener('click', handleClick);

  return () => {
    tbody.removeEventListener('click', handleClick);
  };
}`,
    edgeCases: [
      'El usuario hace clic sobre un `<svg>` o `<path>` anidado dentro del botón de eliminar: `event.target` no tiene `dataset.action` ni hereda de `HTMLElement` (es `SVGElement`), por lo que comprobar `instanceof Element` y usar `closest()` es imprescindible.',
      'Existen tablas anidadas dentro de una celda expandible: sin comprobar `tbody.contains(row)` y `row.contains(actionEl)`, un clic en la tabla hija podría disparar una acción sobre la fila padre.',
      'Un botón tiene el atributo `disabled` o se delega sobre un `<span data-action="unknown">`: no debe ejecutarse ningún handler ni caer al fallback de `onSelect`.',
    ],
    checklist: createChecklist('ch-js-delegation-table'),
  },

  {
    id: 'ch-js-debounce-abort',
    title: 'Buscador con debounce manual y AbortController',
    category: 'vanilla-js',
    difficulty: 'Intermedio',
    estimatedMinutes: 40,
    objective:
      'Evitar peticiones innecesarias al teclear y eliminar condiciones de carrera (race conditions) cancelando solicitudes obsoletas en vuelo.',
    prompt:
      'Implementa un controlador de búsqueda `createSearchController` con un `debounce` escrito a mano (sin Lodash) y cancelación real de red usando `AbortController`. Cuando el usuario escribe `"react"` rápido y luego borra a `"re"`, la respuesta lenta de `"react"` no debe sobrescribir jamás los resultados más recientes de `"re"`. Además, debes ignorar el error `AbortError` sin mostrarlo como fallo de red y exponer un método `destroy()` que cancele tanto el temporizador pendiente como la petición activa.',
    starterCode: `/**
 * @param {{
 *   endpoint: string;
 *   delayMs?: number;
 *   onLoading: (loading: boolean) => void;
 *   onResults: (items: unknown[], query: string) => void;
 *   onError: (error: Error) => void;
 * }} options
 */
export function createSearchController(options) {
  const { endpoint, delayMs = 250, onLoading, onResults, onError } = options;

  /** @param {string} query */
  async function search(query) {
    const trimmed = query.trim();
    if (!trimmed) {
      onResults([], '');
      return;
    }

    onLoading(true);
    try {
      const url = \`\${endpoint}?q=\${encodeURIComponent(trimmed)}\`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(\`HTTP \${response.status}\`);
      }
      const data = await response.json();
      // Bug: si una petición anterior responde tarde, sobrescribe a la actual.
      onResults(data, trimmed);
    } catch (err) {
      onError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      onLoading(false);
    }
  }

  return {
    /** @param {string} query */
    update(query) {
      // Falta debounce y cancelación de la petición en vuelo
      void search(query);
    },
    destroy() {
      // Falta limpiar timer y abortar fetch activo
    },
  };
}`,
    language: 'javascript',
    hints: [
      'Debounce y `AbortController` resuelven dos momentos distintos: el primero evita disparar peticiones mientras el usuario sigue tecleando; el segundo cancela una petición que ya salió a la red cuando llega una nueva consulta.',
      'Guarda `timerId` y `activeController` en el closure. Al ejecutar `update(query)`, limpia el timer previo y aborta `activeController` si existe; en `finally`, apaga `onLoading(false)` solo si `controller === activeController`.',
    ],
    solutionExplanation:
      'El problema clásico de los autocompletados es la inversión temporal: una petición anterior puede tardar 900ms mientras que la más reciente responde en 120ms. Con solo `debounce` se reduce el tráfico, pero las race conditions persisten si la red varía. Combinarlo con `AbortController` garantiza que al iniciar una nueva búsqueda se cancele la señal de la anterior. Además, comparar `activeController === controller` antes de actualizar resultados, errores o estado de carga actúa como segunda barrera (por ejemplo, si el backend o un mock ignora la señal o la promesa resuelve en el mismo tick que el abort). Limpiar `activeController` y `timerId` en `destroy()` evita actualizaciones sobre componentes desmontados.',
    solutionCode: `/**
 * @param {{
 *   endpoint: string;
 *   delayMs?: number;
 *   onLoading: (loading: boolean) => void;
 *   onResults: (items: unknown[], query: string) => void;
 *   onError: (error: Error) => void;
 * }} options
 */
export function createSearchController(options) {
  const { endpoint, delayMs = 250, onLoading, onResults, onError } = options;

  /** @type {ReturnType<typeof setTimeout> | null} */
  let timerId = null;
  /** @type {AbortController | null} */
  let activeController = null;

  function cancelPending() {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    if (activeController !== null) {
      activeController.abort();
      activeController = null;
    }
  }

  /** @param {string} trimmed */
  async function executeSearch(trimmed) {
    const controller = new AbortController();
    activeController = controller;
    onLoading(true);

    try {
      const url = \`\${endpoint}?q=\${encodeURIComponent(trimmed)}\`;
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        throw new Error(\`HTTP \${response.status}\`);
      }

      const data = await response.json();
      if (activeController !== controller) return;
      onResults(Array.isArray(data) ? data : [], trimmed);
    } catch (err) {
      if (controller.signal.aborted) return;
      if (err instanceof DOMException && err.name === 'AbortError') return;
      if (activeController !== controller) return;
      onError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      if (activeController === controller) {
        activeController = null;
        onLoading(false);
      }
    }
  }

  return {
    /** @param {string} query */
    update(query) {
      cancelPending();
      const trimmed = query.trim();

      if (!trimmed) {
        onLoading(false);
        onResults([], '');
        return;
      }

      timerId = setTimeout(() => {
        timerId = null;
        void executeSearch(trimmed);
      }, delayMs);
    },
    destroy() {
      cancelPending();
      onLoading(false);
    },
  };
}`,
    edgeCases: [
      'El usuario borra todo el texto (`"   "`): debe cancelarse cualquier temporizador o `fetch` activo de inmediato, apagar el indicador de carga y limpiar los resultados sin esperar `delayMs`.',
      'Una petición anterior falla justo después de ser abortada con `AbortError`: no debe invocarse `onError` ni mostrar un banner rojo al usuario.',
      'El controlador es destruido (`destroy()`) mientras una petición sigue en vuelo y además hay un `debounce` pendiente: ambos deben cancelarse para evitar callbacks después del desmontaje.',
    ],
    checklist: createChecklist('ch-js-debounce-abort'),
  },

  {
    id: 'ch-js-closure-cache',
    title: 'memoizeWithTTL con Closures y Map',
    category: 'vanilla-js',
    difficulty: 'Avanzado',
    estimatedMinutes: 45,
    objective:
      'Construir una función de orden superior con caché encapsulada, expiración por TTL, serialización estable de claves y límite de entradas.',
    prompt:
      'Implementa `memoizeWithTTL(fn, options)` que almacene en caché los resultados de `fn` dentro de un `Map` privado protegido por closure. La caché debe: (1) aceptar un `ttlMs` configurable para invalidar entradas vencidas al leer, (2) serializar argumentos complejos (incluyendo objetos con propiedades en distinto orden) mediante una clave determinista o un `keyFn` opcional, (3) soportar un límite `maxEntries` aplicando expulsión de la entrada más antigua (FIFO/LRU simple aprovechando el orden de inserción de `Map`), y (4) exponer `cache.clear()` y `cache.size()` en la función devuelta.',
    starterCode: `/**
 * @template {(...args: readonly unknown[]) => unknown} Fn
 * @param {Fn} fn
 * @param {{
 *   ttlMs: number;
 *   maxEntries?: number;
 *   keyFn?: (...args: Parameters<Fn>) => string;
 * }} options
 */
export function memoizeWithTTL(fn, options) {
  const { ttlMs, maxEntries = 100 } = options;
  const store = new Map();

  /** @param {Parameters<Fn>} args */
  function memoized(...args) {
    // Problema 1: JSON.stringify falla con BigInt, referencias circulares
    // y genera claves distintas para { a: 1, b: 2 } vs { b: 2, a: 1 }.
    // Problema 2: Nunca valida expiración TTL ni límite maxEntries.
    const key = JSON.stringify(args);
    if (store.has(key)) {
      return store.get(key);
    }

    const value = fn(...args);
    store.set(key, value);
    return value;
  }

  // Falta adjuntar clear() y size(), y evitar que maxEntries se ignore.
  void ttlMs;
  void maxEntries;

  return memoized;
}`,
    language: 'javascript',
    hints: [
      'Un `Map` preserva estrictamente el orden de inserción: al volver a insertar una clave tras un hit válido (delete + set), `store.keys().next().value` siempre será la entrada menos usada recientemente (LRU).',
      'Para serializar argumentos de forma estable, ordena las claves de los objetos planos recursivamente y maneja `undefined` (que `JSON.stringify` convierte en `null` dentro de arrays) y referencias circulares con un `WeakSet`.',
    ],
    solutionExplanation:
      'Una caché ingenua con `JSON.stringify(args)` introduce tres bugs sutiles en producción: `{ a: 1, b: 2 }` y `{ b: 2, a: 1 }` pierden hits de caché, `[undefined]` y `[null]` colisionan en la misma clave `"[null]"`, y sin TTL ni tope de entradas el closure retiene memoria indefinidamente (memory leak). Al encapsular el `Map` en el closure y guardar `{ value, expiresAt }`, cada lectura valida expiración con `Date.now()` (o un reloj inyectable para tests deterministas). Además, distinguir explícitamente valores `undefined` almacenados (verificando `entry !== undefined` antes de leer `entry.value`) permite cachear funciones que retornan `undefined`, `null` o `false` sin recalcularlas.',
    solutionCode: `function stableSerialize(value, seen = new WeakSet()) {
  if (value === null) return 'null';
  const type = typeof value;

  if (type === 'undefined') return 'undefined';
  if (type === 'number') {
    if (Number.isNaN(value)) return 'number:NaN';
    if (Object.is(value, -0)) return 'number:-0';
    return \`number:\${value}\`;
  }
  if (type === 'bigint') return \`bigint:\${String(value)}\`;
  if (type === 'string') return \`string:\${JSON.stringify(value)}\`;
  if (type === 'boolean') return \`boolean:\${value}\`;
  if (type === 'symbol') return \`symbol:\${String(value)}\`;
  if (type === 'function') {
    throw new TypeError('No se pueden serializar funciones como clave de caché');
  }

  if (seen.has(value)) {
    throw new TypeError('No se admiten referencias circulares en la clave');
  }
  seen.add(value);

  try {
    if (value instanceof Date) return \`date:\${value.toISOString()}\`;
    if (value instanceof RegExp) return \`regexp:\${value.toString()}\`;

    if (Array.isArray(value)) {
      return \`[\${value.map((item) => stableSerialize(item, seen)).join(',')}]\`;
    }

    const entries = Object.keys(value)
      .sort()
      .map((k) => \`\${JSON.stringify(k)}:\${stableSerialize(value[k], seen)}\`);
    return \`{\${entries.join(',')}}\`;
  } finally {
    seen.delete(value);
  }
}

/**
 * @template {(...args: readonly unknown[]) => unknown} Fn
 * @param {Fn} fn
 * @param {{
 *   ttlMs: number;
 *   maxEntries?: number;
 *   keyFn?: (...args: Parameters<Fn>) => string;
 *   now?: () => number;
 * }} options
 */
export function memoizeWithTTL(fn, options) {
  const {
    ttlMs,
    maxEntries = 100,
    keyFn = (...args) => stableSerialize(args),
    now = () => Date.now(),
  } = options;

  /** @type {Map<string, { value: ReturnType<Fn>; expiresAt: number }>} */
  const store = new Map();

  const pruneExpired = (timestamp) => {
    for (const [key, entry] of store.entries()) {
      if (entry.expiresAt <= timestamp) {
        store.delete(key);
      }
    }
  };

  /** @param {Parameters<Fn>} args */
  const memoized = (...args) => {
    const key = keyFn(...args);
    const timestamp = now();
    const existing = store.get(key);

    if (existing !== undefined) {
      if (existing.expiresAt > timestamp) {
        // Promover como entrada más reciente (LRU)
        store.delete(key);
        store.set(key, existing);
        return existing.value;
      }
      store.delete(key);
    }

    const value = /** @type {ReturnType<Fn>} */ (fn(...args));

    if (ttlMs > 0 && maxEntries > 0) {
      if (store.size >= maxEntries) {
        pruneExpired(timestamp);
      }
      while (store.size >= maxEntries) {
        const oldestKey = store.keys().next().value;
        if (oldestKey === undefined) break;
        store.delete(oldestKey);
      }
      store.set(key, { value, expiresAt: timestamp + ttlMs });
    }

    return value;
  };

  memoized.clear = () => {
    store.clear();
  };

  memoized.size = () => {
    pruneExpired(now());
    return store.size;
  };

  return memoized;
}`,
    edgeCases: [
      'La función original retorna `undefined`, `null`, `0` o `false`: si compruebas `if (cached)` en lugar de `if (existing !== undefined)`, siempre tratarás el valor falsy como cache miss.',
      'Dos llamadas pasan `{ a: 1, b: 2 }` y `{ b: 2, a: 1 }`, o una pasa `[undefined]` y otra `[null]`: la serialización estándar `JSON.stringify` falla en ambos casos.',
      'Un mismo objeto se pasa dentro de un array dos veces `[sharedObj, sharedObj]` (referencia compartida, no circular): si no haces `seen.delete(obj)` en el `finally`, se lanzará un falso error de referencia circular.',
    ],
    checklist: createChecklist('ch-js-closure-cache'),
  },

  // =========================================================================
  // CSS LAYOUT (3)
  // =========================================================================
  {
    id: 'ch-css-holy-grail-grid',
    title: 'Dashboard con CSS Grid y minmax(0, 1fr) sin overflow',
    category: 'css-layout',
    difficulty: 'Básico',
    estimatedMinutes: 25,
    objective:
      'Construir un layout tipo dashboard (header, sidebar, main con tablas/código ancho y footer) que nunca genere scroll horizontal no deseado en el viewport.',
    prompt:
      'El siguiente layout de dashboard usa `grid-template-columns: 240px 1fr`. Todo se ve bien hasta que el área `<main>` contiene una tabla ancha o un bloque `<pre><code>` con una línea larga: la columna principal se expande más allá del 100% del viewport y empuja al contenido fuera de la pantalla generando scroll horizontal global. Corrige la definición del Grid y el colapso en móvil para que el scroll horizontal viva únicamente dentro del contenedor de la tabla o del código.',
    starterCode: `.app-shell {
  display: grid;
  grid-template-columns: 240px 1fr;
  grid-template-rows: 60px 1fr auto;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  min-height: 100vh;
}

.app-header  { grid-area: header; }
.app-sidebar { grid-area: sidebar; }
.app-main    { grid-area: main; padding: 1.5rem; }
.app-footer  { grid-area: footer; }

/* Dentro de .app-main hay un <div class="table-scroll"> con una tabla muy ancha */
.table-scroll {
  overflow-x: auto;
}`,
    language: 'css',
    hints: [
      'En CSS Grid, `1fr` no significa "el espacio restante exacto", sino `minmax(auto, 1fr)`. Ese `auto` deja crecer la pista hasta el `min-content` de sus hijos más anchos.',
      'Reemplaza `1fr` por `minmax(0, 1fr)` tanto en la columna principal como en la fila de contenido si usas scroll interno, y añade `min-width: 0` en `.app-main` para proteger también contenedores flex anidados.',
    ],
    solutionExplanation:
      'Uno de los comportamientos menos intuitivos de CSS Grid es que la unidad `fr` equivale implícitamente a `minmax(auto, 1fr)`. Cuando un hijo contiene un bloque `white-space: pre` o una tabla con múltiples columnas, el tamaño mínimo intrínseco (`min-content`) fuerza a toda la pista del Grid a ensancharse más allá del viewport, anulando cualquier `overflow-x: auto` interno porque el padre nunca se restringe. Al declarar explícitamente `minmax(0, 1fr)` y `min-width: 0` en el grid item `.app-main`, la pista acepta encogerse hasta el ancho disponible y el scroll horizontal queda contenido exclusivamente en `.table-scroll` y bloques `<pre>`. Usar `min-height: 100dvh` además evita saltos por la barra de direcciones en navegadores móviles.',
    solutionCode: `.app-shell {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr) auto;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  min-height: 100vh;
  min-height: 100dvh;
}

.app-header {
  grid-area: header;
  min-width: 0;
}

.app-sidebar {
  grid-area: sidebar;
  min-width: 0;
}

.app-main {
  grid-area: main;
  min-width: 0;
  min-height: 0;
  padding: 1.5rem;
}

.app-footer {
  grid-area: footer;
  min-width: 0;
}

.table-scroll,
.app-main pre {
  max-width: 100%;
  overflow-x: auto;
}

@media (max-width: 768px) {
  .app-shell {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto minmax(0, 1fr) auto;
    grid-template-areas:
      "header"
      "sidebar"
      "main"
      "footer";
  }
}`,
    edgeCases: [
      'Un enlace o hash largo sin espacios (`https://ejemplo.com/token_super_largo_...`) dentro de un `<p>` en `<main>`: incluso con `minmax(0, 1fr)`, conviene combinar con `overflow-wrap: anywhere` en bloques de texto libre para que no desborde su tarjeta.',
      'El área `<main>` contiene además un contenedor `display: flex` con hijos anchos: sin `min-width: 0` en el hijo flex intermedio, vuelve a propagarse el `min-content` hacia dentro.',
      'Viewport móvil con barra de direcciones dinámica: usar `min-height: 100vh` como fallback seguido de `min-height: 100dvh` evita que el footer quede oculto bajo el chrome del navegador.',
    ],
    checklist: createChecklist('ch-css-holy-grail-grid'),
  },

  {
    id: 'ch-css-container-card',
    title: 'Tarjeta adaptable con Container Queries (@container)',
    category: 'css-layout',
    difficulty: 'Intermedio',
    estimatedMinutes: 30,
    objective:
      'Hacer que un mismo componente de tarjeta cambie de disposición vertical a horizontal según el ancho de su contenedor real, no del viewport.',
    prompt:
      'Una tarjeta de curso (`.course-card`) se renderiza en dos lugares al mismo tiempo en escritorio: en un sidebar estrecho de `280px` y en una sección destacada de `760px`. Usando `@media (min-width: 640px)`, ambas tarjetas se ven en horizontal y la del sidebar queda aplastada e ilegible. Refactoriza los estilos usando Container Queries (`@container`) con un contenedor nombrado para que cada instancia decida su propio layout según el espacio que realmente ocupa.',
    starterCode: `/* La tarjeta usa @media, ignorando el ancho real del slot donde vive */
.course-card {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 0.75rem;
  overflow: hidden;
  background: #0a0a0c;
}

.course-card__media {
  aspect-ratio: 16 / 9;
  object-fit: cover;
  width: 100%;
}

.course-card__body {
  padding: 1rem;
}

@media (min-width: 640px) {
  .course-card {
    grid-template-columns: 240px 1fr;
    align-items: center;
  }
}`,
    language: 'css',
    hints: [
      'Una Container Query nunca puede consultar al mismo elemento al que le aplicas las reglas: debes declarar `container-type: inline-size` en un wrapper padre (por ejemplo `.course-slot`).',
      'Usa `container: course-card / inline-size;` en el contenedor padre y luego `@container course-card (min-width: 480px)` para transformar `.course-card`, junto con unidades `cqi` si deseas espaciado proporcional.',
    ],
    solutionExplanation:
      'Las Media Queries acoplan un componente al tamaño total de la ventana, lo que rompe la reusabilidad en sistemas de diseño donde un mismo componente vive dentro de sidebars, modales, columnas de Grid o hero banners. Al declarar `container-type: inline-size` en el wrapper `.course-slot`, el navegador activa containment de tamaño en el eje en línea (evitando bucles infinitos de layout porque el alto sigue dependiendo del contenido). Así, cada tarjeta responde únicamente al espacio horizontal disponible en su padre directo. Nombrar el contenedor (`course-card`) también previene colisiones si dentro del árbol existe otro `@container` anidado.',
    solutionCode: `.course-slot {
  container-type: inline-size;
  container-name: course-card;
  min-width: 0;
}

.course-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 0.75rem;
  overflow: hidden;
  background: #0a0a0c;
}

.course-card__media {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.course-card__body {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: clamp(0.875rem, 3cqi, 1.5rem);
  min-width: 0;
}

.course-card__title {
  font-size: clamp(1rem, 3.2cqi, 1.35rem);
  line-height: 1.3;
  text-wrap: balance;
}

@container course-card (min-width: 480px) {
  .course-card {
    grid-template-columns: minmax(180px, 38%) minmax(0, 1fr);
    align-items: stretch;
  }

  .course-card__media {
    height: 100%;
    aspect-ratio: auto;
  }
}`,
    edgeCases: [
      'Intentar poner `container-type: inline-size` y `@container` en el mismo selector `.course-card`: la regla no aplica porque un contenedor no puede consultarse a sí mismo.',
      'Usar `container-type: size` (en vez de `inline-size`) sin definir una altura explícita: la tarjeta colapsa verticalmente a `0px` de alto.',
      'Renderizar `.course-card` dentro de un item Grid que no tiene `min-width: 0`: el wrapper padre puede impedir que el contenedor reduzca su tamaño y la consulta nunca cambia al modo compacto.',
    ],
    checklist: createChecklist('ch-css-container-card'),
  },

  {
    id: 'ch-css-sticky-overflow',
    title: 'Reparar position: sticky roto por overflow: hidden',
    category: 'css-layout',
    difficulty: 'Intermedio',
    estimatedMinutes: 25,
    objective:
      'Conservar el recorte visual de esquinas redondeadas o brillos decorativos sin romper el comportamiento de `position: sticky` en encabezados o paneles laterales.',
    prompt:
      'En una vista de documentación tienes un `<aside class="toc">` con `position: sticky; top: 1.5rem;`. Sin embargo, al hacer scroll el índice jamás se queda fijo. El contenedor `.page-frame` tiene `overflow: hidden` únicamente para recortar un glow decorativo que sobresale de los bordes redondeados. Corrige el problema preservando el recorte visual y asegurando que el `sticky` funcione también cuando `.doc-layout` es un Grid.',
    starterCode: `.page-frame {
  max-width: 1120px;
  margin: 0 auto;
  border-radius: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  /* Añadido solo para recortar el gradiente decorativo de fondo */
  overflow: hidden;
  position: relative;
}

.doc-layout {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 2rem;
  padding: 2rem;
}

.toc {
  /* Nunca se pega al hacer scroll */
  position: sticky;
  top: 1.5rem;
}

.doc-content {
  min-height: 220vh;
}`,
    language: 'css',
    hints: [
      'Cualquier ancestro con `overflow` distinto de `visible` (incluyendo `hidden`, `auto` o `scroll`) se convierte en el scroll container de referencia para `position: sticky`.',
      'Existen dos causas simultáneas aquí: el recorte en `.page-frame` y el estiramiento por defecto (`align-items: stretch`) de `.toc` dentro de CSS Grid.',
    ],
    solutionExplanation:
      'Según la especificación de CSS Positioning, un elemento `sticky` se fija respecto a su ancestro de desplazamiento (scroll container) más cercano. Establecer `overflow: hidden` en `.page-frame` crea implícitamente un scroll container aunque no exista scrollbar visible (técnicamente es desplazable por programa con `scrollTop`), atrapando al `<aside>` dentro de un contenedor que nunca scrollea. `overflow: clip` resuelve el dilema de raíz: recorta el contenido y los glows exactamente en el border-radius (o usando `overflow-clip-margin`), pero **no** crea un scroll container ni un contexto de formato de desplazamiento. El segundo bug oculto está en `.doc-layout`: en CSS Grid los hijos tienen `align-items: stretch` por defecto, así que `.toc` mide lo mismo que `.doc-content` y no tiene margen para desplazarse; añadir `align-self: start` (y `max-height` con scroll interno si la TOC es muy alta) completa la solución.',
    solutionCode: `.page-frame {
  max-width: 1120px;
  margin: 0 auto;
  border-radius: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.08);
  /* Recorta visualmente glows y esquinas SIN crear un scroll container */
  overflow: clip;
  position: relative;
}

.doc-layout {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  gap: 2rem;
  padding: 2rem;
  align-items: start;
}

.toc {
  position: sticky;
  top: 1.5rem;
  align-self: start;
  /* Si el índice es más alto que la pantalla, permite su propio scroll */
  max-height: calc(100vh - 3rem);
  max-height: calc(100dvh - 3rem);
  overflow-y: auto;
}

.doc-content {
  min-width: 0;
  min-height: 220vh;
}

@supports not (overflow: clip) {
  .page-frame {
    overflow: visible;
  }

  .page-frame__glow-layer {
    position: absolute;
    inset: 0;
    border-radius: inherit;
    overflow: hidden;
    pointer-events: none;
  }
}`,
    edgeCases: [
      'Un ancestro lejano (`body` o `<main>`) tiene `overflow-x: hidden` para "arreglar" un desbordamiento horizontal: en CSS eso convierte el otro eje en `auto` y vuelve a romper todos los `sticky` de la página.',
      'El elemento `sticky` es hijo directo de un Grid/Flex y no tiene `align-self: start`: aunque quites `overflow: hidden`, el elemento se estira al 100% de la altura de la fila y no tiene espacio para moverse.',
      'La tabla de contenidos `.toc` es más alta que la ventana en un portátil de `720px`: sin `max-height: calc(100dvh - 3rem); overflow-y: auto;`, los últimos enlaces quedan inaccesibles.',
    ],
    checklist: createChecklist('ch-css-sticky-overflow'),
  },

  // =========================================================================
  // DEBUGGING (3)
  // =========================================================================
  {
    id: 'ch-dbg-stale-closure',
    title: 'Stale Closure en temporizador con setInterval y useEffect',
    category: 'debugging',
    difficulty: 'Intermedio',
    estimatedMinutes: 30,
    objective:
      'Diagnosticar y corregir un temporizador que se congela en `1` y deja de reflejar actualizaciones de props o estado debido a un closure obsoleto.',
    prompt:
      'El componente `PomodoroTicker` debería incrementar `seconds` cada segundo mientras `isRunning` sea `true`, y ejecutar `onTick(nextSeconds)` cada vez que cambia. En la práctica, el contador pasa de `0` a `1` y se queda congelado ahí para siempre; además, si el componente padre pasa una nueva función `onTick`, el intervalo sigue llamando a la versión vieja. Identifica exactamente por qué ocurre sin destruir y recrear el intervalo en cada tick (no pongas `seconds` a ciegas si eso reinicia el ritmo del reloj).',
    starterCode: `import { useEffect, useState } from 'react';

interface PomodoroTickerProps {
  isRunning: boolean;
  onTick: (seconds: number) => void;
}

export function PomodoroTicker({ isRunning, onTick }: PomodoroTickerProps) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!isRunning) return;

    const id = window.setInterval(() => {
      // Bug 1: \`seconds\` quedó capturado con valor 0 para siempre
      const next = seconds + 1;
      setSeconds(next);
      // Bug 2: \`onTick\` podría ser una referencia obsoleta
      onTick(next);
    }, 1000);

    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  return (
    <div className="font-mono text-2xl tabular-nums">
      {seconds}s
    </div>
  );
}`,
    language: 'tsx',
    hints: [
      'Cada render de React crea un nuevo scope léxico. Como el `useEffect` solo depende de `[isRunning]`, la callback de `setInterval` cerró sobre las variables del primer render (`seconds === 0` y la primera `onTick`).',
      'Usa la forma funcional de actualización `setSeconds((prev) => ...)` para no depender de `seconds` en el efecto, y sincroniza la callback externa `onTick` mediante un `useRef` (o efecto separado) para evitar reiniciar el intervalo cada vez que el padre re-renderiza.',
    ],
    solutionExplanation:
      'En React, silenciar `react-hooks/exhaustive-deps` casi siempre oculta un *Stale Closure*. Cuando `useEffect` arranca `setInterval`, captura `seconds` con valor `0`. Un segundo después ejecuta `0 + 1 = 1`; dos segundos después vuelve a ejecutar `0 + 1 = 1`. Además, disparar efectos secundarios (`onTick`) dentro de la función updater de `setSeconds((prev) => ...)` es una mala práctica porque en `<StrictMode>` React invoca las updaters dos veces para detectar impurezas, causando llamadas duplicadas a `onTick`. La solución limpia separa ambas responsabilidades: el intervalo solo usa `setSeconds((prev) => prev + 1)` para avanzar el estado puro, y un segundo `useEffect` reacciona a `[seconds]` invocando la referencia más fresca `onTickRef.current(seconds)`. Así el intervalo mantiene un ritmo estable, no sufre closures obsoletos y es seguro bajo Strict Mode.',
    solutionCode: `import { useEffect, useRef, useState } from 'react';

interface PomodoroTickerProps {
  isRunning: boolean;
  onTick: (seconds: number) => void;
}

export function PomodoroTicker({ isRunning, onTick }: PomodoroTickerProps) {
  const [seconds, setSeconds] = useState(0);
  const onTickRef = useRef(onTick);

  useEffect(() => {
    onTickRef.current = onTick;
  }, [onTick]);

  useEffect(() => {
    if (!isRunning) return;

    const id = window.setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(id);
  }, [isRunning]);

  useEffect(() => {
    if (seconds > 0) {
      onTickRef.current(seconds);
    }
  }, [seconds]);

  return (
    <div className="font-mono text-2xl tabular-nums">
      {seconds}s
    </div>
  );
}`,
    edgeCases: [
      'Invocar `onTick(next)` dentro de `setSeconds((prev) => { const next = prev + 1; onTick(next); return next; })`: en desarrollo con `<StrictMode>`, la updater se ejecuta dos veces por tick y dispara efectos duplicados.',
      'Agregar `onTick` (una función inline creada en cada render del padre) al array de dependencias del `setInterval`: cada vez que el padre re-renderiza, el intervalo se destruye y reinicia desde 0ms, atrasando el reloj.',
      'El usuario pausa el reloj (`isRunning` pasa a `false`) y luego lo reanuda: el cleanup `clearInterval` debe ejecutarse en la transición para evitar dos intervalos corriendo simultáneamente.',
    ],
    checklist: createChecklist('ch-dbg-stale-closure'),
  },

  {
    id: 'ch-dbg-event-loop-order',
    title: 'Carrera entre Microtasks, Promises y setTimeout',
    category: 'debugging',
    difficulty: 'Avanzado',
    estimatedMinutes: 35,
    objective:
      'Predecir con exactitud el orden de ejecución del Event Loop y corregir un bug real donde una bandera `isReady` se evalúa antes de que resuelvan las microtasks.',
    prompt:
      'Un módulo de inicialización lanza una tarea de red simulada con `Promise.resolve()`, programa un callback de verificación con `setTimeout(..., 0)` y espera que el log de auditoría se ejecute **después** de que `status` valga `"ready"`. Sin embargo, un refactor introdujo una `Promise` encadenada y un `queueMicrotask`. Primero, predice el orden exacto de los `console.log` del código inicial. Después, refactoriza `initApp()` para que garantice orden determinista usando `async/await` y elimine la dependencia accidental de los tiempos de cola del Event Loop.',
    starterCode: `export function initApp() {
  const trace = [];
  let status = 'booting';

  trace.push('1-sync-start');

  setTimeout(() => {
    trace.push(\`2-timeout:\${status}\`);
  }, 0);

  Promise.resolve()
    .then(() => {
      trace.push('3-promise-1');
      return 'config-loaded';
    })
    .then((step) => {
      status = 'ready';
      trace.push(\`4-promise-2:\${step}\`);
    });

  queueMicrotask(() => {
    trace.push(\`5-microtask:\${status}\`);
  });

  trace.push('6-sync-end');
  return trace;
}

// Pregunta 1: ¿Cuál es el contenido final exacto de \`trace\`?
// Pregunta 2: ¿Por qué \`5-microtask\` ve \`status === 'booting'\`
// mientras \`2-timeout\` sí ve \`status === 'ready'\`?`,
    language: 'javascript',
    hints: [
      'Al terminar el Call Stack síncrono, el Event Loop vacía por completo la cola de microtasks (FIFO) antes de tomar una sola macrotask (`setTimeout`).',
      'Tanto el primer `.then()` como `queueMicrotask()` se encolan de forma síncrona durante `initApp()`. El segundo `.then()` recién se encola cuando el primero resuelve, quedando **detrás** de `queueMicrotask`.',
    ],
    solutionExplanation:
      'El orden exacto de `trace` en el código inicial es: `["1-sync-start", "6-sync-end", "3-promise-1", "5-microtask:booting", "4-promise-2:config-loaded", "2-timeout:ready"]`. El error arquitectónico ocurre porque el autor asumió que `queueMicrotask` correría después de toda la cadena de promesas. En realidad, solo la primera `.then()` estaba encolada al momento de registrar `queueMicrotask`; la segunda `.then()` no existe en la cola hasta que la primera termina. Así, `5-microtask` observa `status === "booting"`. Depender de `setTimeout(..., 0)` o de saltos de cola para sincronizar estados es frágil y se rompe en cuanto alguien añade un `.then()` extra. La solución profesional modela las dependencias explícitamente con `async/await` y promesas encadenadas para que cada paso espere el contrato real de finalización del anterior.',
    solutionCode: `/**
 * @returns {Promise<{ status: 'ready'; trace: string[] }>}
 */
export async function initApp() {
  /** @type {string[]} */
  const trace = [];
  /** @type {'booting' | 'ready'} */
  let status = 'booting';

  trace.push('1-sync-start');

  // Dependencia explícita: el paso de configuración termina antes de cambiar el estado
  const step = await Promise.resolve().then(() => {
    trace.push('2-config-loaded');
    return 'config-loaded';
  });

  status = 'ready';
  trace.push(\`3-state-ready:\${step}\`);

  // Las tareas posteriores esperan explícitamente a que status === 'ready'
  trace.push(\`4-audit:\${status}\`);

  return { status, trace };
}

/*
 * Orden exacto del código con bug:
 * 1. "1-sync-start"              (síncrono)
 * 2. "6-sync-end"                (síncrono)
 * 3. "3-promise-1"               (microtask 1)
 * 4. "5-microtask:booting"       (microtask 2 — encolada antes del 2do .then)
 * 5. "4-promise-2:config-loaded" (microtask 3 — encolada al resolver microtask 1)
 * 6. "2-timeout:ready"           (macrotask — corre al vaciar TODAS las microtasks)
 */`,
    edgeCases: [
      'Microtask starvation: si una función recursiva agenda `queueMicrotask` indefinidamente, el Event Loop jamás alcanza el siguiente `setTimeout` ni repinta la pantalla (freeze total de UI).',
      'Llamar a `initApp()` esperando `trace` de forma síncrona cuando ahora es `async`: el caller recibe una `Promise<InitResult>` y debe usar `await initApp()` o `.then(...)`.',
      'Diferencia entre `setTimeout(fn, 0)` y `requestAnimationFrame`: en navegadores, los timers con `0ms` pueden sufrir clamping (~4ms tras anidamiento) y no garantizan ejecutarse alineados con el frame de renderizado.',
    ],
    checklist: createChecklist('ch-dbg-event-loop-order'),
  },

  {
    id: 'ch-dbg-mutation-sort',
    title: 'Bug silencioso por mutación directa con .sort() en React',
    category: 'debugging',
    difficulty: 'Básico',
    estimatedMinutes: 20,
    objective:
      'Detectar por qué React ignora una actualización de estado tras ordenar un arreglo y corregir la inmutabilidad tanto en el setter como al derivar vistas.',
    prompt:
      'En el componente `Scoreboard`, al pulsar el botón "Ordenar por puntaje", la consola confirma que el arreglo cambió de orden, pero la interfaz **no se actualiza** hasta que algún otro estado fuerza un re-render. Además, la lista original en props también aparece misteriosamente desordenada. Corrige el bug respetando inmutabilidad total y compatibilidad con TypeScript estricto.',
    starterCode: `import { useState } from 'react';

interface Player {
  id: string;
  name: string;
  score: number;
}

interface ScoreboardProps {
  initialPlayers: Player[];
}

export function Scoreboard({ initialPlayers }: ScoreboardProps) {
  const [players, setPlayers] = useState<Player[]>(initialPlayers);

  const handleSortDesc = () => {
    // Bug: .sort() muta el mismo array en memoria y devuelve la MISMA referencia
    const sorted = players.sort((a, b) => b.score - a.score);
    setPlayers(sorted);
  };

  return (
    <section>
      <button type="button" onClick={handleSortDesc}>
        Ordenar por puntaje
      </button>
      <ul>
        {players.map((player) => (
          <li key={player.id}>
            {player.name}: {player.score}
          </li>
        ))}
      </ul>
    </section>
  );
}`,
    language: 'tsx',
    hints: [
      'React decide si debe re-renderizar comparando la referencia anterior y la nueva con `Object.is(prevState, nextState)`.',
      '`Array.prototype.sort()` ordena in-place y retorna **la misma referencia**. Crea una copia superficial antes de ordenar (`[...players].sort(...)`) o usa un estado `sortDir` separado.',
    ],
    solutionExplanation:
      '`Array.prototype.sort()` (igual que `.reverse()` y `.splice()`) es un método mutativo: reordena el arreglo original y devuelve el mismo puntero en memoria. Como `useState` recibe exactamente `initialPlayers`, `Object.is(players, sorted)` evalúa a `true` y React descarta el re-render por completo (bailout). Peor aún, mutó el prop `initialPlayers` del componente padre, provocando bugs difíciles de rastrear en otros componentes que compartan esa referencia. Crear una copia superficial `[...prev].sort(...)` o, mejor todavía, mantener una fuente de verdad sin mutar y derivar la lista ordenada con `useMemo` en función de `sortDirection`, garantiza re-renders predecibles, permite alternar entre ascendente/descendente/original y es totalmente seguro frente a prop mutations. (Nota: `toSorted()` de ES2023 también evita mutación, aunque `[...arr].sort()` conserva compatibilidad con targets `ES2020`).',
    solutionCode: `import { useMemo, useState } from 'react';

interface Player {
  id: string;
  name: string;
  score: number;
}

type SortDirection = 'none' | 'desc' | 'asc';

interface ScoreboardProps {
  initialPlayers: readonly Player[];
}

export function Scoreboard({ initialPlayers }: ScoreboardProps) {
  const [sortDirection, setSortDirection] = useState<SortDirection>('none');

  const visiblePlayers = useMemo(() => {
    if (sortDirection === 'none') {
      return initialPlayers;
    }
    return [...initialPlayers].sort((a, b) =>
      sortDirection === 'desc' ? b.score - a.score : a.score - b.score
    );
  }, [initialPlayers, sortDirection]);

  const handleToggleSort = () => {
    setSortDirection((prev) => {
      if (prev === 'none') return 'desc';
      if (prev === 'desc') return 'asc';
      return 'none';
    });
  };

  return (
    <section>
      <button type="button" onClick={handleToggleSort}>
        Orden: {sortDirection === 'none' ? 'Original' : sortDirection === 'desc' ? 'Mayor a menor' : 'Menor a mayor'}
      </button>
      <ul>
        {visiblePlayers.map((player) => (
          <li key={player.id}>
            {player.name}: {player.score}
          </li>
        ))}
      </ul>
    </section>
  );
}`,
    edgeCases: [
      'Usar `key={index}` en lugar de `key={player.id}`: al reordenar, React reutiliza erróneamente los nodos DOM e inputs locales asociados a cada jugador.',
      'El arreglo original se usa también en otro gráfico o tabla del padre: si se mutó con `.sort()` sin copiar, el componente hermano cambia de orden sin avisar.',
      'Dos jugadores tienen exactamente el mismo `score`: desde ES2019 `Array.prototype.sort` es estable, y opcionalmente puedes desempatar con `a.name.localeCompare(b.name)` para mantener orden determinista.',
    ],
    checklist: createChecklist('ch-dbg-mutation-sort'),
  },

  // =========================================================================
  // REACT + TS (3)
  // =========================================================================
  {
    id: 'ch-react-generic-select',
    title: 'Componente genérico <Select<T>> con inferencia estricta',
    category: 'react-ts',
    difficulty: 'Avanzado',
    estimatedMinutes: 45,
    objective:
      'Diseñar un componente `<Select<T>>` completamente reutilizable que preserve el tipo exacto de cada opción sin usar `any` ni aserciones inseguras.',
    prompt:
      'En una aplicación enterprise necesitas un componente `<Select>` que acepte arreglos de cualquier tipo (`User[]`, `Course[]`, `string[]`) y devuelva en `onChange` el objeto `T` completo seleccionado —no solo un `string`—. El código actual pierde el tipado usando `any` y strings genéricos. Refactorízalo con genéricos de TypeScript para que el compilador infiera `T` automáticamente al pasar `options`, valide `getOptionValue` / `getOptionLabel`, y garantice que `onChange(item)` reciba exactamente el tipo `T`.',
    starterCode: `interface SelectProps {
  label: string;
  options: any[];
  value: any;
  getOptionValue: (item: any) => string;
  getOptionLabel: (item: any) => string;
  onChange: (item: any) => void;
}

export function Select({
  label,
  options,
  value,
  getOptionValue,
  getOptionLabel,
  onChange,
}: SelectProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span>{label}</span>
      <select
        value={value ? getOptionValue(value) : ''}
        onChange={(e) => {
          const found = options.find((opt) => getOptionValue(opt) === e.target.value);
          onChange(found);
        }}
      >
        <option value="">Selecciona una opción</option>
        {options.map((option) => {
          const key = getOptionValue(option);
          return (
            <option key={key} value={key}>
              {getOptionLabel(option)}
            </option>
          );
        })}
      </select>
    </label>
  );
}`,
    language: 'tsx',
    hints: [
      'Declara el parámetro de tipo `<T,>` en la firma de la función (con la coma final para que TSX no confunda `<T>` con una etiqueta JSX en archivos `.tsx`).',
      'Usa `value: T | null` y `onChange: (item: T | null) => void` para reflejar fielmente la opción vacía del placeholder, y busca por `getOptionValue` usando un `Map` o `find` tipado.',
    ],
    solutionExplanation:
      'Cuando un componente `<select>` nativo solo conoce valores de tipo `string`, la capa de abstracción de React debe encargarse de traducir bidireccionalmente entre el dominio tipado `T` y la clave string del DOM. Usar `<T,>` (en lugar de `any`) permite que TypeScript infiera automáticamente `T` a partir de `options: readonly T[]`, verificando en tiempo de compilación que `value`, `getOptionValue`, `getOptionLabel` y `onChange` operen sobre la misma estructura. Aceptar `readonly T[]` también habilita pasar constantes definidas con `as const`. Además, modelar `onChange: (item: T | null) => void` evita pasar `undefined` silenciosamente cuando el usuario vuelve a seleccionar el placeholder vacío.',
    solutionCode: `import { useId, useMemo } from 'react';

export interface SelectProps<T> {
  label: string;
  options: readonly T[];
  value: T | null;
  getOptionValue: (item: T) => string;
  getOptionLabel: (item: T) => string;
  onChange: (item: T | null) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function Select<T>({
  label,
  options,
  value,
  getOptionValue,
  getOptionLabel,
  onChange,
  placeholder = 'Selecciona una opción',
  disabled = false,
}: SelectProps<T>) {
  const selectId = useId();

  const optionIndex = useMemo(() => {
    const map = new Map<string, T>();
    for (const option of options) {
      map.set(getOptionValue(option), option);
    }
    return map;
  }, [options, getOptionValue]);

  const selectedKey = value !== null ? getOptionValue(value) : '';

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={selectId} className="text-sm font-medium text-zinc-200">
        {label}
      </label>
      <select
        id={selectId}
        disabled={disabled}
        value={selectedKey}
        onChange={(event) => {
          const nextKey = event.target.value;
          if (!nextKey) {
            onChange(null);
            return;
          }
          onChange(optionIndex.get(nextKey) ?? null);
        }}
        className="rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => {
          const optionKey = getOptionValue(option);
          return (
            <option key={optionKey} value={optionKey}>
              {getOptionLabel(option)}
            </option>
          );
        })}
      </select>
    </div>
  );
}`,
    edgeCases: [
      'El valor actual (`value`) ya no existe en `options` tras un filtro dinámico: sin `?? null` o manejo explícito, `<select>` muestra la primera opción o dispara una advertencia de componente no controlado.',
      'Dos elementos de `options` comparten la misma clave string devuelta por `getOptionValue`: React lanza warning por `key` duplicada y el `Map` conserva el último elemento; en desarrollo conviene asegurar IDs únicos.',
      'El tipo `T` incluye valores numéricos como `0` o `""` como `value` válido: comprobar `value !== null` en lugar de `Boolean(value)` evita ignorar opciones falsy.',
    ],
    checklist: createChecklist('ch-react-generic-select'),
  },

  {
    id: 'ch-react-optimistic-toggle',
    title: 'Hook useOptimisticToggle con rollback y concurrencia',
    category: 'react-ts',
    difficulty: 'Avanzado',
    estimatedMinutes: 50,
    objective:
      'Implementar un botón de favorito/like con respuesta instantánea en UI, reversión automática si falla el servidor y protección ante clics rápidos consecutivos.',
    prompt:
      'Crea el hook `useOptimisticToggle({ initialValue, onCommit })`. Al llamar a `toggle()`, la UI debe reflejar el nuevo estado inmediatamente antes de que responda la red. Si `onCommit(nextValue)` falla, el hook debe revertir el estado y exponer el mensaje de error. El verdadero reto está en la concurrencia: si el usuario hace doble clic rápido (on -> off), una respuesta fallida o tardía del primer request no debe pisar el estado ni revertir equivocadamente al segundo.',
    starterCode: `import { useState } from 'react';

interface UseOptimisticToggleOptions {
  initialValue: boolean;
  onCommit: (nextValue: boolean) => Promise<void>;
}

export function useOptimisticToggle({
  initialValue,
  onCommit,
}: UseOptimisticToggleOptions) {
  const [value, setValue] = useState(initialValue);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function toggle() {
    const previous = value;
    const next = !previous;

    setError(null);
    setValue(next);
    setIsPending(true);

    try {
      await onCommit(next);
    } catch (err) {
      // Bug: si el usuario volvió a hacer clic mientras esta petición estaba en vuelo,
      // este catch revierte el estado a un valor obsoleto.
      setValue(previous);
      setError(err instanceof Error ? err.message : 'Error al guardar');
    } finally {
      setIsPending(false);
    }
  }

  return { value, isPending, error, toggle };
}`,
    language: 'typescript',
    hints: [
      'El valor confiable más reciente del servidor (`committedRef`) y el valor optimista actual (`latestValueRef`) no siempre coinciden cuando hay peticiones en vuelo.',
      'Asigna un contador monotónico `requestIdRef.current += 1` a cada llamada de `toggle()`. Si `requestId !== requestIdRef.current` cuando la promesa resuelve o rechaza, descarta sus cambios de UI y haz rollback hacia `committedRef.current` solo cuando la petición vigente falle.',
    ],
    solutionExplanation:
      'En Optimistic UI naive se guarda `previous` en el closure del clic y se revierte a él en caso de error. Si el usuario presiona "Like" (`false -> true`), vuelve a presionar "Unlike" (`true -> false`) y la primera petición falla 500ms después, la UI vuelve erróneamente a `false` o peor, si la segunda iba a `true`, la deja en el estado contrario al último gesto del usuario. Llevar tres referencias (`latestValueRef`, `committedValueRef` y `requestIdRef`) resuelve los dos planos: (1) cada clic se calcula desde `latestValueRef.current` para evitar stale closures en clics rápidos, y (2) solo la petición cuyo `requestId === requestIdRef.current` puede actualizar `isPending`, `error` o ejecutar rollback hacia el último estado realmente confirmado por el servidor (`committedValueRef.current`). Además, un `mountedRef` previene `setState` tras el desmontaje del componente.',
    solutionCode: `import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseOptimisticToggleOptions {
  initialValue: boolean;
  onCommit: (nextValue: boolean) => Promise<void>;
}

export interface UseOptimisticToggleResult {
  value: boolean;
  isPending: boolean;
  error: string | null;
  toggle: () => Promise<void>;
  clearError: () => void;
}

export function useOptimisticToggle({
  initialValue,
  onCommit,
}: UseOptimisticToggleOptions): UseOptimisticToggleResult {
  const [value, setValue] = useState(initialValue);
  const [pendingCount, setPendingCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const latestValueRef = useRef(initialValue);
  const committedValueRef = useRef(initialValue);
  const requestIdRef = useRef(0);
  const onCommitRef = useRef(onCommit);
  const mountedRef = useRef(true);

  useEffect(() => {
    onCommitRef.current = onCommit;
  }, [onCommit]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  // Sincroniza si initialValue cambia desde fuera sin mutaciones activas
  useEffect(() => {
    if (requestIdRef.current === 0 || pendingCount === 0) {
      latestValueRef.current = initialValue;
      committedValueRef.current = initialValue;
      setValue(initialValue);
    }
  }, [initialValue, pendingCount]);

  const toggle = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    const nextValue = !latestValueRef.current;

    latestValueRef.current = nextValue;
    setValue(nextValue);
    setError(null);
    setPendingCount((count) => count + 1);

    try {
      await onCommitRef.current(nextValue);
      if (requestId === requestIdRef.current) {
        committedValueRef.current = nextValue;
      }
    } catch (err) {
      if (!mountedRef.current) return;
      if (requestId === requestIdRef.current) {
        const rollbackValue = committedValueRef.current;
        latestValueRef.current = rollbackValue;
        setValue(rollbackValue);
        setError(
          err instanceof Error
            ? err.message
            : 'No se pudo actualizar el estado en el servidor.'
        );
      }
    } finally {
      if (mountedRef.current) {
        setPendingCount((count) => Math.max(0, count - 1));
      }
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    value,
    isPending: pendingCount > 0,
    error,
    toggle,
    clearError,
  };
}`,
    edgeCases: [
      'El usuario alterna tres veces rápido (`false -> true -> false -> true`) y la primera petición falla después de la tercera: no debe sobrescribir la UI ni mostrar un error ya irrelevante.',
      'El estado booleano `isPending` se apaga antes de tiempo cuando hay 2 peticiones en vuelo y termina la primera: usar un contador `pendingCount` garantiza que siga siendo `true` hasta que concluyan todas.',
      'El componente se desmonta mientras la mutación falla: comprobar `mountedRef.current` evita intentar actualizar estado en un componente desmontado.',
    ],
    checklist: createChecklist('ch-react-optimistic-toggle'),
  },

  {
    id: 'ch-react-discriminated-fetch',
    title: 'Máquina de estados asíncronos con Discriminated Unions',
    category: 'react-ts',
    difficulty: 'Intermedio',
    estimatedMinutes: 35,
    objective:
      'Eliminar estados imposibles (como `loading: true` junto con `error` y `data`) modelando una petición de datos mediante uniones discriminadas exhaustivas.',
    prompt:
      'El estado actual de carga de datos combina cuatro booleanos y campos opcionales independientes (`data`, `isLoading`, `isRefreshing`, `error`). Esto permite hasta 16 combinaciones distintas, varias de ellas contradictorias, y obliga a escribir guards redundantes con `data!`. Refactoriza el modelo a una Discriminated Union `AsyncState<T>` con las variantes `idle`, `loading`, `success`, `refreshing` y `error`, e implementa un `asyncStateReducer` puro y un helper `assertNever` que fuerce exhaustividad en compilación.',
    starterCode: `// Anti-patrón: permite estados imposibles como { isLoading: true, error: 'fallo', data: [...] }
export interface BrokenFetchState<T> {
  isLoading: boolean;
  isRefreshing: boolean;
  data: T | null;
  error: string | null;
}

export function describeBrokenState<T>(state: BrokenFetchState<T>): string {
  if (state.isLoading && state.error) {
    return '¿Cargando o en error?';
  }
  if (state.data && state.error) {
    return '¿Mostramos datos viejos o pantalla de error?';
  }
  return state.isLoading ? 'Cargando...' : 'Listo';
}`,
    language: 'typescript',
    hints: [
      'Crea una unión donde cada variante comparta una propiedad literal común (`status: \'idle\' | \'loading\' | \'success\' | \'refreshing\' | \'error\'`) y declare únicamente los campos válidos en ese estado.',
      'Observa la diferencia entre `loading` (primera carga, sin `data`) y `refreshing` (recarga silenciosa que sí conserva `data: T`), y protege el `default` del `switch` con una función `assertNever(value: never): never`.',
    ],
    solutionExplanation:
      'Modelar estados con múltiples booleanos multiplica exponencialmente el espacio de estados e introduce bugs silenciosos cuando un `catch` olvida limpiar `isLoading` o cuando un retry olvida limpiar `error`. Una Discriminated Union hace que los estados inválidos sean **irrepresentables** en el sistema de tipos: en `status: \'success\'`, TypeScript estrecha automáticamente el tipo y garantiza que `data: T` existe y `error` no existe; en `status: \'error\'`, `message` es obligatorio y puedes conservar opcionalmente `lastData: T | null` si tu UX desea mostrar datos previos degradados. Añadir `assertNever` en el `default` del `switch` convierte cualquier nueva variante añadida en el futuro en un error inmediato de compilación en todos los lugares que olviden manejarla.',
    solutionCode: `export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T; updatedAt: number }
  | { status: 'refreshing'; data: T; updatedAt: number }
  | { status: 'error'; message: string; lastData: T | null };

export type AsyncAction<T> =
  | { type: 'FETCH_START' }
  | { type: 'FETCH_SUCCESS'; payload: T; timestamp: number }
  | { type: 'FETCH_ERROR'; message: string }
  | { type: 'RESET' };

export function assertNever(value: never): never {
  throw new Error(\`Estado o acción no manejada: \${JSON.stringify(value)}\`);
}

export function createInitialAsyncState<T>(): AsyncState<T> {
  return { status: 'idle' };
}

export function asyncStateReducer<T>(
  state: AsyncState<T>,
  action: AsyncAction<T>
): AsyncState<T> {
  switch (action.type) {
    case 'FETCH_START': {
      if (state.status === 'success' || state.status === 'refreshing') {
        return {
          status: 'refreshing',
          data: state.data,
          updatedAt: state.updatedAt,
        };
      }
      if (state.status === 'error' && state.lastData !== null) {
        return {
          status: 'refreshing',
          data: state.lastData,
          updatedAt: Date.now(),
        };
      }
      return { status: 'loading' };
    }

    case 'FETCH_SUCCESS':
      return {
        status: 'success',
        data: action.payload,
        updatedAt: action.timestamp,
      };

    case 'FETCH_ERROR': {
      const lastData =
        state.status === 'success' || state.status === 'refreshing'
          ? state.data
          : state.status === 'error'
            ? state.lastData
            : null;
      return {
        status: 'error',
        message: action.message,
        lastData,
      };
    }

    case 'RESET':
      return { status: 'idle' };

    default:
      return assertNever(action);
  }
}

export function describeAsyncState<T>(state: AsyncState<T>): string {
  switch (state.status) {
    case 'idle':
      return 'Sin iniciar';
    case 'loading':
      return 'Cargando por primera vez...';
    case 'refreshing':
      return 'Actualizando datos existentes...';
    case 'success':
      return 'Datos listos';
    case 'error':
      return state.lastData !== null
        ? \`Error al actualizar (mostrando copia previa): \${state.message}\`
        : \`Error: \${state.message}\`;
    default:
      return assertNever(state);
  }
}`,
    edgeCases: [
      'Una recarga en segundo plano (`refreshing`) falla: si no conservas `lastData`, la pantalla borra de golpe los datos válidos que el usuario ya estaba viendo.',
      'En el futuro un compañero agrega la variante `{ status: "empty" }`: sin `assertNever` en el `default`, TypeScript permite silenciosamente que la UI omita esa rama.',
      'El usuario reinicia filtros (`RESET`) mientras el estado está en `error` o `success`: el reducer debe limpiar completamente `data`, `lastData` y `message` regresando a `{ status: "idle" }`.',
    ],
    checklist: createChecklist('ch-react-discriminated-fetch'),
  },

  // =========================================================================
  // BACKEND + DB (3)
  // =========================================================================
  {
    id: 'ch-be-mysql-query',
    title: 'Optimización SQL en MySQL: JOIN, índice compuesto y sin subconsultas',
    category: 'backend-db',
    difficulty: 'Intermedio',
    estimatedMinutes: 35,
    objective:
      'Reescribir una consulta lenta con subconsultas correlacionadas usando JOINs, agregación agrupada y un índice compuesto alineado con la regla leftmost prefix de InnoDB.',
    prompt:
      'Una vista administrativa de pedidos en MySQL 8 tarda más de 4.8 segundos con 250,000 registros porque ejecuta dos subconsultas correlacionadas por cada fila de `orders` y envuelve la fecha con `YEAR(o.created_at) = 2025`, lo cual impide usar índices (consulta no sargable). Reescribe la consulta eliminando las subconsultas correlacionadas con `INNER JOIN`/`LEFT JOIN` y `GROUP BY`, reemplaza la función sobre `created_at` por un rango semi-abierto indexable y define los índices compuestos exactos en InnoDB (incluyendo `EXPLAIN` esperado) para evitar `Using filesort` innecesario.',
    starterCode: `-- Tablas aproximadas:
-- customers (id, full_name, email, status)
-- orders (id, customer_id, status, created_at)
-- order_items (id, order_id, quantity, unit_price)

-- Consulta lenta actual (~4.8s en 250k pedidos):
SELECT
  c.id,
  c.full_name,
  (
    SELECT COUNT(*)
    FROM orders o2
    WHERE o2.customer_id = c.id
      AND o2.status = 'paid'
      AND YEAR(o2.created_at) = 2025
  ) AS paid_orders,
  (
    SELECT COALESCE(SUM(oi.quantity * oi.unit_price), 0)
    FROM order_items oi
    WHERE oi.order_id IN (
      SELECT o3.id
      FROM orders o3
      WHERE o3.customer_id = c.id
        AND o3.status = 'paid'
        AND YEAR(o3.created_at) = 2025
    )
  ) AS total_spent
FROM customers c
WHERE c.status = 'active'
ORDER BY total_spent DESC
LIMIT 20;

-- Tarea:
-- 1. Reescribe la consulta usando JOINs y agregación sin subconsultas correlacionadas.
-- 2. Haz sargable el filtro de fecha (sin YEAR()).
-- 3. Propón los CREATE INDEX compuestos óptimos para InnoDB.`,
    language: 'sql',
    hints: [
      'En MySQL InnoDB, envolver una columna en `YEAR(o.created_at) = 2025` invalida el índice B-Tree. Usa un rango semi-abierto: `o.created_at >= \'2025-01-01 00:00:00\' AND o.created_at < \'2026-01-01 00:00:00\'`.',
      'Si haces `JOIN order_items` antes de contar `orders`, `COUNT(*)` se multiplica por el número de ítems. Usa `COUNT(DISTINCT o.id)` o pre-agrega `order_items` en un CTE por `order_id`, y ordena columnas del índice compuesto con igualdad primero (`status`) y rango después (`created_at`).',
    ],
    solutionExplanation:
      'Las subconsultas correlacionadas convierten el plan de ejecución en O(N × M): por cada cliente activo, MySQL vuelve a escanear `orders` y `order_items`. Además, aplicar `YEAR()` impide hacer *range scan* sobre el B-Tree. La refactorización combina tres principios de ingeniería MySQL: (1) un CTE (`order_totals`) que agrega `order_items` una sola vez por `order_id` evitando el producto cartesiano que inflaría `COUNT(*)`; (2) filtros de fecha sargables `[2025-01-01, 2026-01-01)` que aprovechan precisión de microsegundos y años bisiestos sin funciones; y (3) índices compuestos siguiendo la regla *equality before range* (`idx_orders_status_created_customer` y `idx_order_items_order_covering`) que permiten *covering index* en InnoDB sin acceder innecesariamente a las páginas del *clustered index*.',
    solutionCode: `-- 1. Índices compuestos óptimos (igualdad -> rango -> columnas de cobertura)
CREATE INDEX idx_customers_status_id
  ON customers (status, id, full_name);

CREATE INDEX idx_orders_status_created_customer
  ON orders (status, created_at, customer_id, id);

CREATE INDEX idx_order_items_order_covering
  ON order_items (order_id, quantity, unit_price);

-- 2. Consulta optimizada con CTE (sin subconsultas correlacionadas ni fan-out)
WITH filtered_orders AS (
  SELECT o.id, o.customer_id
  FROM orders o
  WHERE o.status = 'paid'
    AND o.created_at >= '2025-01-01 00:00:00'
    AND o.created_at <  '2026-01-01 00:00:00'
),
order_totals AS (
  SELECT
    oi.order_id,
    SUM(oi.quantity * oi.unit_price) AS order_amount
  FROM order_items oi
  INNER JOIN filtered_orders fo ON fo.id = oi.order_id
  GROUP BY oi.order_id
)
SELECT
  c.id,
  c.full_name,
  COUNT(fo.id) AS paid_orders,
  COALESCE(SUM(ot.order_amount), 0.00) AS total_spent
FROM customers c
INNER JOIN filtered_orders fo ON fo.customer_id = c.id
LEFT JOIN order_totals ot ON ot.order_id = fo.id
WHERE c.status = 'active'
GROUP BY c.id, c.full_name
ORDER BY total_spent DESC
LIMIT 20;

-- Verificación esperada con EXPLAIN ANALYZE:
-- • type: range / ref en orders (sin ALL full table scan)
-- • Using index en idx_order_items_order_covering (sin acceso extra a heap)
-- • Sin "Dependent subquery" en el plan de ejecución.`,
    edgeCases: [
      'Usar `COUNT(oi.id)` o `COUNT(*)` después de unir `orders` con `order_items`: un pedido con 5 artículos se cuenta 5 veces si no pre-agregas `order_totals` o no usas `COUNT(DISTINCT fo.id)`.',
      'Usar `BETWEEN \'2025-01-01\' AND \'2025-12-31\'` sobre una columna `DATETIME`: excluye silenciosamente todos los pedidos del 31 de diciembre después de las `00:00:00`.',
      'Pedidos pagados sin filas en `order_items` (por ejemplo, migración parcial o cupón 100%): `LEFT JOIN order_totals` con `COALESCE(..., 0.00)` evita perder el pedido del conteo o propagar `NULL` en `SUM`.',
    ],
    checklist: [
      {
        id: 'ch-be-mysql-query-c1',
        label: 'Eliminé las subconsultas correlacionadas y evité inflar COUNT(*)',
      },
      {
        id: 'ch-be-mysql-query-c2',
        label: 'Reemplacé YEAR(created_at) por un rango semi-abierto sargable',
      },
      {
        id: 'ch-be-mysql-query-c3',
        label: 'Definí índices compuestos ordenados igualdad -> rango -> cobertura',
      },
    ],
  },

  {
    id: 'ch-be-mongo-agg',
    title: 'Pipeline de agregación MongoDB sin $lookup innecesario',
    category: 'backend-db',
    difficulty: 'Intermedio',
    estimatedMinutes: 35,
    objective:
      'Construir un pipeline eficiente con `$match`, `$unwind`, `$group` y `$project` aprovechando datos embebidos (pattern Extended Reference) y evitando `$lookup` costosos.',
    prompt:
      'En una plataforma educativa en MongoDB, cada documento de `enrollments` ya embebe el resumen del curso (`courseSnapshot: { id, title, category }`) y el arreglo `modules` con progreso y calificación. El reporte actual trae todos los documentos a Node.js y además ejecuta un `$lookup` contra `courses` en memoria, saturando RAM y tiempo de respuesta. Escribe la función `buildCategoryReportPipeline(fromDate, toDate)` que devuelva el top 5 de categorías con total de inscripciones completadas, tasa promedio de finalización, promedio de calificación (solo módulos aprobados) y `coursesCount` único, usando exclusivamente etapas nativas del Aggregation Framework sin `$lookup`.',
    starterCode: `/**
 * Estructura de documento en colección \`enrollments\`:
 * {
 *   _id: ObjectId,
 *   studentId: ObjectId,
 *   status: 'active' | 'completed' | 'dropped',
 *   enrolledAt: Date,
 *   courseSnapshot: { id: 'c-101', title: 'React TS', category: 'Frontend' },
 *   modules: [
 *     { moduleId: 'm1', completed: true, score: 94 },
 *     { moduleId: 'm2', completed: false, score: null }
 *   ]
 * }
 */

/**
 * Pipeline ineficiente actual:
 * - No filtra al inicio (collection scan completo)
 * - Usa $lookup innecesario contra \`courses\`
 * - Calcula promedios en JavaScript trayendo miles de documentos
 */
export function buildCategoryReportPipeline(fromDate, toDate) {
  return [
    {
      $lookup: {
        from: 'courses',
        localField: 'courseSnapshot.id',
        foreignField: 'code',
        as: 'courseDoc',
      },
    },
    { $match: { enrolledAt: { $gte: fromDate, $lte: toDate } } },
  ];
}`,
    language: 'javascript',
    hints: [
      'Coloca `$match` siempre como primera etapa para activar el índice compuesto `{ status: 1, enrolledAt: 1 }` y proyecta solo los campos necesarios antes de agrupar.',
      'Evita `$unwind` si puedes calcular métricas por documento con `$filter` y `$avg` dentro de `$project`/`$addFields`; luego usa `$group` con `$addToSet` (y `$size` en el `$project` final) para contar cursos únicos sin `$lookup`.',
    ],
    solutionExplanation:
      'En MongoDB, ejecutar `$lookup` antes de `$match` fuerza una unión documento a documento sobre toda la colección, ignorando que el patrón *Extended Reference* ya embebió `courseSnapshot.category` y `courseSnapshot.id` dentro de `enrollments` precisamente para acelerar lecturas analíticas. Al filtrar primero por `{ status, enrolledAt }` (respaldado por un índice compuesto) y reducir `modules` con operadores de arreglo (`$filter`, `$size`, `$avg`) sin explotar documentos vía `$unwind`, el consumo de memoria RAM baja drásticamente y se evita multiplicar erróneamente el conteo de inscripciones. Finalmente, `$group` consolida por categoría, `$addToSet` recolecta IDs únicos de curso, `$project` formatea y redondea con `$round`, y `$sort` + `$limit` retornan únicamente el top 5.',
    solutionCode: `/**
 * Índice recomendado en MongoDB:
 * db.enrollments.createIndex({
 *   status: 1,
 *   enrolledAt: 1,
 *   'courseSnapshot.category': 1,
 * });
 *
 * @param {Date} fromDate
 * @param {Date} toDate
 * @returns {Record<string, unknown>[]}
 */
export function buildCategoryReportPipeline(fromDate, toDate) {
  return [
    // 1. Filtrado temprano indexable (reduce documentos antes de calcular)
    {
      $match: {
        status: { $in: ['active', 'completed'] },
        enrolledAt: { $gte: fromDate, $lt: toDate },
        'courseSnapshot.category': { $type: 'string', $ne: '' },
      },
    },
    // 2. Reducción de arreglos en el mismo documento (sin multiplicar filas con $unwind)
    {
      $project: {
        _id: 0,
        category: '$courseSnapshot.category',
        courseId: '$courseSnapshot.id',
        isCompleted: { $cond: [{ $eq: ['$status', 'completed'] }, 1, 0] },
        totalModules: { $size: { $ifNull: ['$modules', []] } },
        completedModules: {
          $size: {
            $filter: {
              input: { $ifNull: ['$modules', []] },
              as: 'mod',
              cond: { $eq: ['$$mod.completed', true] },
            },
          },
        },
        avgApprovedScore: {
          $avg: {
            $map: {
              input: {
                $filter: {
                  input: { $ifNull: ['$modules', []] },
                  as: 'mod',
                  cond: {
                    $and: [
                      { $eq: ['$$mod.completed', true] },
                      { $isNumber: '$$mod.score' },
                      { $gte: ['$$mod.score', 60] },
                    ],
                  },
                },
              },
              as: 'approved',
              in: '$$approved.score',
            },
          },
        },
      },
    },
    // 3. Tasa de finalización segura contra división por cero
    {
      $addFields: {
        completionRate: {
          $cond: [
            { $gt: ['$totalModules', 0] },
            { $divide: ['$completedModules', '$totalModules'] },
            0,
          ],
        },
      },
    },
    // 4. Agregación por categoría sin $lookup
    {
      $group: {
        _id: '$category',
        totalEnrollments: { $sum: 1 },
        completedEnrollments: { $sum: '$isCompleted' },
        avgCompletionRate: { $avg: '$completionRate' },
        avgApprovedScore: { $avg: '$avgApprovedScore' },
        uniqueCourses: { $addToSet: '$courseId' },
      },
    },
    // 5. Proyección limpia y métricas redondeadas
    {
      $project: {
        _id: 0,
        category: '$_id',
        totalEnrollments: 1,
        completedEnrollments: 1,
        coursesCount: { $size: '$uniqueCourses' },
        avgCompletionPct: {
          $round: [{ $multiply: ['$avgCompletionRate', 100] }, 1],
        },
        avgApprovedScore: {
          $cond: [
            { $isNumber: '$avgApprovedScore' },
            { $round: ['$avgApprovedScore', 2] },
            null,
          ],
        },
      },
    },
    { $sort: { completedEnrollments: -1, avgCompletionPct: -1 } },
    { $limit: 5 },
  ];
}`,
    edgeCases: [
      'Un documento tiene `modules: []` o `modules` ausente: sin `$ifNull` y `$cond` para validar `totalModules > 0`, `$size` falla y `$divide` lanza error de división por cero.',
      'Módulos con `score: null` o no aprobados (`< 60`): usar `$isNumber` antes de promediar impide que valores nulos o strings mal tipados distorsionen el promedio.',
      'Categoría con millones de cursos distintos: `$addToSet` dentro de `$group` puede acercarse al límite BSON de 16 MB; para cardinalidad extrema conviene agrupar primero por `{ category, courseId }` y luego contar por `category`.',
    ],
    checklist: [
      {
        id: 'ch-be-mongo-agg-c1',
        label: 'Puse $match como primera etapa alineada a un índice compuesto',
      },
      {
        id: 'ch-be-mongo-agg-c2',
        label: 'Eliminé $lookup aprovechando courseSnapshot embebido',
      },
      {
        id: 'ch-be-mongo-agg-c3',
        label: 'Protegí $size/$divide/$avg contra arreglos vacíos y scores nulos',
      },
    ],
  },

  {
    id: 'ch-be-rest-security',
    title: 'Blindaje de endpoint REST en Node/TS contra SQLi y fuga de datos',
    category: 'backend-db',
    difficulty: 'Avanzado',
    estimatedMinutes: 40,
    objective:
      'Corregir vulnerabilidades OWASP (SQL Injection, fuga de hashes/stacktraces y ausencia de validación) en un handler REST usando prepared statements, DTOs seguros y códigos HTTP precisos.',
    prompt:
      'El siguiente handler `handleGetUserProfile` en Node/TypeScript concatena parámetros de query directamente en SQL, selecciona `SELECT *` (exponiendo `password_hash`, `reset_token` y `internal_notes`), devuelve HTTP `200` incluso cuando el usuario no existe y expone el `error.stack` al cliente en fallos internos. Refactorízalo sin usar `any`: valida entrada estrictamente (`id` numérico positivo o UUID según contrato), exige autorización básica (usuario autenticado o rol `admin`), ejecuta una consulta parametrizada (`?` o `$1`) con columnas explícitas, mapea a un DTO público y devuelve códigos HTTP semánticos (`400`, `401`, `403`, `404`, `200`, `500`).',
    starterCode: `interface DbClient {
  query: (sql: string, params?: readonly unknown[]) => Promise<{ rows: Record<string, unknown>[] }>;
}

interface HttpRequest {
  params: Record<string, string | undefined>;
  headers: Record<string, string | undefined>;
}

interface HttpResponse {
  status: number;
  body: Record<string, unknown>;
}

// Endpoint VULNERABLE:
export async function handleGetUserProfile(
  req: HttpRequest,
  db: DbClient
): Promise<HttpResponse> {
  try {
    const userId = req.params.id ?? '';
    // Bug 1: SQL Injection por concatenación directa
    // Bug 2: SELECT * filtra password_hash y tokens internos
    const sql = "SELECT * FROM users WHERE id = '" + userId + "'";
    const result = await db.query(sql);

    // Bug 3: Devuelve 200 aunque no exista el usuario
    return {
      status: 200,
      body: { user: result.rows[0] ?? null },
    };
  } catch (err) {
    // Bug 4: Fuga de stacktrace y detalles internos de BD
    const message = err instanceof Error ? err.stack ?? err.message : String(err);
    return {
      status: 500,
      body: { error: message },
    };
  }
}`,
    language: 'typescript',
    hints: [
      'Nunca confíes en `req.params.id` ni uses `SELECT *`. Valida el formato con una expresión regular estricta (p. ej. UUID v4 o entero positivo) antes de tocar la base de datos y solicita únicamente columnas públicas explícitas.',
      'Implementa un type guard para la fila devuelta por el driver SQL, verifica propiedad/rol (`auth.sub === targetId || auth.role === \'admin\'`) devolviendo `401`/`403` según corresponda, y registra el error completo solo en un logger de servidor devolviendo `{ error: \'INTERNAL_ERROR\' }` al cliente.',
    ],
    solutionExplanation:
      'Concatenar strings en SQL permite ataques triviales como `id=1\' OR \'1\'=\'1`, exponiendo la tabla entera. Usar *prepared statements* (`WHERE id = ?` o `$1`) separa por completo la estructura sintáctica de la consulta de los datos proporcionados por el usuario. Además, la seguridad en profundidad exige cuatro capas adicionales presentes en la solución: (1) validación estricta de sintaxis (`400 Bad Request`) antes de consumir conexiones de BD; (2) verificación explícita de autenticación (`401`) y autorización contra IDOR (`403 Forbidden`); (3) proyección mínima en SQL y mapeo explícito a `PublicUserDto` para impedir fuga de credenciales incluso si el esquema agrega columnas sensibles mañana; y (4) manejo de errores opaco al exterior con `requestId` para trazabilidad interna sin filtrar stack traces ni nombres de tablas.',
    solutionCode: `export interface DbClient {
  query: (
    sql: string,
    params: readonly unknown[]
  ) => Promise<{ rows: readonly unknown[] }>;
}

export interface AuthContext {
  userId: string;
  role: 'student' | 'instructor' | 'admin';
}

export interface HttpRequest {
  params: Record<string, string | undefined>;
  auth: AuthContext | null;
  requestId: string;
}

export interface HttpResponse<T = unknown> {
  status: number;
  body: T;
  headers?: Record<string, string>;
}

export interface PublicUserDto {
  id: string;
  fullName: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
  createdAt: string;
}

interface Logger {
  error: (event: string, meta: Record<string, unknown>) => void;
}

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidRole(value: unknown): value is PublicUserDto['role'] {
  return value === 'student' || value === 'instructor' || value === 'admin';
}

function toPublicUserDto(row: unknown): PublicUserDto | null {
  if (!isRecord(row)) return null;
  const { id, full_name, email, role, created_at } = row;
  if (
    typeof id !== 'string' ||
    typeof full_name !== 'string' ||
    typeof email !== 'string' ||
    !isValidRole(role) ||
    (typeof created_at !== 'string' && !(created_at instanceof Date))
  ) {
    return null;
  }

  return {
    id,
    fullName: full_name,
    email,
    role,
    createdAt: created_at instanceof Date ? created_at.toISOString() : created_at,
  };
}

export async function handleGetUserProfile(
  req: HttpRequest,
  db: DbClient,
  logger: Logger
): Promise<HttpResponse<Record<string, unknown>>> {
  const securityHeaders = {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  };

  // 1. Autenticación
  if (!req.auth) {
    return {
      status: 401,
      headers: securityHeaders,
      body: { code: 'UNAUTHORIZED', message: 'Se requiere sesión válida.' },
    };
  }

  // 2. Validación estricta de entrada
  const targetId = (req.params.id ?? '').trim();
  if (!UUID_REGEX.test(targetId)) {
    return {
      status: 400,
      headers: securityHeaders,
      body: { code: 'INVALID_USER_ID', message: 'El identificador debe ser un UUID válido.' },
    };
  }

  // 3. Autorización (mitigación IDOR)
  const canRead = req.auth.userId === targetId || req.auth.role === 'admin';
  if (!canRead) {
    return {
      status: 403,
      headers: securityHeaders,
      body: { code: 'FORBIDDEN', message: 'No tienes permiso para consultar este perfil.' },
    };
  }

  try {
    // 4. Prepared statement + columnas mínimas (cero SELECT *)
    const result = await db.query(
      \`SELECT id, full_name, email, role, created_at
       FROM users
       WHERE id = ? AND deleted_at IS NULL
       LIMIT 1\`,
      [targetId]
    );

    const rawRow = result.rows[0];
    if (rawRow === undefined) {
      return {
        status: 404,
        headers: securityHeaders,
        body: { code: 'USER_NOT_FOUND', message: 'Perfil no encontrado.' },
      };
    }

    const dto = toPublicUserDto(rawRow);
    if (!dto) {
      logger.error('user_profile_schema_mismatch', {
        requestId: req.requestId,
        targetId,
      });
      return {
        status: 500,
        headers: securityHeaders,
        body: { code: 'INTERNAL_ERROR', requestId: req.requestId },
      };
    }

    return {
      status: 200,
      headers: securityHeaders,
      body: { data: dto },
    };
  } catch (err) {
    // 5. Log interno detallado, respuesta opaca hacia el cliente
    logger.error('user_profile_query_failed', {
      requestId: req.requestId,
      errorName: err instanceof Error ? err.name : 'UnknownError',
    });

    return {
      status: 500,
      headers: securityHeaders,
      body: {
        code: 'INTERNAL_ERROR',
        message: 'Error interno al procesar la solicitud.',
        requestId: req.requestId,
      },
    };
  }
}`,
    edgeCases: [
      'Un atacante envía `id=1\' OR \'1\'=\'1` o `%27--`: es rechazado de inmediato con `400` en la validación de UUID y, incluso sin regex, el parámetro `?` lo neutraliza como literal.',
      'Un estudiante autenticado intenta consultar el UUID de otro estudiante (ataque IDOR): sin comprobar `req.auth.userId === targetId || req.auth.role === \'admin\'`, la API filtraría correos y perfiles ajenos.',
      'La respuesta contiene datos personales (PII) sin `Cache-Control: no-store`: proxies compartidos o navegadores de cibercafés podrían cachear el perfil y mostrarlo al siguiente usuario.',
    ],
    checklist: [
      {
        id: 'ch-be-rest-security-c1',
        label: 'Sustituí la concatenación SQL por prepared statement y columnas explícitas',
      },
      {
        id: 'ch-be-rest-security-c2',
        label: 'Validé formato de entrada, sesión (401) y autorización anti-IDOR (403)',
      },
      {
        id: 'ch-be-rest-security-c3',
        label: 'Mapeé a DTO público sin secretos ni exposición de stack traces',
      },
    ],
  },

  // =========================================================================
  // MOBILE + IOT + CLOUD / BIG DATA (3)
  // =========================================================================
  {
    id: 'ch-iot-mqtt-reconnect',
    title: 'Cliente IoT resiliente con backoff exponencial, jitter y validación',
    category: 'mobile-iot-cloud',
    difficulty: 'Avanzado',
    estimatedMinutes: 40,
    objective:
      'Implementar un cliente de telemetría (MQTT sobre WebSocket) que se reconecte sin provocar "thundering herd" y valide cada payload JSON de sensores antes de emitirlo.',
    prompt:
      'En una red de 1,500 sensores de temperatura y humedad, cuando el broker MQTT/WebSocket se reinicia, todos los clientes actuales se reconectan exactamente cada 1,000 ms (saturando el servidor al instante) y además cualquier mensaje corrupto (`NaN`, temperatura de `999°C` o JSON truncado) rompe la gráfica en tiempo real. Implementa `createTelemetryClient` con: (1) backoff exponencial acotado (`baseDelayMs * 2^attempt` con tope `maxDelayMs`) más *full jitter* aleatorio; (2) validación estricta en runtime del payload `SensorReading`; (3) reset del contador de reintentos al reconectar con éxito; y (4) método `disconnect()` que cancele timers pendientes y evite reconectar tras cierre voluntario.',
    starterCode: `export interface SensorReading {
  deviceId: string;
  temperatureC: number;
  humidityPct: number;
  timestamp: number;
}

export interface TelemetrySocket {
  onmessage: ((data: string) => void) | null;
  onopen: (() => void) | null;
  onclose: (() => void) | null;
  close: () => void;
}

export interface TelemetryClientOptions {
  createSocket: () => TelemetrySocket;
  onReading: (reading: SensorReading) => void;
  onInvalidPayload: (raw: string) => void;
  baseDelayMs?: number;
  maxDelayMs?: number;
}

// Implementación frágil: reconecta fijo cada 1s y hace JSON.parse sin validar
export function createTelemetryClient(options: TelemetryClientOptions) {
  let socket = options.createSocket();

  socket.onmessage = (raw) => {
    const parsed = JSON.parse(raw) as SensorReading;
    options.onReading(parsed);
  };

  socket.onclose = () => {
    setTimeout(() => {
      socket = options.createSocket();
    }, 1000);
  };

  return {
    disconnect() {
      socket.close();
    },
  };
}`,
    language: 'typescript',
    hints: [
      'Con *Full Jitter*, el retraso de reconexión se calcula como `Math.floor(random() * Math.min(maxDelayMs, baseDelayMs * 2 ** attempt))`. Inyectar `random` opcional hace que el algoritmo sea 100% testeable.',
      'Mantén una bandera `manualClose` para distinguir un `disconnect()` intencional de una caída de red, guarda `reconnectTimerId` para limpiarlo al cerrar, y valida rangos físicos realistas (`temperatureC` en `[-40, 85]`, `humidityPct` en `[0, 100]`, `Number.isFinite`).',
    ],
    solutionExplanation:
      'Cuando un broker IoT cae durante 10 segundos y vuelve en línea, un reintento fijo (`setTimeout(..., 1000)`) sincroniza a miles de dispositivos en el mismo instante (*thundering herd*), tumbando el broker de nuevo. El backoff exponencial con *full jitter* dispersa las reconexiones uniformemente dentro de una ventana creciente hasta `maxDelayMs`. En paralelo, los dispositivos embebidos en campo suelen enviar tramas truncadas o lecturas anómalas por ruido eléctrico; parsear dentro de `try/catch` y validar con un type guard de rangos físicos evita que `NaN` o propiedades faltantes contaminen las alertas o las series temporales.',
    solutionCode: `export interface SensorReading {
  deviceId: string;
  temperatureC: number;
  humidityPct: number;
  timestamp: number;
}

export interface TelemetrySocket {
  onmessage: ((data: string) => void) | null;
  onopen: (() => void) | null;
  onclose: (() => void) | null;
  close: () => void;
}

export interface TelemetryClientOptions {
  createSocket: () => TelemetrySocket;
  onReading: (reading: SensorReading) => void;
  onInvalidPayload: (raw: string) => void;
  onStateChange?: (state: 'connecting' | 'connected' | 'reconnecting' | 'closed', attempt: number) => void;
  baseDelayMs?: number;
  maxDelayMs?: number;
  maxAttempts?: number;
  random?: () => number;
}

export function computeBackoffWithJitter(
  attempt: number,
  baseDelayMs: number,
  maxDelayMs: number,
  random: () => number = Math.random
): number {
  const safeAttempt = Math.max(0, Math.min(attempt, 30));
  const ceiling = Math.min(maxDelayMs, baseDelayMs * 2 ** safeAttempt);
  return Math.floor(random() * ceiling);
}

function isValidSensorReading(value: unknown): value is SensorReading {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  const { deviceId, temperatureC, humidityPct, timestamp } = candidate;

  return (
    typeof deviceId === 'string' &&
    deviceId.trim().length > 0 &&
    typeof temperatureC === 'number' &&
    Number.isFinite(temperatureC) &&
    temperatureC >= -40 &&
    temperatureC <= 85 &&
    typeof humidityPct === 'number' &&
    Number.isFinite(humidityPct) &&
    humidityPct >= 0 &&
    humidityPct <= 100 &&
    typeof timestamp === 'number' &&
    Number.isFinite(timestamp) &&
    timestamp > 0
  );
}

export function createTelemetryClient(options: TelemetryClientOptions) {
  const {
    createSocket,
    onReading,
    onInvalidPayload,
    onStateChange,
    baseDelayMs = 500,
    maxDelayMs = 30_000,
    maxAttempts = 12,
    random = Math.random,
  } = options;

  let socket: TelemetrySocket | null = null;
  let timerId: ReturnType<typeof setTimeout> | null = null;
  let attempt = 0;
  let manualClose = false;

  const clearReconnectTimer = () => {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
  };

  const scheduleReconnect = () => {
    if (manualClose || timerId !== null) return;
    if (attempt >= maxAttempts) {
      onStateChange?.('closed', attempt);
      return;
    }

    const delay = computeBackoffWithJitter(attempt, baseDelayMs, maxDelayMs, random);
    attempt += 1;
    onStateChange?.('reconnecting', attempt);

    timerId = setTimeout(() => {
      timerId = null;
      connect();
    }, delay);
  };

  const connect = () => {
    if (manualClose) return;
    onStateChange?.('connecting', attempt);

    const activeSocket = createSocket();
    socket = activeSocket;

    activeSocket.onopen = () => {
      if (socket !== activeSocket || manualClose) return;
      attempt = 0;
      onStateChange?.('connected', 0);
    };

    activeSocket.onmessage = (raw) => {
      if (socket !== activeSocket || manualClose) return;
      try {
        const parsed: unknown = JSON.parse(raw);
        if (!isValidSensorReading(parsed)) {
          onInvalidPayload(raw);
          return;
        }
        onReading(parsed);
      } catch {
        onInvalidPayload(raw);
      }
    };

    activeSocket.onclose = () => {
      if (socket !== activeSocket) return;
      socket = null;
      if (manualClose) {
        onStateChange?.('closed', attempt);
        return;
      }
      scheduleReconnect();
    };
  };

  connect();

  return {
    disconnect() {
      manualClose = true;
      clearReconnectTimer();
      const current = socket;
      socket = null;
      current?.close();
      onStateChange?.('closed', attempt);
    },
    getAttempt() {
      return attempt;
    },
  };
}`,
    edgeCases: [
      'Llamar a `disconnect()` mientras hay un `setTimeout` de reconexión programado: sin `clearReconnectTimer()` y la bandera `manualClose`, el cliente vuelve a abrir el socket segundos después de cerrar la vista.',
      'El broker envía JSON válido sintácticamente pero con `temperatureC: null` o `humidityPct: 145`: sin validación de tipo y rango físico, el error pasa silencioso a los cálculos del dashboard.',
      'Un socket anterior dispara `onclose` tardío después de que ya se abrió un nuevo socket: verificar `if (socket !== activeSocket) return` evita duplicar ciclos de reconexión.',
    ],
    checklist: [
      {
        id: 'ch-iot-mqtt-reconnect-c1',
        label: 'Implementé backoff exponencial acotado con full jitter',
      },
      {
        id: 'ch-iot-mqtt-reconnect-c2',
        label: 'Validé JSON y rangos físicos de SensorReading sin usar any',
      },
      {
        id: 'ch-iot-mqtt-reconnect-c3',
        label: 'Evité reconexiones fantasma tras disconnect() o sockets obsoletos',
      },
    ],
  },

  {
    id: 'ch-mob-offline-queue',
    title: 'Cola de sincronización offline-first idempotente para PWA/Móvil',
    category: 'mobile-iot-cloud',
    difficulty: 'Intermedio',
    estimatedMinutes: 40,
    objective:
      'Garantizar que las acciones capturadas sin conexión en una app móvil/PWA se sincronicen en orden cuando vuelve la red, sin duplicar registros en el servidor.',
    prompt:
      'En una aplicación móvil de inspección de campo (PWA), los usuarios registran formularios dentro de zonas sin señal. La versión actual descarta las peticiones cuando `navigator.onLine` es `false` y, cuando se dispara dos veces seguidas el evento `online`, envía el mismo formulario duplicado creando registros repetidos en el servidor. Implementa `createOfflineSyncQueue<TPayload>` con: (1) clave de idempotencia única (`idempotencyKey`) generada por mutación; (2) persistencia en un adaptador `StorageAdapter` (compatible con `localStorage` o IndexedDB en wrapper); (3) exclusión mutua (`isFlushing`) para evitar dos flushes paralelos; (4) respeto del orden FIFO; y (5) distinción entre errores permanentes `4xx` (marcar como `failed` sin reintento infinito) y errores transitorios de red/`5xx` (conservar en cola para reintentar).',
    starterCode: `export interface QueuedAction<TPayload> {
  id: string;
  idempotencyKey: string;
  payload: TPayload;
  createdAt: number;
  attempts: number;
}

export interface OfflineQueueOptions<TPayload> {
  send: (action: QueuedAction<TPayload>) => Promise<{ ok: boolean; status: number }>;
  isOnline: () => boolean;
}

// Implementación incompleta: pierde acciones offline y duplica al hacer flush paralelo
export function createOfflineSyncQueue<TPayload>(
  options: OfflineQueueOptions<TPayload>
) {
  const pending: QueuedAction<TPayload>[] = [];

  async function enqueue(payload: TPayload) {
    if (!options.isOnline()) {
      console.warn('Sin conexión: acción descartada');
      return;
    }

    const action: QueuedAction<TPayload> = {
      id: String(Date.now()),
      idempotencyKey: String(Date.now()),
      payload,
      createdAt: Date.now(),
      attempts: 0,
    };

    pending.push(action);
    await options.send(action);
  }

  return { enqueue, flush: async () => {}, getPendingCount: () => pending.length };
}`,
    language: 'typescript',
    hints: [
      'Genera `idempotencyKey` con `crypto.randomUUID()` (o un fallback seguro), nunca con `Date.now()`, para evitar colisiones si dos acciones se encolan en el mismo milisegundo.',
      'Mantén un booleano `flushing` para impedir ejecuciones concurrentes de `flush()`. Si una acción falla con error de red o `status >= 500 || status === 429`, detén el ciclo FIFO (o consérvala al frente) para mantener el orden; si falla con `4xx` no recuperable, sepárala en `deadLetter` para no bloquear toda la cola.',
    ],
    solutionExplanation:
      'En aplicaciones móviles reales, `navigator.onLine === true` solo garantiza conexión a un router local, no acceso real a Internet (por ejemplo, Wi-Fi de aeropuerto o sótano). Por eso una cola *offline-first* siempre persiste primero la intención con su `idempotencyKey` única y luego intenta vaciarla (`flush`). Si el servidor recibe la solicitud pero la respuesta se pierde en el túnel, el reintento enviará la misma `idempotencyKey` para que el backend reconozca y dedupliche la operación. El bloqueo `flushing` elimina la duplicación por eventos `online` repetidos, y separar errores permanentes (`4xx` de validación) en `failed` evita que una sola acción malformada congele para siempre la sincronización del resto de la jornada.',
    solutionCode: `export interface QueuedAction<TPayload> {
  id: string;
  idempotencyKey: string;
  payload: TPayload;
  createdAt: number;
  attempts: number;
  lastError?: string;
}

export interface StorageAdapter<TPayload> {
  load: () => QueuedAction<TPayload>[];
  save: (items: readonly QueuedAction<TPayload>[]) => void;
}

export interface SendResult {
  ok: boolean;
  status: number;
  error?: string;
}

export interface FlushReport<TPayload> {
  synced: number;
  remaining: number;
  failedPermanent: QueuedAction<TPayload>[];
}

export interface OfflineQueueOptions<TPayload> {
  send: (action: QueuedAction<TPayload>) => Promise<SendResult>;
  storage: StorageAdapter<TPayload>;
  isOnline?: () => boolean;
  maxAttempts?: number;
  createId?: () => string;
  now?: () => number;
}

function defaultCreateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return \`\${Date.now()}-\${Math.random().toString(16).slice(2, 10)}\`;
}

function isRetryableStatus(status: number): boolean {
  return status === 0 || status === 408 || status === 429 || status >= 500;
}

export function createOfflineSyncQueue<TPayload>(
  options: OfflineQueueOptions<TPayload>
) {
  const {
    send,
    storage,
    isOnline = () => (typeof navigator !== 'undefined' ? navigator.onLine : true),
    maxAttempts = 5,
    createId = defaultCreateId,
    now = () => Date.now(),
  } = options;

  let queue: QueuedAction<TPayload>[] = [...storage.load()];
  const failedPermanent: QueuedAction<TPayload>[] = [];
  let flushing = false;
  let flushRequestedWhileBusy = false;

  const persist = () => {
    storage.save(queue);
  };

  async function flush(): Promise<FlushReport<TPayload>> {
    if (flushing) {
      flushRequestedWhileBusy = true;
      return { synced: 0, remaining: queue.length, failedPermanent: [...failedPermanent] };
    }

    if (!isOnline() || queue.length === 0) {
      return { synced: 0, remaining: queue.length, failedPermanent: [...failedPermanent] };
    }

    flushing = true;
    let synced = 0;

    try {
      while (queue.length > 0 && isOnline()) {
        const current = queue[0];
        if (!current) break;

        let result: SendResult;
        try {
          result = await send(current);
        } catch (err) {
          result = {
            ok: false,
            status: 0,
            error: err instanceof Error ? err.message : 'Fallo de red',
          };
        }

        if (result.ok) {
          queue.shift();
          synced += 1;
          persist();
          continue;
        }

        const updated: QueuedAction<TPayload> = {
          ...current,
          attempts: current.attempts + 1,
          lastError: result.error ?? \`HTTP \${result.status}\`,
        };

        // Error permanente (4xx de negocio) o demasiados reintentos: mover a dead-letter
        if (!isRetryableStatus(result.status) || updated.attempts >= maxAttempts) {
          queue.shift();
          failedPermanent.push(updated);
          persist();
          continue;
        }

        // Error transitorio: conservar al frente para respetar FIFO y reintentar después
        queue = [updated, ...queue.slice(1)];
        persist();
        break;
      }
    } finally {
      flushing = false;
      if (flushRequestedWhileBusy && isOnline() && queue.length > 0) {
        flushRequestedWhileBusy = false;
        void flush();
      } else {
        flushRequestedWhileBusy = false;
      }
    }

    return {
      synced,
      remaining: queue.length,
      failedPermanent: [...failedPermanent],
    };
  }

  function enqueue(payload: TPayload): QueuedAction<TPayload> {
    const id = createId();
    const action: QueuedAction<TPayload> = {
      id,
      idempotencyKey: id,
      payload,
      createdAt: now(),
      attempts: 0,
    };

    queue.push(action);
    persist();

    if (isOnline()) {
      void flush();
    }

    return action;
  }

  return {
    enqueue,
    flush,
    getPending: (): readonly QueuedAction<TPayload>[] => [...queue],
    getFailedPermanent: (): readonly QueuedAction<TPayload>[] => [...failedPermanent],
  };
}`,
    edgeCases: [
      'El usuario captura dos registros seguidos sin red en el mismo milisegundo: usar `Date.now()` colisiona la `idempotencyKey`; `crypto.randomUUID()` garantiza unicidad.',
      'El navegador dispara el evento `online` mientras un `flush()` sigue ejecutándose: sin el lock `flushing`, ambas ejecuciones envían `queue[0]` simultáneamente.',
      'Una acción vieja falla con HTTP `422 Unprocessable Entity` por datos inválidos: si se reintenta infinitamente al frente de la cola FIFO, bloquea para siempre todas las sincronizaciones posteriores.',
    ],
    checklist: [
      {
        id: 'ch-mob-offline-queue-c1',
        label: 'Asigno idempotencyKey única y persisto la cola antes de enviar',
      },
      {
        id: 'ch-mob-offline-queue-c2',
        label: 'Evité flushes paralelos con mutex y respeté orden FIFO',
      },
      {
        id: 'ch-mob-offline-queue-c3',
        label: 'Separé errores transitorios (5xx/red) de permanentes (4xx)',
      },
    ],
  },

  {
    id: 'ch-bigdata-stream-agg',
    title: 'Agregación por ventanas de tiempo y anomalías en lotes Big Data',
    category: 'mobile-iot-cloud',
    difficulty: 'Avanzado',
    estimatedMinutes: 45,
    objective:
      'Procesar flujos de eventos en ventanas tumbling (fijas), deduplicar por ID y detectar anomalías estadísticas (z-score) en un solo paso O(n).',
    prompt:
      'Tu pipeline de observabilidad recibe lotes desordenados de eventos de latencia (`ApiEvent`) con posibles duplicados por reintentos de red (entrega *at-least-once*). Implementa `aggregateEventWindows(events, options)` que: (1) descarte eventos con `eventId` duplicado o `latencyMs` inválido; (2) agrupe eventos por `(service, windowStart)` usando ventanas *tumbling* de tamaño `windowSizeMs` (ej. 60,000 ms); (3) calcule por ventana `count`, `errorCount`, `errorRate`, `avgLatencyMs` y `p95LatencyMs`; y (4) marque `isAnomaly: true` cuando el promedio supere `baselineAvg + zThreshold * baselineStdDev` o cuando `errorRate >= maxErrorRate`.',
    starterCode: `export interface ApiEvent {
  eventId: string;
  service: string;
  timestampMs: number;
  latencyMs: number;
  statusCode: number;
}

export interface WindowOptions {
  windowSizeMs: number;
  baselineAvgMs: number;
  baselineStdDevMs: number;
  zThreshold?: number;
  maxErrorRate?: number;
}

export interface WindowMetric {
  service: string;
  windowStartMs: number;
  windowEndMs: number;
  count: number;
  errorCount: number;
  errorRate: number;
  avgLatencyMs: number;
  p95LatencyMs: number;
  zScore: number;
  isAnomaly: boolean;
}

export function aggregateEventWindows(
  events: readonly ApiEvent[],
  options: WindowOptions
): WindowMetric[] {
  // Falta: deduplicación por eventId, bucketing por ventana fija,
  // cálculo de percentil P95 y detección de anomalías por z-score / tasa de error.
  void events;
  void options;
  return [];
}`,
    language: 'typescript',
    hints: [
      'Para calcular el inicio de una ventana fija (*tumbling window*), usa `Math.floor(event.timestampMs / windowSizeMs) * windowSizeMs`. Usa una clave compuesta `service::windowStartMs` en un `Map` y un `Set<string>` para deduplicar `eventId`.',
      'Protege el cálculo de `zScore` cuando `baselineStdDevMs <= 0` (retorna `0` para evitar `Infinity`/`NaN`), ordena una copia de las latencias de cada ventana para calcular P95 (`Math.ceil(0.95 * n) - 1`), y considera error HTTP todo `statusCode >= 500`.',
    ],
    solutionExplanation:
      'En sistemas Big Data y telemetría distribuida (Kafka, Kinesis, Pub/Sub), la entrega suele ser *at-least-once*, lo que introduce duplicados y eventos fuera de orden cronológico. Asignar cada evento a su bucket determinista con `Math.floor(timestampMs / windowSizeMs) * windowSizeMs` permite agregar eventos desordenados en tiempo O(n) sin ordenar todo el lote global. El *z-score* detecta desviaciones estadísticas respecto a la línea base histórica, mientras que `errorRate >= maxErrorRate` cubre caídas donde el servicio responde rápido con HTTP 500 (lo cual engaña a métricas basadas únicamente en latencia). Exponer además `p95LatencyMs` evita el sesgo de promedios simples cuando existen picos de cola larga (*tail latency*).',
    solutionCode: `export interface ApiEvent {
  eventId: string;
  service: string;
  timestampMs: number;
  latencyMs: number;
  statusCode: number;
}

export interface WindowOptions {
  windowSizeMs: number;
  baselineAvgMs: number;
  baselineStdDevMs: number;
  zThreshold?: number;
  maxErrorRate?: number;
}

export interface WindowMetric {
  service: string;
  windowStartMs: number;
  windowEndMs: number;
  count: number;
  errorCount: number;
  errorRate: number;
  avgLatencyMs: number;
  p95LatencyMs: number;
  zScore: number;
  isAnomaly: boolean;
}

interface BucketAccumulator {
  service: string;
  windowStartMs: number;
  latencies: number[];
  sumLatency: number;
  errorCount: number;
}

function round(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function computePercentile(sortedValues: readonly number[], percentile: number): number {
  if (sortedValues.length === 0) return 0;
  const index = Math.min(
    sortedValues.length - 1,
    Math.max(0, Math.ceil((percentile / 100) * sortedValues.length) - 1)
  );
  return sortedValues[index] ?? 0;
}

export function aggregateEventWindows(
  events: readonly ApiEvent[],
  options: WindowOptions
): WindowMetric[] {
  const {
    windowSizeMs,
    baselineAvgMs,
    baselineStdDevMs,
    zThreshold = 3,
    maxErrorRate = 0.05,
  } = options;

  if (windowSizeMs <= 0) {
    throw new RangeError('windowSizeMs debe ser mayor que 0');
  }

  const seenEventIds = new Set<string>();
  const buckets = new Map<string, BucketAccumulator>();

  for (const event of events) {
    if (
      !event.eventId ||
      !event.service ||
      !Number.isFinite(event.timestampMs) ||
      !Number.isFinite(event.latencyMs) ||
      event.latencyMs < 0
    ) {
      continue;
    }

    // Deduplicación at-least-once
    if (seenEventIds.has(event.eventId)) {
      continue;
    }
    seenEventIds.add(event.eventId);

    const windowStartMs = Math.floor(event.timestampMs / windowSizeMs) * windowSizeMs;
    const key = \`\${event.service}::\${windowStartMs}\`;

    let bucket = buckets.get(key);
    if (!bucket) {
      bucket = {
        service: event.service,
        windowStartMs,
        latencies: [],
        sumLatency: 0,
        errorCount: 0,
      };
      buckets.set(key, bucket);
    }

    bucket.latencies.push(event.latencyMs);
    bucket.sumLatency += event.latencyMs;
    if (event.statusCode >= 500) {
      bucket.errorCount += 1;
    }
  }

  const results: WindowMetric[] = [];

  for (const bucket of buckets.values()) {
    const count = bucket.latencies.length;
    const avgLatencyMs = bucket.sumLatency / count;
    const sorted = [...bucket.latencies].sort((a, b) => a - b);
    const p95LatencyMs = computePercentile(sorted, 95);
    const errorRate = bucket.errorCount / count;

    const zScore =
      baselineStdDevMs > 0
        ? (avgLatencyMs - baselineAvgMs) / baselineStdDevMs
        : 0;

    const isAnomaly = zScore > zThreshold || errorRate >= maxErrorRate;

    results.push({
      service: bucket.service,
      windowStartMs: bucket.windowStartMs,
      windowEndMs: bucket.windowStartMs + windowSizeMs,
      count,
      errorCount: bucket.errorCount,
      errorRate: round(errorRate, 4),
      avgLatencyMs: round(avgLatencyMs, 2),
      p95LatencyMs: round(p95LatencyMs, 2),
      zScore: round(zScore, 2),
      isAnomaly,
    });
  }

  return results.sort((a, b) =>
    a.windowStartMs !== b.windowStartMs
      ? a.windowStartMs - b.windowStartMs
      : a.service.localeCompare(b.service)
  );
}`,
    edgeCases: [
      'Un lote contiene `baselineStdDevMs === 0`: dividir por cero produce `Infinity` o `NaN`, disparando falsas alertas en todas las ventanas.',
      'Reintentos de red entregan el mismo `eventId` dos veces en el lote: sin el `Set<string>`, tanto `count` como `errorRate` se duplican artificialmente.',
      'Un microservicio empieza a fallar rápido con errores HTTP 500 en 5 ms: el `zScore` de latencia luce excelente, pero la regla `errorRate >= maxErrorRate` sí detecta la anomalía.',
    ],
    checklist: [
      {
        id: 'ch-bigdata-stream-agg-c1',
        label: 'Dedupliqué eventos por eventId y filtré valores no finitos',
      },
      {
        id: 'ch-bigdata-stream-agg-c2',
        label: 'Agrupé en ventanas tumbling O(n) con avg, P95 y errorRate',
      },
      {
        id: 'ch-bigdata-stream-agg-c3',
        label: 'Detecté anomalías con z-score seguro y umbral de error 5xx',
      },
    ],
  },
];
