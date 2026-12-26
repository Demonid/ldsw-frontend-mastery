import type { Phase, Topic } from '../types/curriculum';

export const CURRICULUM_PHASES: Phase[] = [
  {
    id: 'phase-1',
    number: 1,
    title: 'Tus Primeros Pasos en la Web',
    shortTitle: 'Bases Web',
    subtitle: 'Cómo funciona Internet, tu primera página con HTML, estilo con CSS, diseño UX y seguridad básica',
    ldswArea: 'Formación Básica Común y Particular',
    radarAxis: 'Bases Web',
    accent: 'cyan',
    semestersRange: 'Semestres 1–2',
    description:
      'Aquí empieza tu camino desde cero, sin asumir experiencia previa. Entenderás qué pasa cuando escribes una dirección en el navegador, crearás tu primera página web clara y ordenada, le darás color y forma, aprenderás a pensar en las personas que la usan y conocerás los cuidados básicos para mantener tus sitios seguros.',
    topics: [
      {
        id: 'p1-web-architecture',
        phaseId: 'phase-1',
        order: 1,
        stepNumber: 1,
        prerequisiteIds: [],
        title: 'Cómo funciona Internet y una página web',
        summary:
          'Descubre paso a paso qué ocurre desde que escribes una dirección en tu navegador hasta que aparece la página en pantalla: cómo se encuentra el servidor correcto (DNS), cómo viaja la información de forma segura (HTTP/HTTPS) y cómo el navegador arma el texto y el diseño que ves.',
        ldswConnection:
          'Te da la visión completa de las materias iniciales de la LDSW sobre Internet y pensamiento sistémico. Antes de escribir código, saber cómo se conectan navegador, red y servidor te quita el miedo a la "caja negra" de la web.',
        industryContext:
          'Cuando una página tarda en cargar, muestra un error o no actualiza datos, entender este recorrido básico te permite encontrar el problema en minutos usando las herramientas del propio navegador.',
        difficulty: 'Básico',
        estimatedHours: 6,
        semester: 1,
        officialCourse: 'Fundamentación de la Internet / Visión sistémica de las tecnologías',
        formationArea: 'Formación básica común',
        subSkills: [
          {
            id: 'p1-web-architecture-s1',
            label: 'Explicar en tus palabras el viaje completo: dirección web (DNS) → conexión segura → petición al servidor → página visible en pantalla.',
          },
          {
            id: 'p1-web-architecture-s2',
            label: 'Reconocer las acciones básicas en la web (pedir GET, enviar POST, actualizar PUT/PATCH, borrar DELETE) y los mensajes de respuesta comunes (200 bien, 404 no existe, 500 fallo del servidor).',
          },
          {
            id: 'p1-web-architecture-s3',
            label: 'Entender cómo el navegador lee el código para dibujar la página y por qué algunos scripts pueden frenar su carga si no se colocan bien.',
          },
          {
            id: 'p1-web-architecture-s4',
            label: 'Notar qué cambios visuales hacen que el navegador trabaje más (mover toda la página) y cuáles son más ligeros (mover o desvanecer suavemente un elemento).',
          },
          {
            id: 'p1-web-architecture-s5',
            label: 'Dibujar un esquema sencillo con las piezas principales de un sitio web: tu navegador, Internet, el servidor y la base de datos.',
          },
        ],
        miniChallenge: {
          title: 'Observa el viaje de una página real en tu navegador',
          description:
            'Abre una página sencilla creada por ti con estilos y dos scripts, abre la pestaña Red (Network) de tu navegador con conexión lenta simulada y observa qué archivos tardan más. Luego mueve los scripts para que no frenen el texto inicial.',
          acceptanceCriteria: [
            'Los scripts que no son urgentes se cargan con defer o async para no retrasar el texto visible.',
            'Capturas o anotas el tiempo de carga antes y después y compruebas que la página aparece más rápido.',
            'Incluyes un dibujo sencillo (en papel o digital) explicando cómo tu navegador le pide archivos al servidor.',
          ],
        },
        tags: ['Internet', 'HTTP/HTTPS', 'DNS', 'Navegador', 'Bases Web'],
      },
      {
        id: 'p1-semantic-a11y',
        phaseId: 'phase-1',
        order: 2,
        stepNumber: 2,
        prerequisiteIds: ['p1-web-architecture'],
        title: 'Tu primera página web con HTML',
        summary:
          'Aprende HTML, el lenguaje que arma el esqueleto de cualquier página web. Organizarás títulos, párrafos, menús y formularios con etiquetas claras para que tanto las personas (incluidas quienes usan teclado o lector de pantalla) como los buscadores entiendan tu contenido sin problemas.',
        ldswConnection:
          'Es la base directa de los primeros entregables del Proyecto I en la LDSW. Escribir HTML ordenado y accesible desde el primer día te ahorrará muchísimos dolores de cabeza cuando agregues diseño e interactividad.',
        industryContext:
          'Las empresas de banca, salud, educación y tiendas en línea necesitan sitios fáciles de usar para todo el mundo. Un buen HTML mejora tu posición en Google y hace que tus páginas funcionen mejor en cualquier equipo.',
        difficulty: 'Básico',
        estimatedHours: 8,
        semester: 1,
        officialCourse: 'Principios de diseño web',
        formationArea: 'Formación básica común',
        subSkills: [
          {
            id: 'p1-semantic-a11y-s1',
            label: 'Usar etiquetas claras para cada zona de la página (header, nav, main, article, footer) y títulos ordenados desde un único <h1>.',
          },
          {
            id: 'p1-semantic-a11y-s2',
            label: 'Crear formularios cómodos con etiquetas visibles (<label>), campos agrupados y avisos automáticos cuando falta un dato.',
          },
          {
            id: 'p1-semantic-a11y-s3',
            label: 'Añadir ayudas de accesibilidad (atributos ARIA) solo cuando el HTML por sí mismo necesita explicar algo extra.',
          },
          {
            id: 'p1-semantic-a11y-s4',
            label: 'Comprobar que toda tu página pueda recorrerse usando solo la tecla Tab y que los textos se lean con buen contraste.',
          },
          {
            id: 'p1-semantic-a11y-s5',
            label: 'Revisar el reporte automático de accesibilidad (Lighthouse) en el navegador y corregir los avisos básicos.',
          },
        ],
        miniChallenge: {
          title: 'Página de registro escolar usando solo HTML',
          description:
            'Construye una página de inscripción con encabezado, menú, formulario de datos y pie de página usando únicamente HTML ordenado, validación nativa del navegador y mensajes claros si alguien deja un campo vacío.',
          acceptanceCriteria: [
            'Puedes llenar y enviar el formulario usando solo el teclado, viendo siempre dónde está el cursor (foco visible).',
            'Cada campo tiene una etiqueta clara (<label>) y los colores elegidos permiten leer sin esfuerzo.',
            'Al pasar la revisión de accesibilidad del navegador, la estructura de títulos y etiquetas no muestra errores graves.',
          ],
        },
        tags: ['HTML5', 'Accesibilidad', 'Formularios', 'WCAG', 'Principiantes'],
      },
      {
        id: 'p1-css-cascade-layout',
        phaseId: 'phase-1',
        order: 3,
        stepNumber: 3,
        prerequisiteIds: ['p1-semantic-a11y'],
        title: 'Darle color, forma y orden a tu página con CSS',
        summary:
          'Con HTML ya tienes la estructura; ahora CSS entra como la pintura, la tipografía y el acomodo de muebles. Aprenderás a combinar colores legibles, espaciar elementos con aire y organizar columnas y tarjetas de forma limpia usando Flexbox, CSS Grid y variables reutilizables.',
        ldswConnection:
          'Une las materias de diseño gráfico y composición web de 2.º semestre con las herramientas actuales de CSS para que tus diseños luzcan profesionales sin trucos complicados ni código desordenado.',
        industryContext:
          'Todo producto web profesional usa reglas claras de color, tamaños de letra y acomodo (un "sistema de diseño") guardadas en variables CSS para cambiar el aspecto de todo el sitio en segundos.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        semester: 2,
        officialCourse: 'Técnicas de composición y diseño web / Fundamentación de diseño gráfico para la web',
        formationArea: 'Formación básica común',
        subSkills: [
          {
            id: 'p1-css-cascade-layout-s1',
            label: 'Elegir combinaciones agradables de tipografía, colores con buen contraste, márgenes y espacios en blanco para que la página respire.',
          },
          {
            id: 'p1-css-cascade-layout-s2',
            label: 'Entender qué regla de CSS gana cuando dos estilos se cruzan (cascada, especificidad y capas @layer) sin recurrir a !important.',
          },
          {
            id: 'p1-css-cascade-layout-s3',
            label: 'Alinear barras y botones en una fila con Flexbox, y organizar páginas completas en filas y columnas con CSS Grid.',
          },
          {
            id: 'p1-css-cascade-layout-s4',
            label: 'Guardar tus colores y tamaños principales en variables CSS (:root) para reutilizarlos fácilmente en todo el proyecto.',
          },
        ],
        miniChallenge: {
          title: 'Portada de revista digital ordenada con CSS Grid y Flexbox',
          description:
            'Diseña la portada de una revista o blog personal usando variables CSS para tu paleta de colores, una cuadrícula principal con CSS Grid y tarjetas bien alineadas con Flexbox.',
          acceptanceCriteria: [
            'Tu hoja de estilos define variables en :root y no depende de !important para acomodar elementos.',
            'El contenido se ve ordenado tanto en pantalla pequeña (360px) como en computadora (1440px), sin barra de desplazamiento lateral.',
            'Los títulos destacan claramente sobre los párrafos y todos los textos tienen contraste cómodo de leer.',
          ],
        },
        tags: ['CSS Grid', 'Flexbox', 'Diseño Visual', 'Variables CSS', 'Tipografía'],
      },
      {
        id: 'p1-ux-prototyping',
        phaseId: 'phase-1',
        order: 4,
        stepNumber: 4,
        prerequisiteIds: ['p1-css-cascade-layout'],
        title: 'Diseñar pantallas fáciles de usar (UX y Prototipos)',
        summary:
          'Antes de invertir horas programando, aprenderás a ponerte en los zapatos de quien usará tu sitio. Dibujarás bocetos rápidos, ordenarás menús de forma intuitiva, crearás prototipos clicables (por ejemplo en Figma) y probarás con otras personas si realmente entienden cómo usar tu pantalla.',
        ldswConnection:
          'Se alinea con las materias de Experiencia de usuario y prototipo de 2.º semestre, ayudándote a validar tus ideas antes de programarlas en el Proyecto II y evitando rehacer pantallas desde cero.',
        industryContext:
          'En los equipos reales de tecnología, diseño y programación trabajan juntos. Saber leer un prototipo, detectar pasos confusos y cuidar estados como "sin datos" o "error" te vuelve muchísimo más valioso.',
        difficulty: 'Intermedio',
        estimatedHours: 9,
        semester: 2,
        officialCourse: 'Experiencia de usuario y diseño / Diseño de prototipo de interfaz de usuario',
        formationArea: 'Formación básica común / particular',
        subSkills: [
          {
            id: 'p1-ux-prototyping-s1',
            label: 'Describir a tus usuarios reales y el camino que siguen para resolver una tarea, detectando dónde podrían atorarse.',
          },
          {
            id: 'p1-ux-prototyping-s2',
            label: 'Organizar pantallas y menús con un mapa sencillo para que cualquiera encuentre lo que busca en pocos clics.',
          },
          {
            id: 'p1-ux-prototyping-s3',
            label: 'Armar bocetos y un prototipo interactivo con piezas reutilizables, incluyendo pantallas de vacío, cargando y error.',
          },
          {
            id: 'p1-ux-prototyping-s4',
            label: 'Revisar una pantalla con las reglas básicas de usabilidad (heurísticas de Nielsen) y escuchar cómo la usa otra persona sin darle pistas.',
          },
        ],
        miniChallenge: {
          title: 'Prototipo interactivo para reservar una cita en línea',
          description:
            'Traza el recorrido completo para reservar una cita (elegir servicio, horario, confirmar), arma el prototipo clicable con pantallas de error y vacío, y anota 3 mejoras después de pedírselo probar a un amigo.',
          acceptanceCriteria: [
            'Muestra tanto el camino exitoso como al menos dos situaciones de error o cancelación.',
            'El prototipo reutiliza botones/tarjetas consistentes e incluye vista vacía, cargando y confirmación.',
            'Documenta 3 detalles que hiciste más fáciles de entender tras la revisión de usabilidad.',
          ],
        },
        tags: ['UX', 'Prototipos', 'Figma', 'Usabilidad', 'Experiencia de Usuario'],
      },
      {
        id: 'p6-cybersecurity',
        phaseId: 'phase-1',
        order: 5,
        stepNumber: 5,
        prerequisiteIds: ['p1-web-architecture'],
        title: 'Seguridad web básica: cómo proteger tus sitios y usuarios',
        summary:
          'Conoce los cuidados esenciales para que nadie robe datos ni rompa tu sitio. Entenderás con ejemplos cotidianos cuáles son los ataques más frecuentes (inyectar código falso, engañar formularios o dejar puertas abiertas), cómo guardar contraseñas de forma segura y qué hábitos de seguridad aplicar desde el primer proyecto.',
        ldswConnection:
          'Reúne la formación de Ciberseguridad y Ciberseguridad avanzada desde el inicio de tu ruta para que proteger a tus usuarios sea un hábito natural en todos los proyectos (I al VIII), no un arreglo de último minuto.',
        industryContext:
          'Un descuido sencillo con contraseñas o formularios puede comprometer la información de cientos de personas. Aprender seguridad básica desde temprano te distingue inmediatamente al trabajar en equipo.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        semester: 2,
        officialCourse: 'Ciberseguridad / Ciberseguridad avanzada',
        formationArea: 'Formación particular / optativa abierta',
        subSkills: [
          {
            id: 'p6-cybersecurity-s1',
            label: 'Reconocer y evitar los fallos más comunes en sitios web (OWASP Top 10): inyección de código en formularios, robo de sesión y accesos sin permiso.',
          },
          {
            id: 'p6-cybersecurity-s2',
            label: 'Entender qué protecciones extra envía el servidor en las cabeceras HTTP (CSP, HSTS) y por qué restringir qué sitios pueden pedir datos.',
          },
          {
            id: 'p6-cybersecurity-s3',
            label: 'Comprender por qué las contraseñas nunca se guardan como texto normal (se protegen con bcrypt/Argon2) y el valor de las cookies seguras.',
          },
          {
            id: 'p6-cybersecurity-s4',
            label: 'Revisar que tus librerías no tengan fallos conocidos (npm audit) y nunca subir contraseñas o llaves secretas al repositorio.',
          },
        ],
        miniChallenge: {
          title: 'Encuentra y corrige 4 descuidos de seguridad',
          description:
            'Revisa un ejemplo pequeño de página y servidor con 4 errores intencionales (texto sin limpiar en pantalla, consulta armada pegando texto, acceso abierto sin revisar usuario y permisos muy amplios). Explica el riesgo y corrígelos.',
          acceptanceCriteria: [
            'Ningún texto escrito por el usuario se inserta directo como HTML ejecutable ni pegado en una consulta SQL.',
            'Incluye reglas claras de permisos y una explicación sencilla de las cookies seguras (HttpOnly, Secure, SameSite).',
            'Resume en una tabla corta qué podía pasar antes de tu arreglo y cómo verificas que ya quedó protegido.',
          ],
        },
        tags: ['Ciberseguridad', 'OWASP', 'Buenas Prácticas', 'Privacidad', 'Seguridad Web'],
      },
    ],
  },
  {
    id: 'phase-2',
    number: 2,
    title: 'Aprender a Programar y Darle Vida a la Web',
    shortTitle: 'Programación',
    subtitle: 'Lógica desde cero con JavaScript, páginas interactivas, medios rápidos y peticiones a Internet sin trabar la pantalla',
    ldswArea: 'Programación y Desarrollo Front End',
    radarAxis: 'Programación',
    accent: 'emerald',
    semestersRange: 'Semestres 1, 3 y 4',
    description:
      'En esta etapa pasas de páginas estáticas a sitios que piensan y reaccionan. Aprenderás a programar paso a paso con JavaScript, harás que tus botones y formularios cobren vida, optimizarás imágenes, audio y video para que carguen volando, y aprenderás a traer información de Internet sin congelar la pantalla.',
    topics: [
      {
        id: 'p2-js-core',
        phaseId: 'phase-2',
        order: 1,
        stepNumber: 6,
        prerequisiteIds: ['p1-semantic-a11y'],
        title: 'Lógica de programación desde cero con JavaScript',
        summary:
          'Tu primer lenguaje de programación, explicado con calma. Aprenderás a guardar datos en variables, tomar decisiones (si pasa esto, haz aquello), repetir tareas con ciclos, organizar instrucciones en funciones y manejar listas de información usando JavaScript moderno.',
        ldswConnection:
          'Cubre los fundamentos de programación de 1.er semestre de la LDSW usando JavaScript directamente, para que todo lo que aprendas aquí te sirva tanto en el navegador como más adelante en el servidor.',
        industryContext:
          'Más allá de memorizar trucos, las empresas buscan personas que sepan dividir un problema grande en pasos pequeños, escribir código fácil de leer y manejar listas de datos sin romper la información original.',
        difficulty: 'Básico',
        estimatedHours: 10,
        semester: 1,
        officialCourse: 'Fundamentos de programación',
        formationArea: 'Formación básica común',
        subSkills: [
          {
            id: 'p2-js-core-s1',
            label: 'Dividir un problema en pasos pequeños usando variables, condiciones (if/else), ciclos y funciones fáciles de leer.',
          },
          {
            id: 'p2-js-core-s2',
            label: 'Entender dónde vive cada variable (scope), por qué usar === evita sorpresas y la diferencia entre copiar un número y copiar un objeto.',
          },
          {
            id: 'p2-js-core-s3',
            label: 'Filtrar, transformar y resumir listas de datos usando map, filter y reduce sin alterar la lista original.',
          },
          {
            id: 'p2-js-core-s4',
            label: 'Elegir la caja correcta para tus datos: arreglos (listas), objetos (fichas), Map o Set según lo que necesites buscar.',
          },
          {
            id: 'p2-js-core-s5',
            label: 'Separar tu código en archivos pequeños y ordenados usando módulos (import / export).',
          },
        ],
        miniChallenge: {
          title: 'Calculadora de promedios de materias con JavaScript',
          description:
            'Crea un pequeño programa que reciba una lista de materias con su semestre y calificación, y calcule tu promedio general, promedio por semestre y cuántas materias llevas aprobadas, sin modificar la lista original.',
          acceptanceCriteria: [
            'Las funciones devuelven resultados nuevos sin cambiar los datos que recibieron.',
            'No se rompe si la lista está vacía o si falta alguna calificación.',
            'Incluye al menos 5 pruebas sencillas ejecutadas en consola que confirman que los resultados son correctos.',
          ],
        },
        tags: ['JavaScript', 'Lógica', 'Desde Cero', 'Algoritmos', 'Funciones'],
      },
      {
        id: 'p2-dom-events-storage',
        phaseId: 'phase-2',
        order: 2,
        stepNumber: 7,
        prerequisiteIds: ['p2-js-core', 'p1-css-cascade-layout'],
        title: 'Hacer páginas interactivas: botones, formularios y memoria',
        summary:
          'Conecta tu código JavaScript con la página que creaste en HTML y CSS. Aprenderás a detectar clics y teclas, actualizar textos y listas al instante, validar formularios mientras la persona escribe y guardar información en el navegador para que no se borre al recargar.',
        ldswConnection:
          'Es el corazón práctico de Desarrollo para Front End en 4.º semestre. Entender cómo reacciona el navegador te hará comprender fácilmente cómo funcionan después herramientas más grandes como React.',
        industryContext:
          'Desde un carrito de compras hasta un menú desplegable dependen de escuchar eventos correctamente, proteger el texto que ingresa el usuario y guardar preferencias de forma segura en su navegador.',
        difficulty: 'Intermedio',
        estimatedHours: 8,
        semester: 4,
        officialCourse: 'Desarrollo para Front End',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p2-dom-events-storage-s1',
            label: 'Leer, crear y actualizar elementos de la página (DOM) usando textContent para mostrar texto seguro.',
          },
          {
            id: 'p2-dom-events-storage-s2',
            label: 'Responder a clics, envíos de formulario y teclas con un solo escuchador inteligente (delegación de eventos).',
          },
          {
            id: 'p2-dom-events-storage-s3',
            label: 'Mostrar avisos amigables en tiempo real cuando alguien escribe mal un dato en un formulario.',
          },
          {
            id: 'p2-dom-events-storage-s4',
            label: 'Guardar información en el navegador (localStorage, sessionStorage o IndexedDB) y manejar sin errores si algo guardado se dañó.',
          },
        ],
        miniChallenge: {
          title: 'Lista de tareas que recuerda tus pendientes',
          description:
            'Arma una lista de tareas donde puedas agregar, marcar como hecha, filtrar y borrar pendientes, guardándolos en el navegador para que sigan ahí aunque cierres o recargues la pestaña.',
          acceptanceCriteria: [
            'Un solo listener en la lista controla los botones de completar y borrar de todas las tareas.',
            'Si alguien escribe código HTML raro como texto de una tarea, se muestra como texto normal sin ejecutarse.',
            'Si borras o dañas manualmente el dato en localStorage, la página no se congela y arranca limpia.',
          ],
        },
        tags: ['DOM', 'Eventos', 'Interactividad', 'localStorage', 'Front End'],
      },
      {
        id: 'p1-media-optimization',
        phaseId: 'phase-2',
        order: 3,
        stepNumber: 8,
        prerequisiteIds: ['p1-css-cascade-layout'],
        title: 'Imágenes, audio y video rápidos en tu sitio',
        summary:
          'Una página bonita no sirve de mucho si tarda una eternidad en abrir. Aprenderás a elegir el formato correcto para cada archivo visual o sonoro (SVG, WebP, AVIF, MP4), ajustar tamaños según la pantalla, evitar saltos incómodos al cargar fotos y añadir subtítulos a tus videos.',
        ldswConnection:
          'Reúne los temas de Imágenes gráficas y Audio y Video de 3.er semestre para que tus sitios luzcan nítidos y carguen rápido incluso desde datos móviles.',
        industryContext:
          'En la mayoría de las páginas comerciales, las fotos y videos representan más de la mitad del peso total. Optimizarlos mejora la experiencia del visitante, el ahorro de datos y la posición en buscadores.',
        difficulty: 'Intermedio',
        estimatedHours: 8,
        semester: 3,
        officialCourse: 'Optimización de medios digitales para la Web: Imágenes gráficas / Audio y Video',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p1-media-optimization-s1',
            label: 'Saber cuándo usar SVG (íconos y logos nítidos) frente a WebP/AVIF/JPEG/PNG (fotografías y capturas) y comprimir sin que se vean borrosos.',
          },
          {
            id: 'p1-media-optimization-s2',
            label: 'Servir imágenes adaptadas al tamaño de pantalla (srcset, <picture>), reservar su espacio (width/height) y cargar fotos lejanas solo al bajar (lazy).',
          },
          {
            id: 'p1-media-optimization-s3',
            label: 'Agregar audio y video con formatos compatibles, imagen de portada (poster) y subtítulos claros (.vtt).',
          },
          {
            id: 'p1-media-optimization-s4',
            label: 'Entender por qué los videos grandes se entregan por fragmentos (streaming adaptativo) y se apoyan en redes cercanas al usuario (CDN).',
          },
        ],
        miniChallenge: {
          title: 'Galería multimedia rápida y sin saltos',
          description:
            'Prepara una página con una imagen principal, una galería de fotos, un clip de audio y un video con subtítulos. Compara cuánto pesaba todo antes y después de optimizar los archivos.',
          acceptanceCriteria: [
            'La imagen principal usa formato ligero (WebP/AVIF) y define width y height para que la página no brinque al cargar.',
            'Las fotos que quedan abajo usan loading="lazy" para acelerar la apertura inicial.',
            'El video incluye portada (poster) y subtítulos funcionales activables.',
          ],
        },
        tags: ['Imágenes gráficas', 'Audio y Video', 'WebP/AVIF', 'Rendimiento', 'Subtítulos'],
      },
      {
        id: 'p2-async-eventloop',
        phaseId: 'phase-2',
        order: 4,
        stepNumber: 9,
        prerequisiteIds: ['p2-dom-events-storage'],
        title: 'Pedir datos a Internet sin congelar la página (y encontrar errores)',
        summary:
          'Cuando tu página necesita pedir información a otro servidor (como el clima o un catálogo), no puede quedarse congelada esperando. Aprenderás a trabajar con tareas en segundo plano usando Promesas, async/await y fetch, mostrar mensajes claros de "cargando" o "sin conexión", y usar la consola para cazar errores con calma.',
        ldswConnection:
          'Es el puente en Desarrollo para Front End (4.º semestre) que prepara tu página para hablar con las bases de datos y servidores Back End que construirás en la siguiente fase.',
        industryContext:
          'Casi todas las aplicaciones modernas cargan datos al momento. Saber manejar esperas, reintentos y errores evita pantallas en blanco y resultados viejos que se enciman cuando alguien escribe rápido en un buscador.',
        difficulty: 'Intermedio',
        estimatedHours: 9,
        semester: 4,
        officialCourse: 'Desarrollo para Front End',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p2-async-eventloop-s1',
            label: 'Comprender con sencillez cómo JavaScript atiende tareas rápidas primero y retoma las respuestas de Internet cuando llegan (Event Loop).',
          },
          {
            id: 'p2-async-eventloop-s2',
            label: 'Escribir código ordenado con Promesas y async/await, y lanzar varias consultas a la vez con Promise.all o Promise.allSettled.',
          },
          {
            id: 'p2-async-eventloop-s3',
            label: 'Usar fetch revisando si la respuesta salió bien (response.ok) y mostrar estados claros: cargando, listo, vacío y error.',
          },
          {
            id: 'p2-async-eventloop-s4',
            label: 'Cancelar búsquedas viejas (AbortController) y rastrear fallos paso a paso usando las herramientas de depuración del navegador.',
          },
        ],
        miniChallenge: {
          title: 'Buscador conectado a una API con estados claros',
          description:
            'Construye un buscador que consulte una API pública (o datos simulados con retraso), espere un instante al terminar de teclear, cancele búsquedas anteriores y muestre un botón de "Reintentar" si falla la red.',
          acceptanceCriteria: [
            'Escribir varias letras rápido nunca termina mostrando resultados viejos encima de los nuevos.',
            'Si la consulta falla, aparece un aviso comprensible con botón funcional para reintentar.',
            'Se ven claramente los cuatro estados: cargando, sin resultados, resultados y error.',
          ],
        },
        tags: ['Async/Await', 'Fetch API', 'Event Loop', 'Depuración', 'Front End'],
      },
    ],
  },
  {
    id: 'phase-3',
    number: 3,
    title: 'El "Detrás de Escena": Bases de Datos y Servidores',
    shortTitle: 'Servidor y BD',
    subtitle: 'Guardar información ordenada en tablas con MySQL y crear tu propio servidor y API Back End',
    ldswArea: 'Bases de Datos y Desarrollo Back End',
    radarAxis: 'Servidor y BD',
    accent: 'indigo',
    semestersRange: 'Semestre 3',
    description:
      'Aquí cruzas al lado del servidor —el "detrás de escena" que la gente no ve pero hace que todo funcione de verdad. Aprenderás a guardar datos de forma segura y ordenada en tablas (MySQL) y a crear tu propia API (Back End) para que tus páginas pidan, guarden y actualicen información real.',
    topics: [
      {
        id: 'p4-mysql-relational',
        phaseId: 'phase-3',
        order: 1,
        stepNumber: 10,
        prerequisiteIds: ['p2-js-core'],
        title: 'Guardar información ordenada en tablas (MySQL)',
        summary:
          'Piensa en hojas de cálculo súper potentes que se conectan entre sí sin repetir datos innecesarios. Aprenderás a diseñar tablas limpias en MySQL, relacionar información (como alumnos, materias e inscripciones), hacer preguntas con SQL, acelerar búsquedas con índices y proteger datos con transacciones.',
        ldswConnection:
          'Corresponde directamente a la materia de bases de datos de 3.er semestre y sostiene el Proyecto III. Un diseño limpio desde el inicio evita datos duplicados o perdidos conforme crece tu proyecto.',
        industryContext:
          'MySQL y otras bases de datos relacionales impulsan tiendas en línea, bancos, sistemas escolares y software empresarial. Saber consultarlas bien y evitar consultas lentas es una habilidad esencial.',
        difficulty: 'Intermedio',
        estimatedHours: 12,
        semester: 3,
        officialCourse: 'Diseño y gestión de bases de datos (MySQL)',
        formationArea: 'Formación básica común',
        subSkills: [
          {
            id: 'p4-mysql-relational-s1',
            label: 'Dibujar cómo se conectan los datos (diagrama ERD) y repartirlos en tablas ordenadas sin duplicados innecesarios (normalización hasta 3FN).',
          },
          {
            id: 'p4-mysql-relational-s2',
            label: 'Consultar y combinar información entre varias tablas usando JOIN, agrupaciones (GROUP BY) y resúmenes claros.',
          },
          {
            id: 'p4-mysql-relational-s3',
            label: 'Crear índices para que las búsquedas encuentren resultados rápido y comprobar cómo trabaja MySQL usando EXPLAIN.',
          },
          {
            id: 'p4-mysql-relational-s4',
            label: 'Asegurar operaciones críticas con transacciones (todo se guarda o nada se guarda) y aprender a hacer respaldos.',
          },
          {
            id: 'p4-mysql-relational-s5',
            label: 'Usar consultas preparadas (con parámetros) para bloquear cualquier intento de trampa con SQL Injection.',
          },
        ],
        miniChallenge: {
          title: 'Base de datos escolar ordenada en MySQL',
          description:
            'Diseña las tablas para alumnos, materias, inscripciones y calificaciones, agrega datos de prueba, escribe 3 consultas útiles (como promedios por materia) y añade un índice para acelerar una búsqueda.',
          acceptanceCriteria: [
            'Las tablas tienen llaves primarias, llaves foráneas y reglas para impedir datos vacíos o incoherentes.',
            'Incluyes una comparación antes y después con EXPLAIN mostrando cómo mejora la búsqueda con tu índice.',
            'Demuestras una transacción de inscripción que cancela todo si ya no hay cupo disponible.',
          ],
        },
        tags: ['MySQL', 'SQL', 'Tablas', 'Bases de Datos', 'ACID'],
      },
      {
        id: 'p3-backend-languages',
        phaseId: 'phase-3',
        order: 2,
        stepNumber: 11,
        prerequisiteIds: ['p4-mysql-relational', 'p2-async-eventloop'],
        title: 'Programar el servidor y crear tus propias APIs (Back End)',
        summary:
          'Aprende a construir el "mesero" digital que recibe peticiones de tu página, revisa permisos, consulta la base de datos y devuelve respuestas limpias. Organizarás tu servidor por capas, diseñarás endpoints REST fáciles de entender, validarás lo que llega y protegerás rutas con inicio de sesión.',
        ldswConnection:
          'Atiende directamente Lenguajes de programación Back End (3.er semestre) y une tu Front End con MySQL para dar vida completa al Proyecto III.',
        industryContext:
          'Un buen servidor no solo responde datos: comprueba que la información sea válida, impide accesos no autorizados, explica errores con claridad y documenta sus rutas para que cualquier compañero pueda usarlas.',
        difficulty: 'Intermedio',
        estimatedHours: 12,
        semester: 3,
        officialCourse: 'Lenguajes de programación Back End',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p3-backend-languages-s1',
            label: 'Separar tu servidor en capas ordenadas: rutas que reciben, lógica de negocio y acceso a la base de datos.',
          },
          {
            id: 'p3-backend-languages-s2',
            label: 'Diseñar direcciones (endpoints REST) claras con paginación y códigos de respuesta correctos (200, 201, 400, 401, 403, 404, 500).',
          },
          {
            id: 'p3-backend-languages-s3',
            label: 'Revisar que los datos enviados tengan el formato esperado antes de guardarlos y manejar errores en un solo lugar.',
          },
          {
            id: 'p3-backend-languages-s4',
            label: 'Implementar inicio de sesión y permisos por tipo de usuario (sesiones con cookies seguras o tokens JWT y roles).',
          },
          {
            id: 'p3-backend-languages-s5',
            label: 'Documentar qué recibe y devuelve cada ruta (por ejemplo con OpenAPI/Swagger) para facilitar el trabajo en equipo.',
          },
        ],
        miniChallenge: {
          title: 'Tu primera API REST para gestionar tareas de un equipo',
          description:
            'Construye un servidor sencillo (con Node.js y Express o Fastify) que permita crear, consultar, editar y borrar tareas, diferenciando entre usuario administrador y miembro, y validando que no falten campos obligatorios.',
          acceptanceCriteria: [
            'Las rutas privadas responden 401 si no hay sesión o 403 si el usuario no tiene permiso.',
            'Si mandan datos incompletos, responde 400 con un mensaje claro sin mostrar detalles internos del servidor.',
            'Incluye una lista o guía OpenAPI explicando cómo probar cada ruta.',
          ],
        },
        tags: ['Back End', 'API REST', 'Node.js', 'Servidores', 'Permisos'],
      },
    ],
  },
  {
    id: 'phase-4',
    number: 4,
    title: 'Aplicaciones Modernas, CMS y Publicación en la Nube',
    shortTitle: 'Apps Modernas',
    subtitle: 'React y TypeScript, diseño adaptable a cualquier pantalla, sitios editables (CMS), entornos limpios y despliegue en la nube',
    ldswArea: 'Desarrollo Moderno, Entornos y Nube',
    radarAxis: 'Apps Modernas',
    accent: 'cyan',
    semestersRange: 'Semestres 4–6',
    description:
      'Con las bases web, JavaScript, MySQL y tu servidor listos, es momento de construir como los equipos actuales: apps organizadas en piezas reutilizables con React y TypeScript, adaptables a celulares y monitores, sitios que cualquiera puede editar (CMS), entornos ordenados con Docker y publicación real en la nube.',
    topics: [
      {
        id: 'p2-ts-react-frameworks',
        phaseId: 'phase-4',
        order: 1,
        stepNumber: 12,
        prerequisiteIds: ['p2-async-eventloop'],
        title: 'Construir apps grandes por piezas con React y TypeScript',
        summary:
          'Cuando una aplicación crece, mezclar todo en un solo archivo se vuelve caótico. Con React armarás tu pantalla como bloques de LEGO reutilizables (componentes) y con TypeScript añadirás etiquetas de tipo para detectar descuidos antes de abrir el navegador. También conocerás cuándo elegir Vite, Next.js, Astro u otros frameworks.',
        ldswConnection:
          'Une el núcleo moderno de Desarrollo para Front End (4.º semestre) con Tópicos Selectos de Frameworks, preparándote para el Proyecto IV y para comparar herramientas con criterio.',
        industryContext:
          'React junto con TypeScript es una de las combinaciones más pedidas en ofertas de empleo. Te permite trabajar en equipo con mucha más seguridad al hacer cambios grandes.',
        difficulty: 'Avanzado',
        estimatedHours: 14,
        semester: 4,
        officialCourse: 'Desarrollo para Front End / Tópicos Selectos Entornos de Desarrollo: Frameworks',
        formationArea: 'Formación particular / optativa abierta',
        subSkills: [
          {
            id: 'p2-ts-react-frameworks-s1',
            label: 'Describir la forma exacta de tus datos con TypeScript (interfaces, tipos unidos y genéricos) evitando usar any.',
          },
          {
            id: 'p2-ts-react-frameworks-s2',
            label: 'Dividir una pantalla en componentes pequeños y claros que comparten información en un solo sentido.',
          },
          {
            id: 'p2-ts-react-frameworks-s3',
            label: 'Usar las herramientas esenciales de React (useState, useEffect con limpieza, useReducer, useMemo y custom hooks) de forma ordenada.',
          },
          {
            id: 'p2-ts-react-frameworks-s4',
            label: 'Explicar de forma sencilla en qué se diferencian una app de navegador (SPA/Vite), una renderizada en servidor (Next.js) y una estática con islas (Astro).',
          },
        ],
        miniChallenge: {
          title: 'Catálogo interactivo con React + TypeScript',
          description:
            'Crea un tablero de cursos o productos con filtros combinados, vista de detalle y favoritos guardados usando React y TypeScript estricto, separando la lógica en hooks reutilizables.',
          acceptanceCriteria: [
            'El proyecto compila en modo strict sin errores ni atajos con any o @ts-ignore.',
            'Representa claramente los estados de carga (inactivo, cargando, listo y error).',
            'Incluye una nota breve explicando cuándo convendría usar Next.js en lugar de Vite.',
          ],
        },
        tags: ['React', 'TypeScript', 'Frameworks', 'Componentes', 'Front End'],
      },
      {
        id: 'p2-responsive-multidevice',
        phaseId: 'phase-4',
        order: 2,
        stepNumber: 13,
        prerequisiteIds: ['p1-css-cascade-layout', 'p2-ts-react-frameworks'],
        title: 'Que tu app se vea increíble en celular, tablet y monitor',
        summary:
          'Una persona puede abrir tu sitio en un teléfono pequeño, una tablet girada o un monitor gigante. Aprenderás a diseñar primero para móvil, usar Container Queries para que cada tarjeta se acomode según el espacio que tenga, respetar el modo oscuro o de poco movimiento y preparar una app instalable (PWA).',
        ldswConnection:
          'Cubre la materia de 6.º semestre enfocada en múltiples dispositivos, llevando tu diseño CSS y tus componentes React al siguiente nivel de comodidad en cualquier pantalla.',
        industryContext:
          'Más de la mitad de las visitas web llegan desde teléfonos con tamaños muy distintos y señal variable. Probar solo en computadora hace perder usuarios todos los días.',
        difficulty: 'Intermedio',
        estimatedHours: 8,
        semester: 6,
        officialCourse: 'Optimización de diseño para múltiples dispositivos',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p2-responsive-multidevice-s1',
            label: 'Diseñar primero para celular (mobile-first) y combinar reglas de pantalla con Container Queries (@container) en tus componentes.',
          },
          {
            id: 'p2-responsive-multidevice-s2',
            label: 'Asegurar botones fáciles de tocar (>= 44×44px) y respetar los bordes y barras del teléfono (dvh, safe-area-inset).',
          },
          {
            id: 'p2-responsive-multidevice-s3',
            label: 'Adaptarte a las preferencias del sistema: modo oscuro, mayor contraste y animaciones reducidas.',
          },
          {
            id: 'p2-responsive-multidevice-s4',
            label: 'Configurar un archivo manifest básico y caché inicial (Service Worker) para que la web pueda instalarse y tolerar cortes breves.',
          },
        ],
        miniChallenge: {
          title: 'Tarjeta camaleón adaptable y lista como PWA',
          description:
            'Haz que una misma tarjeta de materia se vea genial en una barra lateral angosta, en una cuadrícula mediana y en un encabezado ancho usando @container, y añade el archivo manifest para que el navegador la reconozca como app instalable.',
          acceptanceCriteria: [
            'La tarjeta cambia de diseño vertical a horizontal según el ancho de su caja, sin repetir código.',
            'No hay textos encimados ni scroll horizontal en 320px, 390px, 768px, 1280px y 1920px.',
            'El panel Application del navegador detecta el Web App Manifest sin errores.',
          ],
        },
        tags: ['múltiples dispositivos', 'Responsive', 'Mobile-First', 'Container Queries', 'PWA'],
      },
      {
        id: 'p3-cms-implementation',
        phaseId: 'phase-4',
        order: 3,
        stepNumber: 14,
        prerequisiteIds: ['p3-backend-languages'],
        title: 'Sitios que cualquiera puede editar sin programar (CMS)',
        summary:
          'No todas las personas que actualizan una web saben programar. Un CMS (sistema de gestión de contenido) les da un panel amigable para publicar noticias, fotos o productos. Conocerás la diferencia entre opciones clásicas como WordPress y opciones modernas "headless" (como Strapi o Sanity) que se conectan a tu Front End.',
        ldswConnection:
          'Corresponde a la materia de gestión de contenido de 5.º semestre y al Proyecto V, enseñándote a entregar sitios reales fáciles de mantener para clientes no técnicos.',
        industryContext:
          'Blogs, tiendas, medios de noticias y sitios escolares viven de cambiar contenido todos los días sin pedirle ayuda al programador para cada texto o imagen.',
        difficulty: 'Intermedio',
        estimatedHours: 8,
        semester: 5,
        officialCourse: 'Implementación de sistemas de gestión de contenido',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p3-cms-implementation-s1',
            label: 'Elegir con criterio entre un CMS todo-en-uno (WordPress) y uno desacoplado/headless (Strapi, Directus, Contentful, Sanity).',
          },
          {
            id: 'p3-cms-implementation-s2',
            label: 'Organizar tipos de contenido (artículos, autores, categorías) con permisos de borrador, revisión y publicación.',
          },
          {
            id: 'p3-cms-implementation-s3',
            label: 'Conectar el contenido a una página web cuidando URLs limpias (slugs), descripciones para Google (SEO) y vistas previas.',
          },
          {
            id: 'p3-cms-implementation-s4',
            label: 'Aplicar cuidados básicos: mantener actualizado el CMS, limitar permisos, hacer respaldos y avisar cambios con webhooks.',
          },
        ],
        miniChallenge: {
          title: 'Blog editable con estados de borrador y publicado',
          description:
            'Define la estructura de un blog (Artículo, Autor y Categoría) en un CMS headless o en archivos JSON equivalentes con flujo de borrador/publicado, y muestra únicamente los artículos publicados en tu página.',
          acceptanceCriteria: [
            'Cada artículo separa su contenido, categoría y datos básicos para buscadores (título, descripción y slug único).',
            'Los borradores no aparecen visibles para el público general.',
            'Incluye una lista corta de verificación de seguridad y respaldos.',
          ],
        },
        tags: ['CMS', 'gestión de contenido', 'WordPress', 'Headless CMS', 'SEO'],
      },
      {
        id: 'p3-dev-environments',
        phaseId: 'phase-4',
        order: 4,
        stepNumber: 15,
        prerequisiteIds: ['p3-backend-languages'],
        title: 'Preparar un entorno de trabajo limpio y sin errores',
        summary:
          'Seguramente escucharás la famosa frase "en mi computadora sí funciona". Aquí aprenderás a evitarla preparando entornos ordenados con Git y Pull Requests, reglas automáticas de formato (ESLint y Prettier), archivos de configuración claros (.env) y contenedores Docker para que todos trabajen exactamente igual.',
        ldswConnection:
          'Cubre la materia de entornos de desarrollo de 5.º semestre, preparándote para colaborar sin tropiezos en proyectos más grandes y en equipo.',
        industryContext:
          'En un trabajo real, poder levantar un proyecto nuevo en 5 minutos con un solo comando ahorra horas de frustración a todo el equipo.',
        difficulty: 'Intermedio',
        estimatedHours: 9,
        semester: 5,
        officialCourse: 'Conceptualización de entorno de desarrollo de aplicaciones y servicios',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p3-dev-environments-s1',
            label: 'Dejar listo un proyecto para cualquier compañero con .env.example, scripts claros y formato automático (ESLint y Prettier).',
          },
          {
            id: 'p3-dev-environments-s2',
            label: 'Usar Git en equipo con ramas por tarea, mensajes de commit claros y revisiones antes de unir cambios (Pull Requests).',
          },
          {
            id: 'p3-dev-environments-s3',
            label: 'Empaquetar tu API y base de datos en un Dockerfile y docker-compose.yml para arrancar todo con un comando.',
          },
          {
            id: 'p3-dev-environments-s4',
            label: 'Separar configuraciones y secretos entre tu compu (dev), pruebas (staging) y el sitio real (producción).',
          },
        ],
        miniChallenge: {
          title: 'Proyecto listo para arrancar con un solo comando',
          description:
            'Prepara un archivo docker-compose.yml que levante una API sencilla junto con MySQL, usando un .env.example sin claves reales y una guía rápida paso a paso en el README.',
          acceptanceCriteria: [
            'docker compose up inicia ambos servicios esperando a que la base de datos esté lista.',
            'No hay contraseñas reales subidas al repositorio y existe un .env.example documentado.',
            'Incluye reglas de ESLint/Prettier y una explicación corta de cómo crear ramas y Pull Requests.',
          ],
        },
        tags: ['Docker', 'Git', 'Entornos', 'Calidad de Código', 'Equipo'],
      },
      {
        id: 'p6-cloud-services',
        phaseId: 'phase-4',
        order: 5,
        stepNumber: 16,
        prerequisiteIds: ['p3-dev-environments'],
        title: 'Subir tus proyectos a la Nube paso a paso',
        summary:
          'De nada sirve un gran proyecto si solo vive en tu laptop. Aprenderás en lenguaje sencillo qué ofrece la nube (almacenar archivos, rentar servidores o usar servicios automáticos sin administrar máquinas), cómo cuidar los costos y cómo automatizar la publicación con GitHub Actions cada vez que guardas cambios.',
        ldswConnection:
          'Cubre Conceptualización de servicios en la nube de 5.º semestre y cierra los Proyectos V y VIII llevando tus aplicaciones a una dirección pública real con candado HTTPS.',
        industryContext:
          'Hoy casi nadie sube archivos a mano por FTP. Los equipos usan flujos automáticos (CI/CD) que revisan el código, construyen el proyecto y lo publican en minutos.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        semester: 5,
        officialCourse: 'Conceptualización de servicios en la nube',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p6-cloud-services-s1',
            label: 'Distinguir con ejemplos cotidianos entre IaaS, PaaS, SaaS y Serverless para elegir la opción más simple y económica.',
          },
          {
            id: 'p6-cloud-services-s2',
            label: 'Combinar las piezas básicas en la nube: publicación web, red rápida (CDN), almacenamiento de archivos, candado HTTPS y base de datos administrada.',
          },
          {
            id: 'p6-cloud-services-s3',
            label: 'Armar un flujo automático (GitHub Actions) que revise tipos, construya tu app y la publique al subir cambios a main.',
          },
          {
            id: 'p6-cloud-services-s4',
            label: 'Cuidar el presupuesto con alertas de gasto y guardar llaves privadas en los secretos del proveedor.',
          },
        ],
        miniChallenge: {
          title: 'Publicación automática de tu app y plan básico de nube',
          description:
            'Configura un workflow de GitHub Actions que valide y publique tu proyecto web en cada push a main, y dibuja un esquema sencillo de los servicios en la nube que usarías para atender 5,000 personas al mes.',
          acceptanceCriteria: [
            'El flujo automático revisa tipos y construye la app antes de publicarla.',
            'La página publicada abre todos sus estilos y scripts sin errores 404 ni claves expuestas.',
            'Anota el costo estimado mensual y por qué elegiste cada servicio.',
          ],
        },
        tags: ['nube', 'Cloud', 'CI/CD', 'GitHub Actions', 'Despliegue'],
      },
    ],
  },
  {
    id: 'phase-5',
    number: 5,
    title: 'Datos Flexibles, Apps Móviles y Mundo Conectado',
    shortTitle: 'Móvil e IoT',
    subtitle: 'Documentos con MongoDB, aplicaciones móviles, Big Data para decidir, sistemas grandes e interoperabilidad IoT',
    ldswArea: 'Datos Avanzados, Movilidad e Internet de las Cosas',
    radarAxis: 'Móvil, Datos e IoT',
    accent: 'emerald',
    semestersRange: 'Semestres 6–7',
    description:
      'Aquí amplías tu panorama hacia retos del mundo actual: bases de datos flexibles cuando los datos cambian seguido (MongoDB), aplicaciones pensadas para el teléfono, análisis de grandes volúmenes de información (Big Data), arquitecturas que crecen sin romperse y cómo conectar objetos físicos a Internet (IoT).',
    topics: [
      {
        id: 'p4-mongodb-nosql',
        phaseId: 'phase-5',
        order: 1,
        stepNumber: 17,
        prerequisiteIds: ['p4-mysql-relational'],
        title: 'Bases de datos flexibles con documentos (MongoDB)',
        summary:
          'No toda la información encaja igual en tablas rígidas. Con MongoDB aprenderás a guardar datos como fichas o documentos JSON flexibles, decidir cuándo agrupar datos dentro de un mismo documento y cuándo enlazarlos, y crear resúmenes rápidos usando sus pasos de agregación.',
        ldswConnection:
          'Corresponde a la materia de MongoDB de 6.º semestre y acompaña al Proyecto VI en apps móviles, catálogos con atributos cambiantes y registros de sensores.',
        industryContext:
          'MongoDB no reemplaza a MySQL: lo complementa. Saber elegir cuándo conviene una tabla estricta y cuándo un documento flexible te evita dolores de cabeza en proyectos reales.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        semester: 6,
        officialCourse: 'Modelado de bases de datos NoSQL (MongoDB)',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p4-mongodb-nosql-s1',
            label: 'Decidir con lógica cuándo guardar datos juntos dentro del mismo documento y cuándo mantenerlos en colecciones separadas.',
          },
          {
            id: 'p4-mongodb-nosql-s2',
            label: 'Poner reglas básicas de orden ($jsonSchema) para evitar documentos incompletos o con campos equivocados.',
          },
          {
            id: 'p4-mongodb-nosql-s3',
            label: 'Hacer reportes paso a paso (Aggregation Pipelines) filtrando primero con $match antes de agrupar y ordenar.',
          },
          {
            id: 'p4-mongodb-nosql-s4',
            label: 'Añadir índices para búsquedas rápidas y reglas TTL que borran solos datos temporales como sesiones o registros viejos.',
          },
        ],
        miniChallenge: {
          title: 'Catálogo flexible y resumen de ventas en MongoDB',
          description:
            'Diseña colecciones para una tienda con productos muy distintos (ropa con tallas, laptops con memoria RAM) y pedidos históricos. Escribe un pipeline que calcule ventas mensuales por categoría.',
          acceptanceCriteria: [
            'Explicas por qué guardaste una copia del precio dentro del pedido en lugar de solo referenciarlo.',
            'Tu pipeline filtra datos desde el inicio para trabajar más rápido.',
            'Defines al menos un índice de búsqueda y un índice con vencimiento automático (TTL).',
          ],
        },
        tags: ['MongoDB', 'NoSQL', 'Documentos', 'JSON', 'Bases de Datos'],
      },
      {
        id: 'p5-mobile-apps',
        phaseId: 'phase-5',
        order: 2,
        stepNumber: 18,
        prerequisiteIds: ['p2-responsive-multidevice'],
        title: 'Crear aplicaciones para celular (PWA y Móvil)',
        summary:
          'Lleva tus proyectos al bolsillo. Compararás de forma clara las opciones para hacer apps móviles (nativas, multiplataforma como React Native o Flutter, y PWA desde la web), cuidarás la comodidad al usar una sola mano y aprenderás a que tu app siga guardando información aunque se vaya la señal.',
        ldswConnection:
          'Cubre Diseño de aplicaciones móviles de 6.º semestre y se conecta con MongoDB en el Proyecto VI para crear productos pensados primero para el teléfono.',
        industryContext:
          'En el celular, la gente espera que todo responda incluso en el metro o con internet inestable. Cuidar permisos, batería y uso sin conexión marca la diferencia.',
        difficulty: 'Intermedio',
        estimatedHours: 10,
        semester: 6,
        officialCourse: 'Diseño de aplicaciones móviles',
        formationArea: 'Formación especializante obligatoria',
        subSkills: [
          {
            id: 'p5-mobile-apps-s1',
            label: 'Elegir entre app nativa, multiplataforma (React Native/Flutter) o PWA según tiempo, presupuesto y uso de sensores del teléfono.',
          },
          {
            id: 'p5-mobile-apps-s2',
            label: 'Ubicar botones y menús en zonas cómodas para el pulgar siguiendo las guías de Android (Material) y iPhone (HIG).',
          },
          {
            id: 'p5-mobile-apps-s3',
            label: 'Guardar pendientes en el dispositivo cuando no hay señal y enviarlos una sola vez al recuperar Internet.',
          },
          {
            id: 'p5-mobile-apps-s4',
            label: 'Pedir permisos (cámara, ubicación, notificaciones) solo cuando realmente se necesitan, explicando para qué sirven.',
          },
        ],
        miniChallenge: {
          title: 'App móvil/PWA para tomar notas incluso sin Internet',
          description:
            'Diseña e implementa una pantalla móvil web (o React Native) para registrar reportes en campo: si se corta el Internet los guarda localmente, muestra cuántos faltan por enviar y los sincroniza al volver la conexión.',
          acceptanceCriteria: [
            'Al activar modo Offline en el navegador puedes guardar reportes y seguir viéndolos al recargar.',
            'Cuando regresa la red, cada reporte se sincroniza una sola vez sin duplicarse.',
            'Todos los botones son fáciles de presionar con el pulgar (>= 44px) y respetan los bordes de la pantalla.',
          ],
        },
        tags: ['móviles', 'PWA', 'React Native', 'Offline-First', 'Apps'],
      },
      {
        id: 'p4-bigdata-decisions',
        phaseId: 'phase-5',
        order: 3,
        stepNumber: 19,
        prerequisiteIds: ['p4-mysql-relational', 'p4-mongodb-nosql'],
        title: 'Entender grandes cantidades de datos para decidir mejor (Big Data)',
        summary:
          'Cuando tienes miles o millones de registros diarios, mirarlos uno por uno es imposible. Aprenderás cómo se limpian, ordenan y resumen grandes volúmenes de datos (Big Data) en indicadores claros y gráficas honestas para ayudar a un negocio o proyecto a tomar buenas decisiones.',
        ldswConnection:
          'Atiende la materia especializante Uso de Big Data para la toma de decisiones de 7.º semestre e impulsa el Proyecto VII uniendo datos reales de apps web e IoT.',
        industryContext:
          'No gana quien acumula más datos, sino quien los limpia bien y entiende qué significan. Saber colaborar con analistas y explicar métricas en lenguaje sencillo te abre muchas puertas.',
        difficulty: 'Avanzado',
        estimatedHours: 10,
        semester: 7,
        officialCourse: 'Uso de Big Data para la toma de decisiones',
        formationArea: 'Formación especializante obligatoria',
        subSkills: [
          {
            id: 'p4-bigdata-decisions-s1',
            label: 'Diferenciar datos del día a día (OLTP) frente a datos históricos para analizar (OLAP) y qué es un Data Warehouse o Data Lake.',
          },
          {
            id: 'p4-bigdata-decisions-s2',
            label: 'Armar un flujo sencillo de limpieza (ETL/ELT) para detectar datos repetidos, vacíos o con formato extraño.',
          },
          {
            id: 'p4-bigdata-decisions-s3',
            label: 'Agrupar eventos por hora o día y detectar picos o valores raros que merecen revisión.',
          },
          {
            id: 'p4-bigdata-decisions-s4',
            label: 'Convertir una pregunta real en 3 indicadores fáciles de entender (KPIs) respetando la privacidad de los usuarios.',
          },
        ],
        miniChallenge: {
          title: 'Limpia datos sucios y recomienda una acción',
          description:
            'Toma un archivo simulado de visitas, compras o sensores con errores a propósito, límpialo, agrupa los datos por hora y presenta 3 indicadores con una recomendación clara.',
          acceptanceCriteria: [
            'Muestra cuántos datos estaban vacíos, repetidos o fuera de rango y cómo los trataste.',
            'Incluye al menos un resumen por periodo de tiempo y señala un pico o dato inusual.',
            'Termina con una conclusión breve y práctica pensada para alguien que no es técnico.',
          ],
        },
        tags: ['Big Data', 'Analítica', 'ETL', 'Indicadores', 'Decisiones'],
      },
      {
        id: 'p3-service-design-trends',
        phaseId: 'phase-5',
        order: 4,
        stepNumber: 20,
        prerequisiteIds: ['p3-backend-languages', 'p6-cloud-services'],
        title: 'Cómo crecen los sistemas grandes (Servicios modernos)',
        summary:
          '¿Cómo se organiza una plataforma cuando deja de ser pequeña y la usan miles de personas desde web, móvil y sensores? Conocerás en lenguaje claro la diferencia entre un solo bloque ordenado (monolito modular) y piezas separadas (microservicios), cómo se comunican entre sí (REST, GraphQL, eventos) y cómo vigilar que todo siga sano.',
        ldswConnection:
          'Integra las dos materias de tendencias de 7.º semestre de la LDSW para que tomes decisiones de arquitectura con sentido común y no solo por seguir modas.',
        industryContext:
          'Un desarrollador maduro sabe que "más complejo" no siempre es mejor: evalúa el tamaño del equipo, el presupuesto y la facilidad para encontrar errores antes de dividir un sistema.',
        difficulty: 'Avanzado',
        estimatedHours: 10,
        semester: 7,
        officialCourse: 'Tendencias en entornos de desarrollo de aplicaciones y servicios / Tendencias en diseño de servicios',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p3-service-design-trends-s1',
            label: 'Comparar cuándo conviene mantener un proyecto unido pero ordenado (monolito modular), dividirlo en microservicios o usar serverless.',
          },
          {
            id: 'p3-service-design-trends-s2',
            label: 'Entender las diferencias prácticas entre REST, GraphQL, gRPC y avisos automáticos por eventos (webhooks y colas).',
          },
          {
            id: 'p3-service-design-trends-s3',
            label: 'Usar una puerta de entrada única (API Gateway o BFF) para entregar a web, móvil e IoT solo los datos que cada uno necesita.',
          },
          {
            id: 'p3-service-design-trends-s4',
            label: 'Vigilar la salud del sistema con registros ordenados (logs), métricas de velocidad/errores y alertas tempranas.',
          },
        ],
        miniChallenge: {
          title: 'Propuesta de crecimiento para una app con web, móvil y sensores',
          description:
            'Escribe una nota breve de decisión (ADR) para una app de entregas que crece rápido: dibuja sus piezas principales, explica si empezarías con monolito modular o microservicios y cómo sabrás si algo falla.',
          acceptanceCriteria: [
            'Incluye un diagrama sencillo mostrando por dónde entran web, móvil y sensores.',
            'Compara al menos 2 opciones explicando pros, contras y costos de mantener cada una.',
            'Define 3 señales claras de salud (por ejemplo rapidez, errores y disponibilidad).',
          ],
        },
        tags: ['Servicios', 'Microservicios', 'GraphQL', 'Arquitectura', 'Tendencias'],
      },
      {
        id: 'p5-iot-interoperability',
        phaseId: 'phase-5',
        order: 5,
        stepNumber: 21,
        prerequisiteIds: ['p3-backend-languages'],
        title: 'Conectar aparatos físicos con la web (Interoperabilidad IoT)',
        summary:
          'El Internet de las Cosas (IoT) permite que sensores de temperatura, luces o medidores manden datos a tu página web. Como esos aparatos son pequeños y ahorran batería, usan mensajes muy ligeros como MQTT o WebSockets. Aprenderás cómo traducir datos de distintos fabricantes a un formato común que tu servidor entienda.',
        ldswConnection:
          'Prepara el terreno de la materia de interoperabilidad con IoT en 7.º semestre y el Proyecto VII, uniendo hardware o simuladores con tus servicios web.',
        industryContext:
          'En hogares inteligentes, fábricas o agricultura suelen convivir sensores de marcas distintas. Definir un idioma común evita tener que rehacer todo si cambias de proveedor.',
        difficulty: 'Avanzado',
        estimatedHours: 10,
        semester: 7,
        officialCourse: 'Diseño de interoperabilidad de servicios con IoT',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p5-iot-interoperability-s1',
            label: 'Elegir el canal adecuado entre MQTT, CoAP, WebSockets y HTTP según cuánta batería, datos y rapidez necesite el aparato.',
          },
          {
            id: 'p5-iot-interoperability-s2',
            label: 'Organizar los canales (tópicos) de MQTT, su nivel de entrega segura (QoS) y cómo enterarte si un sensor se desconectó de golpe.',
          },
          {
            id: 'p5-iot-interoperability-s3',
            label: 'Definir un mensaje limpio y estándar con fecha en UTC, identificador del aparato, valor y unidad de medida.',
          },
          {
            id: 'p5-iot-interoperability-s4',
            label: 'Conectar el mensajero de sensores (broker) con tu API REST para guardar datos sin duplicarlos si se reenvían.',
          },
        ],
        miniChallenge: {
          title: 'Idioma común para dos sensores diferentes',
          description:
            'Diseña el formato estándar para que dos marcas distintas de sensores de temperatura y humedad envíen sus datos a un broker MQTT y se muestren igualitos en tu panel web.',
          acceptanceCriteria: [
            'Propone nombres claros de tópicos MQTT (ej. casa/sala/temperatura) y explica qué nivel de entrega usar.',
            'Incluye un ejemplo de mensaje normalizado y qué hacer si llega un dato roto o imposible.',
            'Explica cómo el panel se entera si un sensor deja de responder.',
          ],
        },
        tags: ['IoT', 'MQTT', 'Sensores', 'WebSockets', 'Interoperabilidad'],
      },
    ],
  },
  {
    id: 'phase-6',
    number: 6,
    title: 'Sensores Reales, Calidad y Salida al Mundo Laboral',
    shortTitle: 'Cierre Pro',
    subtitle: 'Proyectos IoT en vivo, pruebas automáticas de calidad y habilidades profesionales para conseguir tu primer empleo',
    ldswArea: 'Integración IoT, Calidad y Gestión Profesional',
    radarAxis: 'Cierre Pro',
    accent: 'indigo',
    semestersRange: 'Semestre 8',
    description:
      'La recta final une todo lo aprendido para dar el salto de estudiante a profesional. Conectarás sensores o simuladores a paneles en vivo, automatizarás pruebas para lanzar cambios sin miedo a romper nada, y afinarás tu comunicación, inglés técnico, portafolio y trabajo en equipo para conseguir tu primer empleo.',
    topics: [
      {
        id: 'p5-iot-development',
        phaseId: 'phase-6',
        order: 1,
        stepNumber: 22,
        prerequisiteIds: ['p5-iot-interoperability'],
        title: 'Crear proyectos reales con sensores y paneles en vivo (IoT)',
        summary:
          'Pon en marcha una solución IoT de principio a fin: desde un microcontrolador (como ESP32) o simulador que lee datos, hasta un panel web en tiempo real que avisa si algo se sale de rango. También aprenderás qué hacer cuando el Wi-Fi se corta y cómo proteger cada aparato con su propia credencial.',
        ldswConnection:
          'Culmina la línea IoT de 8.º semestre en Desarrollo para IoT, combinando programación, redes, servidor y visualización en un gran proyecto de cierre o titulación.',
        industryContext:
          'Los proyectos IoT reales no viven en un escritorio perfecto: pierden señal, se reinician y sufren cortes de luz. Diseñar reconexiones pacientes y alertas útiles hace que funcionen de verdad.',
        difficulty: 'Avanzado',
        estimatedHours: 12,
        semester: 8,
        officialCourse: 'Desarrollo para IoT',
        formationArea: 'Formación básica particular obligatoria',
        subSkills: [
          {
            id: 'p5-iot-development-s1',
            label: 'Simular o programar nodos (ESP32 o Node.js) que manden lecturas constantes y respondan a órdenes sencillas.',
          },
          {
            id: 'p5-iot-development-s2',
            label: 'Hacer que el aparato guarde lecturas temporalmente y se reconecte poco a poco si se cae el Wi-Fi (sin saturar al servidor).',
          },
          {
            id: 'p5-iot-development-s3',
            label: 'Dar a cada dispositivo su propia clave, usar conexión cifrada (TLS) y entender cómo actualizarlo a distancia de forma segura.',
          },
          {
            id: 'p5-iot-development-s4',
            label: 'Mostrar datos en gráficas en vivo con alertas visibles si la temperatura o humedad cruza un límite o si un sensor se apaga.',
          },
        ],
        miniChallenge: {
          title: 'Panel en vivo con 3 sensores simulados y alertas',
          description:
            'Construye un simulador de 3 sensores que envíen lecturas por WebSocket o MQTT a una pantalla en tiempo real, simulando caídas de señal con reconexión automática y alertas si un valor sube demasiado.',
          acceptanceCriteria: [
            'Cada sensor tiene identificador propio y espera tiempos crecientes antes de reintentar conectarse.',
            'El panel muestra el último valor, si cada sensor está en línea o desconectado, y resalta alertas por límite.',
            'El servidor descarta mensajes dañados sin detenerse.',
          ],
        },
        tags: ['IoT', 'ESP32', 'Tiempo Real', 'Alertas', 'Sensores'],
      },
      {
        id: 'p6-testing-quality',
        phaseId: 'phase-6',
        order: 2,
        stepNumber: 23,
        prerequisiteIds: ['p2-ts-react-frameworks', 'p6-cloud-services'],
        title: 'Probar tu código automáticamente y hacerlo rápido y seguro',
        summary:
          'En lugar de revisar cada botón a mano antes de publicar, aprenderás a escribir pequeños revisores automáticos (pruebas) que confirman que todo sigue funcionando cada vez que cambias algo. Verás pruebas unitarias, pruebas de pantalla y recorridos completos, además de revisiones automáticas de velocidad y accesibilidad.',
        ldswConnection:
          'Refuerza la calidad de los Proyectos integradores (I–VIII), dándote confianza para mejorar tu proyecto final sin miedo a descomponer lo que ya servía.',
        industryContext:
          'Las pruebas automáticas son el cinturón de seguridad del desarrollo profesional. Permiten subir mejoras varias veces por semana durmiendo tranquilo.',
        difficulty: 'Avanzado',
        estimatedHours: 10,
        semester: 7,
        officialCourse: 'Calidad y Pruebas de Sistemas Web (Proyectos I–VIII)',
        formationArea: 'Formación especializante obligatoria',
        subSkills: [
          {
            id: 'p6-testing-quality-s1',
            label: 'Equilibrar tipos de prueba: muchas rápidas de funciones (unitarias), algunas de componentes (integración) y pocas de flujos completos (E2E).',
          },
          {
            id: 'p6-testing-quality-s2',
            label: 'Escribir pruebas claras con Vitest y Testing Library buscando botones y campos como los ve una persona real.',
          },
          {
            id: 'p6-testing-quality-s3',
            label: 'Automatizar los recorridos más importantes (iniciar sesión, crear y borrar un registro) con Playwright.',
          },
          {
            id: 'p6-testing-quality-s4',
            label: 'Ejecutar estas pruebas, revisión de tipos y chequeo de rapidez (Lighthouse) automáticamente en GitHub Actions.',
          },
        ],
        miniChallenge: {
          title: 'Red de seguridad para el flujo principal de tu app',
          description:
            'Elige la acción más importante de tu proyecto (por ejemplo agregar, filtrar y guardar una tarea) y crea al menos 4 pruebas unitarias, 2 de pantalla y 1 recorrido completo automatizado.',
          acceptanceCriteria: [
            'Todas las pruebas pasan siempre igual sin pausas artificiales (sleeps fijos).',
            'Buscan elementos por su rol o etiqueta accesible en lugar de clases CSS frágiles.',
            'Cubren un camino normal, un dato inválido y un error recuperable.',
          ],
        },
        tags: ['Testing', 'Vitest', 'Playwright', 'Calidad', 'Lighthouse'],
      },
      {
        id: 'p6-prof-management',
        phaseId: 'phase-6',
        order: 3,
        stepNumber: 24,
        prerequisiteIds: ['p6-testing-quality'],
        title: 'Trabajar en equipo, comunicarte bien y conseguir tu primer empleo',
        summary:
          'Conseguir y mantener un gran empleo no depende solo del código. Cerrarás tu ruta aprendiendo a organizar metas con tableros sencillos (Kanban/Scrum), explicar tus ideas sin rodeos, leer documentación y escribir mensajes claros en inglés técnico, armar un portafolio honesto y presentar tus proyectos con seguridad.',
        ldswConnection:
          'Reúne el cierre de 8.º semestre (Comunicación y gestión profesional y Proyecto VIII de titulación), el trayecto de Lengua extranjera I–IV y optativas creativas como Diseño de juegos I–II.',
        industryContext:
          'Muchos reclutadores prefieren a alguien con buenas bases, curiosidad y comunicación clara por encima de alguien que solo memorizó código. Mostrar 2 o 3 proyectos terminados y bien explicados abre puertas rápido.',
        difficulty: 'Básico',
        estimatedHours: 6,
        semester: 8,
        officialCourse: 'Comunicación y gestión profesional / Lengua extranjera I–IV / Diseño de juegos I–II',
        formationArea: 'Formación básica común / optativa abierta',
        subSkills: [
          {
            id: 'p6-prof-management-s1',
            label: 'Organizar un proyecto paso a paso en tableros Kanban/Scrum con metas pequeñas y claros criterios de "terminado".',
          },
          {
            id: 'p6-prof-management-s2',
            label: 'Escribir un README y una presentación clara explicando qué problema resuelve tu app, cómo probarla y qué aprendiste.',
          },
          {
            id: 'p6-prof-management-s3',
            label: 'Consultar documentación oficial y redactar descripciones cortas de cambios (commits/PRs) en inglés técnico básico.',
          },
          {
            id: 'p6-prof-management-s4',
            label: 'Preparar tu portafolio, CV y una explicación de 5 minutos de tus proyectos (o prototipos creativos) lista para entrevistas.',
          },
        ],
        miniChallenge: {
          title: 'Presenta tu proyecto estrella al mundo',
          description:
            'Prepara la carta de presentación de tu mejor proyecto con un README claro en español e inglés, un pequeño plan de mejoras futuras, 3 riesgos que previniste y un guion de demo de 5 minutos.',
          acceptanceCriteria: [
            'El README incluye qué hace la app, capturas o enlace en vivo y pasos exactos para probarla.',
            'Incluye un resumen técnico claro en inglés de al menos 150 palabras.',
            'El guion de 5 minutos explica primero el problema que resolviste y luego las decisiones técnicas clave.',
          ],
        },
        tags: ['Comunicación y gestión profesional', 'Portafolio', 'Inglés Técnico', 'Trabajo en Equipo', 'Empleo'],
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
