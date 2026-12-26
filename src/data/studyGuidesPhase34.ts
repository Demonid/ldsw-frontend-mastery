import type { TopicStudyGuide } from '../types/curriculum';

export const STUDY_GUIDES_P34: Record<string, TopicStudyGuide> = {
  'p3-backend-languages': {
    topicId: 'p3-backend-languages',
    readingMinutes: 22,
    simpleExplanation:
      'El Back End es el cerebro invisible que vive en internet detrás de la pantalla que usas: recibe tus pedidos, revisa tus permisos, guarda la información y te devuelve justo lo que necesitas. Sin esta parte, las aplicaciones solo serían escaparates bonitos que no podrían recordar tu cuenta, tus compras ni tus mensajes.',
    realLifeAnalogy:
      'Imagina un restaurante: la pantalla que ves es la mesa con el menú, los datos son la despensa y la cocina prepara los platillos. La API del Back End es el mesero que lleva tu orden con cuidado, confirma si hay ingredientes y te trae tu plato sin dejarte entrar a revolver la cocina.',
    sections: [
      {
        heading: 'Organizar el código del servidor en capas claras',
        body:
          'Separar el código en capas simplemente significa no amontonar todo en un solo archivo gigante. Cuando una API (el puente que recibe peticiones y devuelve datos) empieza con rutas, consultas a la base de datos y reglas de negocio mezcladas, cada cambio pequeño corre el riesgo de romper otra cosa. Una arquitectura en capas divide el trabajo en tres niveles fáciles de entender: la capa de transporte (rutas y controladores HTTP) traduce peticiones y respuestas, la capa de servicio concentra las reglas de negocio independientes del protocolo, y la capa de repositorio se encarga de hablar con la base de datos o servicios externos.\n\n' +
          'Esta separación importa porque permite probar las reglas de negocio sin levantar un servidor HTTP ni una base de datos real, y facilita sustituir un motor de persistencia o exponer la misma lógica por REST, CLI o una cola de mensajes sin duplicar código. Además, vuelve predecible el flujo de lectura para cualquier integrante del equipo que revise un endpoint en un pull request.\n\n' +
          'Conviene aplicarla desde el inicio en cualquier backend que vaya más allá de un prototipo desechable. En proyectos pequeños no hace falta crear diez carpetas vacías ni abstracciones innecesarias: basta con separar `routes`/`controllers`, `services` y `repositories` por dominio (por ejemplo, `tasks`, `users`, `auth`) manteniendo contratos TypeScript claros entre cada frontera.',
        keyPoints: [
          'El controlador solo lee `req`, invoca la validación y devuelve un código HTTP junto al JSON; nunca ejecuta SQL directamente.',
          'El servicio aplica reglas de dominio (permisos, transiciones de estado, cálculos) y lanza errores tipados sin conocer `req` ni `res`.',
          'El repositorio aísla consultas parametrizadas o llamadas al ORM y devuelve entidades limpias del dominio.',
          'Agrupar archivos por módulo/dominio (`features/tasks/*`) escala mejor que separar todo el proyecto solo por tipo técnico.',
        ],
        codeExample: {
          title: 'Flujo en capas en Express + TypeScript (validación, servicio y error centralizado)',
          language: 'ts',
          code: `import { Router, type Request, type Response, type NextFunction } from 'express';
import { z } from 'zod';

const CreateTaskSchema = z.object({
  title: z.string().trim().min(3).max(120),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  assigneeId: z.string().uuid().optional(),
});

class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
  }
}

interface TaskRepository {
  create(input: z.infer<typeof CreateTaskSchema> & { ownerId: string }): Promise<{ id: string; title: string }>;
}

export function createTaskRouter(taskRepo: TaskRepository) {
  const router = Router();

  router.post('/tasks', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = CreateTaskSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new HttpError(400, 'VALIDATION_ERROR', 'Payload inválido', parsed.error.flatten().fieldErrors);
      }

      const ownerId = res.locals.user?.id as string | undefined;
      if (!ownerId) throw new HttpError(401, 'UNAUTHORIZED', 'Sesión requerida');

      const created = await taskRepo.create({ ...parsed.data, ownerId });
      res.status(201).json({ data: created });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

export function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof HttpError) {
    return res.status(err.statusCode).json({
      error: { code: err.code, message: err.message, details: err.details },
    });
  }
  console.error('Unhandled error:', err);
  return res.status(500).json({
    error: { code: 'INTERNAL_ERROR', message: 'Ocurrió un error inesperado' },
  });
}`,
        },
      },
      {
        heading: 'Cómo pedir y responder datos con orden (APIs REST)',
        body:
          'Una API RESTful es una forma ordenada de nombrar cosas y acciones para que la pantalla y el servidor se entiendan sin adivinar. Modela recursos mediante sustantivos en plural (`/api/v1/projects/:id/tasks`) y usa los verbos HTTP según su significado natural: `GET` para leer sin cambiar nada, `POST` para crear, `PUT` para reemplazar por completo, `PATCH` para actualizar solo una parte y `DELETE` para borrar. Además, que `GET`, `PUT` y `DELETE` sean *idempotentes* (repetir la petición deja el mismo resultado) permite reintentar cuando falla el internet sin duplicar registros.\n\n' +
          'El uso preciso de códigos de estado evita respuestas ambiguas como devolver `200 OK` con `{ ok: false }`. Distinguir entre `400` (payload malformado), `401` (falta autenticación), `403` (autenticado pero sin permisos), `404` (recurso inexistente), `409` (conflicto de estado o unicidad) y `422` (error semántico de validación) permite que el frontend reaccione de forma automática y coherente: por ejemplo, redirigir al login en `401` o mostrar un banner de conflicto en `409`.\n\n' +
          'En listados que pueden crecer, la paginación es obligatoria desde el día uno. Para catálogos pequeños o paneles administrativos con saltos de página directos funciona la paginación por offset (`limit`/`offset`), mientras que para feeds o tablas de millones de filas conviene paginación basada en cursor (`cursor` sobre una columna indexada y única como `(created_at, id)`), que evita degradación O(n) y duplicados cuando entran nuevos registros.',
        keyPoints: [
          'Versiona contratos públicos (`/api/v1`) cuando necesites introducir cambios incompatibles sin romper clientes móviles o integraciones.',
          'Define un envelope de error uniforme (`code`, `message`, `details`, `requestId`) y jamás expongas stack traces en producción.',
          'Prefiere paginación por cursor en conjuntos grandes o cambiantes; incluye siempre un límite máximo (`Math.min(limit, 100)`).',
          'Documenta los contratos con OpenAPI 3.1 para generar clientes tipados, mocks y pruebas de contrato automáticamente.',
        ],
        codeExample: {
          title: 'Contrato OpenAPI 3.1 mínimo para listado paginado y errores uniformes',
          language: 'yaml',
          code: `openapi: 3.1.0
info:
  title: Task Manager API
  version: 1.0.0
paths:
  /api/v1/tasks:
    get:
      summary: Lista tareas visibles para el usuario autenticado
      parameters:
        - name: status
          in: query
          schema:
            type: string
            enum: [pending, in_progress, done]
        - name: limit
          in: query
          schema:
            type: integer
            minimum: 1
            maximum: 100
            default: 20
        - name: cursor
          in: query
          schema:
            type: string
      responses:
        '200':
          description: Página de tareas
          content:
            application/json:
              schema:
                type: object
                required: [data, nextCursor]
                properties:
                  data:
                    type: array
                    items:
                      $ref: '#/components/schemas/Task'
                  nextCursor:
                    type: [string, 'null']
        '401':
          description: Token ausente o inválido
        '403':
          description: Rol insuficiente`,
        },
      },
      {
        heading: 'Quién eres, qué puedes hacer y qué lenguaje elegir',
        body:
          'Antes de mostrar o cambiar datos, el servidor siempre hace dos preguntas sencillas: autenticación ("¿quién eres?") y autorización ("¿qué tienes permitido hacer?"). En aplicaciones web del mismo dominio, las sesiones en servidor almacenadas en Redis o base de datos con una cookie `HttpOnly`, `Secure` y `SameSite=Lax` ofrecen revocación inmediata y protegen mejor contra scripts maliciosos (XSS). Los JWT firmados (gafetes digitales con fecha de caducidad) resultan útiles en ecosistemas con varios servicios cuando duran poco (5–15 minutos) y se combinan con tokens de renovación guardados de forma segura.\n\n' +
          'El control de acceso basado en roles (RBAC) asigna permisos a roles (`admin`, `editor`, `member`) en lugar de hardcodear IDs de usuario. Sin embargo, el RBAC nunca reemplaza la validación de propiedad del recurso: comprobar únicamente que alguien tiene rol `member` no impide que edite la tarea de otro usuario si cambias el parámetro `:id` (vulnerabilidad IDOR / Broken Object Level Authorization).\n\n' +
          'En cuanto al lenguaje backend, Node.js con TypeScript destaca en APIs intensivas en I/O y equipos full-stack que comparten tipos entre frontend y servidor; Python (FastAPI/Django) brilla cuando el producto integra ciencia de datos, automatización o IA; y PHP (Laravel) mantiene enorme velocidad de entrega en CRUDs empresariales y CMS. El criterio de elección debe priorizar las necesidades del dominio, el talento del equipo y el ecosistema operativo, no una moda pasajera.',
        keyPoints: [
          'Nunca guardes JWT de larga duración en `localStorage` si existen alternativas con cookies `HttpOnly` + `Secure` + `SameSite`.',
          'Siempre verifica tanto el rol (RBAC) como la pertenencia al recurso (`task.ownerId === currentUser.id`) en el servidor.',
          'Almacena contraseñas exclusivamente con Argon2id o bcrypt con factor de costo adecuado; nunca con SHA-256 plano.',
          'Elige el runtime backend según el perfil de carga (I/O vs CPU), ecosistema de librerías y mantenibilidad del equipo.',
        ],
        codeExample: {
          title: 'Middleware de autenticación JWT y autorización por rol + propiedad',
          language: 'ts',
          code: `import type { Request, Response, NextFunction } from 'express';

type Role = 'admin' | 'member';
interface AuthUser {
  id: string;
  role: Role;
}

export function requireRole(...allowedRoles: Role[]) {
  return (_req: Request, res: Response, next: NextFunction) => {
    const user = res.locals.user as AuthUser | undefined;
    if (!user) {
      return res.status(401).json({ error: { code: 'UNAUTHORIZED', message: 'Debes iniciar sesión' } });
    }
    if (!allowedRoles.includes(user.role)) {
      return res.status(403).json({ error: { code: 'FORBIDDEN', message: 'Permisos insuficientes' } });
    }
    return next();
  };
}

export function canModifyResource(user: AuthUser, resourceOwnerId: string): boolean {
  return user.role === 'admin' || user.id === resourceOwnerId;
}`,
        },
      },
      {
        heading: 'Cuidar el servidor cuando algo falla en el mundo real',
        body:
          'En la vida real los usuarios escriben datos raros y los servicios externos a veces se tardan o se caen. Por eso una API confiable revisa todo lo que entra antes de procesarlo y nunca asume que las cosas saldrán perfectas. Validar no solo el cuerpo (`body`), sino también `params`, `query` y cabeceras relevantes en el borde de entrada evita que valores inesperados como `NaN`, arreglos gigantes o tipos incorrectos lleguen a la base de datos.\n\n' +
          'Además de validar, todo servidor profesional implementa timeouts explícitos en llamadas salientes, límites de tamaño de payload (`express.json({ limit: "100kb" })`), rate limiting en endpoints sensibles (login, recuperación de contraseña) y un apagado ordenado (*graceful shutdown*) ante señales `SIGTERM` para terminar las peticiones activas y cerrar conexiones de base de datos sin corromper transacciones.\n\n' +
          'Registrar eventos estructurados en JSON incluyendo método, ruta, código HTTP, duración en milisegundos y un `requestId` facilita diagnosticar incidencias en minutos. En contraste, los `console.log("aqui fallo")` sin contexto resultan inutilizables cuando el servidor atiende cientos de peticiones concurrentes.',
        keyPoints: [
          'Limita el tamaño del body JSON y aplica rate limiting estricto en rutas de autenticación y creación masiva.',
          'Configura timeouts explícitos en toda llamada HTTP externa o consulta crítica para no agotar el pool de conexiones.',
          'Escucha `SIGTERM` y `SIGINT` para dejar de aceptar nuevas conexiones y cerrar el pool de BD limpiamente.',
          'Nunca registres contraseñas, tokens `Authorization`, cookies ni datos personales sensibles en los logs.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Devolver siempre HTTP 200 con `{ success: false, message: "No encontrado" }` o exponer el stack trace en errores 500.',
        fix: 'Usa códigos HTTP semánticos (400, 401, 403, 404, 409, 500) y centraliza errores en un middleware que oculte detalles internos al cliente mientras los registra en el servidor.',
      },
      {
        mistake: 'Validar datos solo en el formulario del frontend y confiar en `req.body` directamente al insertar en la base de datos.',
        fix: 'Valida todo input en el backend con esquemas estrictos (ej. Zod/Joi) que descarten campos no declarados para prevenir *mass assignment* e inyecciones.',
      },
      {
        mistake: 'Comprobar únicamente que el JWT es válido sin verificar si el usuario es dueño del recurso solicitado (IDOR).',
        fix: 'Aplica autorización a nivel de objeto dentro del servicio o consulta SQL (filtrando por `owner_id = ?` o verificando permisos explícitos del rol).',
      },
    ],
    keyTerms: [
      {
        term: 'Idempotencia',
        definition: 'Propiedad de una operación HTTP por la cual ejecutarla una o varias veces con los mismos parámetros produce exactamente el mismo estado en el servidor (`GET`, `PUT`, `DELETE`).',
      },
      {
        term: 'RBAC (Role-Based Access Control)',
        definition: 'Modelo de autorización que agrupa permisos en roles (`admin`, `editor`, `member`) asignados a los usuarios para simplificar la gestión de acceso.',
      },
      {
        term: 'OpenAPI Specification',
        definition: 'Estándar legible por humanos y máquinas (YAML/JSON) que describe rutas, parámetros, esquemas de respuesta y seguridad de una API REST.',
      },
      {
        term: 'Graceful Shutdown',
        definition: 'Secuencia de cierre controlado que deja de aceptar nuevas conexiones, espera a que terminen las peticiones en curso y libera pools de BD al recibir `SIGTERM`.',
      },
    ],
    selfCheck: [
      {
        question: '¿Cuál es la diferencia práctica entre un error HTTP 401 y un 403?',
        answer: '401 Unauthorized indica que la identidad del cliente no está verificada (credenciales ausentes, inválidas o expiradas). 403 Forbidden indica que el servidor sabe quién es el usuario, pero su rol o permisos no le permiten ejecutar esa acción sobre el recurso.',
      },
      {
        question: '¿Por qué la paginación por cursor suele superar a `LIMIT/OFFSET` en tablas con millones de registros?',
        answer: 'Con `OFFSET 100000`, la base de datos igual debe recorrer y descartar 100,000 filas antes de devolver la página, y cualquier inserción intermedia puede duplicar u omitir registros. El cursor salta directamente usando un índice único (ej. `WHERE (created_at, id) < (?, ?)`).',
      },
      {
        question: '¿Qué ventaja concreta aporta usar un middleware centralizado de errores frente a escribir `res.status(500)` en cada ruta?',
        answer: 'Garantiza un contrato JSON consistente en toda la API, evita fugas accidentales de stack traces, elimina duplicación de código y centraliza el logging estructurado y la traducción de errores conocidos (Zod, claves duplicadas de BD) a códigos HTTP adecuados.',
      },
    ],
    resources: [
      {
        title: 'Node.js Official Guides & Best Practices',
        url: 'https://nodejs.org/en/learn/getting-started/introduction-to-nodejs',
        type: 'docs',
      },
      {
        title: 'OpenAPI 3.1 Specification',
        url: 'https://spec.openapis.org/oas/latest.html',
        type: 'spec',
      },
      {
        title: 'OWASP API Security Top 10',
        url: 'https://owasp.org/API-Security/',
        type: 'guide',
      },
    ],
  },

  'p3-dev-environments': {
    topicId: 'p3-dev-environments',
    readingMinutes: 19,
    simpleExplanation:
      'Configurar un buen entorno de desarrollo significa preparar tu espacio de trabajo para que una aplicación funcione igual de bien en tu computadora, en la de tus compañeros y en el servidor final. Así evitas perder horas buscando por qué algo se rompió solo porque alguien tenía otra versión instalada.',
    realLifeAnalogy:
      'Es como llevar tu comida en una lonchera térmica sellada y bien organizada: no importa si comes en casa, en la oficina o en un parque, siempre tienes exactamente el mismo platillo y tus cubiertos listos sin depender de lo que haya en cada cocina.',
    sections: [
      {
        heading: 'Entornos que se repiten sin sorpresas y claves bien guardadas',
        body:
          'El famoso problema de "en mi máquina sí funciona" nace de diferencias invisibles entre laptops, servidores de prueba y producción: versiones distintas de Node.js, extensiones locales, variables faltantes o configuraciones distintas de MySQL. Un entorno reproducible simplemente deja anotado por escrito qué herramientas, versiones (`.nvmrc`, `engines` en `package.json`) y comandos necesita el proyecto para arrancar igual en cualquier lugar.\n\n' +
          'La metodología Twelve-Factor App propone almacenar toda configuración que varía entre entornos (URLs de BD, puertos, orígenes CORS, llaves API) en variables de entorno, nunca incrustada en el código fuente. De este modo, exactamente el mismo artefacto compilado puede promoverse de staging a producción cambiando únicamente la configuración externa.\n\n' +
          'Al trabajar en equipo, el repositorio nunca debe contener el archivo `.env` real con credenciales; en su lugar se versiona un `.env.example` documentado y se valida el arranque de la aplicación (por ejemplo con Zod) para fallar rápido con un mensaje claro si falta una variable obligatoria, en vez de descubrirlo horas después cuando falla un envío de correo.',
        keyPoints: [
          'Mantén paridad entre desarrollo, staging y producción usando la misma versión principal de runtime y base de datos.',
          'Versiona `.env.example` sin secretos reales y añade `.env*` (excepto `.env.example`) a `.gitignore`.',
          'Valida todas las variables de entorno al iniciar la app (*fail fast*) y exporta un objeto `env` tipado.',
          'Congela dependencias con el lockfile (`package-lock.json`/`pnpm-lock.yaml`) e instala con `npm ci` en CI/Docker.',
        ],
        codeExample: {
          title: 'Validación tipada de variables de entorno al arranque con Zod',
          language: 'ts',
          code: `import { z } from 'zod';

const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_URL: z.string().url().startsWith('mysql://'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET debe tener al menos 32 caracteres'),
  CORS_ORIGIN: z.string().url(),
});

const parsed = EnvSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('❌ Variables de entorno inválidas:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;`,
        },
      },
      {
        heading: 'Empaquetar tu proyecto en contenedores con Docker',
        body:
          'Piensa en Docker como una caja sellada que guarda tu aplicación junto con las herramientas y la versión exacta que necesita para funcionar en cualquier computadora. El truco para que esas cajas (imágenes) sean ligeras, rápidas de desplegar y seguras consiste en armarlas por etapas (*multi-stage builds*): una etapa `builder` instala todo lo necesario para compilar TypeScript y una etapa final `runner` parte de una caja mínima (como `node:22-alpine`) copiando únicamente el código listo y lo indispensable para ejecutarse.\n\n' +
          'El orden de instrucciones en un `Dockerfile` determina la eficiencia de la caché por capas. Si copias `package.json` y `package-lock.json` antes del código fuente y ejecutas `npm ci`, Docker reutilizará la capa de `node_modules` en cada cambio de código que no toque dependencias, reduciendo reconstrucciones de minutos a segundos.\n\n' +
          'Para entornos locales full-stack, `docker-compose.yml` orquesta múltiples servicios (API, MySQL, Redis) en una red interna aislada con un solo comando (`docker compose up`). Declarar un `healthcheck` en la base de datos y usar `condition: service_healthy` en `depends_on` evita que la API arranque antes de que MySQL acepte conexiones.',
        keyPoints: [
          'Añade un `.dockerignore` excluyendo `node_modules`, `.git`, `.env` y `dist` para acelerar el contexto de build y no filtrar secretos.',
          'Ejecuta el contenedor de producción con un usuario sin privilegios (`USER node`), nunca como `root`.',
          'Asocia volúmenes nombrados (`mysql_data:/var/lib/mysql`) para no perder datos al recrear contenedores.',
          'Usa `condition: service_healthy` en `depends_on` para garantizar orden de arranque confiable entre API y BD.',
        ],
        codeExample: {
          title: 'Dockerfile multi-stage + docker-compose.yml con healthcheck de MySQL',
          language: 'yaml',
          code: `# Dockerfile
# FROM node:22-alpine AS builder
# WORKDIR /app
# COPY package*.json ./
# RUN npm ci
# COPY tsconfig.json ./
# COPY src ./src
# RUN npm run build && npm prune --omit=dev
#
# FROM node:22-alpine AS runner
# ENV NODE_ENV=production
# WORKDIR /app
# COPY --from=builder --chown=node:node /app/node_modules ./node_modules
# COPY --from=builder --chown=node:node /app/dist ./dist
# USER node
# EXPOSE 3000
# CMD ["node", "dist/server.js"]

services:
  db:
    image: mysql:8.4
    restart: unless-stopped
    environment:
      MYSQL_DATABASE: \${MYSQL_DATABASE}
      MYSQL_USER: \${MYSQL_USER}
      MYSQL_PASSWORD: \${MYSQL_PASSWORD}
      MYSQL_ROOT_PASSWORD: \${MYSQL_ROOT_PASSWORD}
    volumes:
      - mysql_data:/var/lib/mysql
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "localhost", "-u", "root", "-p\${MYSQL_ROOT_PASSWORD}"]
      interval: 5s
      timeout: 3s
      retries: 10

  api:
    build: .
    ports:
      - "3000:3000"
    env_file:
      - .env
    depends_on:
      db:
        condition: service_healthy

volumes:
  mysql_data:`,
        },
      },
      {
        heading: 'Trabajar en equipo con Git y revisiones automáticas',
        body:
          'Un buen entorno no termina en Docker: también ordena cómo colaboran varias personas sobre el mismo código sin pisarse el trabajo. Trabajar con ramas cortas de funcionalidad (*feature branches*) que salen de `main` (modelo trunk-based o GitHub Flow) reduce conflictos al juntar cambios y mantiene la versión principal siempre lista para publicarse.\n\n' +
          'Los *Conventional Commits* (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`) permiten entender el propósito de cada cambio de un vistazo, automatizar changelogs y determinar versiones semánticas (SemVer). Al abrir un Pull Request pequeño y enfocado en una sola tarea, las revisiones de código son más rápidas y detectan errores reales de diseño en lugar de perderse en diffs de 2,000 líneas.\n\n' +
          'Automatizar linters (ESLint), formateadores (Prettier) y verificación de tipos (`tsc --noEmit`) mediante scripts de `package.json`, hooks de Git opcionales (Husky + lint-staged) y CI evita debates estéticos en las revisiones para que el equipo concentre su energía en lógica, seguridad y arquitectura.',
        keyPoints: [
          'Mantén PRs pequeños (< 400 líneas cambiadas cuando sea posible) y con una descripción clara del qué, por qué y cómo probarlo.',
          'Diferencia `git merge` (preserva historial de ramas) de `git rebase` (reescribe commits locales para un historial lineal; nunca en ramas compartidas).',
          'Configura scripts consistentes (`dev`, `build`, `lint`, `typecheck`, `test`) para que humanos y CI ejecuten los mismos comandos.',
          'Protege la rama `main` exigiendo que CI pase en verde y al menos una revisión antes de fusionar.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Subir el archivo `.env` o credenciales reales al repositorio Git y luego "borrarlo" en un commit posterior.',
        fix: 'Si un secreto llega al historial de Git debes rotarlo inmediatamente en el proveedor, eliminarlo con `git-filter-repo` si procede y proteger futuros commits con `.gitignore` y escáneres de secretos.',
      },
      {
        mistake: 'Copiar toda la carpeta del proyecto (`COPY . .`) antes de `npm ci` en el Dockerfile sin `.dockerignore`.',
        fix: 'Copia primero `package*.json`, ejecuta `npm ci` para aprovechar caché de capas, excluye `node_modules` y `.env` en `.dockerignore` y usa build multi-stage.',
      },
      {
        mistake: 'Usar `depends_on: [db]` simple asumiendo que el contenedor de MySQL ya está listo para recibir consultas.',
        fix: 'Define un `healthcheck` real en el servicio de BD y declara `condition: service_healthy` en la API, complementándolo con reintentos de conexión al iniciar.',
      },
    ],
    keyTerms: [
      {
        term: 'Multi-stage build',
        definition: 'Técnica de Dockerfile que utiliza etapas intermedias para compilar artefactos y copia solo lo necesario a una imagen final mínima y segura.',
      },
      {
        term: 'Twelve-Factor App',
        definition: 'Conjunto de 12 principios para diseñar aplicaciones SaaS portables, escalables y fáciles de operar (configuración en entorno, logs como streams, paridad dev/prod).',
      },
      {
        term: 'Conventional Commits',
        definition: 'Convención estructurada de mensajes de commit (`tipo(alcance): resumen`) que facilita la lectura del historial, generación de releases y versionado semántico.',
      },
      {
        term: 'Healthcheck',
        definition: 'Sondeo periódico (comando o endpoint HTTP) que verifica si un servicio está realmente operativo para atender tráfico, no solo si su proceso sigue vivo.',
      },
    ],
    selfCheck: [
      {
        question: '¿Por qué es preferible ejecutar `npm ci` en lugar de `npm install` dentro de un Dockerfile o pipeline de CI?',
        answer: '`npm ci` instala exactamente las versiones fijadas en `package-lock.json`, elimina `node_modules` previos para un estado limpio y falla si el lockfile no coincide con `package.json`, garantizando builds 100% reproducibles.',
      },
      {
        question: '¿Qué riesgo implica correr un contenedor Node.js como usuario `root`?',
        answer: 'Si una vulnerabilidad en la aplicación permite ejecución remota de código y existe un escape de contenedor, el atacante heredaría privilegios administrativos completos en lugar de quedar restringido a un usuario sin permisos.',
      },
      {
        question: '¿Por qué nunca debes hacer `git rebase` sobre commits que ya están en una rama compartida con otros compañeros?',
        answer: 'Rebase reescribe los hashes de los commits; si otros miembros ya basaron trabajo en los hashes anteriores, provocará historiales divergentes, conflictos duplicados y pérdida accidental de cambios al forzar un push.',
      },
    ],
    resources: [
      {
        title: 'Docker Documentation — Build Best Practices',
        url: 'https://docs.docker.com/build/building/best-practices/',
        type: 'docs',
      },
      {
        title: 'The Twelve-Factor App Methodology',
        url: 'https://12factor.net/es/',
        type: 'guide',
      },
      {
        title: 'Conventional Commits 1.0.0 Specification',
        url: 'https://www.conventionalcommits.org/es/v1.0.0/',
        type: 'spec',
      },
    ],
  },

  'p3-cms-implementation': {
    topicId: 'p3-cms-implementation',
    readingMinutes: 18,
    simpleExplanation:
      'Un CMS es una herramienta para crear, editar y publicar textos, fotos y artículos en una página web usando un panel sencillo, igual que si escribieras en un documento. Sirve para que cualquier persona del equipo actualice el sitio en minutos sin tener que pedirle a un programador que cambie el código.',
    realLifeAnalogy:
      'Piénsalo como la mesa de edición de un periódico o revista: los redactores escriben sus notas, suben fotos y corrigen títulos desde un panel privado, y el editor decide cuándo salen publicadas, sin necesidad de entrar a operar la imprenta gigante.',
    sections: [
      {
        heading: 'CMS todo-en-uno o separado: cómo elegir el ideal',
        body:
          'Un Sistema de Gestión de Contenido (CMS) separa la tarea de escribir y publicar información (textos, imágenes, SEO, revisiones) del trabajo diario de programar. En un CMS tradicional o monolítico como WordPress o Drupal, el mismo sistema incluye todo: el panel de edición, la base de datos y las plantillas visuales de la página. Eso permite lanzar muy rápido blogs, sitios de empresa o tiendas pequeñas donde alguien quiere editar sin depender de desarrolladores.\n\n' +
          'En cambio, un CMS Headless (como Strapi, Directus, Contentful o Sanity) conserva únicamente el panel editorial y el almacenamiento estructurado, exponiendo el contenido por API REST o GraphQL. El frontend se construye con total libertad en React, Next.js, Astro o incluso una app móvil nativa, logrando mejor rendimiento, menor superficie de ataque y reutilización omnicanal del mismo contenido.\n\n' +
          'La decisión no es ideológica sino económica y técnica: si un equipo pequeño necesita lanzar un sitio informativo rápido con presupuesto acotado y plugins probados, un CMS monolítico bien endurecido es racional; si el contenido debe alimentar simultáneamente web, app móvil, pantallas y un diseño completamente a medida con Core Web Vitals exigentes, un CMS Headless suele rendir mejor a mediano plazo.',
        keyPoints: [
          'CMS monolítico: menor costo inicial y ecosistema gigante de plugins, pero mayor acoplamiento y riesgo por plugins desactualizados.',
          'CMS Headless: máxima flexibilidad frontend, entrega omnicanal y seguridad por desacoplamiento, pero requiere construir la capa de presentación.',
          'CMS híbrido/autoalojado (Directus/Strapi) da control total de base de datos; SaaS (Sanity/Contentful) reduce operación a cambio de cuota por uso.',
          'Evalúa siempre el flujo editorial real del cliente: vistas previas en vivo, programación de publicaciones y permisos por rol.',
        ],
      },
      {
        heading: 'Ordenar tus contenidos para editar fácil y salir en Google',
        body:
          'El error más común al armar un CMS es crear un cuadro gigante de texto libre donde se mezcla diseño con contenido. Un buen modelado de contenido funciona como fichas ordenadas y reutilizables (`Article`, `Author`, `Category`, `Media`, `SeoMeta`), cada una con sus campos claros, datos obligatorios y límites de largo pensados para que nada se desborde en el diseño.\n\n' +
          'Separar taxonomías (`Category` jerárquica o `Tag` plana) y crear un componente reutilizable de SEO (`metaTitle`, `metaDescription`, `canonicalUrl`, `ogImage`, `noIndex`) asegura consistencia en motores de búsqueda y tarjetas al compartir en redes sociales. Además, los *slugs* únicos e inmutables (con tabla de redirecciones `301` si cambian) protegen el posicionamiento orgánico acumulado.\n\n' +
          'El ciclo editorial (`draft` → `in_review` → `scheduled` → `published` → `archived`) debe reflejarse en permisos estrictos: los redactores crean borradores, los editores aprueban y publican, y la API pública únicamente expone registros en estado `published` con fecha efectiva alcanzada.',
        keyPoints: [
          'Modela contenido semántico (datos puros) y evita guardar clases CSS o estilos en línea dentro de campos editoriales.',
          'Exige slugs únicos por colección y gestiona redirecciones `301` cuando un editor renombre una URL ya indexada.',
          'Configura validación de relaciones y dimensiones recomendadas de imágenes (alt text obligatorio para accesibilidad y SEO).',
          'Mantén las vistas previas de borradores detrás de un token temporal firmado o ruta protegida nunca indexable.',
        ],
        codeExample: {
          title: 'Consumo tipado de un Headless CMS (estilo Strapi) con caché y SEO',
          language: 'ts',
          code: `export interface CmsSeoMeta {
  metaTitle: string;
  metaDescription: string;
  canonicalUrl?: string;
  noIndex?: boolean;
}

export interface CmsArticle {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  bodyMarkdown: string;
  publishedAt: string;
  author: { name: string; role: string };
  category: { slug: string; name: string };
  seo: CmsSeoMeta;
}

export async function fetchPublishedArticles(cmsBaseUrl: string, apiToken: string): Promise<CmsArticle[]> {
  const url = new URL('/api/articles', cmsBaseUrl);
  url.searchParams.set('status', 'published');
  url.searchParams.set('populate[author][fields]', 'name,role');
  url.searchParams.set('populate[category][fields]', 'slug,name');
  url.searchParams.set('populate[seo]', '*');
  url.searchParams.set('sort', 'publishedAt:desc');
  url.searchParams.set('pagination[pageSize]', '20');

  const res = await fetch(url, {
    headers: { Authorization: \`Bearer \${apiToken}\` },
    signal: AbortSignal.timeout(5000),
  });

  if (!res.ok) {
    throw new Error(\`CMS respondió HTTP \${res.status} al cargar artículos\`);
  }

  const payload = (await res.json()) as { data: CmsArticle[] };
  return payload.data;
}`,
        },
      },
      {
        heading: 'Avisos automáticos para actualizar la web y mantenerla segura',
        body:
          'Cuando una página web guarda copias rápidas (caché) de un CMS Headless para cargar al instante, editar un artículo no se refleja solo en el sitio público a menos que alguien le avise. Para eso existen los *webhooks* (avisos automáticos por internet): al publicar, editar o retirar una nota, el CMS envía un `POST` firmado hacia tu sitio o proceso de publicación para actualizar únicamente esa página (ISR / purga de caché) sin reconstruir todo el proyecto.\n\n' +
          'Debido a que cualquier webhook es un endpoint público, debe verificarse su autenticidad mediante una firma HMAC-SHA256 sobre el cuerpo crudo usando un secreto compartido y comparación en tiempo constante (`crypto.timingSafeEqual`). Sin esta verificación, un tercero podría inundar el endpoint provocando reconstrucciones costosas (denegación de servicio económica).\n\n' +
          'En seguridad operativa, tanto en WordPress como en CMS Headless aplican los mismos pilares: principio de mínimo privilegio en tokens de API (solo lectura para el frontend público), MFA obligatorio para editores y administradores, actualizaciones regulares de core/plugins, eliminación de extensiones abandonadas y respaldos automatizados verificados periódicamente restaurándolos en un entorno de prueba.',
        keyPoints: [
          'Usa tokens de API de solo lectura en el frontend y nunca expongas tokens de escritura en código cliente.',
          'Verifica siempre la firma HMAC de cada webhook con `timingSafeEqual` antes de disparar revalidaciones o builds.',
          'Purga caché de forma granular por etiqueta o slug (`article:mi-slug`) para equilibrar frescura y baja latencia.',
          'Un respaldo que nunca se ha probado restaurar no garantiza recuperación ante incidentes o ransomware.',
        ],
        codeExample: {
          title: 'Endpoint receptor de webhook del CMS con validación HMAC en Node.js',
          language: 'ts',
          code: `import crypto from 'node:crypto';
import type { Request, Response } from 'express';

export function verifyCmsSignature(rawBody: Buffer, signatureHeader: string, secret: string): boolean {
  const expected = crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
  const receivedBuf = Buffer.from(signatureHeader, 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');

  if (receivedBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(receivedBuf, expectedBuf);
}

export async function handleCmsWebhook(req: Request, res: Response, rawBody: Buffer) {
  const signature = req.header('x-cms-signature') ?? '';
  const secret = process.env.CMS_WEBHOOK_SECRET ?? '';

  if (!secret || !verifyCmsSignature(rawBody, signature, secret)) {
    return res.status(401).json({ error: 'Firma de webhook inválida' });
  }

  const event = JSON.parse(rawBody.toString('utf8')) as {
    event: 'entry.publish' | 'entry.update' | 'entry.unpublish';
    model: string;
    entry: { slug?: string };
  };

  if (event.model === 'article' && event.entry.slug) {
    // Aquí disparas revalidación ISR o purga de caché CDN por etiqueta
    console.log(\`Revalidando ruta /blog/\${event.entry.slug} por \${event.event}\`);
  }

  return res.status(200).json({ received: true });
}`,
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Exponer borradores o campos privados del CMS porque el endpoint público devuelve toda la colección sin filtrar estado.',
        fix: 'Configura permisos por rol en el CMS y fuerza filtros de `status = published` en el servidor o token público; protege previews con firma temporal.',
      },
      {
        mistake: 'Guardar maquetación rígida (HTML crudo con estilos en línea) dentro de un CMS Headless.',
        fix: 'Usa tipos de contenido estructurados o bloques semánticos (texto, cita, galería, callout) que el frontend renderice con los componentes del sistema de diseño.',
      },
      {
        mistake: 'Instalar decenas de plugins gratuitos sin mantenimiento en un CMS monolítico o dejar webhooks sin firma HMAC.',
        fix: 'Minimiza plugins, audita permisos, habilita MFA, programa actualizaciones/respaldos y valida cada webhook entrante con firma criptográfica.',
      },
    ],
    keyTerms: [
      {
        term: 'Headless CMS',
        definition: 'Gestor de contenido desacoplado que separa el repositorio editorial (backoffice + API REST/GraphQL) de la capa visual de presentación.',
      },
      {
        term: 'Slug',
        definition: 'Identificador textual legible y único usado en URLs amigables para SEO (por ejemplo, `arquitectura-rest-node`), derivado normalmente del título.',
      },
      {
        term: 'Webhook',
        definition: 'Notificación HTTP `POST` automática que un servicio envía a otro cuando ocurre un evento específico (ej. publicar un artículo).',
      },
      {
        term: 'ISR (Incremental Static Regeneration)',
        definition: 'Estrategia que combina páginas estáticas cacheadas con regeneración selectiva en segundo plano cuando expira un TTL o llega un webhook.',
      },
    ],
    selfCheck: [
      {
        question: '¿En qué escenario real recomendarías WordPress en vez de un CMS Headless?',
        answer: 'Cuando un cliente con presupuesto limitado necesita lanzar un sitio editorial o corporativo estándar en pocas semanas, depende de un editor visual familiar y plugins consolidados, y no requiere distribuir ese contenido a apps móviles ni interfaces altamente personalizadas.',
      },
      {
        question: '¿Por qué es peligroso comparar firmas HMAC de webhooks usando el operador `===` en lugar de `crypto.timingSafeEqual`?',
        answer: 'La comparación estándar puede detenerse en el primer carácter distinto, filtrando micro-diferencias de tiempo (*timing attack*) que en teoría ayudan a adivinar la firma. `timingSafeEqual` compara ambos buffers en tiempo constante.',
      },
      {
        question: '¿Qué debes hacer en el CMS si un editor necesita cambiar el slug de una página que ya recibe tráfico orgánico?',
        answer: 'Registrar una redirección permanente HTTP `301` desde la URL anterior hacia la nueva y actualizar la etiqueta `canonical`, evitando errores `404` y preservando la autoridad SEO acumulada.',
      },
    ],
    resources: [
      {
        title: 'Strapi 5 Official Documentation',
        url: 'https://docs.strapi.io/',
        type: 'docs',
      },
      {
        title: 'WordPress Developer Resources & Security',
        url: 'https://developer.wordpress.org/advanced-administration/security/',
        type: 'guide',
      },
      {
        title: 'MDN — HTTP Redirections (301/302)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Redirections',
        type: 'docs',
      },
    ],
  },

  'p3-service-design-trends': {
    topicId: 'p3-service-design-trends',
    readingMinutes: 23,
    simpleExplanation:
      'Diseñar servicios modernos consiste en decidir cómo dividir una aplicación grande en piezas manejables y cómo hacer que se comuniquen entre sí sin enredarse. Esto ayuda a que un producto siga creciendo, atienda a más personas y sea fácil de vigilar cuando algo se pone lento.',
    realLifeAnalogy:
      'Es como organizar una cocina profesional grande: al principio una sola persona puede hacer todo en un mostrador, pero cuando llegan muchos clientes conviene separar estaciones (fríos, parrilla, postres) con comandas claras y un supervisor que detecte rápido dónde se está atorando un pedido.',
    sections: [
      {
        heading: '¿Una sola pieza ordenada o varios servicios separados?',
        body:
          'Los microservicios (partir el servidor en muchas mini-aplicaciones independientes) suenan atractivos porque cada una se actualiza y crece por separado, pero traen mucho trabajo extra: mensajes que viajan por red, fallas a medias, varios pipelines y seguimiento más difícil. Por eso hoy se recomienda empezar con un *monolito modular*: una sola aplicación desplegada junta, pero ordenada por dentro en módulos claros con fronteras bien definidas y sin mezclar sus tablas a ciegas.\n\n' +
          'Un monolito modular permite iterar rápido con un equipo pequeño o mediano y refactorizar fronteras de negocio con seguridad de tipos. Solo conviene extraer un microservicio cuando existe una necesidad comprobada: un dominio con perfil de escalado radicalmente distinto (ej. transcodificación de video), requisitos regulatorios de aislamiento o múltiples equipos bloqueándose al desplegar.\n\n' +
          'Por otro lado, la arquitectura *serverless* (funciones FaaS y servicios administrados) resulta óptima para cargas intermitentes, webhooks, tareas programadas y prototipos con bajo tráfico inicial, pagando solo por ejecución. Su contrapartida incluye *cold starts*, límites de duración y posible dependencia del proveedor (*vendor lock-in*) si la lógica de negocio se acopla demasiado a APIs propietarias.',
        keyPoints: [
          'Si un equipo no domina observabilidad ni automatización CI/CD, adoptar microservicios prematuros frena la entrega (*distributed monolith*).',
          'Un monolito modular bien separado permite extraer un servicio en el futuro sin reescribir las reglas de dominio.',
          'Evalúa cada decisión arquitectónica mediante ADRs (Architecture Decision Records) que documenten contexto, alternativas y riesgos.',
          'Serverless destaca en tráfico impredecible y eventos puntuales; contenedores persistentes convienen para tráfico alto constante o baja latencia estricta.',
        ],
      },
      {
        heading: 'Formas en que las piezas del sistema se pasan mensajes',
        body:
          'Así como no usas la misma carta formal para saludar a un amigo que para firmar un contrato, tampoco hay una única forma de comunicar servicios. REST sobre HTTP/JSON es el estándar más fácil y compatible para APIs públicas, operaciones básicas y caché en navegador o CDN. GraphQL resulta útil cuando distintos clientes (web, móvil, paneles) necesitan combinaciones muy diferentes de datos y quieren pedir justo lo que les falta en un solo viaje; a cambio, obliga a controlar qué tan complejas son las consultas, cómo se cachean y evitar repetir lecturas (problema N+1) con DataLoaders.\n\n' +
          'En comunicación interna servicio-a-servicio de alto rendimiento, gRPC (sobre HTTP/2 y Protocol Buffers binarios) ofrece contratos estrictos, menor tamaño de mensaje y streaming bidireccional. Cuando la operación no requiere respuesta inmediata —como enviar facturas, procesar imágenes o actualizar estadísticas— conviene desacoplar mediante eventos asíncronos y colas de mensajes (RabbitMQ, Kafka, SQS), mejorando la resiliencia ante caídas temporales del consumidor.\n\n' +
          'En ecosistemas multicanal, el patrón **BFF (Backend for Frontend)** interpone una capa delgada detrás del API Gateway específica para cada tipo de cliente (un BFF móvil ligero que agrega datos y comprime payloads, y un BFF web con vistas más ricas), evitando inflar los microservicios internos con lógica de presentación.',
        keyPoints: [
          'Usa REST cuando la caché HTTP estándar, simplicidad y amplia compatibilidad sean prioridad.',
          'Adopta GraphQL con límites de profundidad/complejidad (`query depth`) y caché de consultas cuando los clientes compongan grafos variables.',
          'En colas y webhooks, diseña consumidores **idempotentes** porque la red garantiza entrega *at-least-once*, no *exactly-once*.',
          'Un BFF evita que la app móvil tenga que hacer 6 llamadas secuenciales para renderizar una sola pantalla.',
        ],
        codeExample: {
          title: 'Esquema GraphQL orientado a BFF con paginación y mutación idempotente',
          language: 'graphql',
          code: `scalar DateTime

enum OrderStatus {
  PENDING
  PREPARING
  IN_TRANSIT
  DELIVERED
}

type OrderSummary {
  id: ID!
  status: OrderStatus!
  totalCents: Int!
  etaMinutes: Int
  updatedAt: DateTime!
}

type OrderEdge {
  cursor: String!
  node: OrderSummary!
}

type OrderConnection {
  edges: [OrderEdge!]!
  hasNextPage: Boolean!
}

type Query {
  myOrders(status: OrderStatus, first: Int = 20, after: String): OrderConnection!
}

input CreateDeliveryInput {
  idempotencyKey: ID!
  addressId: ID!
  packageWeightGrams: Int!
}

type Mutation {
  createDelivery(input: CreateDeliveryInput!): OrderSummary!
}`,
        },
      },
      {
        heading: 'Vigilar la salud del sistema para detectar fallas a tiempo',
        body:
          'Cuando un sistema tiene varias piezas trabajando juntas, revisar mensajes sueltos en una sola computadora ya no alcanza. La observabilidad es simplemente tener buenos tableros e historiales para entender qué pasa por dentro sin adivinar, apoyándose en tres herramientas complementarias: **logs estructurados** (bitácora de eventos en JSON con contexto), **métricas** (números que muestran velocidad, errores y carga) y **trazas distribuidas** (el mapa completo del viaje de una petición a través de gateway, BFF, servicios y base de datos).\n\n' +
          'El pegamento práctico que puedes aplicar desde hoy es propagar un `x-correlation-id` (o `traceparent` siguiendo el estándar W3C Trace Context) desde la primera petición en el gateway hacia cada servicio, consulta y evento en cola. Así, cuando un usuario reporta un fallo, filtrar por ese único identificador reconstruye toda la historia de la transacción.\n\n' +
          'Para alinear ingeniería con negocio se definen **SLI** (indicador medible, ej. porcentaje de peticiones HTTP exitosas menores a 300 ms) y **SLO** (objetivo interno, ej. 99.9% mensual). Medir estos objetivos evita alertas ruidosas y ayuda a decidir con datos cuándo priorizar confiabilidad frente a nuevas funcionalidades.',
        keyPoints: [
          'Las métricas dicen *qué* se degradó y cuánto; las trazas muestran *dónde* ocurre el cuello de botella; los logs explican *por qué* falló.',
          'Emite logs en JSON de una sola línea por evento para que herramientas como Loki, Datadog o CloudWatch puedan indexarlos.',
          'Propaga `x-request-id` / `traceparent` en cada petición HTTP saliente y devuélvelo en la respuesta para soporte.',
          'Monitorea percentiles (`p95`, `p99`) de latencia en lugar de solo promedios, ya que el promedio oculta a los usuarios más afectados.',
        ],
        codeExample: {
          title: 'Middleware de Correlation ID y logging JSON estructurado (estilo pino/OpenTelemetry)',
          language: 'ts',
          code: `import crypto from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';

export function observabilityMiddleware(req: Request, res: Response, next: NextFunction) {
  const incomingId = req.header('x-correlation-id');
  const correlationId = incomingId && incomingId.length <= 64 ? incomingId : crypto.randomUUID();
  const startedAt = performance.now();

  res.locals.correlationId = correlationId;
  res.setHeader('x-correlation-id', correlationId);

  res.on('finish', () => {
    const durationMs = Number((performance.now() - startedAt).toFixed(2));
    const logEntry = {
      level: res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info',
      timestamp: new Date().toISOString(),
      service: 'orders-bff',
      correlationId,
      method: req.method,
      route: req.route?.path ?? req.path,
      statusCode: res.statusCode,
      durationMs,
    };
    console.log(JSON.stringify(logEntry));
  });

  next();
}`,
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Adoptar microservicios desde el inicio compartiendo la misma base de datos entre varios servicios.',
        fix: 'Inicia con un monolito modular. Si extraes un servicio, cada uno debe ser dueño exclusivo de sus datos y comunicarse solo por contratos (API o eventos).',
      },
      {
        mistake: 'Encadenar llamadas síncronas largas (`A → B → C → D`) para operaciones que no necesitan respuesta inmediata.',
        fix: 'Desacopla efectos secundarios (correos, reportes, analítica, notificaciones) con eventos asíncronos y colas con *dead-letter queue* (DLQ).',
      },
      {
        mistake: 'Alertar sobre métricas promedio de latencia o logs en texto libre sin `correlationId`.',
        fix: 'Usa logs JSON estructurados, propaga `correlationId`/`traceparent` y define alertas sobre SLI/SLO usando percentiles `p95`/`p99`.',
      },
    ],
    keyTerms: [
      {
        term: 'BFF (Backend for Frontend)',
        definition: 'Patrón arquitectónico que provee un servicio adaptador específico por canal (web, móvil, IoT) para simplificar y optimizar el consumo de APIs internas.',
      },
      {
        term: 'ADR (Architecture Decision Record)',
        definition: 'Documento breve y versionado en el repo que captura una decisión técnica relevante, su contexto, alternativas evaluadas y consecuencias.',
      },
      {
        term: 'SLI / SLO',
        definition: 'SLI es la métrica que mide la calidad real de un servicio (ej. latencia o disponibilidad); SLO es el objetivo comprometido para esa métrica.',
      },
      {
        term: 'Dead-Letter Queue (DLQ)',
        definition: 'Cola secundaria donde terminan los mensajes asíncronos que fallaron repetidamente para inspeccionarlos y reprocesarlos sin bloquear el flujo principal.',
      },
    ],
    selfCheck: [
      {
        question: '¿Qué diferencia existe entre un monolito modular y un sistema de microservicios en términos de límites de dominio?',
        answer: 'Ambos exigen límites de dominio limpios y bajo acoplamiento; la diferencia es el modelo de despliegue: el monolito modular mantiene esos límites dentro de un único proceso con llamadas en memoria y transacciones locales, mientras que los microservicios los despliegan como procesos independientes comunicados por red.',
      },
      {
        question: '¿Por qué un consumidor de cola de mensajes debe ser idempotente?',
        answer: 'Porque en redes distribuidas los brokers suelen garantizar entrega "al menos una vez" (*at-least-once*). Si un mensaje se entrega dos veces por un timeout de confirmación, un consumidor idempotente (que verifica un `eventId` o `idempotencyKey`) evita cobrar o registrar dos veces.',
      },
      {
        question: '¿Qué resuelve exactamente propagar un `correlationId` en un sistema distribuido?',
        answer: 'Permite correlacionar todos los logs y trazas emitidos por distintos servicios durante el procesamiento de una misma petición del usuario, acelerando drásticamente el diagnóstico de fallos y cuellos de botella.',
      },
    ],
    resources: [
      {
        title: 'GraphQL Official Documentation & Best Practices',
        url: 'https://graphql.org/learn/',
        type: 'docs',
      },
      {
        title: 'OpenTelemetry Documentation (Logs, Metrics, Traces)',
        url: 'https://opentelemetry.io/docs/',
        type: 'docs',
      },
      {
        title: 'W3C Trace Context Specification',
        url: 'https://www.w3.org/TR/trace-context/',
        type: 'spec',
      },
    ],
  },

  'p4-mysql-relational': {
    topicId: 'p4-mysql-relational',
    readingMinutes: 24,
    simpleExplanation:
      'MySQL es una base de datos relacional que guarda información muy ordenada en tablas conectadas entre sí, ideal para usuarios, productos, inscripciones o pagos. Sirve para almacenar miles o millones de datos sin repetirlos y encontrarlos con rapidez y exactitud.',
    realLifeAnalogy:
      'Imagina varias hojas de cálculo inteligentes conectadas entre sí: en una tienes la lista de alumnos, en otra las materias y en otra las inscripciones usando solo el número de folio. Si cambia el correo de un alumno, lo actualizas en una sola casilla y todo el sistema se entera.',
    sections: [
      {
        heading: 'Organizar tus datos en tablas conectadas sin repetirlos',
        body:
          'El modelo relacional funciona como varias tablas ordenadas en filas y columnas que se conectan usando identificadores únicos (`PRIMARY KEY`) y referencias a otra tabla (`FOREIGN KEY`). Normalizar hasta la Tercera Forma Normal (3FN) es una serie de reglas simples para no repetir información innecesaria: en 1FN cada casilla guarda un solo dato; en 2FN los datos dependen de toda la llave principal (útil cuando se combinan dos columnas); y en 3FN ningún dato común depende de otro dato común.\n\n' +
          'Normalizar importa porque evita anomalías de inserción, actualización y borrado. Si el nombre y correo del profesor se repitieran en cada inscripción, corregir una errata obligaría a actualizar miles de filas y cualquier fallo dejaría el sistema inconsistente. Separar entidades (`students`, `courses`, `enrollments`) y delegar las reglas críticas al motor (`NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY`) protege los datos incluso si dos aplicaciones distintas escriben en la misma base.\n\n' +
          'También conviene elegir tipos de datos precisos: `DECIMAL(10,2)` para importes monetarios (nunca `FLOAT` por errores de redondeo binario), `DATETIME`/`TIMESTAMP` en UTC para fechas y `CHAR`/`VARCHAR` con `utf8mb4` para soportar correctamente acentos y emojis.',
        keyPoints: [
          'Usa `ENGINE=InnoDB` y `utf8mb4` en MySQL para obtener transacciones ACID, llaves foráneas y soporte Unicode completo.',
          'Define explícitamente `ON DELETE` (`RESTRICT`, `CASCADE` o `SET NULL`) en cada llave foránea según las reglas del negocio.',
          'Prefiere `DECIMAL` para dinero y UTC para almacenamiento temporal; formatea la zona horaria solo en la presentación.',
          'Usa claves compuestas o restricciones `UNIQUE (student_id, course_id)` para impedir inscripciones duplicadas a nivel de motor.',
        ],
        codeExample: {
          title: 'DDL normalizado en MySQL 8.4 con integridad referencial y restricciones',
          language: 'sql',
          code: `CREATE TABLE students (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(191) NOT NULL UNIQUE,
  full_name VARCHAR(150) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE courses (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,
  title VARCHAR(160) NOT NULL,
  capacity SMALLINT UNSIGNED NOT NULL,
  enrolled_count SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  CONSTRAINT chk_capacity_non_negative CHECK (capacity > 0),
  CONSTRAINT chk_enrolled_within_capacity CHECK (enrolled_count <= capacity)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE enrollments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  student_id BIGINT UNSIGNED NOT NULL,
  course_id BIGINT UNSIGNED NOT NULL,
  term CHAR(5) NOT NULL, -- Ej: '2026B'
  final_grade DECIMAL(5,2) NULL,
  status ENUM('active', 'dropped', 'completed') NOT NULL DEFAULT 'active',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT uq_student_course_term UNIQUE (student_id, course_id, term),
  CONSTRAINT chk_grade_range CHECK (final_grade IS NULL OR (final_grade >= 0 AND final_grade <= 100)),
  CONSTRAINT fk_enrollments_student FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE RESTRICT,
  CONSTRAINT fk_enrollments_course FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE RESTRICT,
  INDEX idx_enrollments_term_course (term, course_id, status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
        },
      },
      {
        heading: 'Cómo hacer preguntas y reportes combinando tablas',
        body:
          'Una gran ventaja de SQL moderno (MySQL 8+) es pedir resúmenes y reportes directamente a la base de datos donde ya viven los datos, en vez de descargar miles de filas a Node.js para hacer sumas a mano. Los `INNER JOIN` cruzan tablas devolviendo solo lo que coincide en ambos lados, mientras que `LEFT JOIN` conserva todas las filas de la tabla izquierda aunque no tengan pareja (ideal para ver materias sin alumnos inscritos).\n\n' +
          'Las *Common Table Expressions* (`WITH ... AS`) reemplazan subconsultas anidadas difíciles de leer por pasos lógicos encadenados y reutilizables. A su vez, las *window functions* (`ROW_NUMBER()`, `RANK()`, `SUM() OVER(...)`, `LAG()`) calculan rankings, acumulados o comparativas contra filas vecinas sin colapsar el resultado como lo hace `GROUP BY`.\n\n' +
          'En aplicaciones backend, el problema de rendimiento más habitual es el **N+1**: ejecutar 1 consulta para listar N registros y luego N consultas adicionales dentro de un bucle para obtener sus relaciones. Resolverlo mediante `JOIN` o consultas agrupadas con `WHERE id IN (...)` reduce drásticamente los viajes de red.',
        keyPoints: [
          'Filtra con `WHERE` antes de agrupar y reserva `HAVING` únicamente para condiciones sobre agregados (`COUNT`, `AVG`, `SUM`).',
          'Evita `SELECT *` en código de producción: pide solo las columnas necesarias para ahorrar red y habilitar índices cubrientes (*covering index*).',
          'Usa `LEFT JOIN` + `WHERE right_table.id IS NULL` o `NOT EXISTS` para encontrar registros huérfanos o sin actividad.',
          'Las window functions (`RANK() OVER (PARTITION BY ...)`) permiten rankings por grupo en una sola pasada SQL.',
        ],
        codeExample: {
          title: 'Reporte académico con CTE y Window Function (ranking por materia)',
          language: 'sql',
          code: `WITH student_averages AS (
  SELECT
    e.term,
    c.code AS course_code,
    s.full_name,
    e.final_grade,
    ROUND(AVG(e.final_grade) OVER (PARTITION BY e.term, e.course_id), 2) AS course_avg,
    DENSE_RANK() OVER (
      PARTITION BY e.term, e.course_id
      ORDER BY e.final_grade DESC
    ) AS rank_in_course
  FROM enrollments e
  INNER JOIN students s ON s.id = e.student_id
  INNER JOIN courses c ON c.id = e.course_id
  WHERE e.term = '2026B'
    AND e.status = 'completed'
    AND e.final_grade IS NOT NULL
)
SELECT
  course_code,
  full_name,
  final_grade,
  course_avg,
  rank_in_course
FROM student_averages
WHERE rank_in_course <= 3
ORDER BY course_code, rank_in_course;`,
        },
      },
      {
        heading: 'Hacer búsquedas rápidas con índices y revisar el rendimiento',
        body:
          'Un índice funciona igual que el índice al final de un libro: sin él, MySQL tiene que hojear página por página toda la tabla (*full table scan*, `type: ALL`) para encontrar lo que buscas. Un índice B-Tree ordena las claves en una estructura de árbol para saltar casi directo al resultado en tiempo logarítmico `O(log n)`. En índices que combinan varias columnas, la **regla del prefijo más a la izquierda** decide qué consultas se aprovechan: un índice `(term, course_id, status)` acelera búsquedas por `(term)`, `(term, course_id)` o los tres juntos, pero no ayuda si solo buscas por `status`.\n\n' +
          'El orden óptimo de columnas en un índice compuesto suele seguir la heurística ESR (*Equality, Sort, Range*): primero columnas comparadas por igualdad (`=`), luego columnas de `ORDER BY`, y al final filtros de rango (`>`, `BETWEEN`). Además, nunca envuelvas la columna indexada en una función (`WHERE YEAR(created_at) = 2026`), porque impide usar el árbol B-Tree; escribe un rango equivalente (`created_at >= "2026-01-01" AND created_at < "2027-01-01"`).\n\n' +
          'Antes de "adivinar" índices, inspecciona la consulta con `EXPLAIN` (o `EXPLAIN ANALYZE` en MySQL 8+). Cada índice extra acelera lecturas pero penaliza `INSERT`, `UPDATE` y `DELETE` y ocupa memoria en el InnoDB Buffer Pool, por lo que deben crearse solo para consultas reales y frecuentes.',
        keyPoints: [
          'En `EXPLAIN`, vigila `type` (`const`, `ref`, `range` son saludables; `ALL` indica escaneo completo), `key`, `rows` y `Extra` (`Using index` = covering index, `Using filesort` = ordenamiento extra).',
          'Aplica la regla del prefijo izquierdo y ESR al diseñar índices compuestos.',
          'Mantén consultas *SARGable*: no apliques funciones aritméticas o de fecha sobre la columna indexada dentro del `WHERE`.',
          'Usa `EXPLAIN ANALYZE` en staging para medir filas reales examinadas y tiempo efectivo de ejecución.',
        ],
        codeExample: {
          title: 'Transacción ACID con bloqueo pesimista (FOR UPDATE) y consulta parametrizada',
          language: 'sql',
          code: `-- Control de cupo atómico para evitar sobreinscripción concurrente
START TRANSACTION;

SELECT id, capacity, enrolled_count
FROM courses
WHERE id = ?
FOR UPDATE;

-- En el backend se valida enrolled_count < capacity dentro de la transacción:
-- Si hay cupo:
INSERT INTO enrollments (student_id, course_id, term, status)
VALUES (?, ?, ?, 'active');

UPDATE courses
SET enrolled_count = enrolled_count + 1
WHERE id = ?;

COMMIT;
-- Ante cualquier error o falta de cupo: ROLLBACK;

-- Inspección de plan de ejecución:
EXPLAIN ANALYZE
SELECT id, student_id, status
FROM enrollments
WHERE term = '2026B' AND course_id = 42 AND status = 'active';`,
        },
      },
      {
        heading: 'Operaciones seguras todo-o-nada, protección y respaldos',
        body:
          'Una transacción agrupa varios pasos en SQL para que ocurran todos juntos o no ocurra ninguno —por ejemplo, restar un cupo y registrar al alumno al mismo tiempo— siguiendo las reglas **ACID**: Atomicidad (todo o nada), Consistencia (las reglas siempre se respetan), Aislamiento (dos personas al mismo tiempo no se estropean el dato) y Durabilidad (tras confirmar con `COMMIT`, el cambio sigue ahí aunque se vaya la luz). Si dos estudiantes piden el último lugar en el mismo instante, usar `SELECT ... FOR UPDATE` dentro de la transacción evita que ambos lo aparten (*race condition*).\n\n' +
          'En seguridad, la SQL Injection ocurre cuando se concatenan cadenas provenientes del usuario directamente en la consulta SQL. La defensa definitiva y universal consiste en usar **consultas parametrizadas** (*prepared statements*) en las cuales el driver envía el SQL y los valores por separado, impidiendo que un dato cambie la sintaxis de la consulta. Para respaldos lógicos, `mysqldump --single-transaction` permite obtener copias consistentes de tablas InnoDB sin bloquear lecturas ni escrituras.',
        keyPoints: [
          'Mantén las transacciones lo más cortas posible: nunca hagas llamadas HTTP externas ni esperas de usuario entre `START TRANSACTION` y `COMMIT`.',
          'Parametriza el 100% de valores de usuario en el driver (`?` en `mysql2`) o mediante un query builder/ORM configurado de forma segura.',
          'Para nombres dinámicos de columna u `ORDER BY` (que no admiten placeholders `?`), valida estrictamente contra una lista blanca (`allowlist`).',
          'Ejecuta respaldos con `mysqldump --single-transaction --routines --triggers` y prueba restauraciones periódicamente.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Aplicar funciones sobre columnas indexadas (`WHERE DATE(created_at) = "2026-05-01"`) provocando escaneos completos.',
        fix: 'Reescribe el filtro como rango SARGable (`created_at >= "2026-05-01 00:00:00" AND created_at < "2026-05-02 00:00:00"`) para que MySQL use el índice B-Tree.',
      },
      {
        mistake: 'Usar `FLOAT` o `DOUBLE` para precios y saldos financieros, generando errores como `0.1 + 0.2 = 0.30000000000000004`.',
        fix: 'Usa `DECIMAL(12, 2)` (o almacena centavos enteros en `BIGINT`) para aritmética financiera exacta.',
      },
      {
        mistake: 'Concatenar variables en strings SQL o validar cupo/saldo fuera de una transacción con bloqueo.',
        fix: 'Usa siempre *prepared statements* y encierra lecturas-validación-actualizaciones críticas en transacciones `InnoDB` con `FOR UPDATE` o `UPDATE ... WHERE stock >= ?`.',
      },
    ],
    keyTerms: [
      {
        term: 'Tercera Forma Normal (3FN)',
        definition: 'Regla de diseño relacional donde cada columna no clave depende directamente de la llave primaria completa y no de otra columna no clave.',
      },
      {
        term: 'ACID',
        definition: 'Conjunto de cuatro garantías transaccionales (Atomicidad, Consistencia, Aislamiento y Durabilidad) que preservan la integridad de los datos.',
      },
      {
        term: 'Regla del prefijo más a la izquierda',
        definition: 'Propiedad de los índices compuestos B-Tree por la cual MySQL solo puede aprovechar el índice si la consulta filtra desde la primera columna declarada.',
      },
      {
        term: 'Prepared Statement',
        definition: 'Consulta SQL precompilada donde los parámetros del usuario viajan separados de la estructura de la sentencia, erradicando SQL Injection.',
      },
    ],
    selfCheck: [
      {
        question: 'Si tienes un índice compuesto `(term, course_id, status)`, ¿acelerará la consulta `WHERE course_id = 10`?',
        answer: 'No de forma óptima, porque omite la columna inicial `term` (prefijo más a la izquierda). Si esa consulta es frecuente, conviene crear un índice que inicie con `course_id` o invertir el orden según los patrones de lectura.',
      },
      {
        question: '¿Qué diferencia existe entre `WHERE` y `HAVING` en SQL?',
        answer: '`WHERE` filtra filas individuales *antes* de agrupar con `GROUP BY` (y puede usar índices). `HAVING` filtra grupos ya agregados *después* de `GROUP BY` (por ejemplo `HAVING COUNT(*) > 5`).',
      },
      {
        question: '¿Por qué un `LEFT JOIN` puede comportarse accidentalmente como un `INNER JOIN`?',
        answer: 'Cuando colocas una condición de filtrado sobre la tabla derecha dentro del `WHERE` (ej. `WHERE e.status = "active"`) en lugar de dentro de la cláusula `ON`, porque descarta las filas donde la tabla derecha era `NULL`.',
      },
    ],
    resources: [
      {
        title: 'MySQL 8.4 Reference Manual — Optimization & Indexes',
        url: 'https://dev.mysql.com/doc/refman/8.4/en/optimization-indexes.html',
        type: 'docs',
      },
      {
        title: 'MySQL 8.4 Reference Manual — EXPLAIN Output Format',
        url: 'https://dev.mysql.com/doc/refman/8.4/en/explain-output.html',
        type: 'docs',
      },
      {
        title: 'OWASP SQL Injection Prevention Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html',
        type: 'guide',
      },
    ],
  },

  'p4-mongodb-nosql': {
    topicId: 'p4-mongodb-nosql',
    readingMinutes: 21,
    simpleExplanation:
      'MongoDB es una base de datos que guarda la información como documentos flexibles en lugar de tablas rígidas, lo cual facilita trabajar con datos que cambian de forma o vienen anidados. Es muy útil para catálogos variados, perfiles, historiales de pedidos o registros de sensores.',
    realLifeAnalogy:
      'Si MySQL son hojas de cálculo con columnas fijas, MongoDB es un archivero lleno de carpetas individuales: dentro de la carpeta de un pedido guardas la nota, la dirección y los artículos comprados juntos, y aunque un expediente tenga notas extra, no necesitas cambiar las demás carpetas.',
    sections: [
      {
        heading: 'Guardar datos juntos o separados según cómo los buscas',
        body:
          'El mayor cambio al pasar de MySQL a MongoDB es la forma de pensar: en tablas relacionales primero separas todo y luego lo unes al consultar; en MongoDB diseñas tus documentos según **cómo lee y escribe tu aplicación**. La regla simple es que los datos que casi siempre se consultan juntos se guardan juntos en documentos BSON (un formato tipo JSON optimizado que también soporta fechas, `Decimal128`, `ObjectId` y listas).\n\n' +
          'Embeber subdocumentos (*embedding*) resulta ideal en relaciones `1:1` o `1:pocos` con crecimiento acotado (por ejemplo, la dirección de envío o los ítems de un pedido), porque leer el pedido completo toma una sola operación en disco y preserva un *snapshot* histórico del precio exacto pagado en ese momento.\n\n' +
          'Referenciar mediante `ObjectId` (*referencing*) conviene en relaciones `1:muchos` sin límite superior (comentarios masivos, eventos de telemetría) o `muchos:muchos` donde una misma entidad cambia frecuentemente y no deseas actualizar miles de copias embebidas. Recuerda también el límite rígido de **16 MB por documento** en MongoDB: jamás permitas arreglos que crezcan indefinidamente dentro de un documento.',
        keyPoints: [
          'Modela *snapshots* históricos embebidos (ej. nombre y precio del producto en un pedido) para que cambios futuros en el catálogo no alteren facturas pasadas.',
          'Referencia documentos cuando el arreglo pueda crecer sin cota o supere razonablemente unos cientos de elementos.',
          'Evita copiar tu esquema de 15 tablas normalizadas en MongoDB abusando de `$lookup`: si casi todo requiere joins, probablemente necesites SQL.',
          'Aplica el *Bucket Pattern* para telemetría o logs agrupando lecturas por hora/dispositivo en lugar de un documento por cada segundo.',
        ],
      },
      {
        heading: 'Mantener el orden aunque el esquema sea flexible',
        body:
          'Que MongoDB tenga un esquema flexible (*schemaless*) no significa aceptar cualquier dato revuelto. Si en la misma colección mezclas `price: "199"`, `price: 199` y `totalPrice: 199`, tarde o temprano se romperán tus búsquedas, tus sumas y tu interfaz. Para poner reglas claras directamente en la base de datos, MongoDB permite validar cada documento con `$jsonSchema`.\n\n' +
          'Usar `validationLevel: "strict"` y `validationAction: "error"` garantiza que ninguna inserción o actualización malformada entre a la colección. Además, al usar la propiedad `schemaVersion` dentro de cada documento (*Schema Versioning Pattern*), puedes evolucionar la estructura de tus documentos de forma gradual sin detener la aplicación ni correr migraciones bloqueantes sobre millones de registros.\n\n' +
          'Para valores monetarios en MongoDB evita `double` y utiliza `bsonType: "decimal"` (`Decimal128`) o enteros en centavos, garantizando precisión exacta en sumas y promedios dentro de los pipelines de agregación.',
        keyPoints: [
          'Activa `$jsonSchema` en producción para proteger campos obligatorios, tipos BSON y rangos numéricos.',
          'Incluye `schemaVersion: 1` en documentos principales para facilitar migraciones progresivas en lectura/escritura.',
          'Usa `Decimal128` o centavos enteros (`long`/`int`) para montos financieros, nunca números flotantes.',
          'Define `additionalProperties: false` con cuidado cuando quieras impedir errores tipográficos en nombres de campos.',
        ],
        codeExample: {
          title: 'Colección de pedidos con validación $jsonSchema, snapshot e índices',
          language: 'js',
          code: `db.createCollection('orders', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['schemaVersion', 'customerId', 'status', 'items', 'totalCents', 'createdAt'],
      properties: {
        schemaVersion: { bsonType: 'int', minimum: 1 },
        customerId: { bsonType: 'objectId' },
        status: { enum: ['paid', 'pending', 'shipped', 'cancelled'] },
        createdAt: { bsonType: 'date' },
        totalCents: { bsonType: ['int', 'long'], minimum: 0 },
        items: {
          bsonType: 'array',
          minItems: 1,
          items: {
            bsonType: 'object',
            required: ['sku', 'category', 'unitPriceCents', 'qty'],
            properties: {
              sku: { bsonType: 'string' },
              category: { bsonType: 'string' },
              unitPriceCents: { bsonType: ['int', 'long'], minimum: 0 },
              qty: { bsonType: 'int', minimum: 1 },
            },
          },
        },
      },
    },
  },
  validationLevel: 'strict',
  validationAction: 'error',
});

// Índice compuesto (Equality -> Sort -> Range) para historial por cliente/estado
db.orders.createIndex({ status: 1, createdAt: -1 });

// Índice TTL para sesiones temporales (expiran 24 horas después de createdAt)
db.sessions.createIndex({ createdAt: 1 }, { expireAfterSeconds: 86400 });`,
        },
      },
      {
        heading: 'Resumir datos por pasos y acelerar tus búsquedas',
        body:
          'El *Aggregation Framework* funciona como una línea de armado por pasos (`$match`, `$project`, `$unwind`, `$group`, `$sort`, `$limit`): primero filtras lo que sirve, luego eliges campos, desagrupas listas si hace falta y al final calculas totales u ordenas. Igual que en SQL, el orden importa mucho: filtrar con `$match` y recortar campos con `$project` al principio reduce el trabajo de los pasos pesados y deja que MongoDB use sus índices desde el inicio.\n\n' +
          'El orden óptimo para índices compuestos en MongoDB sigue la regla **ESR**: primero campos con filtros de **Igualdad**, luego campos de **Ordenamiento (`sort`)**, y al final campos de **Rango** (`$gte`, `$lt`, `$ne`). Cuando creas un índice sobre un arreglo (por ejemplo `items.category`), MongoDB genera automáticamente un índice *multikey* con una entrada por cada elemento del arreglo.\n\n' +
          'Los índices **TTL** (*Time-To-Live*) son exclusivos de campos `Date` y permiten que un hilo en segundo plano elimine automáticamente sesiones expiradas, tokens de un solo uso o logs temporales sin programar tareas cron manuales.',
        keyPoints: [
          'Sitúa `$match` lo más temprano posible para aprovechar índices y minimizar memoria en `$group` y `$sort`.',
          'Aplica `explain("executionStats")` y compara `totalDocsExamined` vs `nReturned`; una proporción cercana a `1:1` indica un índice eficiente.',
          'Recuerda que un índice compuesto no puede contener dos campos de tipo arreglo simultáneamente (restricción *parallel arrays*).',
          'Un índice TTL solo aplica a campos de tipo `Date` y borra aproximadamente cada 60 segundos, por lo que no sustituye una comprobación de expiración en app.',
        ],
        codeExample: {
          title: 'Aggregation Pipeline: ingresos mensuales y ticket promedio por categoría',
          language: 'js',
          code: `db.orders.aggregate([
  // 1. Filtra primero para aprovechar el índice { status: 1, createdAt: -1 }
  {
    $match: {
      status: 'paid',
      createdAt: {
        $gte: ISODate('2026-01-01T00:00:00Z'),
        $lt: ISODate('2027-01-01T00:00:00Z'),
      },
    },
  },
  // 2. Descarta campos innecesarios antes de expandir arreglos
  {
    $project: {
      orderId: '$_id',
      month: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
      items: 1,
    },
  },
  // 3. Convierte cada ítem del pedido en un documento de análisis
  { $unwind: '$items' },
  // 4. Agrega ingresos por mes y categoría
  {
    $group: {
      _id: { month: '$month', category: '$items.category' },
      revenueCents: {
        $sum: { $multiply: ['$items.unitPriceCents', '$items.qty'] },
      },
      unitsSold: { $sum: '$items.qty' },
      uniqueOrders: { $addToSet: '$orderId' },
    },
  },
  // 5. Proyección limpia con ticket promedio por pedido
  {
    $project: {
      _id: 0,
      month: '$_id.month',
      category: '$_id.category',
      revenue: { $round: [{ $divide: ['$revenueCents', 100] }, 2] },
      unitsSold: 1,
      orderCount: { $size: '$uniqueOrders' },
      avgTicket: {
        $round: [
          { $divide: [{ $divide: ['$revenueCents', 100] }, { $size: '$uniqueOrders' }] },
          2,
        ],
      },
    },
  },
  { $sort: { month: 1, revenue: -1 } },
]);`,
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Guardar arreglos sin límite (ej. todos los eventos de un sensor o comentarios virales) dentro de un único documento.',
        fix: 'Aplica referencias con paginación o el *Bucket Pattern* para mantener cada documento lejos del límite de 16 MB y evitar reescrituras lentas.',
      },
      {
        mistake: 'Colocar `$unwind` o `$group` antes de `$match` en un pipeline de agregación.',
        fix: 'Filtra con `$match` y reduce campos con `$project` al comienzo del pipeline para aprovechar índices y reducir uso de RAM.',
      },
      {
        mistake: 'Creer que MongoDB no necesita validación ni reglas de integridad por ser NoSQL.',
        fix: 'Define `$jsonSchema` en colecciones críticas, versiona documentos (`schemaVersion`) y valida también en la capa de servicio con Zod/Mongoose.',
      },
    ],
    keyTerms: [
      {
        term: 'BSON',
        definition: 'Representación binaria de JSON utilizada internamente por MongoDB que añade tipos ricos como `ObjectId`, `Date`, `Decimal128` y datos binarios.',
      },
      {
        term: 'Embedding vs Referencing',
        definition: 'Estrategias de modelado documental: embeber anida subdocumentos para lecturas en una sola consulta; referenciar guarda IDs entre colecciones para datos compartidos o sin límite.',
      },
      {
        term: 'Regla ESR',
        definition: 'Heurística para ordenar claves en índices compuestos de MongoDB: Equality (igualdad), Sort (ordenamiento) y Range (rangos).',
      },
      {
        term: 'Índice TTL',
        definition: 'Índice especial sobre un campo `Date` que elimina documentos automáticamente tras cumplirse un tiempo de expiración configurado.',
      },
    ],
    selfCheck: [
      {
        question: '¿Por qué es buena práctica embeber el precio del producto dentro de cada ítem de `orders` en lugar de solo guardar `productId`?',
        answer: 'Porque un pedido representa un hecho histórico inmutable: si el precio del catálogo sube mañana, una referencia mostraría montos incorrectos en pedidos pasados. Embeber un snapshot garantiza exactitud contable y lecturas en una sola consulta.',
      },
      {
        question: '¿Qué indica en `explain("executionStats")` que una consulta examine 50,000 documentos para devolver solo 12?',
        answer: 'Indica un escaneo de colección (`COLLSCAN`) o un índice poco selectivo. Conviene revisar el orden de claves aplicando la regla ESR para acercar `totalDocsExamined` a `nReturned`.',
      },
      {
        question: 'Si usas un índice TTL para expirar sesiones a las 24 h, ¿debes seguir validando `expiresAt > now` en tu backend?',
        answer: 'Sí. El monitor de borrado TTL en MongoDB corre periódicamente (~cada 60 segundos) y no garantiza eliminación al milisegundo exacto; el backend siempre debe rechazar sesiones vencidas aunque aún no hayan sido purgadas.',
      },
    ],
    resources: [
      {
        title: 'MongoDB Manual — Data Modeling & Patterns',
        url: 'https://www.mongodb.com/docs/manual/data-modeling/',
        type: 'docs',
      },
      {
        title: 'MongoDB Manual — Aggregation Pipeline Optimization',
        url: 'https://www.mongodb.com/docs/manual/core/aggregation-pipeline-optimization/',
        type: 'docs',
      },
      {
        title: 'MongoDB Manual — Schema Validation ($jsonSchema)',
        url: 'https://www.mongodb.com/docs/manual/core/schema-validation/',
        type: 'guide',
      },
    ],
  },

  'p4-bigdata-decisions': {
    topicId: 'p4-bigdata-decisions',
    readingMinutes: 20,
    simpleExplanation:
      'Big Data para tomar decisiones consiste en reunir enormes cantidades de registros, limpiar errores y convertirlos en resúmenes claros que ayuden a entender qué está pasando. En lugar de adivinar, permite detectar tendencias, problemas y oportunidades con datos reales.',
    realLifeAnalogy:
      'Es como agarrar las cajas con miles de tickets de venta de todo el año en una tienda, tirar los que están rotos o repetidos y preparar un resumen de una página para el dueño mostrando qué productos se venden más, en qué horarios y dónde se pierde dinero.',
    sections: [
      {
        heading: 'Separar la operación diaria de los análisis grandes',
        body:
          'Una base de datos pensada para el día a día (**OLTP**, como MySQL o MongoDB en producción) está hecha para responder muy rápido a tareas pequeñas y constantes: crear un pedido o editar un perfil. Si lanzas ahí mismo reportes pesados que revisan años completos de historial, la aplicación se pone lenta para los usuarios. Por eso se usan sistemas separados para análisis (**OLAP**, como BigQuery, ClickHouse, DuckDB o Snowflake), optimizados para leer millones de filas y resumir pocas columnas en segundos.\n\n' +
          'El ecosistema Big Data suele describirse con las **5 V**: *Volumen* (escala), *Velocidad* (flujo en tiempo real o lotes rápidos), *Variedad* (tablas, JSON, logs, eventos IoT), *Veracidad* (calidad y confiabilidad del dato) y *Valor* (impacto real en decisiones). De nada sirve escalar volumen y velocidad si los datos carecen de veracidad o no responden a ninguna pregunta de negocio.\n\n' +
          'A nivel arquitectónico, un **Data Warehouse** almacena datos estructurados ya modelados para BI (*schema-on-write*); un **Data Lake** guarda archivos crudos variados en almacenamiento de objetos barato (*schema-on-read*); y el **Lakehouse** moderno (ej. Parquet + Delta Lake o Apache Iceberg) combina el bajo costo del lake con transacciones ACID, versionado y consultas SQL rápidas del warehouse.',
        keyPoints: [
          'Separa cargas OLTP (operación diaria) de OLAP (reportes masivos) mediante réplicas o pipelines ELT periódicos.',
          'Almacena datasets analíticos en formatos columnares comprimidos como Apache Parquet en lugar de CSVs gigantes.',
          'Las 5 V no son una meta de ego: si tus datos caben cómodamente en una laptop, DuckDB o PostgreSQL bastan antes de operar un clúster Spark.',
          'Modela capas lógicas tipo *Medallion*: Bronze (crudo/inmutable), Silver (limpio/deduplicado) y Gold (agregado listo para KPIs).',
        ],
      },
      {
        heading: 'Limpiar, ordenar y agrupar datos antes de sacar conclusiones',
        body:
          'Antes de mostrar gráficas hay que mover y limpiar los datos, algo que se conoce como tuberías de datos (**ETL/ELT**). En el método clásico **ETL** (*Extraer, Transformar, Cargar*) los datos se limpian en un paso intermedio antes de guardarlos. En el enfoque moderno **ELT** (*Extraer, Cargar, Transformar*) primero guardas una copia fiel de los datos originales en una capa inicial (Bronze) —para poder volver a calcular si mañana cambia una regla— y luego los limpias con SQL versionado (por ejemplo con dbt).\n\n' +
          'La etapa más crítica de cualquier pipeline es la **veracidad**: los sistemas reales producen timestamps desordenados, sensores desconectados, registros duplicados por reintentos de red, nulos y valores físicamente imposibles (una temperatura de `999°C`). Cada transformación debe ser **idempotente** (reprocesar un día completo no debe duplicar métricas) y enviar registros inválidos a una tabla de cuarentena auditable en vez de descartarlos en silencio.\n\n' +
          'Para datos continuos o series temporales se agrupan eventos en **ventanas de tiempo**: ventanas fijas sin traslape (*tumbling windows*, ej. ingresos por hora exacta) o ventanas móviles (*sliding windows*, ej. promedio móvil de los últimos 60 minutos), fundamentales para suavizar ruido y detectar anomalías.',
        keyPoints: [
          'Conserva los datos crudos inmutables (capa Bronze) para poder reprocesar métricas si descubres un bug en la lógica de negocio.',
          'Deduplica eventos usando un `event_id` único y registra métricas de calidad (porcentaje de nulos, duplicados y outliers).',
          'Diseña cargas incrementales e idempotentes por partición de fecha (`event_date`) para evitar costos de escaneo total.',
          'Diferencia entre *tumbling windows* (reportes horarios/diarios) y *sliding windows* (monitoreo continuo y alertas de tendencia).',
        ],
        codeExample: {
          title: 'Pipeline ELT (Bronze → Silver → Gold) con detección de anomalías por Z-Score en SQL',
          language: 'sql',
          code: `-- Capa Silver: limpieza, deduplicación y validación de rango
CREATE OR REPLACE VIEW silver_events AS
WITH ranked AS (
  SELECT
    event_id,
    device_id,
    event_type,
    amount_cents,
    event_ts,
    ROW_NUMBER() OVER (PARTITION BY event_id ORDER BY ingested_at DESC) AS rn
  FROM bronze_raw_events
  WHERE event_id IS NOT NULL
    AND event_ts IS NOT NULL
    AND (amount_cents IS NULL OR (amount_cents >= 0 AND amount_cents <= 5000000))
)
SELECT event_id, device_id, event_type, amount_cents, event_ts
FROM ranked
WHERE rn = 1;

-- Capa Gold: agregación por ventana horaria + detección de anomalía (|z| >= 2.5)
WITH hourly_metrics AS (
  SELECT
    DATE_TRUNC('hour', event_ts) AS hour_bucket,
    COUNT(*) AS total_events,
    COUNT(DISTINCT device_id) AS active_devices,
    SUM(COALESCE(amount_cents, 0)) / 100.0 AS gross_revenue
  FROM silver_events
  WHERE event_type IN ('view', 'purchase')
  GROUP BY 1
),
stats AS (
  SELECT
    AVG(gross_revenue) AS mean_rev,
    STDDEV_POP(gross_revenue) AS std_rev
  FROM hourly_metrics
)
SELECT
  h.hour_bucket,
  h.total_events,
  h.active_devices,
  ROUND(h.gross_revenue, 2) AS gross_revenue,
  ROUND((h.gross_revenue - s.mean_rev) / NULLIF(s.std_rev, 0), 2) AS z_score,
  ABS((h.gross_revenue - s.mean_rev) / NULLIF(s.std_rev, 0)) >= 2.5 AS is_anomaly
FROM hourly_metrics h
CROSS JOIN stats s
ORDER BY h.hour_bucket;`,
        },
      },
      {
        heading: 'Elegir indicadores útiles en lugar de números que solo adornan',
        body:
          'Llenar una pantalla de gráficas bonitas no garantiza mejores decisiones. Las *métricas vanidosas* (como "visitas acumuladas desde siempre" o "descargas totales") casi siempre suben, pero no te dicen qué hacer mañana. Un buen **KPI** (Indicador Clave de Desempeño) contesta una pregunta real, tiene una meta clara, se compara con un total (por ejemplo, *porcentaje de visitantes que sí compran* o *usuarios que vuelven a los 7 días*) y ayuda a encontrar qué corregir.\n\n' +
          'Además de la precisión estadística, un tablero honesto respeta la ética visual: iniciar ejes de barras en cero, evitar comparaciones engañosas sin normalizar por tamaño de muestra y señalar claramente cuándo un dato está incompleto o es una correlación sin causalidad comprobada.\n\n' +
          'Finalmente, la gobernanza y privacidad no son opcionales: anonimiza o pseudonimiza datos personales (PII como correo, teléfono o ubicación exacta) antes de cargarlos a la capa analítica, aplica control de acceso por equipo y define políticas de retención claras para cumplir regulaciones como LFPDPPP o GDPR.',
        keyPoints: [
          'Asocia cada KPI a una pregunta de negocio, una meta medible, un responsable y la acción que tomarás si baja del umbral.',
          'Prefiere tasas y percentiles (conversión %, latencia p95, churn mensual) frente a totales acumulados sin contexto.',
          'Combina el *qué* (anomalía o tendencia) con una hipótesis y recomendación concreta al presentar a stakeholders.',
          'Excluye o pseudonimiza PII en capas analíticas y documenta el linaje de cada tabla (*data lineage*).',
        ],
        codeExample: {
          title: 'Validación, limpieza y agregación por ventana horaria con Z-score en TypeScript',
          language: 'ts',
          code: `export interface RawEvent {
  eventId?: string;
  userId?: string;
  type?: string;
  value?: number;
  timestamp?: string;
}

export interface PipelineResult {
  hourlyBuckets: Array<{ hour: string; count: number; avgValue: number; isAnomaly: boolean }>;
  rejected: { missingFields: number; duplicates: number; outOfRange: number };
}

export function runHourlyElt(rawEvents: RawEvent[]): PipelineResult {
  const seen = new Set<string>();
  const rejected = { missingFields: 0, duplicates: 0, outOfRange: 0 };
  const buckets = new Map<string, { count: number; sum: number }>();

  for (const ev of rawEvents) {
    if (!ev.eventId || !ev.timestamp || typeof ev.value !== 'number') {
      rejected.missingFields += 1;
      continue;
    }
    if (seen.has(ev.eventId)) {
      rejected.duplicates += 1;
      continue;
    }
    const parsedTime = new Date(ev.timestamp);
    if (Number.isNaN(parsedTime.getTime()) || ev.value < 0 || ev.value > 100_000) {
      rejected.outOfRange += 1;
      continue;
    }

    seen.add(ev.eventId);
    const hourKey = parsedTime.toISOString().slice(0, 13) + ':00:00Z';
    const current = buckets.get(hourKey) ?? { count: 0, sum: 0 };
    buckets.set(hourKey, { count: current.count + 1, sum: current.sum + ev.value });
  }

  const rows = [...buckets.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([hour, { count, sum }]) => ({ hour, count, avgValue: Number((sum / count).toFixed(2)) }));

  const mean = rows.reduce((acc, r) => acc + r.count, 0) / (rows.length || 1);
  const variance = rows.reduce((acc, r) => acc + (r.count - mean) ** 2, 0) / (rows.length || 1);
  const stdDev = Math.sqrt(variance);

  return {
    hourlyBuckets: rows.map((r) => ({
      ...r,
      isAnomaly: stdDev > 0 && Math.abs((r.count - mean) / stdDev) >= 2.5,
    })),
    rejected,
  };
}`,
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Ejecutar consultas analíticas masivas directamente sobre la base OLTP de producción en horario pico.',
        fix: 'Desacopla la analítica mediante réplicas de lectura o pipelines ELT hacia un almacenamiento/motor OLAP separado.',
      },
      {
        mistake: 'Descartar silenciosamente datos sucios o duplicados sin registrar cuántos fueron ni por qué se rechazaron.',
        fix: 'Envía registros inválidos a una tabla de cuarentena y publica contadores de calidad por ejecución (*data observability*).',
      },
      {
        mistake: 'Presentar gráficas sin línea base ni denominador (métricas vanidosas) o asumir causalidad ante cualquier correlación.',
        fix: 'Define KPIs accionables (tasas, cohortes, percentiles), compara contra periodo previo y valida hipótesis antes de cambiar el producto.',
      },
    ],
    keyTerms: [
      {
        term: 'OLTP vs OLAP',
        definition: 'OLTP optimiza transacciones cortas y frecuentes de operación; OLAP optimiza lecturas y agregaciones masivas para análisis y toma de decisiones.',
      },
      {
        term: 'Arquitectura Medallion',
        definition: 'Organización por capas del lakehouse: Bronze (datos crudos inmutables), Silver (limpios y validados) y Gold (agregados listos para negocio).',
      },
      {
        term: 'Idempotencia en pipelines',
        definition: 'Capacidad de reprocesar un lote o partición de fechas sin generar duplicados ni alterar incorrectamente las métricas resultantes.',
      },
      {
        term: 'Métrica vanidosa vs KPI',
        definition: 'La métrica vanidosa luce bien pero no orienta decisiones; el KPI mide directamente el progreso hacia un objetivo y dispara acciones concretas.',
      },
    ],
    selfCheck: [
      {
        question: '¿Qué ventaja clave ofrece ELT frente a ETL tradicional cuando cambia una regla de negocio?',
        answer: 'Como ELT guarda primero los datos crudos originales en el warehouse/lake (capa Bronze), basta ajustar la consulta SQL de transformación y reprocesar Silver/Gold sin volver a extraer desde el sistema origen ni perder información descartada.',
      },
      {
        question: '¿Por qué un formato columnar como Apache Parquet supera a CSV en consultas analíticas?',
        answer: 'Porque permite leer únicamente las columnas referenciadas en la consulta (evitando cargar texto innecesario), logra tasas de compresión muy altas por tipo de dato homogéneo y almacena metadatos estadísticos para saltar bloques completos (*predicate pushdown*).',
      },
      {
        question: '¿Qué es una ventana *tumbling* frente a una *sliding* en análisis de eventos?',
        answer: 'Una ventana *tumbling* divide el tiempo en intervalos fijos que no se solapan (ej. 10:00–11:00, 11:00–12:00). Una ventana *sliding* se desliza con solapamiento (ej. últimos 60 minutos recalculados cada 5 minutos) para suavizar picos.',
      },
    ],
    resources: [
      {
        title: 'dbt Documentation — What is Analytics Engineering & ELT?',
        url: 'https://docs.getdbt.com/docs/introduction',
        type: 'guide',
      },
      {
        title: 'Apache Parquet Official Documentation',
        url: 'https://parquet.apache.org/docs/',
        type: 'docs',
      },
      {
        title: 'DuckDB Documentation — Fast In-Process OLAP',
        url: 'https://duckdb.org/docs/',
        type: 'docs',
      },
    ],
  },
};
