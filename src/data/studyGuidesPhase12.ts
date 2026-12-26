import type { TopicStudyGuide } from '../types';

export const STUDY_GUIDES_P12: Record<string, TopicStudyGuide> = {
  'p1-web-architecture': {
    topicId: 'p1-web-architecture',
    readingMinutes: 16,
    simpleExplanation:
      'Cuando escribes una dirección en tu navegador y aparece una página en menos de un segundo, ocurren varios pasos invisibles entre tu dispositivo y una computadora lejana llamada servidor. Aquí entenderás ese recorrido con calma para saber por qué un sitio carga rápido o lento y cómo evitar esperas innecesarias.',
    realLifeAnalogy:
      'Buscar una página web es como marcarle a un amigo desde tu celular: la agenda busca su número real a partir de su nombre (DNS), se abre la llamada en privado (TCP y HTTPS), le pides un favor y recibes respuesta (HTTP). Si la libreta ya tiene el dato anotado, no tienes que volver a buscarlo desde cero (caché).',
    sections: [
      {
        heading: 'El viaje de tu clic: encontrar la página y conectarse seguro (DNS, TCP y TLS)',
        body: 'Antes de ver una sola letra en pantalla, tu navegador realiza una pequeña carrera de relevos para encontrar dónde vive la página y saludarla de forma segura. Primero busca el nombre del sitio en su memoria cercana y luego pregunta al directorio telefónico de Internet —llamado DNS (Domain Name System)— para traducir un nombre fácil de recordar, como ejemplo.edu.mx, en la dirección numérica real (IP) de la computadora donde está guardado.\n\nCon la IP resuelta, se establece una conexión confiable mediante el saludo TCP de tres vías (SYN, SYN-ACK, ACK). Cuando la URL usa HTTPS, inmediatamente después se negocia TLS 1.3 para cifrar el canal y autenticar al servidor mediante certificados X.509. En producción, el tiempo combinado de DNS, TCP y TLS suele representar una fracción crítica del TTFB (Time to First Byte), especialmente en redes móviles con alta latencia.\n\nComprender esta cadena te permite diagnosticar cuellos de botella reales en la pestaña Network de DevTools. Si la fase "Waiting for server response" es larga, el problema está en el backend o la base de datos; si "DNS Lookup" o "Initial connection" dominan, conviene reducir dominios de terceros, usar HTTP/2 o HTTP/3 sobre QUIC y aplicar sugerencias como preconnect para orígenes críticos.',
        keyPoints: [
          'La resolución DNS sigue una jerarquía en caché: navegador → sistema operativo → resolver recursivo → servidor autoritativo.',
          'TLS 1.3 reduce la negociación cifrada a un solo viaje de ida y vuelta (1-RTT), mejorando la velocidad de HTTPS frente a versiones previas.',
          'HTTP/2 multiplexa múltiples recursos sobre una sola conexión TCP; HTTP/3 sustituye TCP por QUIC sobre UDP para evitar el head-of-line blocking.',
          'Mantener los recursos críticos en el mismo origen o usar rel="preconnect" ahorra decenas o cientos de milisegundos en móviles.',
        ],
      },
      {
        heading: 'Cómo conversan el navegador y el servidor (HTTP/HTTPS y caché)',
        body: 'Para pedir una página o enviar un formulario, tu navegador y el servidor hablan un idioma común llamado HTTP (o HTTPS cuando va cifrado). Cada mensaje lleva una palabra sencilla que indica qué deseas hacer —los llamados métodos—: GET significa "muéstrame esto", POST "guarda algo nuevo", PUT "reemplaza todo esto", PATCH "cambia solo una parte" y DELETE "bórralo". Al no guardar memoria de conversaciones pasadas (stateless), cada petición se explica por sí misma y resulta más fácil reintentarla sin duplicar acciones.\n\nLos códigos de estado resumen el resultado sin obligar al cliente a inspeccionar el cuerpo: 2xx indica éxito (200 OK, 201 Created, 204 No Content), 3xx gestiona redirecciones y validación de caché (301, 302, 304 Not Modified), 4xx señala errores del cliente (400, 401, 403, 404, 429) y 5xx fallos del servidor (500, 502, 503). Elegir el código correcto no es estética: determina si un motor de búsqueda indexa la página, si un CDN cachea la respuesta o si un cliente debe reintentar.\n\nLas cabeceras de caché son tu herramienta más poderosa para evitar trabajo redundante. Una estrategia moderna combina Cache-Control con directivas explícitas y validación condicional con ETag: los archivos con hash en el nombre (como app.9f3a1c.js) se marcan immutable durante un año, mientras que el HTML principal usa no-cache o max-age corto para revalidar con el servidor y detectar nuevos despliegues al instante.',
        keyPoints: [
          'GET, PUT y DELETE deben ser idempotentes; repetir la misma petición deja el recurso en el mismo estado final.',
          '401 Unauthorized significa falta de autenticación válida; 403 Forbidden indica que el usuario está autenticado pero no tiene permisos.',
          'Cache-Control: no-cache no prohíbe almacenar la respuesta: exige revalidarla con el servidor usando ETag o Last-Modified antes de reusarla.',
          'Los activos versionados por hash permiten usar max-age=31536000, immutable sin riesgo de servir código obsoleto tras un despliegue.',
        ],
        codeExample: {
          title: 'Negociación HTTP y revalidación condicional con ETag',
          language: 'http',
          code: `# 1. Primera petición del navegador por el documento HTML
GET /cursos/ldsw HTTP/2
Host: academia.ejemplo.mx
Accept: text/html,application/xhtml+xml
Accept-Encoding: gzip, br

# Respuesta del servidor con identificador de versión (ETag)
HTTP/2 200 OK
Content-Type: text/html; charset=utf-8
Cache-Control: public, max-age=0, must-revalidate
ETag: "v2026-04-a81f"
Content-Encoding: br

# 2. Siguiente visita: el navegador revalida sin re-descargar el cuerpo
GET /cursos/ldsw HTTP/2
Host: academia.ejemplo.mx
If-None-Match: "v2026-04-a81f"

HTTP/2 304 Not Modified
Cache-Control: public, max-age=0, must-revalidate

# 3. Activo estático con hash en el nombre (caché de larga duración)
HTTP/2 200 OK
Content-Type: application/javascript; charset=utf-8
Cache-Control: public, max-age=31536000, immutable`,
        },
      },
      {
        heading: 'Cómo el navegador dibuja la página en pantalla (Critical Rendering Path)',
        body: 'Cuando empiezan a llegar los archivos del sitio, tu navegador sigue una receta paso a paso para convertir texto plano en una pantalla visual —ese recorrido se llama Critical Rendering Path (CRP)—. Primero lee el contenido (HTML) y arma un mapa en forma de árbol llamado DOM; al mismo tiempo lee las reglas de diseño (CSS) y arma otro árbol llamado CSSOM. Espera a tener los estilos listos antes de pintar para que no veas la página desordenada por un instante y luego brinque (ese parpadeo se conoce como FOUC).\n\nLos scripts clásicos sin atributos son doblemente costosos: detienen la construcción del DOM mientras se descargan y ejecutan, ya que pueden llamar a document.write() o modificar nodos y estilos. Para romper ese bloqueo se utilizan defer y async. Ambos descargan el archivo en paralelo sin frenar el HTML; la diferencia está en la ejecución: defer respeta el orden del documento y corre justo antes de DOMContentLoaded, mientras async se ejecuta en cuanto termina de bajar, sin garantizar orden.\n\nUna vez listos DOM y CSSOM, el motor combina solo los nodos visibles para construir el Render Tree, calcula geometría exacta (Layout), dibuja colores, bordes y texto en capas (Paint) y las ensambla en GPU (Composite). Reducir el peso del HTML/CSS inicial y posponer scripts secundarios acorta directamente el FCP (First Contentful Paint) y el LCP (Largest Contentful Paint).',
        keyPoints: [
          'Usa defer como opción predeterminada para scripts de aplicación que interactúan con el DOM o dependen entre sí.',
          'Reserva async para scripts totalmente independientes, como telemetría o analítica que no manipulan nodos críticos.',
          'El atributo rel="preload" adelanta recursos críticos descubiertos tarde (por ejemplo fuentes web o la imagen LCP), pero no debe abusarse de él.',
          'CSS externo bloquea el renderizado inicial; divide o pospone estilos exclusivos de impresión o rutas secundarias.',
        ],
        codeExample: {
          title: 'Orden óptimo de recursos críticos en el <head>',
          language: 'html',
          code: `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Portal LDSW</title>

    <!-- Adelanta handshake hacia CDN o API crítica -->
    <link rel="preconnect" href="https://cdn.ejemplo.mx" crossorigin />

    <!-- CSS principal: bloquea renderizado intencionalmente para evitar FOUC -->
    <link rel="stylesheet" href="/assets/app.3f8a12.css" />

    <!-- Fuente crítica descubierta temprano -->
    <link
      rel="preload"
      href="/fonts/inter-var.woff2"
      as="font"
      type="font/woff2"
      crossorigin
    />

    <!-- Script de aplicación: descarga en paralelo y ejecuta en orden -->
    <script src="/assets/vendor.7c21b0.js" defer></script>
    <script src="/assets/main.9a4e01.js" defer></script>

    <!-- Script independiente sin dependencias del DOM -->
    <script src="https://analytics.ejemplo.mx/tag.js" async></script>
  </head>
  <body>...</body>
</html>`,
        },
      },
      {
        heading: 'Ver el sistema completo y por qué algunas animaciones se traban (Layout, Paint y Composite)',
        body: 'Una aplicación web funciona como un equipo de piezas que trabajan juntas: tu teléfono o computadora, la red de Internet, el directorio DNS, servidores cercanos que guardan copias rápidas (CDN), el servidor principal y la base de datos. Lo que cambies en una parte se nota en las demás: por ejemplo, enviar listas enormes al navegador hace trabajar de más a los celulares sencillos, mientras que hacer todo en el servidor puede añadir espera en cada clic.\n\nEn el navegador ocurre el mismo principio de costo escalonado cuando animas o actualizas la interfaz. Cambiar propiedades geométricas como width, height, top, left o margin obliga a recalcular posiciones (Layout/reflow), volver a dibujar píxeles (Paint) y recomponer capas (Composite). Cambiar color o box-shadow omite Layout pero repite Paint. En cambio, animar transform y opacity trabaja directamente en la fase de Composite acelerada por GPU, logrando 60 FPS fluidos.\n\nAl diseñar una arquitectura frontend o full-stack, acostúmbrate a trazar el flujo completo de datos y medir el impacto real antes de optimizar. Un diagrama simple de componentes (cliente → CDN → API → BD) junto con el waterfall de DevTools y el panel Performance te da evidencia objetiva para decidir dónde invertir esfuerzo.',
        keyPoints: [
          'Piensa la web como un sistema: latencia de red, carga de CPU en cliente, estado en caché y throughput del backend interactúan entre sí.',
          'Anima exclusivamente transform y opacity siempre que sea posible; evita animar width, height, top o padding.',
          'Leer propiedades de geometría (offsetHeight, getBoundingClientRect) justo después de modificar estilos fuerza un Forced Synchronous Layout.',
          'Una CDN absorbe tráfico estático cerca del usuario y reduce drásticamente la carga y el costo del servidor de origen.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Colocar etiquetas <script> sin defer ni async dentro de <head> bloqueando el parseo del HTML.',
        fix: 'Agrega defer a los scripts de aplicación (o type="module", que es diferido por defecto) para que se descarguen en paralelo y se ejecuten tras construir el DOM.',
      },
      {
        mistake: 'Aplicar Cache-Control: max-age largo a index.html sin versionado o sin revalidación.',
        fix: 'Usa no-cache o max-age=0, must-revalidate con ETag en el HTML de entrada, y reserva max-age=31536000, immutable únicamente para assets con hash en su nombre.',
      },
      {
        mistake: 'Animar top/left o width/height provocando saltos visuales (jank) en pantallas de 60 Hz y móviles.',
        fix: 'Sustituye esos cambios por transform: translate3d(...) / scale(...) y opacity para mantener el trabajo en la capa Composite.',
      },
    ],
    keyTerms: [
      {
        term: 'Critical Rendering Path (CRP)',
        definition: 'Secuencia de pasos que ejecuta el navegador para convertir HTML, CSS y JavaScript en píxeles en pantalla (DOM, CSSOM, Render Tree, Layout, Paint y Composite).',
      },
      {
        term: 'Idempotencia',
        definition: 'Propiedad de una operación HTTP por la cual ejecutarla una o varias veces produce el mismo estado final en el servidor (ej. GET, PUT, DELETE).',
      },
      {
        term: 'TTFB (Time to First Byte)',
        definition: 'Tiempo que transcurre desde que se envía una petición HTTP hasta que el navegador recibe el primer byte de la respuesta del servidor.',
      },
      {
        term: 'ETag',
        definition: 'Cabecera HTTP que actúa como huella digital de la versión de un recurso; permite al cliente revalidar con If-None-Match y recibir un 304 Not Modified ligero.',
      },
    ],
    selfCheck: [
      {
        question: '¿Cuál es la diferencia práctica entre los atributos defer y async en una etiqueta <script>?',
        answer: 'Ambos descargan el script en paralelo sin detener el parseo del HTML. Sin embargo, defer preserva el orden de aparición en el documento y se ejecuta justo antes de DOMContentLoaded, mientras async se ejecuta inmediatamente al finalizar su descarga sin garantizar orden respecto a otros scripts.',
      },
      {
        question: '¿Por qué un cambio en background-color suele ser menos costoso que un cambio en width?',
        answer: 'Modificar width altera la geometría de la caja y puede afectar a elementos hermanos y padres, disparando Layout, Paint y Composite. Modificar background-color no cambia posiciones, por lo que omite Layout y solo ejecuta Paint y Composite.',
      },
      {
        question: '¿Qué significa recibir un código HTTP 304 Not Modified tras enviar If-None-Match?',
        answer: 'Significa que el recurso en la caché del cliente sigue coincidiendo con la versión actual en el servidor (ETag idéntico). El servidor responde sin cuerpo para ahorrar ancho de banda y el navegador reutiliza la copia almacenada.',
      },
    ],
    resources: [
      {
        title: 'MDN Web Docs — An overview of HTTP',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
        type: 'docs',
      },
      {
        title: 'MDN Web Docs — Critical rendering path',
        url: 'https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Critical_rendering_path',
        type: 'guide',
      },
      {
        title: 'MDN Web Docs — HTTP caching',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching',
        type: 'docs',
      },
    ],
  },

  'p1-semantic-a11y': {
    topicId: 'p1-semantic-a11y',
    readingMinutes: 18,
    simpleExplanation:
      'HTML es la forma en que organizas el contenido de una página para que cualquier persona y cualquier navegador entiendan qué es un título, un menú, un botón o un formulario. Aprenderás a construir páginas claras y accesibles, pensadas también para quienes navegan solo con teclado o escuchan la pantalla en voz alta.',
    realLifeAnalogy:
      'Piensa en una página web como los planos y la estructura de una casa: no basta con levantar paredes iguales, sino de marcar con claridad cuál es la entrada, la cocina, el baño y los cuartos. Así cualquier visita —o alguien que recorra la casa a oscuras— sabe siempre dónde está y cómo usar cada puerta.',
    sections: [
      {
        heading: 'Etiquetas con significado: organizar zonas y títulos para todos',
        body: 'Escribir HTML semántico significa elegir la etiqueta que mejor describe qué papel cumple cada parte de tu página, en lugar de meter todo en cajas genéricas como <div>. Mientras arma la vista, el navegador también crea un resumen especial llamado Árbol de Accesibilidad (Accessibility Tree) para lectores de pantalla y otras ayudas: ahí anota qué es un botón, qué es un menú y si algo está abierto o deshabilitado. Un <div> con clic parece botón a la vista, pero no avisa qué es ni funciona bien con teclado.\n\nLas regiones landmark (<header>, <nav>, <main>, <article>, <section>, <aside>, <footer>) permiten a las personas usuarias de lectores de pantalla como NVDA o VoiceOver saltar directamente al contenido principal o alternar entre navegación y pie de página sin tabular decenas de enlaces. Cada página debe tener un único <main> visible y etiquetar múltiples <nav> con aria-label distintivos (por ejemplo "Navegación principal" y "Migas de pan").\n\nLa jerarquía de encabezados funciona como el índice de un libro técnico: reserva <h1> para el tema central de la vista y desciende sin saltar niveles (h1 → h2 → h3). Nunca elijas una etiqueta de encabezado por el tamaño de fuente que trae por defecto; el significado lo define HTML y la escala visual la controla CSS.',
        keyPoints: [
          'Usa <button> para acciones que modifican estado o abren modales, y <a href> únicamente para navegar a URLs o anclas.',
          'Incluye un enlace skip-to-content al inicio del <body> para que usuarios de teclado salten la barra de navegación repetitiva.',
          'Si existen dos o más elementos <nav>, diferéncialos con aria-label descriptivos y breves.',
          'Mantén una jerarquía h1 → h2 → h3 lógica sin saltos; puedes estilar visualmente cualquier nivel con clases CSS.',
        ],
        codeExample: {
          title: 'Estructura semántica con landmarks y enlace para saltar navegación',
          language: 'html',
          code: `<a class="skip-link" href="#contenido-principal">
  Saltar al contenido principal
</a>

<header>
  <a href="/" class="brand">LDSW Portal</a>
  <nav aria-label="Navegación principal">
    <ul>
      <li><a href="/plan" aria-current="page">Plan de estudios</a></li>
      <li><a href="/proyectos">Proyectos</a></li>
      <li><a href="/inscripcion">Inscripción</a></li>
    </ul>
  </nav>
</header>

<main id="contenido-principal" tabindex="-1">
  <h1>Calendario de Materias LDSW</h1>

  <section aria-labelledby="sec-sem1">
    <h2 id="sec-sem1">Primer semestre</h2>
    <article>
      <h3>Principios de diseño web</h3>
      <p>Fundamentos de semántica HTML5, accesibilidad y arquitectura.</p>
    </article>
  </section>
</main>

<aside aria-label="Avisos académicos">
  <h2>Fechas clave</h2>
  <p>Cierre de registro: 15 de agosto.</p>
</aside>

<footer>
  <p>© 2026 Licenciatura en Desarrollo de Sistemas Web</p>
</footer>`,
        },
      },
      {
        heading: 'Formularios claros y fáciles de llenar (y validar) sin complicaciones',
        body: 'Los formularios son donde más fácil se complica una página si no los etiquetas bien. Cada caja donde el usuario escribe o elige algo (<input>, <select>, <textarea>) necesita un nombre visible conectado con <label for="id">; el texto gris dentro del campo (placeholder) no basta porque desaparece en cuanto empiezas a teclear. Si varias preguntas van juntas —como opciones de modalidad o datos de envío—, conviene agruparlas dentro de <fieldset> con su título <legend>.\n\nHTML5 ofrece validación nativa sin JavaScript: required, type="email", minlength, maxlength, min, max y pattern. Combinada con atributos autocomplete estándar (como given-name, email, tel o postal-code), reduce fricción en móviles y facilita que gestores de contraseñas y navegadores autocompleten con precisión. Cuando requieras mensajes de ayuda o errores personalizados, enlázalos con aria-describedby y marca el campo erróneo con aria-invalid="true".\n\nEn producción, recuerda que la validación en el cliente mejora la experiencia de usuario, pero jamás sustituye la validación en el servidor: cualquier petición HTTP puede manipularse fuera del navegador.',
        keyPoints: [
          'Asocia cada campo con <label for="id"> coincidente; permite además ampliar el área clickable en checkboxes y radios.',
          'Usa autocomplete estándar para cumplir el criterio WCAG 1.3.5 (Identify Input Purpose) y acelerar el llenado en móviles.',
          'Conecta instrucciones de formato y mensajes de error mediante aria-describedby para que el lector de pantalla los anuncie al enfocar.',
          'Acompaña el color rojo de error con texto explícito e ícono para usuarios con daltonismo.',
        ],
        codeExample: {
          title: 'Formulario accesible con agrupación lógica y ayudas enlazadas',
          language: 'html',
          code: `<form action="/api/inscripcion" method="post" novalidate>
  <fieldset>
    <legend>Datos del aspirante</legend>

    <div class="field">
      <label for="nombre">Nombre completo</label>
      <input
        id="nombre"
        name="nombre"
        type="text"
        autocomplete="name"
        required
        minlength="3"
        aria-describedby="nombre-ayuda"
      />
      <p id="nombre-ayuda" class="hint">
        Tal como aparece en tu identificación oficial.
      </p>
    </div>

    <div class="field">
      <label for="correo">Correo institucional</label>
      <input
        id="correo"
        name="correo"
        type="email"
        autocomplete="email"
        required
        aria-invalid="true"
        aria-describedby="correo-error"
      />
      <p id="correo-error" class="error" role="alert">
        Ingresa un correo válido con el formato usuario@dominio.edu.mx.
      </p>
    </div>
  </fieldset>

  <fieldset>
    <legend>Modalidad preferida</legend>
    <label>
      <input type="radio" name="modalidad" value="linea" required />
      En línea
    </label>
    <label>
      <input type="radio" name="modalidad" value="mixta" />
      Mixta
    </label>
  </fieldset>

  <button type="submit">Enviar solicitud</button>
</form>`,
        },
      },
      {
        heading: 'Etiquetas extra de accesibilidad (ARIA): úsalas solo cuando HTML no baste',
        body: 'ARIA es un conjunto de atributos extra que ayudan a explicar componentes interactivos a los lectores de pantalla, pero su primera regla es muy sencilla: si ya existe una etiqueta HTML normal que hace ese trabajo, úsala antes que inventarla con ARIA. Un <button> ya entiende el teclado (Enter y Espacio), puede deshabilitarse y se anuncia solo; intentar imitarlo con un <div> te obliga a programar todo eso a mano.\n\nARIA brilla cuando construyes componentes dinámicos sin equivalente nativo completo: menús desplegables, acordeones, pestañas (tabs), comboboxes o notificaciones en vivo. Atributos de estado como aria-expanded="true|false", aria-controls="panel-id", aria-selected y aria-current="page" comunican cambios que de otro modo solo serían visibles por color o posición.\n\nPara anuncios asíncronos (por ejemplo "Guardado correctamente" o resultados de búsqueda actualizados), usa regiones aria-live="polite" o role="status" para no interrumpir la lectura actual, y reserva role="alert" (aria-live="assertive") exclusivamente para errores urgentes o bloqueantes.',
        keyPoints: [
          'Primera regla de ARIA: no uses ARIA si un elemento HTML nativo resuelve el mismo rol y comportamiento.',
          'aria-expanded debe sincronizarse en tiempo real con la visibilidad real del menú, acordeón o popover que controla.',
          'aria-live="polite" anuncia cambios al finalizar la frase actual; role="alert" interrumpe de inmediato.',
          'Oculta iconos puramente decorativos con aria-hidden="true" para evitar ruido en lectores de pantalla.',
        ],
      },
      {
        heading: 'Usar la página solo con teclado y asegurar buena lectura (WCAG 2.1 AA)',
        body: 'Muchas personas recorren la web usando la tecla Tabulador en lugar del ratón, por eso el orden de salto debe ser natural y el elemento seleccionado siempre debe verse resaltado. Quitar ese borde con outline: none deja a quien usa teclado "a ciegas". Con la regla :focus-visible logras lo mejor de ambos mundos: el recuadro de enfoque aparece nítido cuando navegas con teclado, sin estorbar al hacer clic con ratón.\n\nEn color y legibilidad, WCAG 2.1 nivel AA exige una relación de contraste mínima de 4.5:1 para texto normal y 3:1 para texto grande (desde 18pt / 24px regular o 14pt / 18.67px en negrita) así como para bordes o íconos de interfaz relevantes. Nunca transmitas significado únicamente por color: un estado de validación o un gráfico deben incluir texto, patrón o forma diferenciadora.\n\nPor último, integra la revisión de accesibilidad en tu flujo habitual: recorre cada vista nueva usando solo Tab, Shift+Tab, Enter, Espacio y Escape, inspecciona el Accessibility Tree en DevTools y complementa con Lighthouse o axe, sabiendo que las auditorías automáticas detectan solo cerca de un tercio de los problemas reales.',
        keyPoints: [
          'Nunca escribas tabindex positivo (1, 2, 3...): rompe el orden natural. Usa solo tabindex="0" (enfocable) o tabindex="-1" (foco por script).',
          'Aplica :focus-visible con outline de alto contraste y outline-offset para que nunca quede pegado al borde del elemento.',
          'Respeta prefers-reduced-motion: reduce desactivando transiciones bruscas para usuarios con sensibilidad vestibular.',
          'Verifica contraste >= 4.5:1 en texto normal y >= 3:1 en texto grande y componentes de formulario o foco.',
        ],
        codeExample: {
          title: 'Estilos de accesibilidad: skip-link, :focus-visible y movimiento reducido',
          language: 'css',
          code: `/* Enlace visible solo al recibir foco de teclado */
.skip-link {
  position: absolute;
  inset-inline-start: 1rem;
  inset-block-start: -100%;
  padding: 0.75rem 1rem;
  background: #0f172a;
  color: #f8fafc;
  border-radius: 0.5rem;
  z-index: 1000;
}

.skip-link:focus-visible {
  inset-block-start: 1rem;
}

/* Indicador de foco nítido solo cuando el navegador detecta interacción por teclado */
:where(a, button, input, select, textarea, [tabindex="0"]):focus-visible {
  outline: 3px solid #22d3ee;
  outline-offset: 2px;
}

/* Respetar preferencia de sistema para reducir animaciones */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}`,
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Usar <div onClick="..."> o <span onClick="..."> para disparar acciones interactivas.',
        fix: 'Reemplázalo por <button type="button"> para heredar foco con teclado, activación con Enter/Espacio y rol semántico nativo.',
      },
      {
        mistake: 'Ocultar el contorno de foco con outline: none globalmente por razones estéticas.',
        fix: 'Usa :focus-visible con un outline de contraste mínimo 3:1 y outline-offset para mostrar foco claro únicamente cuando hace falta.',
      },
      {
        mistake: 'Sustituir <label> por el atributo placeholder en campos de formulario.',
        fix: 'Declara siempre un <label for="..."> visible y deja el placeholder solo para ejemplos opcionales breves.',
      },
    ],
    keyTerms: [
      {
        term: 'Accessibility Tree',
        definition: 'Representación estructurada derivada del DOM que los navegadores exponen a lectores de pantalla y tecnologías de asistencia con roles, nombres y estados.',
      },
      {
        term: 'Landmark',
        definition: 'Región semántica de alto nivel (<header>, <nav>, <main>, <aside>, <footer>) que permite navegación rápida dentro de una página.',
      },
      {
        term: 'WCAG 2.1 AA',
        definition: 'Estándar internacional de accesibilidad web de nivel recomendado legal y profesionalmente (ej. contraste 4.5:1 en texto normal y operabilidad por teclado).',
      },
      {
        term: 'aria-live',
        definition: 'Atributo ARIA que convierte un contenedor en región dinámica para que el lector de pantalla anuncie cambios de texto sin mover el foco del usuario.',
      },
    ],
    selfCheck: [
      {
        question: '¿Por qué no conviene añadir role="button" a un <div> en lugar de usar un elemento <button>?',
        answer: 'Un <div> con role="button" solo cambia el nombre del rol en el árbol de accesibilidad, pero no agrega tabindex, ni responde a Enter/Espacio, ni soporta el atributo disabled. Habría que re-implementar todo ese comportamiento manualmente en JavaScript.',
      },
      {
        question: '¿Cuándo se debe usar aria-describedby frente a aria-label?',
        answer: 'aria-label reemplaza el nombre accesible principal de un control cuando no hay texto visible (como un botón con solo ícono). aria-describedby complementa ese nombre enlazando texto descriptivo adicional, como reglas de formato o mensajes de error de un campo.',
      },
      {
        question: '¿Qué relación de contraste mínima exige WCAG 2.1 AA para texto de párrafo normal y para texto grande?',
        answer: 'Exige al menos 4.5:1 para texto normal y 3:1 para texto grande (desde 24px regular o 18.67px en negrita) y elementos gráficos o indicadores de estado esenciales.',
      },
    ],
    resources: [
      {
        title: 'MDN Web Docs — Accessibility',
        url: 'https://developer.mozilla.org/en-US/docs/Web/Accessibility',
        type: 'docs',
      },
      {
        title: 'W3C — Web Content Accessibility Guidelines (WCAG) 2.1',
        url: 'https://www.w3.org/TR/WCAG21/',
        type: 'spec',
      },
      {
        title: 'W3C WAI — ARIA Authoring Practices Guide (APG)',
        url: 'https://www.w3.org/WAI/ARIA/apg/',
        type: 'guide',
      },
    ],
  },

  'p1-css-cascade-layout': {
    topicId: 'p1-css-cascade-layout',
    readingMinutes: 20,
    simpleExplanation:
      'CSS es el lenguaje que te permite decidir cómo se ve y cómo se acomoda todo en tu página: colores, tamaños de letra, espacios, bordes y columnas. Aquí aprenderás a dar estilo de forma ordenada para que tus diseños se vean limpios y sean fáciles de cambiar sin que una regla rompa otra por accidente.',
    realLifeAnalogy:
      'Si HTML son las paredes y los cuartos de una casa, CSS es la pintura, la iluminación, los muebles y el acomodo de cada habitación. Igual que en decoración, tener un orden claro de estilos y guardar tus colores favoritos en frascos etiquetados hace mucho más sencillo renovar toda la casa después.',
    sections: [
      {
        heading: 'Quién gana cuando dos estilos chocan: la cascada y las capas @layer',
        body: 'Muchas veces sientes que CSS "no te hace caso" porque dos reglas intentan cambiar el mismo elemento y no queda claro cuál manda. El navegador siempre resuelve esos empates siguiendo un orden fijo —la cascada—: primero importa el origen y !important, después las capas (@layer), luego qué tan específico es el selector (especificidad) y, si empatan, la última regla escrita en el archivo.\n\nHistóricamente los equipos peleaban por la especificidad encadenando selectores largos o recurriendo a !important, lo cual generaba una deuda técnica difícil de revertir. Las Cascade Layers (@layer) resuelven ese problema de raíz: permiten declarar de antemano el orden jerárquico de las capas (por ejemplo reset, tokens, base, components, utilities). Cualquier regla dentro de una capa declarada después vence a una capa anterior, sin importar la especificidad interna.\n\nCombinado con :where() (que aporta especificidad cero) para resets y estilos base, @layer convierte el mantenimiento de un sistema de diseño o la integración con librerías externas en algo predecible y escalable.',
        keyPoints: [
          'El orden de declaración inicial de @layer define la prioridad; los estilos sin capa vencen a los que están dentro de cualquier @layer.',
          'La especificidad se calcula como una tupla (ID, clase/atributo/pseudoclase, elemento/pseudoelemento), no en base decimal.',
          'La pseudoclase :where(...) reduce la especificidad a (0,0,0), ideal para estilos base fáciles de sobrescribir.',
          'Si necesitas usar !important en un componente de aplicación, casi siempre existe un problema de arquitectura en la cascada.',
        ],
        codeExample: {
          title: 'Arquitectura CSS predecible con @layer y especificidad mínima',
          language: 'css',
          code: `/* Declaración explícita de prioridad: de menor a mayor */
@layer reset, tokens, base, components, utilities;

@layer reset {
  *, *::before, *::after {
    box-sizing: border-box;
  }
  body {
    margin: 0;
  }
}

@layer base {
  :where(h1, h2, h3) {
    margin-block: 0 0.75em;
    line-height: 1.2;
  }
}

@layer components {
  .card {
    background: var(--surface-elevated);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-md);
    padding: var(--space-lg);
  }
}

@layer utilities {
  /* Vence a .card aunque tenga menor especificidad por estar en una capa superior */
  .p-compact {
    padding: var(--space-sm);
  }
}`,
        },
      },
      {
        heading: 'Armonía visual y variables de diseño (design tokens)',
        body: 'Que una página se vea profesional y agradable no depende solo de la técnica, sino de cuatro ideas visuales fáciles de cuidar: qué texto llama más la atención (jerarquía), que todo quede alineado, buen contraste entre letras y fondo, y espacio libre para dejar "respirar" el contenido. Con la función clamp() puedes hacer que el tamaño de tus letras se ajuste con suavidad desde un celular pequeño hasta una pantalla grande, sin saltos bruscos.\n\nLos design tokens traducen decisiones visuales en variables semánticas declaradas en :root mediante custom properties de CSS. Separar tokens primitivos (paleta cruda) de tokens semánticos (--surface-canvas, --text-primary, --accent-action) habilita temas claro/oscuro y cambios de marca editando un único lugar.\n\nPara ritmo espacial consistente, define una escala en múltiplos (4px/8px o 0.25rem/0.5rem) y evita valores arbitrarios repetidos por toda la app. La consistencia en márgenes, radios de borde y grosor de líneas guía al ojo del usuario sin que tenga que descifrar cada sección desde cero.',
        keyPoints: [
          'Usa unidades relativas (rem para tipografía y espaciado) para respetar las preferencias de zoom del navegador.',
          'clamp(min, preferido, max) crea tipografía y espaciados fluidos sin multiplicar breakpoints.',
          'Nombra tokens por su función (--text-muted, --surface-card) y no por su color literal (--gray-400).',
          'Limita el ancho de lectura de párrafos extensos entre 60ch y 75ch para reducir la fatiga ocular.',
        ],
        codeExample: {
          title: 'Sistema de design tokens y escala tipográfica fluida con clamp()',
          language: 'css',
          code: `@layer tokens {
  :root {
    /* Paleta semántica */
    --surface-canvas: #090d16;
    --surface-elevated: #111827;
    --text-primary: #f1f5f9;
    --text-muted: #94a3b8;
    --border-subtle: rgba(148, 163, 184, 0.2);
    --accent-primary: #22d3ee;

    /* Espaciado modular */
    --space-sm: 0.75rem;
    --space-md: 1.25rem;
    --space-lg: 2rem;
    --radius-md: 0.75rem;

    /* Escala tipográfica fluida */
    --text-body: clamp(0.95rem, 0.9rem + 0.25vw, 1.05rem);
    --text-h2: clamp(1.35rem, 1.15rem + 0.9vw, 1.9rem);
    --text-display: clamp(2rem, 1.4rem + 2.6vw, 3.5rem);
  }
}`,
        },
      },
      {
        heading: 'Acomodar elementos en una línea (Flexbox) o en cuadrícula (CSS Grid)',
        body: 'Para acomodar cajas en pantalla existen dos herramientas principales y saber cuál usar te quita dolores de cabeza. Flexbox sirve para alinear elementos en una sola dirección —una fila O una columna—, ideal para menús, grupos de botones o acomodar el contenido dentro de una tarjeta (por ejemplo, empujar un botón siempre al fondo con margin-top: auto).\n\nCSS Grid es bidimensional: define explícitamente filas y columnas a la vez, permitiendo que los ítems respondan a la estructura global de la página. Funciones como minmax(), la unidad fr y la repetición automática con auto-fit/auto-fill permiten construir cuadrículas totalmente responsivas sin escribir media queries rígidas.\n\nEn aplicaciones reales los mejores resultados combinan ambas técnicas: CSS Grid gobierna el shell general y las galerías asimétricas (incluso nombrando regiones con grid-template-areas), mientras Flexbox ordena cada componente interno con alineación precisa.',
        keyPoints: [
          'repeat(auto-fit, minmax(260px, 1fr)) genera columnas adaptativas que se envuelven automáticamente sin desbordar.',
          'auto-fit colapsa pistas vacías estirando las tarjetas existentes; auto-fill conserva pistas vacías manteniendo el ancho base.',
          'En Flexbox y Grid, un hijo necesita min-width: 0 cuando contiene texto largo o tablas que no deben ensanchar la columna.',
          'Usa la propiedad gap en lugar de márgenes manuales para garantizar espaciado limpio entre ítems sin residuos en los bordes.',
        ],
        codeExample: {
          title: 'Portada editorial asimétrica con CSS Grid y alineación interna Flexbox',
          language: 'css',
          code: `.editorial-shell {
  display: grid;
  gap: var(--space-md);
  grid-template-columns: 1fr;
  grid-template-areas:
    "feature"
    "sidebar"
    "articles";
}

@media (min-width: 64rem) {
  .editorial-shell {
    grid-template-columns: minmax(0, 2fr) minmax(18rem, 1fr);
    grid-template-areas:
      "feature  sidebar"
      "articles articles";
  }
}

.feature-card {
  grid-area: feature;
}

.sidebar-list {
  grid-area: sidebar;
}

.articles-grid {
  grid-area: articles;
  display: grid;
  gap: var(--space-md);
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
}

/* Flexbox alinea el pie de cada tarjeta sin importar la longitud del título */
.article-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  min-width: 0;
}

.article-card__footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}`,
        },
      },
      {
        heading: 'Tamaño de cajas, qué queda encima (z-index) y evitar desbordes',
        body: 'Todo elemento en HTML se comporta como una caja rectangular con contenido, relleno interior (padding), borde y margen exterior; usar box-sizing: border-box hace que el ancho que escribas incluya relleno y borde para que tus cuentas siempre cuadren. Además, propiedades modernas como margin-inline o padding-block facilitan adaptar tus diseños a idiomas que se leen de derecha a izquierda.\n\nPor otro lado, un error frecuente con z-index es subirlo a 99999 esperando que un menú o modal se ponga encima de todo. Un elemento solo compite en z-index dentro de su propio stacking context. Propiedades como transform, filter, opacity menor a 1, isolation: isolate o position: fixed crean nuevos contextos de apilamiento aislados; un hijo con z-index: 9999 jamás podrá superar a un elemento fuera de un padre con z-index: 1.\n\nPara mantener capas ordenadas, usa isolation: isolate en componentes autocontenidos (como tarjetas con badges), define una escala pequeña de variables (--z-dropdown, --z-sticky, --z-modal) y depura el desbordamiento horizontal inspeccionando la caja con DevTools en lugar de ocultarlo a ciegas con overflow: hidden en el body.',
        keyPoints: [
          'Usa min(100%, 17rem) dentro de minmax() en CSS Grid para evitar scroll horizontal en pantallas menores a 272px.',
          'isolation: isolate crea un stacking context limpio sin efectos secundarios de posición ni z-index arbitrario.',
          'Prefiere overflow: clip sobre overflow: hidden cuando no quieras romper elementos position: sticky dentro de un contenedor.',
          'Aplica una escala semántica de z-index con tokens (:root) en lugar de números mágicos como 99999.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Resolver conflictos de estilos añadiendo !important o encadenando IDs innecesarios.',
        fix: 'Organiza la hoja con @layer (reset, tokens, base, components, utilities) y mantén selectores planos de una sola clase.',
      },
      {
        mistake: 'Ocultar el desbordamiento horizontal con body { overflow-x: hidden } sin encontrar el elemento culpable.',
        fix: 'Localiza el nodo ancho en DevTools, revisa min-width: 0 en hijos Flex/Grid y envuelve valores de minmax() con min(100%, ...).',
      },
      {
        mistake: 'Aumentar z-index a 99999 cuando un tooltip o modal sigue quedando detrás de otra sección.',
        fix: 'Revisa qué ancestro creó un stacking context (transform, opacity < 1, filter) y renderiza el modal mediante portal o en la capa raíz.',
      },
    ],
    keyTerms: [
      {
        term: 'Cascade Layer (@layer)',
        definition: 'Regla CSS que agrupa estilos en capas con prioridad explícita definida por orden de declaración, desacoplando jerarquía de la especificidad.',
      },
      {
        term: 'Design Token',
        definition: 'Variable semántica (expresada con custom properties en CSS) que codifica decisiones visuales como color, tipografía, espaciado o elevación.',
      },
      {
        term: 'Stacking Context',
        definition: 'Conceptualización tridimensional de los elementos a lo largo del eje Z; cada contexto evalúa internamente el z-index de sus hijos.',
      },
      {
        term: 'clamp()',
        definition: 'Función matemática CSS que acota un valor preferido fluido entre un mínimo y un máximo, ideal para tipografía y márgenes responsivos.',
      },
    ],
    selfCheck: [
      {
        question: 'Si una regla dentro de @layer utilities tiene selector .p-2 y otra dentro de @layer components tiene #header .card, ¿cuál gana si ambas definen padding?',
        answer: 'Gana .p-2 dentro de @layer utilities (si utilities se declaró después de components), porque el orden entre capas tiene mayor prioridad que la especificidad del selector dentro de cada capa.',
      },
      {
        question: '¿Qué diferencia existe entre auto-fit y auto-fill en repeat(..., minmax(250px, 1fr))?',
        answer: 'Cuando sobra espacio horizontal, auto-fit colapsa las columnas vacías y expande los ítems existentes para llenar la fila; auto-fill conserva las pistas vacías reservando espacio del ancho mínimo especificado.',
      },
      {
        question: '¿Por qué un hijo con position: absolute y z-index: 9999 puede quedar detrás de un hermano de su contenedor padre?',
        answer: 'Porque el padre probablemente creó un stacking context propio (por ejemplo con opacity < 1, transform o position + z-index) con un orden de apilamiento inferior al del elemento externo.',
      },
    ],
    resources: [
      {
        title: 'MDN Web Docs — Cascade layers (@layer)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/@layer',
        type: 'docs',
      },
      {
        title: 'MDN Web Docs — CSS grid layout',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout',
        type: 'guide',
      },
      {
        title: 'web.dev — Learn CSS',
        url: 'https://web.dev/learn/css',
        type: 'interactive',
      },
    ],
  },

  'p1-ux-prototyping': {
    topicId: 'p1-ux-prototyping',
    readingMinutes: 15,
    simpleExplanation:
      'Antes de escribir código conviene entender qué necesita realmente la persona que va a usar tu sitio y dibujar un borrador fácil de probar. En este tema aprenderás a diseñar pantallas claras, recorridos sencillos y mensajes útiles para que la gente cumpla su objetivo sin perderse ni frustrarse.',
    realLifeAnalogy:
      'Prototipar una pantalla antes de programarla es como armar un plano en lápiz y acomodar recortes de papel antes de construir un local o remodelar una cocina: cambiar una puerta de lugar en papel cuesta segundos, mientras que tumbar un muro ya construido sale carísimo.',
    sections: [
      {
        heading: 'Entender a tus usuarios antes de diseñar (entrevistas y recorridos)',
        body: 'El error más costoso al crear una página o app no suele ser una falla de código, sino construir con mucho esfuerzo algo que nadie necesita o que resulta difícil de entender. La investigación de experiencia de usuario (UX) te ayuda a evitarlo: platicando brevemente con personas reales y observándolas usar soluciones actuales descubres sus dudas, palabras cotidianas y tropiezos antes de empezar a programar.\n\nCon esa información se sintetizan proto-personas (hipótesis estructuradas de perfiles de usuario) y mapas de viaje del usuario (user journeys). Un buen user journey no es un cartel decorativo: desglosa cada etapa (descubrimiento, comparación, acción, confirmación, soporte), registra el punto de contacto y marca emocionalmente dónde cae la confianza.\n\nEn proyectos escolares y equipos ágiles basta con validar con 3 a 5 usuarios representativos para descubrir la gran mayoría de los problemas graves de flujo. Diseñar desde la evidencia ahorra sprints completos de retrabajo en frontend y backend.',
        keyPoints: [
          'En entrevistas UX pregunta por comportamientos pasados concretos ("¿cómo reservaste la última vez?") y no por intenciones futuras.',
          'Una proto-persona útil describe contexto, metas, frustraciones y nivel técnico real, evitando estereotipos demográficos vacíos.',
          'Los user journeys revelan oportunidades invisibles en pantallas aisladas, como correos de confirmación confusos o esperas sin feedback.',
          'Prioriza los problemas de usabilidad según impacto en la tarea principal y frecuencia de aparición.',
        ],
      },
      {
        heading: 'Ordenar los menús y dibujar el camino paso a paso (user flows)',
        body: 'La arquitectura de información suena formal, pero simplemente trata de ordenar tus secciones y botones para que cualquiera encuentre lo que busca sin pensar demasiado. Un ejercicio muy útil es pedir a personas reales que agrupen tarjetas con nombres de tus secciones (card sorting) para descubrir qué palabras tienen más sentido para ellas, y luego dibujar un mapa general de pantallas (sitemap).\n\nMientras el sitemap responde "¿dónde viven las cosas?", el user flow responde "¿qué camino sigue la persona para completar una tarea?". Todo flujo profesional debe documentar no solo el camino feliz (happy path), sino los desvíos reales: datos inválidos, método de pago rechazado, sesión expirada, cancelación voluntaria o inventario agotado.\n\nTrazar estos escenarios antes de programar te obliga a definir contratos de API y mensajes de recuperación claros. Cuando un desarrollador solo recibe la pantalla ideal de éxito, termina improvisando estados de error inconsistentes en medio de la implementación.',
        keyPoints: [
          'Usa el vocabulario del usuario en menús y botones; evita términos internos técnicos como "CRUD entidades" o "Módulo 3".',
          'Mantén las opciones de navegación principal concisas y predecibles para no saturar la memoria de trabajo.',
          'Dibuja siempre ramas de error, cancelación y validación en cada punto de decisión del user flow.',
          'Combina sitemaps jerárquicos con enlaces transversales contextuales (breadcrumbs, relacionados) en sitios con mucho contenido.',
        ],
        codeExample: {
          title: 'Diagrama textual de User Flow con camino feliz y rutas de error',
          language: 'text',
          code: `[Inicio: Catálogo]
       │
       ▼
(Selecciona curso/horario) ──[Sin cupo]──► [Estado vacío + botón "Avisarme"]
       │
       ▼ (Con cupo)
[Resumen de reserva] ◄──[Editar horario]──┐
       │                                   │
       ▼                                   │
(Confirma datos y pago)                    │
   ├──[Validación fallida]──► [Error en línea en campo exacto + conserva datos]
   ├──[Pago rechazado]──────► [Alerta con motivo + reintentar / otro método]
   └──[Pago aprobado]───────► [Confirmación + folio + opción descargar recibo]
                                    │
                                    ▼
                        [Correo automático de respaldo]`,
        },
      },
      {
        heading: 'De bocetos rápidos a prototipos listos para todos los casos',
        body: 'Prototipar consiste en avanzar de lo simple a lo detallado para invertir tiempo solo cuando la idea ya funciona bien. Primero se dibujan bocetos sencillos (wireframes) en blanco y negro para comprobar dónde va cada cosa sin distraerse con colores; cuando el recorrido convence, se arma un prototipo interactivo con apariencia real en herramientas como Figma usando acomodo automático (Auto Layout) y piezas reutilizables.\n\nUn prototipo listo para handoff a desarrollo debe ir más allá de la pantalla "ideal con textos de 2 palabras". La realidad introduce textos largos, nombres con acentos, listas vacías y conexiones lentas. Documentar explícitamente los cuatro estados fundamentales de cada vista —cargando (loading/skeleton), vacío (empty state con acción sugerida), error (con explicación y reintento) y éxito/lleno— elimina ambigüedad en la implementación.\n\nSi el diseño se construye con variantes nombradas de forma equivalente a props de código (por ejemplo variant=primary|secondary, size=sm|md, state=default|hover|disabled), la colaboración entre diseño e ingeniería se vuelve mucho más fluida y reduce discrepancias visuales.',
        keyPoints: [
          'Diseña primero en baja fidelidad para iterar rápido la estructura sin apego emocional a detalles cosméticos.',
          'En Figma, aplica Auto Layout en componentes para reflejar cómo responderá el contenedor real en Flexbox/Grid.',
          'Entrega siempre los estados empty, loading, error y contenido extenso junto con el caso feliz.',
          'Alinea nombres de tokens y variantes entre Figma y CSS/TypeScript para acelerar revisiones de diseño.',
        ],
        codeExample: {
          title: 'Contrato de estados y variantes UI para handoff Diseño → Frontend',
          language: 'json',
          code: `{
  "component": "BookingActionButton",
  "figmaVariants": {
    "variant": ["primary", "secondary", "danger"],
    "size": ["md", "lg"],
    "state": ["default", "hover", "focus", "loading", "disabled"]
  },
  "tokens": {
    "bgPrimary": "var(--accent-primary)",
    "radius": "var(--radius-md)",
    "minTouchTargetPx": 44
  },
  "requiredViewStates": {
    "loading": "Mostrar spinner accesible (aria-busy=true) y bloquear doble clic",
    "empty": "Mensaje claro + CTA 'Explorar fechas disponibles'",
    "error": "Explicar causa y ofrecer botón 'Reintentar reserva'",
    "success": "Mostrar folio único y resumen imprimible"
  }
}`,
        },
      },
      {
        heading: 'Revisar qué tan fácil de usar es tu diseño (reglas de Nielsen)',
        body: 'Existen diez reglas prácticas creadas por Jakob Nielsen —llamadas heurísticas de usabilidad— que funcionan como lista de revisión rápida para detectar confusiones en una pantalla. Entre las más importantes están: avisar siempre qué está pasando (si algo carga, se guardó o falló), hablar en el idioma de la gente, dejar deshacer o cancelar fácilmente y prevenir errores antes de regañar al usuario.\n\nEn una evaluación heurística, recorres la interfaz cumpliendo tareas críticas e identificas violaciones concretas, asignando severidad (cosmético, menor, mayor o catastrófico) y proponiendo una corrección accionable. No basta con decir "el formulario se ve confuso"; un hallazgo útil cita la heurística afectada y la solución verificable.\n\nComplementar esta revisión con pruebas moderadas rápidas —pedir a una persona que complete una tarea mientras narra en voz alta lo que espera que pase— revela supuestos ciegos del equipo en menos de treinta minutos.',
        keyPoints: [
          'Visibilidad del estado del sistema: toda acción asíncrona requiere feedback claro en menos de 1 segundo.',
          'Prevención de errores: deshabilitar opciones incompatibles y confirmar acciones destructivas irreversibles.',
          'Consistencia y estándares: no inventes patrones nuevos para tareas cotidianas como buscar, cerrar o volver atrás.',
          'En pruebas de usabilidad observa lo que el usuario hace sin ayudarlo ni justificar el diseño; el silencio es información valiosa.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Prototipar únicamente el camino feliz con datos perfectos y de longitud ideal.',
        fix: 'Incluye estados vacíos, cargas lentas, errores de red, validaciones y nombres/títulos largos desde el wireframe.',
      },
      {
        mistake: 'Diseñar flujos con menús y mensajes llenos de jerga técnica del backend.',
        fix: 'Realiza una revisión de microcopy y card sorting para alinear etiquetas con el lenguaje natural de tus usuarios.',
      },
      {
        mistake: 'Preguntar en pruebas de usabilidad "¿te gusta el diseño?" en lugar de asignar una tarea concreta.',
        fix: 'Pide ejecutar objetivos reales ("cancela tu reservación del martes") y mide dónde duda, retrocede o falla.',
      },
    ],
    keyTerms: [
      {
        term: 'User Flow',
        definition: 'Diagrama paso a paso de las pantallas y decisiones que recorre una persona para lograr una meta, incluyendo rutas de error y salida.',
      },
      {
        term: 'Heurísticas de Nielsen',
        definition: 'Conjunto de 10 principios generales de diseño de interacción utilizados para detectar problemas de usabilidad sin necesitar pruebas masivas.',
      },
      {
        term: 'Handoff',
        definition: 'Proceso de entrega y alineación entre diseño UX/UI y desarrollo que incluye especificaciones, tokens, estados interactivos y criterios de aceptación.',
      },
      {
        term: 'Auto Layout',
        definition: 'Propiedad de herramientas de prototipado como Figma que define espaciado, alineación y crecimiento dinámico de forma análoga a CSS Flexbox.',
      },
    ],
    selfCheck: [
      {
        question: '¿Qué diferencia a un sitemap de un user flow?',
        answer: 'El sitemap representa la jerarquía estática y organización de páginas/secciones de un producto, mientras que el user flow muestra la secuencia dinámica de acciones, decisiones y bifurcaciones (incluidos errores) para completar una tarea específica.',
      },
      {
        question: '¿Qué cuatro estados de vista conviene documentar antes de implementar una pantalla conectada a datos?',
        answer: 'Conviene documentar los estados cargando (loading), vacío (empty), error (con opción de recuperación/reintento) y éxito con contenido real, además de contemplar textos largos o desbordamientos.',
      },
      {
        question: '¿Qué heurística de Nielsen se viola cuando un botón "Pagar ahora" no cambia visualmente tras hacer clic durante 4 segundos?',
        answer: 'Se viola la heurística de "Visibilidad del estado del sistema", además de facilitar errores por doble envío si no se deshabilita o muestra progreso inmediato.',
      },
    ],
    resources: [
      {
        title: 'Nielsen Norman Group — 10 Usability Heuristics for User Interface Design',
        url: 'https://www.nngroup.com/articles/ten-usability-heuristics/',
        type: 'guide',
      },
      {
        title: 'Figma Help — Explore auto layout properties',
        url: 'https://help.figma.com/hc/en-us/articles/360040451373-Explore-auto-layout-properties',
        type: 'docs',
      },
      {
        title: 'W3C WAI — Accessibility, Usability, and Inclusion',
        url: 'https://www.w3.org/WAI/fundamentals/accessibility-usability-inclusion/',
        type: 'guide',
      },
    ],
  },

  'p1-media-optimization': {
    topicId: 'p1-media-optimization',
    readingMinutes: 16,
    simpleExplanation:
      'Las fotos, ilustraciones, audios y videos hacen que una página cobre vida, pero si son demasiado pesados la vuelven lenta y consumen muchos datos en el celular. Aquí aprenderás a elegir el formato adecuado, mostrar el tamaño justo y agregar subtítulos para que todo cargue rápido y sea cómodo para cualquiera.',
    realLifeAnalogy:
      'Subir una imagen gigante sin optimizar a una página web es como meter una maleta enorme para un viaje de un solo día: te cuesta trabajo cargarla y te retrasa en cada puerta. Elegir el formato correcto es empacar solo lo necesario, bien doblado, para llegar ligero y sin perder nada importante.',
    sections: [
      {
        heading: 'Elegir el formato correcto para cada imagen (SVG, WebP, AVIF, PNG y JPEG)',
        body: 'No todas las imágenes deben guardarse igual: usar el formato equivocado hace tu sitio mucho más pesado sin que se vea mejor. Para logotipos, íconos e ilustraciones sencillas convienen los gráficos vectoriales (SVG), que se dibujan con trazos geométricos, pesan muy poco y nunca se pixelan al acercar la pantalla. Aun así, conviene limpiarlos de datos sobrantes con herramientas como SVGO.\n\nPara fotografía e imágenes complejas se usan formatos rasterizados. JPEG y PNG siguen siendo compatibles universalmente, pero formatos modernos como WebP y AVIF logran compresiones drásticamente superiores con igual calidad perceptual (habitualmente 25–50% menos peso que JPEG). Reserva PNG solo cuando requieras gráficos con bordes muy definidos y transparencia sin artefactos si SVG no aplica.\n\nLa decisión práctica distingue compresión con pérdida (lossy, ideal para fotos donde el ojo no nota micro-variaciones) frente a sin pérdida (lossless, adecuada para capturas de texto o ilustraciones técnicas). Evalúa siempre la relación peso-calidad visual al tamaño real de despliegue.',
        keyPoints: [
          'Usa SVG optimizado para logotipos, íconos e ilustraciones planas; evita SVG para fotografías o texturas complejas.',
          'Prioriza AVIF y WebP para fotografía web manteniendo un fallback JPEG/PNG dentro de <picture> solo si necesitas compatibilidad antigua.',
          'No sirvas una foto de 4000px de ancho para mostrarla en una miniatura de 320px: redimensiona antes de comprimir.',
          'Elimina metadatos EXIF innecesarios en imágenes públicas para reducir peso y proteger privacidad de ubicación.',
        ],
      },
      {
        heading: 'Mostrar el tamaño justo de cada foto y evitar que la página brinque',
        body: 'Mandar una foto gigante a un teléfono pequeño es un desperdicio de tiempo y datos. Con las etiquetas <picture>, srcset y sizes le ofreces al navegador varias copias de la misma imagen y le dices qué espacio ocupará en pantalla; así descarga automáticamente la versión más ligera que siga viéndose nítida en ese dispositivo.\n\nLa etiqueta <picture> añade además selección de formato (AVIF → WebP → JPEG) y dirección de arte (por ejemplo un recorte horizontal en escritorio y uno vertical en móvil). Para evitar saltos de layout (CLS, Cumulative Layout Shift), declara siempre width y height intrínsecos o aspect-ratio en CSS: así el navegador reserva el hueco exacto antes de que llegue el archivo.\n\nFinalmente, diferencia la prioridad de carga según la posición de cada imagen. La imagen hero visible arriba del pliegue suele ser el elemento LCP (Largest Contentful Paint): nunca debe llevar loading="lazy", sino fetchpriority="high" y decoding="async". En cambio, las imágenes de galería debajo del pliegue sí se benefician de loading="lazy" para ahorrar ancho de banda inicial.',
        keyPoints: [
          'Declara width y height reales en cada <img> (combinado con max-width: 100%; height: auto;) para lograr CLS = 0.',
          'Nunca apliques loading="lazy" a la imagen hero o LCP: retrasa su descubrimiento y empeora el tiempo de carga percibido.',
          'Usa fetchpriority="high" únicamente en la imagen más crítica del primer pantallazo para no diluir la prioridad.',
          'El atributo alt describe la función o contenido informativo; usa alt="" en imágenes puramente decorativas.',
        ],
        codeExample: {
          title: 'Imagen LCP responsiva con <picture>, AVIF/WebP y reserva de espacio',
          language: 'html',
          code: `<!-- Imagen hero (LCP): sin lazy-load y con prioridad alta -->
<picture>
  <source
    type="image/avif"
    srcset="
      /media/hero-640.avif 640w,
      /media/hero-1280.avif 1280w,
      /media/hero-1920.avif 1920w
    "
    sizes="(max-width: 768px) 100vw, 1200px"
  />
  <source
    type="image/webp"
    srcset="
      /media/hero-640.webp 640w,
      /media/hero-1280.webp 1280w,
      /media/hero-1920.webp 1920w
    "
    sizes="(max-width: 768px) 100vw, 1200px"
  />
  <img
    src="/media/hero-1280.jpg"
    alt="Estudiantes colaborando en un prototipo web en laboratorio"
    width="1280"
    height="720"
    fetchpriority="high"
    decoding="async"
    style="width: 100%; height: auto;"
  />
</picture>

<!-- Imagen secundaria fuera de pantalla: carga diferida -->
<img
  src="/media/galeria-01.webp"
  alt="Diagrama de arquitectura cliente-servidor"
  width="800"
  height="600"
  loading="lazy"
  decoding="async"
/>`,
        },
      },
      {
        heading: 'Audio y video en la web: formatos, descarga controlada y subtítulos',
        body: 'El video suele ser lo más pesado que se descarga en una página. Piensa en un archivo como .mp4 o .webm como una caja (contenedor) que guarda adentro las pistas de imagen, sonido y subtítulos comprimidas con recetas llamadas códecs (como H.264, VP9 o AV1 para video, y AAC u Opus para audio). Elegir bien esa combinación permite buena imagen y sonido sin saturar el plan de datos de quien te visita.\n\nAl embeber video en HTML5 controla tres detalles críticos de rendimiento y UX: define un atributo poster ligero para mostrar una vista previa inmediata, ajusta preload="metadata" (o "none") en lugar de descargar megabytes sin permiso del usuario y añade muted playsinline únicamente cuando uses autoplay decorativo en segundo plano.\n\nEn accesibilidad multimedia, todo video con diálogo o explicación relevante debe incluir subtítulos sincronizados mediante <track> en formato WebVTT (.vtt). Además de cumplir WCAG, los subtítulos permiten consumir el contenido en oficinas silenciosas, transporte público o para personas con pérdida auditiva.',
        keyPoints: [
          'Distingue contenedor (MP4, WebM) de códec (H.264, VP9, AV1 para video; AAC, Opus para audio).',
          'Usa preload="metadata" o preload="none" con un poster optimizado para no consumir datos móviles innecesariamente.',
          'Incluye pistas <track kind="subtitles"> en formato WebVTT (.vtt) con atributo srclang y label descriptivo.',
          'Si un video decorativo no lleva voz, elimina la pista de audio al codificarlo para recortar peso adicional.',
        ],
        codeExample: {
          title: 'Video HTML5 optimizado con múltiples fuentes y pista WebVTT',
          language: 'html',
          code: `<video
  controls
  preload="metadata"
  poster="/media/clase-01-poster.webp"
  width="1280"
  height="720"
  style="width: 100%; height: auto;"
>
  <source src="/media/clase-01.webm" type="video/webm" />
  <source src="/media/clase-01.mp4" type="video/mp4" />
  <track
    kind="subtitles"
    src="/media/clase-01-es.vtt"
    srclang="es"
    label="Español"
    default
  />
  Tu navegador no soporta video HTML5.
  <a href="/media/clase-01.mp4">Descarga el video aquí</a>.
</video>

<!-- Ejemplo mínimo de contenido en /media/clase-01-es.vtt:
WEBVTT

00:00:00.000 --> 00:00:04.500
Bienvenidos al módulo de optimización multimedia para la web.

00:00:04.600 --> 00:00:09.000
Comenzaremos comparando contenedores, códecs y carga progresiva.
-->`,
        },
      },
      {
        heading: 'Videos largos sin cortes: calidad adaptable y entrega cercana (CDN)',
        body: 'Un clip corto de 15 segundos se reproduce bien desde un archivo MP4 normal, pero cuando subes una clase completa o una transmisión larga, un solo archivo pesado se traba si el Internet baja de velocidad. Por eso plataformas como YouTube usan streaming adaptativo (HLS o MPEG-DASH): parten el video en trocitos de pocos segundos en varias calidades (360p, 720p, 1080p) para ir cambiando según tu conexión.\n\nEl reproductor mide continuamente el ancho de banda real y el tamaño de pantalla para cambiar de calidad en caliente sin pausar la reproducción. Así un usuario en transporte público con 3G recibe 480p continuo, mientras alguien en fibra óptica obtiene 1080p nítido.\n\nPara cualquier medio digital de tráfico medio o alto, combina esta codificación con una CDN (Content Delivery Network) que soporte peticiones HTTP Range (206 Partial Content) y cabeceras de caché largas sobre activos inmutables. Esto evita saturar tu servidor principal y reduce costos de transferencia.',
        keyPoints: [
          'Usa MP4/WebM directo para clips breves; recurre a HLS/DASH para videos largos, plataformas de cursos o streaming en vivo.',
          'Las CDN con soporte de byte-range (HTTP 206) permiten adelantar o retroceder un video al instante sin bajarlo entero.',
          'Reemplaza los pesados GIF animados de más de 500 KB por <video autoplay loop muted playsinline> en WebM/MP4 (hasta 80–90% más ligeros).',
          'Mide el impacto real de los medios con el panel Network y Lighthouse evaluando LCP, CLS y total de bytes transferidos.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Agregar loading="lazy" a todas las imágenes del sitio, incluida la imagen hero del primer pantallazo.',
        fix: 'Deja la imagen LCP con carga inmediata y fetchpriority="high"; aplica loading="lazy" solo a imágenes fuera del viewport inicial.',
      },
      {
        mistake: 'Omitir los atributos width y height en <img> o <video> causando saltos de contenido al cargar.',
        fix: 'Declara siempre dimensiones intrínsecas width/height (o aspect-ratio CSS) para reservar espacio antes de descargar el activo.',
      },
      {
        mistake: 'Incrustar animaciones como GIFs de varios megabytes en lugar de video comprimido.',
        fix: 'Convierte las animaciones a MP4/WebM sin pista de audio con autoplay, loop, muted y playsinline.',
      },
    ],
    keyTerms: [
      {
        term: 'CLS (Cumulative Layout Shift)',
        definition: 'Métrica de Core Web Vitals que cuantifica los desplazamientos inesperados de elementos visibles mientras la página termina de cargar.',
      },
      {
        term: 'LCP (Largest Contentful Paint)',
        definition: 'Métrica de rendimiento que mide el tiempo que tarda en renderizarse el elemento de contenido más grande dentro del primer pantallazo.',
      },
      {
        term: 'WebVTT',
        definition: 'Formato de texto estándar para subtítulos, leyendas y descripciones sincronizadas en elementos <video> y <audio> de HTML5.',
      },
      {
        term: 'Streaming Adaptativo (HLS/DASH)',
        definition: 'Técnica que divide video/audio en segmentos de distintas calidades para ajustar la tasa de bits en tiempo real según la red del usuario.',
      },
    ],
    selfCheck: [
      {
        question: '¿Qué combinación de atributos HTML ayuda a que una imagen responsiva cargue la versión adecuada sin provocar CLS?',
        answer: 'Combinar srcset y sizes (o <picture>) permite elegir el archivo y formato más ligero, mientras que width y height explícitos junto con height: auto reservan el aspect ratio exacto desde el inicio para evitar CLS.',
      },
      {
        question: '¿Cuál es la diferencia entre un contenedor multimedia (MP4) y un códec (H.264 o AV1)?',
        answer: 'El contenedor es el archivo envoltorio que agrupa pistas de video, audio y subtítulos. El códec es el algoritmo encargado de comprimir y descomprimir cada pista individual dentro de ese contenedor.',
      },
      {
        question: '¿Cuándo conviene migrar de un archivo MP4 directo a HLS o DASH?',
        answer: 'Cuando el video supera un par de minutos, tiene audiencia con velocidades de red muy dispares o es streaming en vivo, ya que los segmentos multi-calidad permiten arranque rápido y adaptación continua sin cortes.',
      },
    ],
    resources: [
      {
        title: 'MDN Web Docs — Responsive images',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images',
        type: 'guide',
      },
      {
        title: 'web.dev — Fast playback with audio and video preload',
        url: 'https://web.dev/articles/fast-playback-with-preload',
        type: 'guide',
      },
      {
        title: 'MDN Web Docs — Web Video Text Tracks Format (WebVTT)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API',
        type: 'docs',
      },
    ],
  },

  'p2-js-core': {
    topicId: 'p2-js-core',
    readingMinutes: 18,
    simpleExplanation:
      'JavaScript es el lenguaje que le da inteligencia y movimiento a tus páginas: te permite guardar información, hacer cálculos, tomar decisiones y transformar listas de datos. Dominar estas bases te ayudará a resolver problemas paso a paso y a escribir código claro que podrás reutilizar en proyectos más grandes.',
    realLifeAnalogy:
      'Si HTML es la estructura de una casa y CSS es la pintura y decoración, JavaScript son los cables, los interruptores y las reglas automáticas que le dan vida: hacen que al tocar un apagador se encienda la luz correcta, que el termostato ajuste el clima y que todo responda cuando alguien lo necesita.',
    sections: [
      {
        heading: 'Variables, memoria y comparar valores sin sorpresas',
        body: 'Para escribir JavaScript sin errores raros, primero conviene entender dónde vive cada variable y cuánto dura. Usar const y let mantiene tus variables ordenadas dentro de las llaves { } donde nacen (block scope) y evita usarlas antes de crearlas. Y cuando una función pequeña guarda "recuerdo" de las variables creadas a su alrededor incluso después de que terminó la función externa, a eso le llamamos closure.\n\nLos closures no son un truco académico: sustentan fábricas de funciones, caché/memoización, callbacks de eventos y el estado privado sin contaminar el ámbito global. Al mismo tiempo, entender la diferencia entre tipos primitivos (copiados por valor: string, number, boolean, null, undefined, symbol, bigint) y objetos/arreglos (pasados por referencia) evita el bug más común al trabajar con estado en React o funciones puras.\n\nUsa siempre igualdad estricta (=== y !==) para impedir conversiones implícitas engañosas (como "" == 0 siendo true). Cuando necesites clonar estructuras anidadas en entornos modernos, structuredClone() realiza una copia profunda nativa más segura que JSON.parse(JSON.stringify(...)).',
        keyPoints: [
          'const impide reasignar el identificador, pero no vuelve inmutables las propiedades internas de un objeto o arreglo.',
          'Un closure mantiene viva la referencia al entorno léxico exterior; úsalo para encapsular estado y configuración.',
          'Prefiere === y !== para evitar la coerción implícita de tipos; combina con ?? (nullish coalescing) en lugar de || cuando 0 o "" son válidos.',
          'Una función pura produce siempre la misma salida para iguales entradas y no genera efectos secundarios ni muta argumentos.',
        ],
        codeExample: {
          title: 'Closure práctico para contador seguro e inmutabilidad de objetos',
          language: 'javascript',
          code: `// Closure: el estado interno queda protegido de modificaciones externas
export function createRateLimiter(maxCalls) {
  let count = 0;

  return function attempt(action) {
    if (count >= maxCalls) {
      return { ok: false, remaining: 0 };
    }
    count += 1;
    action();
    return { ok: true, remaining: maxCalls - count };
  };
}

// Copia inmutable sin mutar el objeto original
export function updateGrade(record, newScore) {
  // Evita coerción con ||: si newScore es 0, debe conservarse
  const safeScore = newScore ?? record.score;
  return {
    ...record,
    score: safeScore,
    approved: safeScore >= 60,
  };
}

const original = { course: 'Front End', score: 85, approved: true };
const updated = updateGrade(original, 0);
console.log(original.score); // 85 (intacto)
console.log(updated.score);  // 0 (no sobrescrito)`,
        },
      },
      {
        heading: 'Trabajar con listas sin modificar el original (filter, map y reduce)',
        body: 'En lugar de escribir bucles largos que cambian datos poco a poco, JavaScript moderno te ofrece herramientas muy claras para transformar listas paso a paso sin dañar la original: filter deja solo los elementos que cumplen una condición, map convierte cada elemento en algo nuevo y reduce combina toda la lista en un solo resultado (por ejemplo una suma o un resumen por grupo).\n\nAdemás, ES2023 incorporó métodos no mutantes como toSorted(), toReversed(), toSpliced() y with(), resolviendo uno de los errores históricos más frecuentes: llamar array.sort() creyendo que devolvía un arreglo nuevo cuando en realidad ordenaba en el lugar. Combinar destructuring, parámetros por defecto y spread/rest produce utilidades expresivas y fáciles de testear.\n\nNo fuerces todo a un único reduce críptico: si un encadenamiento de filter + map + reduce o un Object.groupBy se entiende en cinco segundos, elige siempre legibilidad sobre ingenio excesivo.',
        keyPoints: [
          'map y filter siempre devuelven un nuevo arreglo; sort, reverse y splice sí mutan el original (usa toSorted/toReversed o [...arr]).',
          'Valida el caso de arreglo vacío antes de dividir entre length o usar reduce sin valor inicial.',
          'some y every detienen la iteración en cuanto conocen el resultado (short-circuiting), ahorrando trabajo innecesario.',
          'Mantén las funciones transformadoras pequeñas y puras para probarlas con aserciones simples sin mocks.',
        ],
        codeExample: {
          title: 'Motor puro de estadísticas académicas con ES2023+',
          language: 'javascript',
          code: `export function summarizeBySemester(records) {
  if (!Array.isArray(records) || records.length === 0) {
    return [];
  }

  const grouped = records.reduce((acc, item) => {
    const score = Number(item.score);
    if (Number.isNaN(score) || score < 0 || score > 100) return acc;

    const bucket = acc.get(item.semester) ?? { total: 0, count: 0, credits: 0 };
    bucket.total += score;
    bucket.count += 1;
    bucket.credits += score >= 60 ? item.credits : 0;
    acc.set(item.semester, bucket);
    return acc;
  }, new Map());

  return Array.from(grouped.entries())
    .map(([semester, stats]) => ({
      semester,
      average: Number((stats.total / stats.count).toFixed(2)),
      approvedCredits: stats.credits,
    }))
    .toSorted((a, b) => a.semester - b.semester);
}`,
        },
      },
      {
        heading: 'Guardar y buscar datos rápido: Array, Object, Map y Set',
        body: 'Igual que en la vida real no guardas tus llaves, tus notas y tu lista del súper en la misma caja, en JavaScript conviene elegir la estructura correcta según cómo vas a buscar tus datos. Un Array funciona genial para listas en orden, pero revisar una por una dentro de otra lista se vuelve muy lento cuando hay miles de elementos. Si solo necesitas evitar duplicados o preguntar "¿esto ya existe?", un Set responde casi al instante.\n\nDel mismo modo, aunque los objetos planos ({}) sirven bien como registros con forma fija y serializable a JSON, un Map es superior para diccionarios dinámicos: acepta cualquier tipo como clave (números, objetos, strings arbitrarios), mantiene el orden de inserción, expone .size en O(1) y no sufre colisiones con propiedades heredadas del prototipo como constructor o toString.\n\nCuando proceses miles de registros (por ejemplo cruzar un catálogo de materias con inscripciones), indexar primero con Map o Set transforma algoritmos lentos en operaciones casi instantáneas.',
        keyPoints: [
          'Usa Set para conjuntos de valores únicos y comprobaciones rápidas con .has() en tiempo O(1) promedio.',
          'Usa Map cuando las claves sean dinámicas, no sean strings o agregues/elimines entradas frecuentemente.',
          'Usa Object para entidades de esquema conocido y datos que se serializan directamente con JSON.stringify().',
          'Evita nested loops con Array.find() cuando puedas construir un lookup Map previo en una sola pasada.',
        ],
        codeExample: {
          title: 'Evitar complejidad O(n²) usando Map y Set para cruces',
          language: 'javascript',
          code: `export function enrichCoursesWithStatus(courses, completedIds) {
  // O(m): construir índice de consulta rápida
  const completedSet = new Set(completedIds);

  // O(n): un solo recorrido sin búsquedas lineales anidadas
  return courses.map((course) => ({
    ...course,
    completed: completedSet.has(course.id),
  }));
}

export function indexById(items) {
  const index = new Map();
  for (const item of items) {
    if (!index.has(item.id)) {
      index.set(item.id, item);
    }
  }
  return index;
}

// Uso en O(1)
const byId = indexById([{ id: 'p1', title: 'HTTP' }]);
console.log(byId.get('p1')?.title); // "HTTP"`,
        },
      },
      {
        heading: 'Dividir tu código en archivos pequeños y fáciles de entender (Módulos ES)',
        body: 'Cuando un programa crece, meter todas tus funciones en un solo archivo gigante lo vuelve muy difícil de leer y corregir. Los módulos ES (usando import y export) te permiten separar tu código en archivos enfocados: cada uno declara claramente qué necesita y qué comparte, y las herramientas modernas incluso eliminan automáticamente lo que no se usa al publicar tu sitio (tree-shaking).\n\nPrefiere exportaciones nombradas (export function ...) sobre export default para utilidades y librerías: facilitan el autocompletado, el refactor automático y la consistencia de nombres en todo el proyecto. Divide cada problema algorítmico en pasos claros: valida entradas y casos borde al inicio (guard clauses), realiza la transformación principal y devuelve un resultado consistente sin lanzar excepciones inesperadas.\n\nEsta disciplina —pequeñas funciones puras organizadas en módulos cohesivos— es el puente exacto hacia código mantenible en TypeScript, React y Node.js.',
        keyPoints: [
          'Las guard clauses al inicio de una función reducen anidamiento de if/else y clarifican los casos borde.',
          'Los módulos ES siempre se ejecutan en strict mode y se evalúan una sola vez aunque se importen en varios archivos.',
          'Las exportaciones nombradas permiten tree-shaking efectivo y nombres consistentes al importar.',
          'Separa la lógica de cálculo puro del I/O (DOM, red, almacenamiento) para facilitar pruebas unitarias.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Usar || para valores por defecto cuando 0, false o "" son entradas legítimas.',
        fix: 'Emplea el operador de fusión nula (??), que solo activa el valor de respaldo frente a null o undefined.',
      },
      {
        mistake: 'Ordenar arreglos de estado con arr.sort(...) mutando inadvertidamente el arreglo original.',
        fix: 'Usa arr.toSorted(...) o crea una copia superficial [...arr].sort(...) antes de ordenar.',
      },
      {
        mistake: 'Utilizar objetos planos como diccionarios con claves externas sin protegerse contra propiedades del prototipo.',
        fix: 'Usa Map para claves dinámicas arbitrarias o Object.create(null) cuando requieras un diccionario sin prototipo.',
      },
    ],
    keyTerms: [
      {
        term: 'Closure',
        definition: 'Combinación de una función y el entorno léxico donde fue declarada, permitiendo acceder a variables externas tras finalizar la función padre.',
      },
      {
        term: 'Función Pura',
        definition: 'Función determinista que retorna siempre el mismo resultado para las mismas entradas y no provoca efectos secundarios ni mutaciones externas.',
      },
      {
        term: 'Inmutabilidad',
        definition: 'Práctica de crear nuevas estructuras de datos con los cambios deseados en lugar de modificar en el lugar las referencias existentes.',
      },
      {
        term: 'Nullish Coalescing (??)',
        definition: 'Operador lógico que devuelve el operando derecho únicamente cuando el izquierdo es null o undefined.',
      },
    ],
    selfCheck: [
      {
        question: '¿Por qué const user = { name: "Ana" }; user.name = "Luis"; funciona sin error si user fue declarado con const?',
        answer: 'Porque const bloquea la reasignación de la referencia almacenada en la variable user, no congela el contenido interno del objeto al que apunta en memoria.',
      },
      {
        question: '¿Qué diferencia existe entre (0 || 10) y (0 ?? 10)?',
        answer: 'El operador || evalúa cualquier valor falsy (0, "", false, null, undefined, NaN), devolviendo 10. El operador ?? solo considera nulos a null y undefined, por lo que devuelve 0.',
      },
      {
        question: '¿En qué escenario conviene preferir un Set sobre un Array?',
        answer: 'Cuando necesitas garantizar unicidad de elementos y realizar comprobaciones frecuentes de pertenencia (.has()), ya que Set opera en O(1) promedio frente a O(n) en Array.includes().',
      },
    ],
    resources: [
      {
        title: 'MDN Web Docs — JavaScript Guide',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide',
        type: 'guide',
      },
      {
        title: 'MDN Web Docs — Closures',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures',
        type: 'docs',
      },
      {
        title: 'MDN Web Docs — JavaScript modules',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules',
        type: 'guide',
      },
    ],
  },

  'p2-dom-events-storage': {
    topicId: 'p2-dom-events-storage',
    readingMinutes: 17,
    simpleExplanation:
      'En este tema aprenderás a conectar tus instrucciones con lo que el usuario ve y toca en la pantalla: cambiar textos al instante, responder a clics, revisar lo que se escribe en un formulario y recordar preferencias para la próxima visita. Todo esto de forma segura para proteger a quienes usan tu sitio.',
    realLifeAnalogy:
      'Interactuar con una página es como trabajar en un pizarrón magnético con un cuaderno al lado: escuchas cuando alguien toca un timbre o mueve una ficha (eventos), actualizas solo esa nota en el pizarrón (DOM) y anotas los datos importantes en un cajón del escritorio para encontrarlos después (almacenamiento).',
    sections: [
      {
        heading: 'Cambiar la pantalla con JavaScript de forma rápida y segura (DOM y XSS)',
        body: 'El DOM (Document Object Model) es la copia en vivo del HTML que tu código puede leer y cambiar cuando alguien interactúa con la página. Si agregas cien elementos uno por uno directo a la pantalla, obligas al navegador a recalcular el acomodo cien veces; en cambio, preparar todos los elementos en una bandeja temporal llamada DocumentFragment te permite pegarlos de un solo movimiento.\n\nAl mismo tiempo, la forma en que inyectas texto tiene impacto directo en seguridad. Usar innerHTML con datos que provienen del usuario, la URL o una API externa abre la puerta a ataques Cross-Site Scripting (XSS): si alguien ingresa <img src=x onerror=alert(1)>, el navegador ejecutará código arbitrario en la sesión de la víctima.\n\nLa regla de oro en DOM nativo es usar createElement() y textContent (o append() con nodos y strings seguros). textContent escapa automáticamente cualquier etiqueta HTML y la muestra como texto literal, además de ser más rápido porque evita invocar al parser HTML.',
        keyPoints: [
          'Usa textContent en lugar de innerHTML siempre que insertes texto dinámico o proveniente de usuarios.',
          'Construye listas grandes con DocumentFragment (o replaceChildren(...nodes)) para realizar una única actualización del DOM vivo.',
          'Si obligatoriamente necesitas renderizar HTML enriquecido, pásalo antes por un sanitizador probado como DOMPurify.',
          'Almacena metadatos ligeros en atributos data-* y léelos mediante element.dataset en lugar de concatenar clases frágiles.',
        ],
        codeExample: {
          title: 'Renderizado seguro contra XSS usando DocumentFragment y textContent',
          language: 'javascript',
          code: `export function renderTaskList(container, tasks) {
  const fragment = document.createDocumentFragment();

  for (const task of tasks) {
    const li = document.createElement('li');
    li.className = task.done ? 'task task--done' : 'task';
    li.dataset.id = task.id;

    const title = document.createElement('span');
    // Seguro contra XSS: <script> o <img onerror=...> se renderizan como texto literal
    title.textContent = task.title;

    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.dataset.action = 'toggle';
    toggleBtn.textContent = task.done ? 'Reabrir' : 'Completar';

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.dataset.action = 'delete';
    deleteBtn.textContent = 'Eliminar';

    li.append(title, toggleBtn, deleteBtn);
    fragment.append(li);
  }

  // Una sola inserción al DOM activo
  container.replaceChildren(fragment);
}`,
        },
      },
      {
        heading: 'Escuchar clics con inteligencia: cómo viajan los eventos y cómo delegarlos',
        body: 'Cuando alguien hace clic en un botón dentro de una tarjeta, ese aviso no se queda ahí quieto: viaja hacia el contenedor que lo envuelve y sube por la página (a ese recorrido de regreso le llamamos burbujeo o bubbling). Saber esto te ayuda a distinguir qué elemento exacto tocó la persona (event.target) frente a cuál contenedor está escuchando el aviso (event.currentTarget).\n\nLa delegación de eventos aprovecha el burbujeo para adjuntar un único listener en un contenedor padre estable (como un <ul>) en vez de registrar decenas de listeners en cada hijo. Esto ahorra memoria, funciona automáticamente para elementos agregados dinámicamente después y evita fugas de listeners al re-renderizar listas.\n\nDentro del listener delegado, utiliza event.target.closest("[data-action]") para encontrar el botón real incluso si el clic cayó en un <span> o ícono interno, y evita abusar de event.stopPropagation(), ya que suele romper menús globales, analítica o atajos de teclado.',
        keyPoints: [
          'event.target es quien disparó el evento; event.currentTarget es quien posee el addEventListener.',
          'Usa closest(selector) dentro de listeners delegados para capturar clics en iconos o hijos internos de un botón.',
          'event.preventDefault() cancela la acción nativa (ej. recarga de <form>), pero no detiene la propagación; stopPropagation() sí.',
          'Usa la opción { passive: true } en listeners de scroll o touchstart cuando no vayas a llamar preventDefault().',
        ],
        codeExample: {
          title: 'Delegación de eventos robusta en una lista dinámica',
          language: 'javascript',
          code: `export function attachTaskDelegation(listEl, { onToggle, onDelete }) {
  function handleClick(event) {
    const button = event.target.closest('button[data-action]');
    // Ignorar clics fuera de botones o pertenecientes a listas anidadas
    if (!button || !listEl.contains(button)) return;

    const item = button.closest('li[data-id]');
    if (!item) return;

    const { id } = item.dataset;
    const { action } = button.dataset;

    if (action === 'toggle') onToggle(id);
    if (action === 'delete') onDelete(id);
  }

  listEl.addEventListener('click', handleClick);

  // Devolver función de limpieza para evitar listeners huérfanos
  return () => listEl.removeEventListener('click', handleClick);
}`,
        },
      },
      {
        heading: 'Revisar formularios al instante aprovechando las ayudas del navegador',
        body: 'No hace falta programar desde cero cada regla para comprobar si alguien dejó un correo mal escrito o un campo vacío: el propio navegador trae una herramienta llamada Constraint Validation API. Te deja revisar estados como validity o añadir mensajes propios con setCustomValidity("mensaje") para mezclar las reglas sencillas de HTML con las reglas especiales de tu aplicación (como verificar que dos contraseñas coincidan).\n\nPara una buena experiencia de usuario, lee los datos del formulario en el evento submit usando new FormData(form) en lugar de consultar cada input por ID uno por uno. FormData maneja inputs de texto, selects, radios y archivos de manera uniforme y limpia.\n\nSincroniza los errores de forma accesible actualizando un contenedor con aria-live o aria-describedby cuando el usuario envía el formulario o corrige el campo (validación progresiva: no regañes en rojo mientras la persona apenas escribe la primera letra de su correo).',
        keyPoints: [
          'Usa new FormData(form) y Object.fromEntries(...) para recolectar valores sin código repetitivo.',
          'Recuerda limpiar el mensaje con setCustomValidity("") cuando el valor vuelva a ser válido o el form quedará bloqueado.',
          'Valida al enviar o en blur; al corregir un error ya visible, revalida en input para dar feedback inmediato.',
          'Evita almacenar contraseñas o tokens sensibles en estado global accesible o atributos HTML visibles.',
        ],
      },
      {
        heading: 'Recordar datos en el navegador (localStorage, sessionStorage e IndexedDB)',
        body: 'A veces quieres que tu página recuerde el tema oscuro elegido o un borrador aunque la persona recargue la pestaña. El navegador incluye tres "cajones" para eso: localStorage guarda textos sencillos que sobreviven aunque cierres el navegador (unos 5 MB), y sessionStorage hace lo mismo pero se limpia al cerrar esa pestaña. Como solo guardan texto, se usan junto con JSON.stringify y JSON.parse.\n\nCuando necesites guardar volúmenes mayores, objetos estructurados, archivos binarios o ejecutar consultas indexadas sin bloquear la UI, la respuesta es IndexedDB (asíncrona, transaccional y capaz de almacenar cientos de megabytes). Nunca guardes secretos ni tokens de alta sensibilidad en localStorage si tu aplicación fuera vulnerable a XSS; las sesiones deben viajar en cookies HttpOnly y Secure cuando exista backend.\n\nCualquier lectura de localStorage puede fallar: en modo privado estricto, si la cuota se llenó (QuotaExceededError) o si el usuario editó/corrompió el JSON manualmente. Envuelve siempre lectura y escritura en try/catch y añade un campo de versión para migrar esquemas antiguos con seguridad.',
        keyPoints: [
          'localStorage es síncrono y está limitado a ~5 MB de texto; ideal para preferencias, tema o borradores ligeros.',
          'sessionStorage aísla estado temporal por pestaña (por ejemplo pasos de un wizard en curso).',
          'IndexedDB es asíncrona y adecuada para apps offline-first, cachés grandes o datos binarios.',
          'Versiona siempre tu esquema guardado en JSON y envuelve getItem/setItem en try/catch.',
        ],
        codeExample: {
          title: 'Wrapper resiliente de localStorage con versionado y validación',
          language: 'javascript',
          code: `const STORAGE_KEY = 'ldsw_tasks';
const SCHEMA_VERSION = 1;

export function loadTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      parsed.version !== SCHEMA_VERSION ||
      !Array.isArray(parsed.items)
    ) {
      return [];
    }

    return parsed.items.filter(
      (item) => typeof item?.id === 'string' && typeof item?.title === 'string',
    );
  } catch {
    // JSON corrupto o acceso bloqueado por políticas de privacidad
    return [];
  }
}

export function saveTasks(items) {
  try {
    const payload = JSON.stringify({ version: SCHEMA_VERSION, items });
    window.localStorage.setItem(STORAGE_KEY, payload);
    return true;
  } catch {
    // QuotaExceededError o modo de navegación restringido
    return false;
  }
}`,
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Insertar texto ingresado por el usuario con element.innerHTML exponiendo la app a XSS.',
        fix: 'Usa createElement() y textContent para todo contenido dinámico o sanitiza explícitamente con DOMPurify si el HTML enriquecido es requisito.',
      },
      {
        mistake: 'Ejecutar JSON.parse(localStorage.getItem(key)) sin try/catch ni validar la forma del objeto.',
        fix: 'Envuelve lectura/escritura en try/catch, incluye un número de versión y devuelve un estado por defecto limpio ante datos corruptos.',
      },
      {
        mistake: 'Usar event.target directamente en lugar de event.target.closest(selector) al delegar clics.',
        fix: 'Si el botón contiene un ícono o <span>, target será el hijo. Usa closest("button[data-action]") para resolver el control real.',
      },
    ],
    keyTerms: [
      {
        term: 'Delegación de Eventos',
        definition: 'Técnica que registra un único listener en un ancestro común aprovechando el burbujeo de eventos para manejar hijos actuales y futuros.',
      },
      {
        term: 'XSS (Cross-Site Scripting)',
        definition: 'Vulnerabilidad de seguridad que permite a un atacante inyectar y ejecutar JavaScript malicioso en el navegador de otros usuarios.',
      },
      {
        term: 'DocumentFragment',
        definition: 'Contenedor ligero en memoria que permite ensamblar varios nodos del DOM antes de insertarlos en una sola operación.',
      },
      {
        term: 'IndexedDB',
        definition: 'Base de datos NoSQL integrada en el navegador, asíncrona y transaccional, apta para grandes volúmenes de datos estructurados y uso offline.',
      },
    ],
    selfCheck: [
      {
        question: '¿Cuál es la diferencia entre event.target y event.currentTarget?',
        answer: 'event.target es el nodo exacto más profundo donde ocurrió la interacción (por ejemplo un <svg> dentro de un botón), mientras que event.currentTarget es el nodo en el cual se adjuntó el addEventListener.',
      },
      {
        question: '¿Por qué localStorage no es una buena opción para guardar megabytes de datos o tokens sensibles?',
        answer: 'Porque su API es síncrona (bloquea el hilo principal), tiene una cuota reducida (~5 MB de texto) y es accesible para cualquier script ejecutado en el origen, lo que expone tokens ante un fallo XSS.',
      },
      {
        question: '¿Qué ventaja aporta DocumentFragment al renderizar 200 elementos en una lista?',
        answer: 'Permite construir los 200 nodos fuera del DOM activo e insertarlos con una única operación, evitando múltiples invalidaciones de estilo y reflujos consecutivos.',
      },
    ],
    resources: [
      {
        title: 'MDN Web Docs — Introduction to the DOM',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction',
        type: 'docs',
      },
      {
        title: 'MDN Web Docs — Event bubbling',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling',
        type: 'guide',
      },
      {
        title: 'MDN Web Docs — Web Storage API',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API',
        type: 'docs',
      },
    ],
  },

  'p2-async-eventloop': {
    topicId: 'p2-async-eventloop',
    readingMinutes: 19,
    simpleExplanation:
      'Muchas veces tu página necesita esperar datos que vienen de Internet o dejar pasar unos segundos antes de hacer algo, pero no puede quedarse congelada mientras tanto. Aquí aprenderás a manejar esas esperas con calma, pedir varias cosas a la vez y mostrar mensajes claros si algo tarda o falla.',
    realLifeAnalogy:
      'Trabajar de forma asíncrona es como pedir comida en un restaurante donde te entregan un aparatito que vibra (buzzer) en lugar de obligarte a esperar inmóvil en el mostrador: mientras la cocina prepara tu orden, puedes seguir platicando o revisando la mesa, y cuando vibra atiendes tu plato (Promesas y async/await).',
    sections: [
      {
        heading: 'Cómo hace varias tareas sin congelarse (Event Loop y colas)',
        body: 'Aunque JavaScript solo puede ejecutar una instrucción a la vez en su fila principal (Call Stack), tu página no se traba al descargar datos gracias a un coordinador llamado Event Loop. Mientras una tarea lenta espera respuesta del exterior (como un temporizador o una descarga con fetch), el código sigue respondiendo clics y animaciones; cuando el resultado llega, se forma en una cola para ejecutarse en cuanto se desocupe el turno.\n\nNo todas las colas tienen la misma prioridad. Al vaciarse la Call Stack, el Event Loop vacía por completo la Microtask Queue (callbacks de Promise.then/catch/finally, await y queueMicrotask) antes de tomar una sola tarea de la Macrotask Queue (setTimeout, setInterval, eventos de red/UI). Además, antes de volver a pintar un frame, el navegador intenta vaciar microtareas pendientes.\n\nDominar este orden te permite evitar bloqueos de interfaz (por ejemplo bucles pesados síncronos o cadenas infinitas de microtareas) y predecir exactamente en qué instante se ejecutan las actualizaciones de estado.',
        keyPoints: [
          'Orden estricto de ejecución: código síncrono → todas las microtareas (Promesas) → una macrotarea (setTimeout) → ciclo se repite.',
          'setTimeout(fn, 0) no ejecuta "al instante": agenda una macrotarea que espera al stack vacío y a todas las microtareas.',
          'Un bucle síncrono largo congela clics, animaciones y pintura porque impide avanzar al Event Loop.',
          'async/await es azúcar sintáctica sobre Promesas: el código después de await se agenda como microtarea.',
        ],
        codeExample: {
          title: 'Traza exacta del orden de ejecución en el Event Loop',
          language: 'javascript',
          code: `console.log('1. Síncrono inicio');

setTimeout(() => {
  console.log('5. Macrotarea setTimeout 0');
}, 0);

Promise.resolve()
  .then(() => {
    console.log('3. Microtarea promesa 1');
  })
  .then(() => {
    console.log('4. Microtarea promesa 2 (encadenada)');
  });

console.log('2. Síncrono fin');

// Salida garantizada:
// 1. Síncrono inicio
// 2. Síncrono fin
// 3. Microtarea promesa 1
// 4. Microtarea promesa 2 (encadenada)
// 5. Macrotarea setTimeout 0`,
        },
      },
      {
        heading: 'Esperar datos con calma y pedir varias cosas a la vez (Promesas y async/await)',
        body: 'Una Promesa representa un valor que todavía no está listo pero llegará (o fallará) en un momento. Con las palabras async y await puedes leer esas esperas casi como una receta normal de arriba hacia abajo y atrapar problemas con try/catch. El único descuido frecuente es poner un await tras otro para consultas que no dependen entre sí: eso obliga a esperar una para empezar la siguiente y suma tiempo innecesario.\n\nPara lanzar varias operaciones independientes a la vez, utiliza combinadores de Promesas según tu tolerancia al fallo: Promise.all falla rápido si cualquiera se rechaza (útil cuando todos los datos son obligatorios); Promise.allSettled espera a todas y devuelve el estado individual fulfilled o rejected (ideal para tableros parciales o lotes); Promise.race resuelve con la primera en terminar (útil para timeouts); y Promise.any resuelve con el primer éxito ignorando rechazos previos.\n\nCuando proceses decenas o cientos de URLs, limita la concurrencia en lotes para no saturar conexiones del navegador ni disparar rate limits (429) en la API.',
        keyPoints: [
          'Nunca encadenes await en secuencia para llamadas que no dependen entre sí: lánzalas en paralelo con Promise.all o allSettled.',
          'Promise.allSettled es más resiliente en dashboards donde una tarjeta caída no debe tumbar toda la vista.',
          'Una función declarada async siempre devuelve una Promesa, incluso si retorna un número o string literal.',
          'Recuerda que try/catch no captura errores de una Promesa que olvidaste esperar con await ni retornar.',
        ],
        codeExample: {
          title: 'Paralelismo resiliente con Promise.all vs Promise.allSettled',
          language: 'javascript',
          code: `// Mal: secuencial innecesario (si cada una tarda 400ms -> 800ms total)
// const user = await fetchUser(id);
// const courses = await fetchCourses(id);

// Bien: paralelo (400ms total aprox.) con degradación parcial
export async function loadDashboardData(userId) {
  const [userRes, coursesRes, badgesRes] = await Promise.allSettled([
    fetchJson(\`/api/users/\${userId}\`),
    fetchJson(\`/api/users/\${userId}/courses\`),
    fetchJson(\`/api/users/\${userId}/badges\`),
  ]);

  if (userRes.status === 'rejected') {
    throw new Error('No se pudo cargar el perfil principal.');
  }

  return {
    user: userRes.value,
    courses: coursesRes.status === 'fulfilled' ? coursesRes.value : [],
    badges: badgesRes.status === 'fulfilled' ? badgesRes.value : [],
    warnings: [coursesRes, badgesRes].some((r) => r.status === 'rejected'),
  };
}`,
        },
      },
      {
        heading: 'Pedir información a Internet con fetch y detectar errores a tiempo',
        body: 'fetch() es la herramienta integrada del navegador para pedir datos a otra dirección, pero tiene un detalle que confunde a casi todos al empezar: si el servidor responde "no encontré eso" (404) o "tuve un fallo interno" (500), fetch considera que la charla sí ocurrió y NO salta automáticamente al catch. Solo falla si se cortó Internet, hubo bloqueo o la cancelaste. Por eso siempre debes revisar response.ok antes de leer los datos.\n\nDel mismo modo, no asumas que toda respuesta trae JSON válido: un error 502 de un proxy suele devolver HTML y un 204 No Content no tiene cuerpo, por lo que llamar response.json() directamente lanzará un SyntaxError. Inspeccionar status y Content-Type produce errores mucho más claros para el usuario y para tus logs.\n\nCrea un pequeño helper centralizado (fetchJson) que añada timeout con AbortSignal.timeout() o AbortController, compruebe response.ok y normalice errores con su código HTTP. Así evitas duplicar el mismo manejo defensivo en cada componente.',
        keyPoints: [
          'Comprueba siempre if (!response.ok) porque HTTP 400/404/500 resuelven la Promesa de fetch en lugar de rechazarla.',
          'Verifica respuestas 204 o Content-Type antes de llamar response.json().',
          'Diferencia entre errores recuperables (red intermitente, 503) donde conviene mostrar botón de reintento y errores 4xx del cliente.',
          'Configura timeouts explícitos para evitar peticiones colgadas indefinidamente en conexiones móviles.',
        ],
      },
      {
        heading: 'Buscadores sin parpadeos: esperar al tecleo y cancelar peticiones viejas',
        body: 'Imagina que buscas algo y primero escribes "re" (la respuesta tarda mucho) y en seguida completas "react" (llega rapidísimo). Si no cancelas la primera consulta, un segundo después podría llegar tarde y reemplazar en pantalla los resultados buenos de "react" por los viejos de "re". Ese choque de tiempos se llama condición de carrera (race condition).\n\nLa solución limpia combina dos técnicas: debounce (esperar ~250–350 ms desde la última tecla antes de disparar la llamada) y AbortController para cancelar cualquier petición previa aún en vuelo cuando cambia la consulta o se desmonta la vista. Cuando fetch se cancela, lanza un DOMException con name === "AbortError", que no debe mostrarse como mensaje de error al usuario.\n\nAcompaña cada petición con cuatro estados explícitos en la interfaz —loading, success, empty y error— para eliminar parpadeos engañosos donde aparece "Sin resultados" mientras la consulta sigue cargando.',
        keyPoints: [
          'debounce agrupa eventos rápidos y reduce carga en el servidor; AbortController garantiza que respuestas tardías no pisen datos nuevos.',
          'Ignora siempre error.name === "AbortError" en el bloque catch: una cancelación intencional no es un fallo.',
          'Cancela peticiones pendientes y limpia timers al desmontar vistas o vaciar el campo de búsqueda.',
          'Modela explícitamente loading, empty, error y success en lugar de depender de booleanos sueltos contradictorios.',
        ],
        codeExample: {
          title: 'Controlador de búsqueda con debounce, AbortController y estados explícitos',
          language: 'javascript',
          code: `export function createSearchClient(onStateChange, delayMs = 300) {
  let timerId = null;
  let activeController = null;

  function cancel() {
    clearTimeout(timerId);
    activeController?.abort();
    activeController = null;
  }

  function search(query) {
    cancel();
    const trimmed = query.trim();

    if (!trimmed) {
      onStateChange({ status: 'idle', items: [] });
      return;
    }

    timerId = setTimeout(async () => {
      const controller = new AbortController();
      activeController = controller;
      onStateChange({ status: 'loading', items: [] });

      try {
        const res = await fetch(
          \`/api/courses?q=\${encodeURIComponent(trimmed)}\`,
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);

        const items = await res.json();
        onStateChange({
          status: items.length > 0 ? 'success' : 'empty',
          items,
        });
      } catch (err) {
        if (err.name === 'AbortError') return;
        onStateChange({ status: 'error', message: err.message, items: [] });
      }
    }, delayMs);
  }

  return { search, cancel };
}`,
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Asumir que catch de fetch() atrapa respuestas HTTP 404 o 500.',
        fix: 'Valida explícitamente if (!response.ok) throw new Error(...) antes de procesar el cuerpo.',
      },
      {
        mistake: 'Usar await secuencial en llamadas independientes creando cuellos de botella de latencia.',
        fix: 'Agrupa las peticiones independientes con Promise.all() o Promise.allSettled() para ejecutarlas en paralelo.',
      },
      {
        mistake: 'Mostrar un mensaje de error en pantalla cuando AbortController cancela una búsqueda obsoleta.',
        fix: 'Verifica if (err.name === "AbortError") return; dentro del catch para ignorar cancelaciones esperadas.',
      },
    ],
    keyTerms: [
      {
        term: 'Microtask Queue',
        definition: 'Cola de alta prioridad del Event Loop (Promesas, await, queueMicrotask) que se vacía por completo antes de procesar la siguiente macrotarea.',
      },
      {
        term: 'Race Condition',
        definition: 'Fallo donde el resultado final depende del orden impredecible en que terminan operaciones asíncronas concurrentes (ej. búsqueda obsoleta sobrescribiendo la reciente).',
      },
      {
        term: 'AbortController',
        definition: 'API estándar del navegador y Node.js que genera una señal (AbortSignal) para cancelar fetch u otras operaciones asíncronas en vuelo.',
      },
      {
        term: 'Debounce',
        definition: 'Técnica que pospone la ejecución de una función hasta que transcurre un intervalo sin nuevos eventos (ej. tecleo en un buscador).',
      },
    ],
    selfCheck: [
      {
        question: 'Si ejecutas un setTimeout(fn, 0) y un Promise.resolve().then(cb) en la misma función, ¿cuál se ejecuta primero y por qué?',
        answer: 'Se ejecuta primero cb de la Promesa porque los callbacks de Promesas ingresan a la Microtask Queue, la cual se vacía por completo antes de que el Event Loop tome la siguiente macrotarea (setTimeout).',
      },
      {
        question: '¿Cuándo elegirías Promise.allSettled en vez de Promise.all?',
        answer: 'Cuando necesitas ejecutar varias tareas en paralelo y tolerar fallos parciales, ya que Promise.all rechaza todo en cuanto falla una sola, mientras allSettled espera a todas e informa el estado individual de cada una.',
      },
      {
        question: '¿Por qué un buscador instantáneo necesita AbortController aunque ya tenga debounce de 300ms?',
        answer: 'Porque el debounce solo reduce el número de peticiones disparadas; si el usuario hace una pausa de 400ms y luego sigue escribiendo, la primera petición lenta aún puede llegar después de la segunda si no se cancela.',
      },
    ],
    resources: [
      {
        title: 'MDN Web Docs — The event loop',
        url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model',
        type: 'docs',
      },
      {
        title: 'MDN Web Docs — Using the Fetch API',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch',
        type: 'guide',
      },
      {
        title: 'MDN Web Docs — AbortController',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/AbortController',
        type: 'docs',
      },
    ],
  },

  'p2-ts-react-frameworks': {
    topicId: 'p2-ts-react-frameworks',
    readingMinutes: 24,
    simpleExplanation:
      'Cuando una aplicación crece, organizar todo en un solo archivo se vuelve difícil de mantener y fácil de romper. Aquí descubrirás cómo TypeScript te avisa de errores antes de que ocurran, cómo React te deja armar pantallas con piezas reutilizables y cómo elegir la herramienta adecuada según el proyecto que quieras construir.',
    realLifeAnalogy:
      'Construir una app grande con React es como armar una ciudad con bloques Lego: cada pieza tiene su función y puedes reusarla donde la necesites. TypeScript es como las etiquetas y encajes de cada bloque que evitan conectar piezas incompatibles antes de terminar la construcción.',
    sections: [
      {
        heading: 'TypeScript sin miedo: avisar de errores antes de ejecutar tu código',
        body: 'TypeScript es como JavaScript con etiquetas de seguridad: te permite describir qué forma tienen tus datos para que el editor te avise antes de abrir el navegador si escribiste mal una propiedad o mezclaste estados sin sentido. Por ejemplo, si usas varias banderas sueltas como { loading: true, error: "falló" }, es fácil crear combinaciones imposibles que confunden a la pantalla.\n\nUna unión discriminada resuelve este problema añadiendo un campo literal común (como status: "idle" | "loading" | "success" | "error"). Mediante narrowing (comprobaciones if o switch), el compilador sabe exactamente qué propiedades existen en cada rama: dentro de status === "success", data está garantizado sin comprobaciones defensivas innecesarias.\n\nLos genéricos (<T>) y utility types integrados (Partial, Pick, Omit, Record) evitan duplicar contratos entre formularios, APIs y estado interno. Al cruzar la frontera de red recuerda que TypeScript desaparece en runtime: valida datos externos con type guards o esquemas (como Zod) antes de confiar en ellos.',
        keyPoints: [
          'Activa strict: true desde el inicio del proyecto; evita any y prefiere unknown cuando el tipo aún es incierto.',
          'Las uniones discriminadas eliminan estados imposibles y permiten comprobaciones exhaustivas con never.',
          'Los genéricos preservan la relación exacta entre entradas y salidas de funciones y custom hooks.',
          'TypeScript protege en compilación, pero no en runtime: valida respuestas de APIs externas o formularios.',
        ],
        codeExample: {
          title: 'Estado asíncrono modelado con unión discriminada y genéricos',
          language: 'typescript',
          code: `export type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

export interface Course {
  id: string;
  title: string;
  credits: number;
}

// Type narrowing seguro sin usar "any" ni aserciones peligrosas
export function getBadgeLabel(state: AsyncState<Course[]>): string {
  switch (state.status) {
    case 'idle':
      return 'Sin consulta';
    case 'loading':
      return 'Cargando…';
    case 'error':
      return \`Error: \${state.message}\`;
    case 'success':
      // Aquí TypeScript garantiza que state.data es Course[]
      return \`\${state.data.length} materias\`;
    default: {
      const _exhaustive: never = state;
      return _exhaustive;
    }
  }
}`,
        },
      },
      {
        heading: 'Armar interfaces por piezas con React (componentes, datos y hooks)',
        body: 'React parte de una idea muy limpia: divides la pantalla en piezas reutilizables (componentes) y describes cómo debe verse según los datos del momento (estado). La información baja desde un componente padre hacia sus hijos mediante props, y cuando dos piezas hermanas necesitan compartir el mismo dato, simplemente lo guardas en el padre común más cercano (a eso le llaman lifting state up).\n\nUno de los mayores saltos de calidad al escribir React consiste en entender qué NO necesita useEffect. No uses efectos para calcular datos derivados (como filtrar un arreglo o sumar un total): calcúlalos directamente durante el render. Reserva useEffect estrictamente para sincronizar el componente con sistemas externos: peticiones HTTP, suscripciones a eventos del navegador, timers o manipulación de librerías imperativas, devolviendo siempre su función de limpieza.\n\nExtraer lógica reutilizable en custom hooks (por ejemplo useFetch o useLocalStorage) mantiene los componentes visuales enfocados en presentar la interfaz y facilita probar y mantener el código.',
        keyPoints: [
          'Evita useEffect para estado derivado: calcula filtros o totales directamente durante el render.',
          'Todo efecto con fetch, timers o listeners debe devolver una función cleanup para evitar memory leaks y condiciones de carrera.',
          'Prefiere composición (children y props de render) antes que cadenas profundas de herencia o props booleanas infinitas.',
          'Incluye siempre keys estables y únicas (IDs reales, no el índice del arreglo) al renderizar listas dinámicas.',
        ],
        codeExample: {
          title: 'Custom hook tipado useAsyncQuery con AbortController y cleanup',
          language: 'tsx',
          code: `import { useEffect, useState } from 'react';
import type { AsyncState } from './types';

export function useAsyncQuery<T>(url: string | null): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T>>({ status: 'idle' });

  useEffect(() => {
    if (!url) {
      setState({ status: 'idle' });
      return;
    }

    const controller = new AbortController();
    setState({ status: 'loading' });

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        return res.json() as Promise<T>;
      })
      .then((data) => {
        setState({ status: 'success', data });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const message = err instanceof Error ? err.message : 'Error inesperado';
        setState({ status: 'error', message });
      });

    // Cancelación automática al cambiar url o desmontar componente
    return () => controller.abort();
  }, [url]);

  return state;
}`,
        },
      },
      {
        heading: 'Dónde guardar los datos de tu pantalla y cómo evitar trabajo extra',
        body: 'En React no necesitas la herramienta más compleja para cada dato pequeño: elige lo más sencillo que resuelva tu problema. Un dato simple vive bien en useState; si varias opciones cambian juntas con reglas claras (como filtros o un carrito), useReducer ordena esos cambios en un solo lugar; y para ajustes que lee toda la app (tema o idioma), Context API evita pasarlos manualmente por cinco niveles.\n\nNo envuelvas cada función y objeto en useMemo o useCallback por reflejo: memoizar tiene su propio costo de memoria y comparación en cada render. Mide primero con React DevTools Profiler y aplica memoización solo cuando exista un cálculo genuinamente costoso o cuando preserves la referencia para un hijo envuelto en React.memo.\n\nEn apps grandes, separa el estado de UI (modales, texto de búsqueda) del estado de servidor (caché, revalidación, invalidación tras mutaciones), apoyándote en librerías especializadas como TanStack Query cuando la complejidad lo justifique.',
        keyPoints: [
          'useReducer es ideal cuando una acción modifica varios campos simultáneamente con reglas claras de transición.',
          'Context API funciona bien para datos globales poco cambiantes; si actualiza cada milisegundo puede re-renderizar muchos consumidores.',
          'Usa useMemo y useCallback solo tras identificar cuellos de botella reales o para estabilizar dependencias críticas.',
          'Coloca el estado lo más cerca posible del componente que lo consume para acotar el alcance de los re-renders.',
        ],
        codeExample: {
          title: 'Filtros combinados con useReducer tipado y estado derivado',
          language: 'tsx',
          code: `import { useReducer } from 'react';

interface FilterState {
  query: string;
  onlyApproved: boolean;
}

type FilterAction =
  | { type: 'SET_QUERY'; payload: string }
  | { type: 'TOGGLE_APPROVED' }
  | { type: 'RESET' };

const initialFilters: FilterState = { query: '', onlyApproved: false };

function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case 'SET_QUERY':
      return { ...state, query: action.payload };
    case 'TOGGLE_APPROVED':
      return { ...state, onlyApproved: !state.onlyApproved };
    case 'RESET':
      return initialFilters;
  }
}

export function useCourseFilters(courses: Array<{ title: string; approved: boolean }>) {
  const [filters, dispatch] = useReducer(filterReducer, initialFilters);

  // Estado derivado: se calcula en el render sin useEffect
  const visible = courses.filter((c) => {
    const matchesText = c.title.toLowerCase().includes(filters.query.toLowerCase());
    const matchesStatus = !filters.onlyApproved || c.approved;
    return matchesText && matchesStatus;
  });

  return { filters, visible, dispatch };
}`,
        },
      },
      {
        heading: 'Elegir tu herramienta según el proyecto (Vite, Next.js y Astro)',
        body: 'No existe un único framework "mejor para todo": depende de qué tipo de sitio vas a publicar. Una aplicación armada solo en el navegador (CSR, como React con Vite) entrega archivos sencillos, cuesta casi nada alojarla y brilla en paneles privados o herramientas interactivas que no necesitan aparecer en buscadores.\n\nCuando el SEO, el tiempo de primer pintado o la entrega de datos desde servidor son críticos (e-commerce, portales públicos, SaaS de contenido), SSR (Server-Side Rendering) y React Server Components en frameworks como Next.js generan HTML listo desde el servidor y reducen el JavaScript enviado al cliente.\n\nPor su parte, Astro adopta arquitectura de islas (zero-JS por defecto): envía HTML estático ultrarrápido y solo hidrata con React/Vue/Svelte los widgets puntuales que requieren interactividad. Conocer estos tres paradigmas te permite justificar técnicamente el stack correcto para cada proyecto.',
        keyPoints: [
          'SPA / CSR (Vite + React): ideal para paneles autenticados, editores web y herramientas con despliegue estático sencillo.',
          'SSR / RSC (Next.js, Remix): ideal cuando necesitas HTML dinámico por petición, SEO sólido o ocultar llamadas a APIs internas.',
          'SSG / Islas (Astro): óptimo para blogs, documentación y sitios de marketing donde el contenido predomina sobre el estado.',
          'Evalúa el costo operativo: SSR requiere servidor/edge runtime, mientras CSR y SSG se sirven gratis o muy barato desde CDN.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Guardar datos derivados en un useState separado y sincronizarlos mediante useEffect.',
        fix: 'Calcula directamente el valor derivado durante el render (o con useMemo solo si es realmente costoso) para evitar renders extra e inconsistencias.',
      },
      {
        mistake: 'Mutar directamente un arreglo u objeto de estado (ej. items.push(nuevo); setItems(items);).',
        fix: 'Crea siempre una nueva referencia inmutable: setItems((prev) => [...prev, nuevo]); para que React detecte el cambio.',
      },
      {
        mistake: 'Usar any o aserciones forzadas (as User) para silenciar errores del compilador TypeScript.',
        fix: 'Modela correctamente los tipos con uniones discriminadas, unknown y narrowing seguro en fronteras externas.',
      },
    ],
    keyTerms: [
      {
        term: 'Unión Discriminada',
        definition: 'Patrón de TypeScript que combina varios tipos de objeto compartiendo una propiedad literal común (ej. status) para habilitar narrowing seguro.',
      },
      {
        term: 'Lifting State Up',
        definition: 'Patrón en React que mueve el estado compartido hacia el ancestro común más cercano para mantener una única fuente de verdad.',
      },
      {
        term: 'Hydration (Hidratación)',
        definition: 'Proceso mediante el cual JavaScript en el cliente adjunta listeners e interactividad al HTML previamente renderizado en el servidor.',
      },
      {
        term: 'Arquitectura de Islas',
        definition: 'Enfoque web donde la mayor parte de la página es HTML estático y solo regiones interactivas puntuales cargan JavaScript.',
      },
    ],
    selfCheck: [
      {
        question: '¿Por qué modelar una petición HTTP con AsyncState<T> (unión discriminada) es mejor que tres estados booleanos separados?',
        answer: 'Porque impide combinaciones lógicas imposibles (como estar simultáneamente loading: true y con error) y obliga al compilador a verificar qué campos están disponibles en cada rama.',
      },
      {
        question: '¿Por qué debe devolverse una función de limpieza (cleanup) en un useEffect que lanza fetch()?',
        answer: 'Para abortar la petición mediante AbortController cuando el componente se desmonta o cambian las dependencias antes de recibir respuesta, evitando condiciones de carrera y trabajo obsoleto.',
      },
      {
        question: '¿En qué caso elegirías Vite SPA frente a Next.js SSR o Astro?',
        answer: 'Vite SPA encaja en dashboards o herramientas autenticadas sin requisito de SEO y con hosting estático simple; Next.js SSR cuando requieres renderizado dinámico en servidor y SEO; Astro en sitios ricos en contenido casi estático.',
      },
    ],
    resources: [
      {
        title: 'TypeScript Handbook — Narrowing',
        url: 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html',
        type: 'docs',
      },
      {
        title: 'React Docs — You Might Not Need an Effect',
        url: 'https://react.dev/learn/you-might-not-need-an-effect',
        type: 'guide',
      },
      {
        title: 'Vite Official Guide',
        url: 'https://vite.dev/guide/',
        type: 'docs',
      },
    ],
  },

  'p2-responsive-multidevice': {
    topicId: 'p2-responsive-multidevice',
    readingMinutes: 16,
    simpleExplanation:
      'Las personas abren tu sitio desde teléfonos pequeños, tabletas, laptops y pantallas gigantes, a veces con dedos, a veces con ratón o teclado. En este tema aprenderás a que tus pantallas se adapten con naturalidad a cualquier tamaño y dispositivo, e incluso a que puedan instalarse y abrir rápido cuando la señal es débil.',
    realLifeAnalogy:
      'Un buen diseño adaptable es como agua en distintos recipientes o ropa bien ajustada: sea un vaso angosto (celular), una jarra mediana (tableta) o un contenedor ancho (monitor), el contenido siempre se acomoda sin derramarse, sin cortarse y siendo fácil de alcanzar en cada caso.',
    sections: [
      {
        heading: 'Diseñar primero para celular y adaptar cada pieza a su espacio (@container)',
        body: 'Una buena costumbre al diseñar es empezar por la pantalla más pequeña (320px–390px, lo que se llama mobile-first) e ir abriendo el diseño conforme crece el espacio usando min-width. Así te aseguras de que lo más importante siempre quede claro y primero, sin parches ni recortes en teléfonos.\n\nDurante años las Media Queries fueron la única herramienta responsiva, pero tienen una limitación estructural: consultan el ancho total del viewport, no el espacio real que recibe un componente. Si una tarjeta de curso debe lucir apilada en una barra lateral de 280px y horizontal dentro de un bloque principal de 700px en el mismo monitor de 1440px, las Media Queries fallan.\n\nLas Container Queries (@container) resuelven exactamente ese caso: declaras container-type: inline-size en el padre y el componente adapta su distribución según el tamaño de su contenedor. Así construyes piezas de interfaz verdaderamente portables en sistemas de diseño y tableros modulares.',
        keyPoints: [
          'Diseña los estilos base para móvil y expande con min-width para mantener hojas de estilo más simples y ligeras.',
          'Usa Media Queries para la estructura global de la página y Container Queries (@container) para componentes reutilizables.',
          'Nombrar contenedores (container-name: card) evita ambigüedades cuando hay contenedores anidados.',
          'Prueba siempre en extremos reales: 320px, 390px, 768px, 1280px y 1920px, además de orientación horizontal.',
        ],
        codeExample: {
          title: 'Tarjeta de curso adaptable con @container sin depender del viewport',
          language: 'css',
          code: `/* Contenedor padre que habilita consultas por ancho */
.course-slot {
  container-type: inline-size;
  container-name: course-card;
}

/* Diseño base compacto (ideal para sidebar o móvil) */
.course-card {
  display: grid;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 0.75rem;
  background: var(--surface-elevated);
}

.course-card__thumb {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 0.5rem;
}

/* Cuando el contenedor supera 30rem, pasa a diseño horizontal */
@container course-card (min-width: 30rem) {
  .course-card {
    grid-template-columns: 12rem minmax(0, 1fr);
    align-items: center;
    padding: 1.25rem;
  }
}`,
        },
      },
      {
        heading: 'Pantallas de celular reales: barras, bordes seguros y botones cómodos al tacto',
        body: 'En un celular, la altura visible cambia mientras subes o bajas porque la barra de direcciones del navegador aparece y se esconde. Usar 100vh suele engañar y cortar botones de abajo; por eso existen unidades más listas como dvh (dynamic viewport height), svh y lvh que se ajustan solas al espacio realmente libre en cada instante.\n\nEn dispositivos con notch, cámara perforada o barra de gestos inferior, añade viewport-fit=cover en la etiqueta meta y utiliza env(safe-area-inset-*) para asegurar que encabezados y barras inferiores fijas nunca queden tapados por el hardware.\n\nLa ergonomía táctil también cambia respecto al puntero de ratón: los botones interactivos requieren un área mínima de 44×44px (48×48dp en Material) para evitar pulsaciones accidentales, y las reglas hover deben aislarse con @media (hover: hover) para evitar estados "pegados" tras tocar una pantalla táctil.',
        keyPoints: [
          'Sustituye min-height: 100vh por min-height: 100dvh (con fallback 100vh) para layouts de pantalla completa estables en móviles.',
          'Combina viewport-fit=cover y env(safe-area-inset-bottom) en navbars inferiores fijas para iOS y Android modernos.',
          'Garantiza zonas táctiles de al menos 44×44px y separación suficiente entre acciones opuestas (ej. Cancelar vs Eliminar).',
          'Protege efectos hover con @media (hover: hover) and (pointer: fine) para una interacción limpia en dispositivos táctiles.',
        ],
        codeExample: {
          title: 'Shell móvil seguro con dvh, safe-area-inset y media query de puntero',
          language: 'css',
          code: `/* Meta requerida en HTML:
   <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
*/
.app-shell {
  min-height: 100vh;  /* Fallback clásico */
  min-height: 100dvh; /* Ajuste dinámico con barras del navegador móvil */
  display: grid;
  grid-template-rows: auto 1fr auto;
}

.bottom-nav {
  position: sticky;
  bottom: 0;
  display: flex;
  justify-content: space-around;
  padding-top: 0.5rem;
  padding-bottom: max(0.5rem, env(safe-area-inset-bottom));
  padding-inline: env(safe-area-inset-left) env(safe-area-inset-right);
  background: var(--surface-elevated);
}

.touch-target {
  min-width: 44px;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

@media (hover: hover) and (pointer: fine) {
  .touch-target:hover {
    background: rgba(34, 211, 238, 0.12);
  }
}`,
        },
      },
      {
        heading: 'Respetar las preferencias del usuario (modo oscuro, movimiento y nitidez)',
        body: 'Adaptarse a distintos dispositivos también significa respetar cómo prefiere ver la pantalla cada persona. Desde CSS puro puedes detectar si alguien activó el modo oscuro (prefers-color-scheme), si pidió menos animaciones por mareo o comodidad (prefers-reduced-motion) o si necesita mayor contraste, y ajustar tu diseño automáticamente desde el primer instante.\n\nRespecto a tipografía e imágenes, recuerda que no todas las pantallas tienen la misma densidad de píxeles (DPR 1x en monitores estándar frente a 2x/3x en smartphones). Usar gráficos SVG para íconos e imágenes responsivas con srcset garantiza nitidez sin descargar píxeles sobrantes en dispositivos básicos.\n\nPor último, diseña pensando en diferentes entradas: teclado físico, ratón preciso, pantalla táctil o lector de pantalla. El objetivo es ofrecer paridad funcional sin ocultar acciones críticas únicamente detrás de un evento hover.',
        keyPoints: [
          'Define variables CSS por tema y responde a prefers-color-scheme: light/dark respetando si el usuario eligió override manual.',
          'Nunca ocultes botones o menús esenciales únicamente bajo :hover; en móvil no existe hover previo al toque.',
          'Combina clamp() con pruebas al 200% de zoom del navegador para asegurar que ningún texto se recorte.',
          'El atributo color-scheme: dark light informa al navegador cómo renderizar scrollbars y controles nativos acordes al tema.',
        ],
      },
      {
        heading: 'Convertir tu web en una app instalable y rápida (PWA)',
        body: 'Una Progressive Web App (PWA) es una página web común a la que le agregas dos piezas para que pueda instalarse en la pantalla de inicio de tu celular, abrir casi al instante y seguir funcionando si se cae la señal. Esas piezas son una tarjeta de presentación llamada Web App Manifest (nombre, íconos y colores) y un ayudante silencioso en segundo plano llamado Service Worker que administra copias rápidas (caché).\n\nPara instalar una PWA y ejecutar un Service Worker, el sitio debe servirse sobre HTTPS (o localhost en desarrollo). Una estrategia de caché habitual combina Cache-First para el shell estático (HTML/CSS/JS/íconos con hash) y Network-First o Stale-While-Revalidate para datos que cambian con frecuencia, ofreciendo siempre una pantalla amigable si se pierde conexión.\n\nNo todas las aplicaciones necesitan capacidades offline completas, pero configurar un manifest válido e íconos maskable junto con una caché ligera de activos críticos mejora notablemente la experiencia móvil y el tiempo de arranque en visitas recurrentes.',
        keyPoints: [
          'El Web App Manifest define cómo se ve y abre la app al instalarse (icons de 192px y 512px, start_url, display: standalone).',
          'Un Service Worker corre en un hilo separado sin acceso directo al DOM y requiere HTTPS en producción.',
          'Versiona el nombre de tu caché (ej. ldsw-shell-v1) y elimina cachés viejas durante el evento activate.',
          'Usa Network-First para datos dinámicos y Cache-First para activos versionados inmutables.',
        ],
        codeExample: {
          title: 'Web App Manifest válido para instalación móvil',
          language: 'json',
          code: `{
  "name": "LDSW Mastery — Plan de Carrera",
  "short_name": "LDSW Mastery",
  "description": "Ruta interactiva de estudio y seguimiento para la carrera LDSW.",
  "start_url": "./",
  "scope": "./",
  "display": "standalone",
  "orientation": "portrait-primary",
  "background_color": "#090d16",
  "theme_color": "#090d16",
  "icons": [
    {
      "src": "./icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "./icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}`,
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Usar height: 100vh en layouts móviles causando que la barra de direcciones recorte el pie de página.',
        fix: 'Reemplaza 100vh por 100dvh (con fallback 100vh) para adaptarse dinámicamente a las barras móviles.',
      },
      {
        mistake: 'Ocultar acciones importantes (editar/borrar) hasta que el usuario haga :hover.',
        fix: 'Mantén los controles accesibles siempre en pantallas táctiles o protégelos bajo @media (hover: hover) con una alternativa visible.',
      },
      {
        mistake: 'Registrar un Service Worker cacheando todo indefinidamente sin versionado ni limpieza en activate.',
        fix: 'Versiona los nombres de caché, borra versiones previas en activate y excluye APIs sensibles de Cache-First.',
      },
    ],
    keyTerms: [
      {
        term: 'Container Query (@container)',
        definition: 'Regla CSS que permite a un componente ajustar su layout según el tamaño de su contenedor padre en lugar del viewport completo.',
      },
      {
        term: 'dvh (Dynamic Viewport Height)',
        definition: 'Unidad CSS que refleja en tiempo real la altura visible del viewport móvil mientras las barras del navegador se muestran u ocultan.',
      },
      {
        term: 'Safe Area Inset',
        definition: 'Variables de entorno CSS (env(safe-area-inset-*)) que indican los márgenes seguros para evitar recortes por notches o gestos de sistema.',
      },
      {
        term: 'Service Worker',
        definition: 'Script que el navegador ejecuta en segundo plano (bajo HTTPS) capaz de interceptar peticiones, gestionar cachés y soportar funcionamiento offline.',
      },
    ],
    selfCheck: [
      {
        question: '¿Qué problema resuelven las Container Queries que las Media Queries no pueden resolver limpiamente?',
        answer: 'Permiten que un mismo componente reutilizable cambie su layout dependiendo del ancho del contenedor donde se inserta (ej. sidebar estrecho vs columna ancha), independientemente del ancho total del viewport.',
      },
      {
        question: '¿Por qué es importante declarar tanto icons de 192px/512px como purpose: "maskable" en un Web App Manifest?',
        answer: 'Porque los sistemas operativos móviles aplican distintas máscaras (círculo, squircle, gota) a los íconos instalados; un ícono maskable deja margen de seguridad para evitar que se recorte el logotipo.',
      },
      {
        question: '¿Por qué se recomienda envolver estilos :hover dentro de @media (hover: hover) and (pointer: fine)?',
        answer: 'En dispositivos táctiles no existe puntero flotante: muchos navegadores simulan hover tras un toque y dejan el estilo "pegado" hasta que el usuario toca otro lugar.',
      },
    ],
    resources: [
      {
        title: 'MDN Web Docs — CSS container queries',
        url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries',
        type: 'docs',
      },
      {
        title: 'web.dev — Learn PWA',
        url: 'https://web.dev/learn/pwa',
        type: 'interactive',
      },
      {
        title: 'MDN Web Docs — Progressive web apps',
        url: 'https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps',
        type: 'guide',
      },
    ],
  },
};
