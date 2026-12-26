import type { TopicStudyGuide } from '../types/curriculum';

export const STUDY_GUIDES_P56: Record<string, TopicStudyGuide> = {
  'p5-mobile-apps': {
    topicId: 'p5-mobile-apps',
    readingMinutes: 18,
    simpleExplanation:
      'El desarrollo móvil se trata de crear aplicaciones pensadas específicamente para la pantalla pequeña, el uso con el pulgar y las conexiones inestables de un celular. Permite llevar tus servicios al bolsillo del usuario, incluso cuando va en el metro o se queda sin señal.',
    realLifeAnalogy:
      'Adaptar una web a celular no es encoger un periódico tamaño sábana con una lupa: es crear una libreta de bolsillo pensada para abrirse con una mano, leer lo esencial rápido y anotar tus pendientes aunque no tengas internet en ese momento.',
    sections: [
      {
        heading: 'Opciones para crear una app: nativa, multiplataforma o web instalable',
        body:
          'Antes de programar una app móvil toca decidir el camino, porque eso define qué tan rápida se siente y cuánto cuesta mantenerla. El desarrollo nativo (Swift/SwiftUI en iOS y Kotlin/Jetpack Compose en Android) se construye directo para cada sistema operativo y aprovecha al máximo la cámara, el Bluetooth y el segundo plano, pero te obliga a mantener dos proyectos distintos. Del otro lado están las Progressive Web Apps (PWA): páginas web hechas con HTML, CSS y TypeScript que se instalan desde el navegador sin pasar por tiendas, aunque con límites en funciones del teléfono sobre todo en iOS.\n\nLas soluciones multiplataforma modernas como React Native y Flutter buscan el equilibrio óptimo para productos de negocio. React Native ejecuta lógica en JavaScript/TypeScript conectada a componentes visuales nativos mediante la nueva arquitectura (Fabric + JSI/TurboModules), permitiendo compartir conocimiento con equipos frontend web. Flutter compila a código nativo ARM y dibuja su propia interfaz con el motor gráfico Impeller/Skia, garantizando consistencia visual casi pixel-perfect entre plataformas.\n\nLa decisión nunca debe basarse en moda, sino en restricciones reales: el presupuesto del equipo, la criticidad del rendimiento a 120 Hz, la necesidad de periféricos específicos (NFC, ARKit, sensores biométricos avanzados) y el canal de distribución. Para aplicaciones de consulta, catálogos y herramientas internas, una PWA bien hecha suele bastar; para apps de consumo masivo con gestos complejos y equipo web existente, React Native acelera enormemente el tiempo al mercado.',
        keyPoints: [
          'Nativo (Swift/Kotlin): máximo acceso a hardware y UX de plataforma, pero duplica esfuerzo de ingeniería y QA.',
          'React Native: ideal cuando el equipo ya domina React y TypeScript y requiere componentes nativos reales con JSI.',
          'Flutter: consistente entre iOS y Android gracias a su motor de renderizado propio y sistema de widgets declarativo.',
          'PWA: distribución instantánea sin comisiones de tienda, pero con límites en segundo plano y sensores avanzados en Safari iOS.',
        ],
        codeExample: {
          title: 'Web App Manifest válido para una PWA instalable',
          language: 'json',
          code: `{
  "name": "FieldOps Reportes de Campo",
  "short_name": "FieldOps",
  "description": "Registro de inspecciones técnicas con soporte offline-first.",
  "start_url": "/?source=pwa",
  "scope": "/",
  "display": "standalone",
  "orientation": "portrait-primary",
  "background_color": "#09090b",
  "theme_color": "#10b981",
  "icons": [
    {
      "src": "/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-512-maskable.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    }
  ]
}`,
        },
      },
      {
        heading: 'Diseñar para el pulgar y respetar cómo usa la gente su teléfono',
        body:
          'En una computadora usas un puntero preciso sobre una pantalla grande; en el celular casi todo se toca con el pulgar mientras caminas o te mueves. Por eso las acciones principales van abajo al centro —donde el dedo llega cómodo— y las esquinas de arriba se dejan para detalles secundarios. Además, como en pantallas táctiles no existe pasar el mouse por encima (*hover*), cada botón debe dejar muy claro desde el primer vistazo que se puede tocar.\n\nMaterial Design 3 (Android) y Human Interface Guidelines (iOS) codifican décadas de investigación en usabilidad para que los usuarios transfieran expectativas aprendidas de otras apps. Ambas guías convergen en patrones sólidos: barras de navegación inferior (3 a 5 destinos principales), bottom sheets modales para tareas contextuales, áreas seguras (safe areas) que evitan colisiones con el notch, la isla dinámica o la barra de gestos inferior, y tamaños táctiles mínimos de 44×44 pt en iOS o 48×48 dp en Android.\n\nAplicar estas convenciones no significa clonar aplicaciones genéricas, sino respetar la memoria muscular del usuario. Un desarrollador que implementa el botón de retroceso nativo, el gesto de deslizar para volver en iOS, haptic feedback sutil al confirmar y transiciones coherentes con la jerarquía espacial reduce drásticamente la fricción cognitiva y la tasa de errores accidentales.',
        keyPoints: [
          'Sitúa acciones frecuentes en la zona natural del pulgar usando bottom tabs (máximo 5 destinos) o botones flotantes claros.',
          'Garantiza áreas táctiles mínimas de 44×44 pt (iOS) / 48×48 dp (Android) con separación suficiente para evitar toques erróneos.',
          'Respeta safe-area-inset en web/híbrido y SafeAreaView en React Native para no solapar contenido con muescas ni barras del sistema.',
          'Usa el patrón de permisos progresivos: explica el valor en contexto antes de disparar el diálogo nativo del sistema operativo.',
        ],
      },
      {
        heading: 'Funcionar sin señal y sincronizar al volver la red',
        body:
          'El internet del celular va y viene: túneles, elevadores o cambios de Wi-Fi a datos móviles hacen que una petición tarde varios segundos o se corte. Nada frustra más que ver una ruedita cargando sin fin o perder un formulario que ya escribiste. La idea de *offline-first* (primero sin conexión) es guardar todo de inmediato en la memoria del propio teléfono (SQLite, WatermelonDB, AsyncStorage o IndexedDB en PWA) para que la app responda al instante y luego suba los cambios cuando regrese la señal.\n\nCuando el dispositivo realiza una mutación sin red, la operación se persiste en una cola saliente (outbox queue) junto con un identificador único generado en el cliente (`clientRequestId`, típicamente un UUID v4) y una marca de tiempo. Al recuperarse la conexión, un sincronizador drena la cola en orden, aplicando reintentos con espera progresiva cuando ocurren errores transitorios (5xx o timeout) y evitando reintentos infinitos en errores de cliente (400 o 422).\n\nEl pilar invisible de este mecanismo es la idempotencia: si un paquete HTTP llega al servidor, este crea el reporte, pero la respuesta se pierde en el camino y el móvil reintenta la petición, el backend reconoce el mismo `clientRequestId` y devuelve el recurso ya creado sin duplicarlo. Combinar escritura optimista local, cola persistente e idempotencia en el servidor convierte una app frágil en una herramienta confiable para trabajo real en campo.',
        keyPoints: [
          'Separa el estado de UI del estado remoto: lee siempre del almacén local y sincroniza en segundo plano.',
          'Incluye un clientRequestId único por mutación en la cabecera Idempotency-Key o en el payload para prevenir registros duplicados.',
          'Distingue conflictos recuperables (reintentar en 503/timeout) de errores permanentes (400/409) que requieren intervención del usuario.',
          'Informa visualmente el estado de sincronización (sincronizado, pendiente, error) sin bloquear el flujo de trabajo principal.',
        ],
        codeExample: {
          title: 'Cola offline-first con envío idempotente en TypeScript',
          language: 'typescript',
          code: `interface PendingReport {
  clientRequestId: string;
  title: string;
  siteId: string;
  createdAt: string;
}

const OUTBOX_KEY = 'fieldops:outbox:v1';

export function enqueueReport(title: string, siteId: string): PendingReport {
  const report: PendingReport = {
    clientRequestId: crypto.randomUUID(),
    title: title.trim(),
    siteId,
    createdAt: new Date().toISOString(),
  };
  const current = readOutbox();
  localStorage.setItem(OUTBOX_KEY, JSON.stringify([...current, report]));
  return report;
}

function readOutbox(): PendingReport[] {
  try {
    const raw = localStorage.getItem(OUTBOX_KEY);
    return raw ? (JSON.parse(raw) as PendingReport[]) : [];
  } catch {
    return [];
  }
}

export async function flushOutbox(endpoint: string): Promise<{ sent: number; failed: number }> {
  const pending = readOutbox();
  const remaining: PendingReport[] = [];
  let sent = 0;

  for (const item of pending) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': item.clientRequestId,
        },
        body: JSON.stringify(item),
      });

      if (res.ok || res.status === 409) {
        sent += 1; // 409 indica que ya fue procesado anteriormente
      } else if (res.status >= 500 || res.status === 429) {
        remaining.push(item); // Transitorio: reintentar luego
      }
    } catch {
      remaining.push(item); // Sin red: conservar en cola
    }
  }

  localStorage.setItem(OUTBOX_KEY, JSON.stringify(remaining));
  return { sent, failed: remaining.length };
}`,
        },
      },
      {
        heading: 'Pedir permisos en el momento justo y cuidar la batería',
        body:
          'Los teléfonos cuidan mucho la batería y la privacidad. Cuando sales de una app y la mandas atrás (segundo plano), iOS y Android pueden pausarla o cerrarla en segundos para liberar memoria. Por eso nunca conviene confiar en datos guardados solo en la memoria temporal: cualquier borrador, pantalla actual o lista pendiente debe guardarse en el dispositivo antes de pasar a segundo plano.\n\nLos permisos sensibles —cámara, ubicación precisa, contactos, Bluetooth o notificaciones— siguen el principio de solicitud progresiva (just-in-time). Pedir cuatro permisos en la pantalla de arranque provoca tasas masivas de rechazo porque el usuario aún no percibe el beneficio. Lo correcto es mostrar una pantalla educativa breve justo cuando la persona pulsa "Escanear código" o "Activar alertas", y ofrecer degradación elegante hacia entrada manual si decide denegar el acceso.\n\nPor su parte, las notificaciones push funcionan mediante servicios de entrega del sistema (APNs en Apple y FCM en Google) que enrutan mensajes cifrados sin mantener una conexión TCP abierta desde tu app. Para respetar la atención del usuario y la batería, agrupa alertas informativas, permite granularidad de canales (Android Notification Channels) y reserva las push de alta prioridad para eventos verdaderamente accionables.',
        keyPoints: [
          'Persiste borradores y colas ante transiciones de AppState hacia background o inactive.',
          'Solicita permisos justo cuando el usuario activa la función que los necesita, nunca en bloque al abrir la app.',
          'Contempla el estado "permiso denegado permanentemente" ofreciendo un botón que abra los ajustes del sistema.',
          'En PWA, complementa la experiencia con un Service Worker que cachee el shell estático y evite pantallas en blanco offline.',
        ],
        codeExample: {
          title: 'Manejo seguro de safe areas y ciclo de vida en React Native',
          language: 'tsx',
          code: `import { useEffect, useState } from 'react';
import { AppState, type AppStateStatus, Pressable, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { flushOutbox } from './outbox';

export function SyncBanner({ apiUrl }: { apiUrl: string }) {
  const [status, setStatus] = useState<'idle' | 'syncing' | 'done'>('idle');

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (next: AppStateStatus) => {
      if (next === 'active') {
        setStatus('syncing');
        void flushOutbox(apiUrl).finally(() => setStatus('done'));
      }
    });
    return () => subscription.remove();
  }, [apiUrl]);

  return (
    <SafeAreaView edges={['bottom']} style={styles.container}>
      <Pressable
        accessibilityRole="button"
        onPress={() => {
          setStatus('syncing');
          void flushOutbox(apiUrl).finally(() => setStatus('done'));
        }}
        style={styles.button}
      >
        <Text style={styles.label}>
          {status === 'syncing' ? 'Sincronizando reportes…' : 'Sincronizar ahora'}
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingBottom: 8 },
  button: { minHeight: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#10b981' },
  label: { color: '#09090b', fontWeight: '600', fontSize: 15 },
});`,
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Pedir permisos de cámara, ubicación y notificaciones apenas se abre la app por primera vez.',
        fix: 'Aplica permisos just-in-time: explica brevemente por qué los necesitas justo al usar la función y ofrece alternativa manual si el usuario los rechaza.',
      },
      {
        mistake: 'Asumir que POST solo se ejecuta una vez y reintentar la cola offline sin clave de idempotencia.',
        fix: 'Genera un clientRequestId (UUID) por acción, envíalo en Idempotency-Key y haz que el backend almacene y deduplice por esa clave.',
      },
      {
        mistake: 'Diseñar únicamente en un emulador moderno ignorando safe areas, teclado virtual y tamaños táctiles.',
        fix: 'Usa SafeAreaView / env(safe-area-inset-*), KeyboardAvoidingView y garantiza targets mínimos de 44×44 pt / 48×48 dp probando en pantallas pequeñas.',
      },
    ],
    keyTerms: [
      {
        term: 'Offline-First',
        definition: 'Enfoque arquitectónico donde la app lee y escribe primero en una base de datos local y sincroniza cambios con el servidor de forma asíncrona cuando hay red.',
      },
      {
        term: 'Idempotency Key',
        definition: 'Identificador único generado por el cliente que permite al servidor procesar una solicitud repetida varias veces sin crear efectos ni registros duplicados.',
      },
      {
        term: 'Safe Area',
        definition: 'Región visible de la pantalla libre de obstrucciones físicas o del sistema operativo como notches, esquinas redondeadas, isla dinámica o barra de gestos.',
      },
      {
        term: 'Progressive Web App (PWA)',
        definition: 'Aplicación web enriquecida con Web App Manifest y Service Worker que puede instalarse en el dispositivo, cargar rápido y operar parcialmente sin conexión.',
      },
    ],
    selfCheck: [
      {
        question: '¿Por qué en una cola de sincronización offline se recomienda enviar un Idempotency-Key en cada petición POST?',
        answer: 'Porque ante cortes de red el servidor puede haber guardado el registro aunque la respuesta HTTP nunca llegue al dispositivo. Con Idempotency-Key, el reintento se reconoce como duplicado y devuelve el resultado previo sin crear un segundo registro.',
      },
      {
        question: '¿Qué diferencia práctica existe entre React Native y una PWA cuando necesitas Bluetooth LE o tareas continuas en segundo plano?',
        answer: 'React Native expone módulos nativos completos para Bluetooth LE, biometría y tareas de fondo en iOS y Android, mientras que una PWA depende de Web APIs con soporte desigual y fuertes restricciones en segundo plano en Safari/iOS.',
      },
      {
        question: '¿Cuándo conviene usar un Bottom Tab Bar frente a un menú lateral (Drawer)?',
        answer: 'El Bottom Tab Bar conviene para los 3 a 5 destinos primarios de uso frecuente porque permanece visible y dentro del alcance del pulgar. El Drawer se reserva para navegación secundaria, configuraciones o cuando existen demasiadas secciones poco frecuentes.',
      },
    ],
    resources: [
      {
        title: 'React Native Official Documentation',
        url: 'https://reactnative.dev/docs/getting-started',
        type: 'docs',
      },
      {
        title: 'web.dev — Learn PWA',
        url: 'https://web.dev/learn/pwa',
        type: 'guide',
      },
      {
        title: 'Apple Human Interface Guidelines',
        url: 'https://developer.apple.com/design/human-interface-guidelines/',
        type: 'spec',
      },
    ],
  },

  'p5-iot-interoperability': {
    topicId: 'p5-iot-interoperability',
    readingMinutes: 20,
    simpleExplanation:
      'La interoperabilidad en Internet de las Cosas (IoT) es lograr que sensores, equipos y aplicaciones de distintas marcas se entiendan sin importar que hablen formatos diferentes. Gracias a esto puedes juntar todos los datos en un solo panel claro y confiable.',
    realLifeAnalogy:
      'Piensa en un aeropuerto internacional con pilotos de diez países: para evitar confusiones, todos se comunican por un canal ligero tipo walkie-talkie usando el mismo idioma y unidades acordadas. Así la torre de control entiende cada aviso sin traducir a mano.',
    sections: [
      {
        heading: 'Cómo hablan los sensores por internet sin gastar batería',
        body:
          'Conectar un sensor pequeño a la nube no es igual que abrir una página web desde una computadora. Los sensores suelen tener poca memoria, baterías chicas y señales inalámbricas débiles. HTTP/REST funciona muy bien para pedir datos de vez en cuando o conectar servidores, pero sus mensajes llevan mucho texto extra si tienes que mandar cientos de lecturas chiquitas por minuto.\n\nMQTT (Message Queuing Telemetry Transport) resuelve este escenario con un patrón publicación/suscripción sobre TCP, una cabecera binaria mínima de apenas 2 bytes y un broker central que desacopla emisores de consumidores. Por su parte, CoAP (Constrained Application Protocol) lleva la semántica REST (GET, POST, PUT, DELETE) sobre UDP para dispositivos extremadamente restringidos donde ni siquiera conviene sostener una conexión TCP persistente.\n\nCuando el destino es una interfaz web en el navegador que necesita recibir actualizaciones en milisegundos sin consultar periódicamente la API, WebSockets mantiene un canal dúplex persistente sobre HTTP/TLS. En arquitecturas reales rara vez se elige un único protocolo: lo habitual es que los nodos publiquen por MQTT hacia un broker, un servicio de ingesta normalice y almacene los datos, y el backend retransmita eventos relevantes al dashboard vía WebSockets o MQTT over WebSockets.',
        keyPoints: [
          'MQTT: ligero, pub/sub sobre TCP, ideal para flotas de sensores y redes inestables con reconexión persistente.',
          'CoAP: estilo REST sobre UDP, orientado a nodos de ultra bajo consumo con baterías de larga duración.',
          'WebSockets: canal bidireccional de baja latencia nativo en navegadores para tableros en tiempo real.',
          'HTTP/REST: estándar universal para aprovisionamiento, consultas históricas y APIs de integración empresarial.',
        ],
      },
      {
        heading: 'Organizar canales de mensajes y saber si un sensor se apagó',
        body:
          'En MQTT, los "tópicos" funcionan como carpetas o canales con nombre donde cada sensor publica sus avisos. Usar nombres ordenados —por ejemplo `campus/{edificio}/{sala}/{tipoDispositivo}/{deviceId}/{canal}`— deja que cualquier sistema se suscriba justo a lo que le interesa con comodines de un nivel (`+`) o de varios (`#`) sin recibir ruido extra. También ayuda separar lecturas (`.../telemetry`), estado (`.../status`) y órdenes (`.../cmd`) para dar permisos distintos a cada uno.\n\nLos niveles de QoS (Quality of Service) equilibran fiabilidad frente a consumo de red y latencia: QoS 0 ("at most once") envía el paquete una sola vez sin confirmación, ideal para lecturas ambientales cada pocos segundos donde perder una muestra no afecta; QoS 1 ("at least once") garantiza la entrega mediante PUBACK, aunque puede duplicar mensajes si el acuse se pierde; QoS 2 ("exactly once") ejecuta un handshake de cuatro pasos y elimina duplicados, pero duplica el tráfico y suele reservarse para operaciones críticas de control o facturación.\n\nDos mecanismos nativos elevan enormemente la interoperabilidad operacional: los mensajes retenidos (`retain: true`), con los cuales el broker guarda la última publicación de un tópico (como el último estado "online" o la última consigna del termostato) para entregarla al instante a nuevos suscriptores; y Last Will and Testament (LWT), un mensaje preconfigurado que el broker publica automáticamente si un nodo se desconecta sin enviar un DISCONNECT limpio.',
        keyPoints: [
          'Evita iniciar tópicos con barra inicial (`/`) y usa minúsculas consistentes con identificadores semánticos estables.',
          'Aplica QoS 0 a telemetría periódica tolerante a pérdidas y QoS 1 con consumidores idempotentes a alertas o comandos.',
          'Configura LWT en `.../status` con `retain: true` para que cualquier panel detecte al instante nodos desconectados abruptamente.',
          'Usa comodines (`+` y `#`) en consumidores y métricas, nunca en permisos de publicación sin ACL estricta por dispositivo.',
        ],
        codeExample: {
          title: 'Cliente MQTT interoperable con LWT, QoS diferenciado y suscripción a comandos',
          language: 'typescript',
          code: `import mqtt from 'mqtt';

const deviceId = 'sensor-lab-301';
const baseTopic = \`udg/cucei/lab301/env/\${deviceId}\`;

const client = mqtt.connect('mqtts://broker.ejemplo.edu:8883', {
  clientId: deviceId,
  username: process.env.MQTT_USER,
  password: process.env.MQTT_PASSWORD,
  clean: false,
  keepalive: 30,
  will: {
    topic: \`\${baseTopic}/status\`,
    payload: Buffer.from(JSON.stringify({ status: 'offline', reason: 'unexpected_disconnect' })),
    qos: 1,
    retain: true,
  },
});

client.on('connect', () => {
  client.publish(
    \`\${baseTopic}/status\`,
    JSON.stringify({ status: 'online', ts: new Date().toISOString() }),
    { qos: 1, retain: true },
  );

  // Suscripción a comandos dedicados con QoS 1
  client.subscribe(\`\${baseTopic}/cmd\`, { qos: 1 });
});

export function publishTelemetry(tempC: number, humidityPct: number) {
  const payload = JSON.stringify({
    schemaVersion: '1.0',
    deviceId,
    ts: new Date().toISOString(),
    metrics: {
      temperature: { value: tempC, unit: 'Cel' },
      humidity: { value: humidityPct, unit: '%RH' },
    },
  });

  // QoS 0 para lecturas frecuentes
  client.publish(\`\${baseTopic}/telemetry\`, payload, { qos: 0, retain: false });
}`,
        },
      },
      {
        heading: 'Traducir datos de distintas marcas a un mismo idioma',
        body:
          'Uno de los problemas más comunes en IoT es mezclar sensores de distintos fabricantes: uno manda `{"t": 24.5, "h": 58}` con la hora en números Unix, otro envía grados Fahrenheit como texto y un tercero manda datos compactos en binario (CBOR o LoRaWAN). Si tus pantallas y reportes intentaran leer cada formato distinto directo, cada sensor nuevo te obligaría a rehacer medio programa.\n\nLa solución arquitectónica es un patrón Adapter / Canonical Data Model en la capa de ingesta. Cada conector específico de fabricante valida la entrada, convierte unidades al Sistema Internacional (por ejemplo Fahrenheit a Celsius), unifica marcas de tiempo a ISO 8601 en UTC, añade metadatos de procedencia (`schemaVersion`, `deviceId`, `manufacturer`) y rechaza lecturas corruptas o físicamente imposibles enviándolas a una cola de errores (dead-letter queue) para auditoría.\n\nPara volúmenes masivos o redes de ancho de banda restringido, la serialización binaria con CBOR o Protocol Buffers reduce el tamaño de cada mensaje entre 40% y 70% frente a JSON textual, manteniendo compatibilidad estricta con contratos versionados. Definir un JSON Schema claro en la frontera canónica garantiza que tanto APIs REST como pipelines analíticos confíen en la estructura del dato antes de almacenarlo.',
        keyPoints: [
          'Define un esquema canónico versionado (`schemaVersion`) con unidades explícitas e ISO 8601 UTC.',
          'Aísla la lógica de cada fabricante en adaptadores pequeños que traducen hacia el modelo común.',
          'Envía mensajes malformados o fuera de rango físico a un log/dead-letter queue en lugar de descartarlos silenciosamente.',
          'Evalúa CBOR o Protobuf cuando el ancho de banda celular/LoRa o la batería impongan presupuestos estrictos de bytes.',
        ],
        codeExample: {
          title: 'Adaptador de normalización de sensores heterogéneos a contrato canónico',
          language: 'typescript',
          code: `export interface CanonicalReading {
  schemaVersion: '1.0';
  deviceId: string;
  vendor: string;
  ts: string; // ISO-8601 UTC
  temperatureC: number;
  humidityPct: number;
}

type RawVendorA = { id: string; temp_f: number; hum: number; epoch_sec: number };
type RawVendorB = { dev: string; t: number; h: number; time: string };

export function normalizeVendorA(raw: RawVendorA): CanonicalReading {
  const temperatureC = Number((((raw.temp_f - 32) * 5) / 9).toFixed(2));
  if (temperatureC < -40 || temperatureC > 85) {
    throw new RangeError(\`Temperatura fuera de rango físico: \${temperatureC}\`);
  }
  return {
    schemaVersion: '1.0',
    deviceId: raw.id,
    vendor: 'vendor-a',
    ts: new Date(raw.epoch_sec * 1000).toISOString(),
    temperatureC,
    humidityPct: raw.hum,
  };
}

export function normalizeVendorB(raw: RawVendorB): CanonicalReading {
  const parsed = new Date(raw.time);
  if (Number.isNaN(parsed.getTime())) {
    throw new TypeError(\`Timestamp inválido: \${raw.time}\`);
  }
  return {
    schemaVersion: '1.0',
    deviceId: raw.dev,
    vendor: 'vendor-b',
    ts: parsed.toISOString(),
    temperatureC: Number(raw.t.toFixed(2)),
    humidityPct: raw.h,
  };
}`,
        },
      },
      {
        heading: 'Conectar el canal de sensores con tus aplicaciones web',
        body:
          'Por seguridad y orden, una app web o móvil casi nunca debe conectarse directo al servidor de mensajes (broker MQTT) con permisos amplios. En su lugar, se coloca un servicio intermedio que recibe los mensajes, los limpia y revisa, los guarda en una base de datos de series temporales (o MongoDB/PostgreSQL) y luego ofrece tanto consultas del historial (REST) como datos en vivo (WebSocket) filtrados por usuario.\n\nAl usar QoS 1 en el broker, el puente debe asumir entregas duplicadas ("at least once"). Una clave natural compuesta por `(deviceId, ts)` con índice único o operación `upsert` en base de datos evita gráficos con picos falsos o alertas enviadas dos veces. Asimismo, cuando el servicio encola comandos hacia los dispositivos, conviene incluir un `correlationId` y un tiempo de expiración (`expiresAt`) para que un nodo reconectado dos horas después no ejecute una orden obsoleta.',
        keyPoints: [
          'Usa el par `(deviceId, ts)` como clave de deduplicación para tolerar reenvíos de QoS 1.',
          'Expón datos históricos mediante REST con filtros temporales y streaming vivo mediante WebSocket o SSE con autenticación.',
          'Adjunta `correlationId` y `expiresAt` en cada comando enviado desde el backend hacia actuadores.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Usar QoS 2 para toda la telemetría ambiental asumiendo que "más alto es mejor".',
        fix: 'Reserva QoS 2 para casos excepcionales. Usa QoS 0 para lecturas frecuentes y QoS 1 con deduplicación idempotente `(deviceId, ts)` para alertas y comandos.',
      },
      {
        mistake: 'Acoplar el dashboard y la base de datos a los nombres de campo propietarios de un solo fabricante.',
        fix: 'Implementa una capa adaptadora en la ingesta que convierta todo payload a un modelo canónico versionado en unidades SI y UTC.',
      },
      {
        mistake: 'Marcar como "offline" a un nodo solo cuando falla el render o sin configurar LWT ni heartbeat.',
        fix: 'Configura Last Will and Testament (LWT) con `retain: true` en el tópico de estado y complementa con verificación de antigüedad del último heartbeat.',
      },
    ],
    keyTerms: [
      {
        term: 'MQTT Broker',
        definition: 'Servidor intermediario que recibe publicaciones de dispositivos IoT, aplica reglas ACL/enrutamiento y las distribuye a los clientes suscritos según el tópico.',
      },
      {
        term: 'Quality of Service (QoS)',
        definition: 'Garantía de entrega en MQTT: QoS 0 (máximo una vez), QoS 1 (al menos una vez) y QoS 2 (exactamente una vez mediante confirmación doble).',
      },
      {
        term: 'Last Will and Testament (LWT)',
        definition: 'Mensaje registrado por un cliente MQTT al conectarse que el broker publica automáticamente si la conexión se pierde de forma abrupta.',
      },
      {
        term: 'Canonical Data Model',
        definition: 'Esquema de datos estándar y unificado al que se traducen payloads heterogéneos de distintos fabricantes para desacoplar el resto del sistema.',
      },
    ],
    selfCheck: [
      {
        question: '¿Qué diferencia hay entre el comodín `+` y el comodín `#` en suscripciones MQTT?',
        answer: '`+` coincide con exactamente un nivel de la jerarquía (ej. `udg/+/lab301/telemetry`), mientras que `#` coincide con cero o múltiples niveles y solo puede aparecer al final del filtro (ej. `udg/cucei/#`).',
      },
      {
        question: '¿Por qué un servicio de ingesta suscrito con QoS 1 debe ser idempotente?',
        answer: 'Porque QoS 1 garantiza "al menos una entrega": si el paquete PUBACK se pierde en tránsito, el broker reenviará el mensaje. Sin deduplicación por `(deviceId, ts)` o ID de mensaje, se duplicarán registros y alertas.',
      },
      {
        question: '¿Qué ventaja aporta normalizar unidades y zonas horarias a UTC en el gateway en lugar del frontend?',
        answer: 'Garantiza consistencia en consultas agregadas, alertas por umbral, comparaciones entre sensores de distintos fabricantes y analítica histórica, eliminando lógica repetida y errores por horario de verano en cada cliente.',
      },
    ],
    resources: [
      {
        title: 'MQTT Version 5.0 OASIS Standard',
        url: 'https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html',
        type: 'spec',
      },
      {
        title: 'Eclipse Mosquitto Documentation',
        url: 'https://mosquitto.org/documentation/',
        type: 'docs',
      },
      {
        title: 'MDN — The WebSocket API',
        url: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API',
        type: 'docs',
      },
    ],
  },

  'p5-iot-development': {
    topicId: 'p5-iot-development',
    readingMinutes: 22,
    simpleExplanation:
      'Desarrollar un sistema IoT significa programar dispositivos físicos (o simularlos en tu computadora) para medir datos del mundo real, enviarlos con seguridad y reaccionar si falla la conexión. Sirve para monitorear salones, cultivos, almacenes o casas de forma automática.',
    realLifeAnalogy:
      'Un nodo IoT es como un vigilante con termómetro en un invernadero: anota la temperatura cada cierto tiempo, guarda sus apuntes en una libreta si se corta el radio, te avisa usando su propia credencial y solo toca la alarma si el calor dura varios minutos.',
    sections: [
      {
        heading: 'Qué hace un dispositivo conectado desde que se enciende',
        body:
          'Armar una solución IoT completa va más allá de conectar cables y leer un sensor en una mesa de pruebas. Un dispositivo conectado moderno (como un ESP32 con Wi-Fi/BLE o una Raspberry Pi) repite un ciclo ordenado: enciende de forma segura, sincroniza su reloj por internet (NTP), lee sus sensores, filtra un poco el ruido, empaqueta la lectura junto con datos de su propia salud y escucha órdenes para encender cosas como relés, válvulas o luces.\n\nProcesar ligeramente los datos en el borde (edge filtering) ahorra energía y tráfico. Por ejemplo, en lugar de transmitir cada milisegundo una lectura ruidosa de temperatura, el microcontrolador puede promediar muestras durante 10 segundos y publicar inmediatamente solo si detecta un cambio superior a un delta configurado o si vence el intervalo de heartbeat.\n\nCuando no se dispone de hardware físico durante el desarrollo o pruebas de carga, simular nodos realistas en Node.js/TypeScript resulta indispensable. Un buen simulador reproduce comportamiento de sensores, deriva térmica, lecturas anómalas ocasionales y cortes aleatorios de red, permitiendo validar el backend, la base de datos de series temporales y el tablero web antes de desplegar un solo circuito en campo.',
        keyPoints: [
          'Sincroniza el reloj del dispositivo con NTP al arrancar para emitir marcas de tiempo UTC confiables.',
          'Incluye métricas de salud del propio nodo (RSSI de señal Wi-Fi, batería, versión de firmware, uptime) junto con los sensores.',
          'Aplica promedios o filtros por banda muerta (deadband) en el borde para evitar saturar la red con ruido irrelevante.',
          'Usa simuladores con fallos inyectados para probar escalabilidad y alertas antes de depender del hardware físico.',
        ],
        codeExample: {
          title: 'Payload JSON Schema para validar telemetría de nodo ESP32',
          language: 'json',
          code: `{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "ESP32Telemetry",
  "type": "object",
  "required": ["deviceId", "firmwareVersion", "ts", "temperatureC", "humidityPct"],
  "additionalProperties": false,
  "properties": {
    "deviceId": { "type": "string", "pattern": "^[a-z0-9-]{6,40}$" },
    "firmwareVersion": { "type": "string", "pattern": "^\\d+\\.\\d+\\.\\d+$" },
    "ts": { "type": "string", "format": "date-time" },
    "temperatureC": { "type": "number", "minimum": -40, "maximum": 85 },
    "humidityPct": { "type": "number", "minimum": 0, "maximum": 100 },
    "rssiDbm": { "type": "integer", "minimum": -120, "maximum": 0 },
    "batteryV": { "type": "number", "minimum": 0, "maximum": 5 }
  }
}`,
        },
      },
      {
        heading: 'Cómo reconectarse con calma y no perder lecturas sin internet',
        body:
          'Uno de los errores más comunes en flotas de sensores es hacer que todos vuelvan a tocar la puerta al mismo tiempo tras un apagón (el problema de la "manada en estampida"). Imagina 2,000 sensores reconectándose cada 5 segundos exactos mientras tu servidor se reinicia: la misma avalancha lo volvería a tumbar. Para evitarlo se usa espera progresiva (*backoff exponencial*) con un toque aleatorio (*jitter*).\n\nCon backoff exponencial, el tiempo de espera tras cada fallo se duplica (`base * 2^attempt`) hasta un techo máximo (`maxDelayMs`, por ejemplo 60 segundos). El jitter añade una variación aleatoria a ese intervalo para dispersar los intentos de reconexión de cientos de dispositivos en una ventana amplia de tiempo, suavizando drásticamente la carga sobre el broker o la API.\n\nMientras la red permanece caída, un buffer circular (ring buffer) en memoria o almacenamiento flash almacena las lecturas más recientes respetando un límite estricto de espacio. Cuando el almacenamiento se llena, los registros más antiguos (o menos críticos) se sobrescriben de forma controlada para impedir bloqueos por falta de memoria. Al restablecerse la conexión, el dispositivo envía el backlog en lotes pequeños indicando sus timestamps originales de captura.',
        keyPoints: [
          'Combina crecimiento exponencial (`2^attempt`) con un tope máximo (`maxDelay`) para no esperar horas ni martillar al servidor.',
          'Añade jitter aleatorio (`0.5–1.0x` o `full jitter`) para desincronizar reconexiones masivas tras caídas del broker.',
          'Implementa un ring buffer acotado en RAM/Flash para evitar que una caída prolongada de red agote la memoria del microcontrolador.',
        ],
        codeExample: {
          title: 'Simulador de nodo IoT con backoff exponencial, jitter y ring buffer',
          language: 'typescript',
          code: `interface Sample {
  deviceId: string;
  ts: string;
  temperatureC: number;
}

export function computeReconnectDelay(attempt: number, baseMs = 500, maxMs = 30_000): number {
  const exponential = Math.min(maxMs, baseMs * 2 ** attempt);
  const jitter = Math.random() * exponential * 0.5;
  return Math.round(exponential * 0.5 + jitter);
}

export class RingBuffer<T> {
  private items: T[] = [];
  constructor(private readonly capacity: number) {}

  push(item: T): void {
    if (this.items.length >= this.capacity) {
      this.items.shift(); // Descarta la muestra más antigua
    }
    this.items.push(item);
  }

  drain(batchSize: number): T[] {
    return this.items.splice(0, batchSize);
  }

  get size(): number {
    return this.items.length;
  }
}

export async function runTelemetryLoop(
  deviceId: string,
  sendBatch: (batch: Sample[]) => Promise<void>,
) {
  const buffer = new RingBuffer<Sample>(120);
  let attempt = 0;

  const sample: Sample = {
    deviceId,
    ts: new Date().toISOString(),
    temperatureC: Number((22 + Math.random() * 6).toFixed(2)),
  };
  buffer.push(sample);

  try {
    const batch = buffer.drain(10);
    await sendBatch(batch);
    attempt = 0;
  } catch {
    const waitMs = computeReconnectDelay(attempt);
    attempt = Math.min(attempt + 1, 10);
    console.warn(\`[\${deviceId}] Envío fallido; reintentando en \${waitMs}ms (buffer=\${buffer.size})\`);
  }
}`,
        },
      },
      {
        heading: 'Proteger cada sensor y actualizarlo a distancia sin riesgos',
        body:
          'Un sensor instalado en una bodega, oficina o campo abierto puede quedar al alcance de cualquiera. Por eso el error más grave es ponerle la misma contraseña de fábrica a toda la flota: si alguien abre un solo aparato y la saca, puede comprometer todo el sistema y cambiarla dejaría desconectados a los demás equipos legítimos.\n\nEn producción cada nodo posee identidad criptográfica única: idealmente certificados cliente X.509 (mTLS) almacenados en un elemento seguro o, como mínimo, credenciales individuales por dispositivo generadas durante el aprovisionamiento y asociadas a políticas ACL que solo le permiten publicar en su propio tópico (`devices/{su-deviceId}/#`). Todo transporte debe viajar sobre TLS 1.2/1.3 validando el certificado del servidor —nunca desactivando la verificación SSL para "hacer que compile rápido".\n\nPor último, las actualizaciones remotas de firmware (OTA, Over-The-Air) son indispensables para parchear vulnerabilidades sin enviar técnicos con cable USB. Una OTA segura exige firma criptográfica verificada por el dispositivo antes de aplicar el binario y un esquema de partición dual (A/B rollback) que permita revertir automáticamente a la versión anterior si el nuevo firmware no logra arrancar o reconectarse tras un tiempo límite.',
        keyPoints: [
          'Asigna credenciales o certificados X.509 únicos por dispositivo y aplica ACL por `deviceId` en el broker.',
          'Mantén siempre activa la validación de certificados TLS (CA raíz confiable) y programa mecanismos de rotación.',
          'Firma criptográficamente los paquetes OTA y utiliza particiones duales A/B para rollback automático si falla el arranque.',
          'Deshabilita interfaces de depuración (UART/JTAG o servidores HTTP de configuración abiertos) en firmwares de producción.',
        ],
      },
      {
        heading: 'Guardar historiales por fecha y evitar alertas falsas',
        body:
          'Las lecturas de sensores llegan sin parar y casi siempre se revisan por fecha ("la última hora" o "el promedio de la semana"). Para pocos sensores basta una base de datos común, pero cuando crecen mucho convienen herramientas pensadas para historiales por tiempo (TimescaleDB, InfluxDB o colecciones time-series en MongoDB) que comprimen datos repetitivos y calculan promedios por bloque de minutos u horas muy rápido.\n\nEn la capa de alertas, comparar una lectura cruda contra un umbral fijo (`if temp > 30`) provoca tormentas de notificaciones ("flapping") cuando la variable oscila entre 29.9 °C y 30.1 °C. Para prevenir alertas ruidosas se combinan dos reglas simples: histéresis (activar alerta sobre 30 °C y solo desactivarla al bajar de 28 °C) y duración mínima de persistencia (confirmar que la condición se mantiene durante al menos 3 lecturas consecutivas o 2 minutos).',
        keyPoints: [
          'Combina histéresis y ventana de confirmación para eliminar alertas repetitivas por fluctuaciones mínimas.',
          'Distingue alertas de umbral físico (alta temperatura) de alertas operativas (nodo silencioso / sin heartbeat).',
          'Define políticas de retención y downsampling: guarda lecturas crudas 7–30 días y promedios horarios por meses.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Reutilizar una misma contraseña MQTT o API key embebida en el firmware de todos los dispositivos.',
        fix: 'Provisiona credenciales o certificados X.509 únicos por nodo para poder revocar un equipo comprometido sin afectar al resto de la flota.',
      },
      {
        mistake: 'Reintentar la conexión inmediatamente en un bucle `while` o intervalo fijo tras una caída.',
        fix: 'Implementa backoff exponencial con techo máximo y jitter aleatorio para evitar saturar el broker (thundering herd).',
      },
      {
        mistake: 'Desactivar la validación TLS (`setInsecure()` o `rejectUnauthorized: false`) en producción.',
        fix: 'Carga el certificado de la autoridad certificadora (CA) correcta en el dispositivo y verifica tanto la cadena como la fecha del certificado.',
      },
    ],
    keyTerms: [
      {
        term: 'Backoff Exponencial con Jitter',
        definition: 'Estrategia de reintento que duplica la espera tras cada fallo y suma una variación aleatoria para evitar reconexiones sincronizadas masivas.',
      },
      {
        term: 'OTA (Over-The-Air Update)',
        definition: 'Mecanismo de actualización remota y firmada del firmware de dispositivos desplegados, normalmente respaldado por particiones A/B con rollback.',
      },
      {
        term: 'Histéresis',
        definition: 'Separación entre el umbral de activación y el de desactivación de una alerta para impedir que oscile continuamente ante ruido cercano al límite.',
      },
      {
        term: 'Ring Buffer',
        definition: 'Estructura de memoria de tamaño fijo que almacena las lecturas más recientes y sobrescribe las más antiguas cuando alcanza su capacidad máxima.',
      },
    ],
    selfCheck: [
      {
        question: '¿Qué problema resuelve el jitter dentro de un algoritmo de backoff exponencial?',
        answer: 'Evita que cientos o miles de nodos desconectados al mismo tiempo reintenten conectarse en los mismos instantes exactos, distribuyendo la carga para no colapsar nuevamente el servidor.',
      },
      {
        question: '¿Por qué un sistema OTA confiable requiere firma digital y particiones duales A/B?',
        answer: 'La firma digital impide instalar firmware alterado o malicioso, mientras que las particiones A/B permiten arrancar la versión anterior si la nueva falla durante el inicio o no logra conectarse.',
      },
      {
        question: '¿Cómo diseñarías una alerta de temperatura crítica para evitar flapping cuando ronda los 30 °C?',
        answer: 'Activaría la alerta solo si la temperatura supera 30 °C durante un tiempo o número consecutivo de lecturas (ej. 3 muestras), y la resolvería únicamente cuando descienda por debajo de un umbral inferior de histéresis (ej. 28 °C).',
      },
    ],
    resources: [
      {
        title: 'Espressif ESP-IDF Programming Guide',
        url: 'https://docs.espressif.com/projects/esp-idf/en/stable/esp32/get-started/index.html',
        type: 'docs',
      },
      {
        title: 'JSON Schema Official Specification',
        url: 'https://json-schema.org/understanding-json-schema',
        type: 'spec',
      },
      {
        title: 'OWASP Internet of Things (IoT) Top 10',
        url: 'https://owasp.org/www-project-internet-of-things/',
        type: 'guide',
      },
    ],
  },

  'p6-cybersecurity': {
    topicId: 'p6-cybersecurity',
    readingMinutes: 22,
    simpleExplanation:
      'La ciberseguridad protege tus aplicaciones, tus servidores y los datos personales de tus usuarios frente a robos, trampas o accesos sin permiso. No es algo que se agrega al final: son hábitos cotidianos para construir software confiable desde el primer día.',
    realLifeAnalogy:
      'Piénsalo como la seguridad de tu casa: necesitas cerraduras buenas en la puerta (contraseñas protegidas), pedir identificación antes de dejar pasar a alguien (autenticación), no dejar a un invitado entrar a tu recámara (permisos) y no pegar las llaves bajo el tapete (secretos fuera del código).',
    sections: [
      {
        heading: 'Los tres pilares de seguridad y las fallas web más comunes',
        body:
          'Toda la seguridad digital se apoya en tres ideas fáciles de recordar (la tríada CIA): que solo vea los datos quien debe verlos (*Confidencialidad*), que nadie los altere sin permiso (*Integridad*) y que el sistema siga funcionando cuando se necesita (*Disponibilidad*). En páginas web y apps, la guía OWASP Top 10 resume las fallas que más se aprovechan en la vida real, encabezadas por permisos mal revisados e inyecciones de código.\n\nLa inyección SQL ocurre cuando se concatena entrada del usuario directamente dentro de una consulta, permitiendo que texto malicioso modifique la estructura lógica del comando. La defensa definitiva es siempre separar código de datos usando consultas parametrizadas (prepared statements) o un ORM configurado correctamente. De forma análoga, XSS (Cross-Site Scripting) surge cuando datos no confiables se interpretan como HTML o JavaScript ejecutable en el navegador mediante `innerHTML` o inyecciones en atributos.\n\nBroken Access Control es especialmente traicionero porque no requiere trucos sintácticos: un usuario autenticado simplemente cambia `/api/invoices/104` por `/api/invoices/105` y accede a datos de otro cliente si el servidor únicamente comprobó "está logueado" en lugar de verificar "es propietario o posee el rol adecuado". Validar autorización explícitamente en el backend en cada recurso y cada operación es innegociable.',
        keyPoints: [
          'Usa siempre consultas parametrizadas (`?` o `$1`) y validación de esquema; nunca interpolación de cadenas en SQL.',
          'Inserta texto dinámico en el DOM con `textContent` o escape automático de React; sanitiza con DOMPurify solo si el HTML enriquecido es indispensable.',
          'Comprueba autorización por propietario/rol (RBAC/ABAC) en el servidor en cada endpoint, nunca confíes en ocultar botones en el frontend.',
          'Aplica el principio de mínimo privilegio tanto en cuentas de usuario como en el usuario de base de datos que usa la API.',
        ],
        codeExample: {
          title: 'Mitigación real de SQLi, XSS y control de acceso (IDOR)',
          language: 'typescript',
          code: `// ✅ SQL parametrizado + verificación estricta de propiedad (anti-IDOR)
async function getInvoiceById(
  db: { query: (sql: string, params: unknown[]) => Promise<{ rows: unknown[] }> },
  invoiceId: string,
  authUser: { id: string; role: 'user' | 'admin' },
) {
  const isAdmin = authUser.role === 'admin';
  const result = await db.query(
    isAdmin
      ? 'SELECT id, total_cents, status FROM invoices WHERE id = $1'
      : 'SELECT id, total_cents, status FROM invoices WHERE id = $1 AND owner_id = $2',
    isAdmin ? [invoiceId] : [invoiceId, authUser.id],
  );
  return result.rows[0] ?? null;
}

// ✅ Inserción segura en DOM (inmune a XSS básico)
function renderComment(container: HTMLElement, author: string, message: string) {
  const wrapper = document.createElement('article');
  const title = document.createElement('h4');
  const body = document.createElement('p');

  title.textContent = author; // Escapado nativo como texto plano
  body.textContent = message;

  wrapper.append(title, body);
  container.appendChild(wrapper);
}`,
        },
      },
      {
        heading: 'Proteger contraseñas y sesiones de usuario correctamente',
        body:
          'Nunca debes guardar la contraseña real de alguien en la base de datos, ni disfrazarla con métodos demasiado rápidos como MD5 o SHA-256: si un archivo se filtra, las computadoras actuales adivinan millones de claves por segundo. Lo correcto es transformarlas con algoritmos hechos a propósito para ser lentos y añadir un código único extra (*salt*) por usuario, como Argon2id (el preferido por OWASP) o bcrypt.\n\nRespecto al manejo de sesión, existe un malentendido frecuente sobre los JWT: un token JSON Web Token está firmado (integridad), pero por defecto NO está cifrado (su payload en Base64URL puede leerlo cualquiera). Además, guardar tokens de acceso de larga duración en `localStorage` los expone a robo inmediato si ocurre un XSS en la aplicación o en una dependencia externa.\n\nPara aplicaciones web tradicionales y SPAs del mismo dominio, las sesiones opacas o JWT de vida corta transportados en cookies con atributos `HttpOnly`, `Secure` y `SameSite=Lax` (o `Strict`) ofrecen la postura más defensiva, ya que JavaScript no puede leer la cookie y el navegador la envía únicamente sobre HTTPS mitigando además CSRF. Cuando se emplean refresh tokens, deben rotarse en cada uso y poder revocarse en el servidor.',
        keyPoints: [
          'Emplea Argon2id o bcrypt para hashing de contraseñas; jamás hashes rápidos (MD5/SHA-1/SHA-256) ni texto plano.',
          'Recuerda que un JWT firmado (JWS) es legible por cualquiera en Base64: nunca incluyas secretos, contraseñas ni datos sensibles en el payload.',
          'Prefiere cookies `HttpOnly; Secure; SameSite=Lax` sobre `localStorage` para reducir el impacto de ataques XSS.',
          'Usa access tokens de vida corta (5–15 min) con rotación y revocación de refresh tokens cuando el flujo sea stateless.',
        ],
        codeExample: {
          title: 'Configuración segura de cookies de sesión y cabeceras HTTP en Express',
          language: 'typescript',
          code: `import type { Request, Response, NextFunction } from 'express';

export function securityHeaders(_req: Request, res: Response, next: NextFunction) {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; frame-ancestors 'none'; base-uri 'self'",
  );
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
}

export function setSessionCookie(res: Response, signedToken: string) {
  res.cookie('session', signedToken, {
    httpOnly: true,   // Inaccesible desde document.cookie (mitiga robo vía XSS)
    secure: true,     // Solo se envía por HTTPS
    sameSite: 'lax',  // Protección base frente a CSRF
    maxAge: 15 * 60 * 1000,
    path: '/',
  });
}`,
        },
      },
      {
        heading: 'Capas extra de protección en el navegador y la red',
        body:
          'En seguridad conviene no depender de un solo candado (*defensa en profundidad*): si una barrera falla, la siguiente frena el golpe. Por ejemplo, aunque alguien logre colar un script malicioso, una regla llamada Content-Security-Policy (CSP) le dice al navegador exactamente desde qué sitios se permite cargar archivos y bloquea el resto. Otras etiquetas sencillas completan el escudo: `Strict-Transport-Security` (HSTS) exige HTTPS siempre, `X-Content-Type-Options: nosniff` evita que el navegador adivine mal el tipo de archivo y `frame-ancestors \'none\'` impide meter tu web dentro de otra para engañar al usuario.\n\nCORS (Cross-Origin Resource Sharing) suele malinterpretarse como un firewall de servidor, cuando en realidad es un mecanismo de control del navegador que indica qué orígenes externos pueden leer las respuestas de una API. El error clásico es configurar `Access-Control-Allow-Origin: *` junto con credenciales, o reflejar ciegamente el header `Origin` entrante. Debes mantener una lista blanca explícita de orígenes permitidos en producción y jamás depender únicamente de CORS para proteger un endpoint (las peticiones con `curl` o Postman ignoran CORS por completo).',
        keyPoints: [
          'CSP actúa como segunda línea de defensa contra XSS restringiendo orígenes de scripts, estilos, imágenes y conexiones.',
          'Define `Referrer-Policy` y `X-Content-Type-Options: nosniff` para evitar fugas de URLs sensibles y ataques de MIME sniffing.',
          'CORS no sustituye la autenticación ni la autorización; usa lista blanca estricta de orígenes permitidos.',
        ],
      },
      {
        heading: 'Esconder tus llaves privadas y revisar librerías externas',
        body:
          'Hoy la mayoría de los descuidos no vienen de matemáticas complicadas, sino de contraseñas o llaves API subidas por error a Git, servidores mal configurados o librerías viejas con fallas conocidas. Ningún dato privado —clave de base de datos, firma de sesiones o tokens de nube— debe escribirse en el código ni en variables visibles del navegador (como `VITE_` o `NEXT_PUBLIC_`), porque todo lo que llega al navegador lo puede ver cualquiera.\n\nEn el ciclo diario de desarrollo conviene automatizar revisiones baratas y constantes: `npm audit` o Dependabot para alertas de CVEs en dependencias, escaneo de secretos pre-commit (como gitleaks) y principio de mínimo privilegio en tokens de CI/CD. Si una credencial llega por error a un repositorio público, borrarla en un commit posterior NO basta: debe rotarse inmediatamente porque permanece en el historial de Git y los bots automatizados la rastrean en segundos.',
        keyPoints: [
          'Cualquier variable con prefijo `VITE_` se incrusta en el JavaScript público del cliente; jamás guardes secretos privados allí.',
          'Si un secreto se sube a Git aunque sea por un minuto, considéralo comprometido y rótalo inmediatamente.',
          'Ejecuta `npm audit` y mantén lockfiles (`package-lock.json`) actualizados para reducir riesgos en la cadena de suministro.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Guardar tokens de sesión sensibles en localStorage y asumir que un JWT está cifrado.',
        fix: 'Usa cookies HttpOnly/Secure/SameSite para sesiones web y recuerda que JWS solo está firmado: el payload Base64 es legible por cualquiera.',
      },
      {
        mistake: 'Ocultar botones de administración en React sin verificar el rol ni el propietario del recurso en la API.',
        fix: 'Valida siempre autenticación y autorización (owner_id / role) en el backend en cada consulta y mutación.',
      },
      {
        mistake: 'Subir un archivo `.env` por accidente y luego solo eliminarlo en un nuevo commit.',
        fix: 'Rota inmediatamente todas las claves expuestas, añade `.env` a `.gitignore` y ofrece únicamente `.env.example` con valores ficticios.',
      },
    ],
    keyTerms: [
      {
        term: 'OWASP Top 10',
        definition: 'Consenso estándar de la industria que cataloga los diez riesgos de seguridad más críticos en aplicaciones web y guía su mitigación.',
      },
      {
        term: 'IDOR (Insecure Direct Object Reference)',
        definition: 'Falla de control de acceso que permite a un usuario manipular un identificador (ej. ID de factura) para leer o modificar datos ajenos.',
      },
      {
        term: 'Content-Security-Policy (CSP)',
        definition: 'Cabecera HTTP que declara qué orígenes de recursos (scripts, estilos, fuentes, APIs) tiene permitido cargar y ejecutar el navegador.',
      },
      {
        term: 'Argon2id',
        definition: 'Función moderna de derivación de claves diseñada específicamente para hashing de contraseñas resistente a ataques por GPU y canales laterales.',
      },
    ],
    selfCheck: [
      {
        question: '¿Por qué las consultas parametrizadas previenen SQL Injection?',
        answer: 'Porque el motor de base de datos compila primero la estructura SQL con marcadores de posición y después vincula los parámetros estrictamente como valores literales, impidiendo que una cadena altere la sintaxis de la consulta.',
      },
      {
        question: '¿Cuál es la diferencia de seguridad entre guardar un token en `localStorage` vs en una cookie `HttpOnly; Secure; SameSite=Lax`?',
        answer: 'Un script inyectado vía XSS puede leer `localStorage` directamente y exfiltrar el token. Una cookie `HttpOnly` no es accesible desde JavaScript, `Secure` exige HTTPS y `SameSite=Lax` reduce el riesgo de ataques CSRF.',
      },
      {
        question: '¿Si una API tiene CORS restringido a tu dominio, sigue necesitando autenticación en sus endpoints?',
        answer: 'Sí. CORS solo es aplicado por navegadores web; cualquier atacante usando `curl`, scripts Python o Postman puede invocar la API directamente saltándose CORS por completo.',
      },
    ],
    resources: [
      {
        title: 'OWASP Top Ten Web Application Security Risks',
        url: 'https://owasp.org/www-project-top-ten/',
        type: 'spec',
      },
      {
        title: 'OWASP Cheat Sheet Series',
        url: 'https://cheatsheetseries.owasp.org/',
        type: 'guide',
      },
      {
        title: 'MDN — Content Security Policy (CSP)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP',
        type: 'docs',
      },
    ],
  },

  'p6-cloud-services': {
    topicId: 'p6-cloud-services',
    readingMinutes: 19,
    simpleExplanation:
      'Los servicios en la nube son computadoras mantenidas por empresas especializadas donde publicas tu aplicación para que cualquier persona en el mundo pueda abrirla con rapidez y seguridad. Te ahorran comprar servidores físicos y te permiten automatizar cada actualización.',
    realLifeAnalogy:
      'Es como elegir entre construir tu propia planta de luz o conectarte al servicio eléctrico: pagas solo por lo que consumes, puedes pedir más potencia si un día llega más gente y dejas que especialistas se encarguen del mantenimiento pesado.',
    sections: [
      {
        heading: 'Elegir cuánto administras tú y cuánto delegas a la nube',
        body:
          'Usar la nube consiste en decidir qué tareas prefieres controlar tú y cuáles prefieres dejarle al proveedor para enfocarte en tu producto. En IaaS (como AWS EC2 o Compute Engine) alquilas computadoras virtuales donde tú instalas y actualizas casi todo. En PaaS (como Render, Railway o App Service) solo subes tu código y la plataforma se encarga del entorno, los certificados HTTPS y el crecimiento básico.\n\nSaaS (Software as a Service) entrega soluciones listas para usar como Stripe, Auth0 o GitHub, ahorrando meses de desarrollo en problemas ya resueltos. Por su parte, el cómputo Serverless / FaaS (Cloudflare Workers, Vercel Functions, AWS Lambda) ejecuta funciones o rutas bajo demanda, escalando automáticamente desde cero y cobrando únicamente por milisegundos de uso real.\n\nEl modelo correcto depende de la etapa del proyecto y del perfil de tráfico. Un MVP o sitio estático brilla en hosting de borde + serverless con costo cercano a cero. Un servicio con conexiones WebSocket permanentes, tareas largas en segundo plano o tráfico constante y predecible suele ser más económico y sencillo en PaaS o contenedores administrados que en funciones efímeras.',
        keyPoints: [
          'IaaS: máximo control y flexibilidad de red/SO, pero exige administrar parches, seguridad y escalado.',
          'PaaS: equilibrio ideal para APIs y backends de equipos pequeños con despliegues rápidos y TLS automático.',
          'Serverless/FaaS: escala a cero con pago por invocación; considera cold starts y límites de duración de ejecución.',
          'SaaS: prefiere servicios gestionados para dominios complejos no diferenciadores (pagos, correo, identidad).',
        ],
      },
      {
        heading: 'Publicar rápido cerca del usuario y cuidar el presupuesto',
        body:
          'Hoy una aplicación web rara vez vive toda junta en una sola computadora. Lo más práctico es separar los archivos fijos (HTML, JS, CSS, imágenes) de la lógica que cambia: esos archivos se guardan en servicios simples (como S3, Cloudflare R2 o GitHub Pages) y una red de copias repartidas por el mundo (CDN) los entrega desde el punto más cercano al visitante con candado HTTPS automático.\n\nEl estado crítico reside en bases de datos administradas con respaldos automáticos diarios, cifrado en reposo y aislamiento de red para que no queden expuestas a Internet abierto. Al separar estas capas puedes actualizar el frontend sin reiniciar la API, escalar lecturas independientemente y mantener tiempos de carga bajos en múltiples regiones.\n\nA la par del diseño técnico aparece FinOps: la disciplina de controlar costos en la nube desde el día uno. Configurar alertas de presupuesto, habilitar expiración automática en logs antiguos, evitar instancias sobredimensionadas en entornos de desarrollo y vigilar cargos de salida de red (egress) evita facturas sorpresa al escalar de cien a diez mil usuarios.',
        keyPoints: [
          'Sirve assets estáticos con hash en nombre desde CDN con `Cache-Control: immutable` y mantén `index.html` sin caché larga.',
          'Protege bases de datos administradas en redes privadas y verifica periódicamente que los backups puedan restaurarse.',
          'Activa alertas de presupuesto y cuotas desde el primer día; apaga recursos de staging cuando no se utilicen.',
          'Minimiza costos de egress combinando CDN con almacenamiento de objetos compatible sin tarifas ocultas.',
        ],
        codeExample: {
          title: 'Cabeceras de caché y seguridad para despliegue estático (Cloudflare Pages / Vercel)',
          language: 'json',
          code: `{
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/index.html",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=0, must-revalidate" }
      ]
    },
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }
  ]
}`,
        },
      },
      {
        heading: 'Automatizar pruebas y publicación con GitHub Actions',
        body:
          'Subir archivos a mano desde tu laptop cada vez que haces un cambio termina causando olvidos o errores difíciles de rastrear. La Integración Continua (CI) automatiza el chequeo en cada cambio: en una máquina limpia instala las versiones exactas (`npm ci`), revisa tipos TypeScript, estilo, pruebas y genera el paquete final.\n\nDespliegue Continuo (CD) conecta esa validación con la publicación automática hacia staging o producción solo cuando todas las compuertas de calidad pasan en verde. Aplicar permisos mínimos explícitos (`permissions:`) al `GITHUB_TOKEN`, fijar versiones estables de actions, usar entornos protegidos con secretos cifrados y mantener un artefacto verificable permite hacer rollbacks en segundos revirtiendo un commit.\n\nEn aplicaciones estáticas publicadas en subrutas (como GitHub Pages en `/nombre-repo/`), un detalle crítico es configurar correctamente el `base` en Vite (`\'./\'` o `\'/nombre-repo/\'`) para que las rutas de JS y CSS no devuelvan errores 404 al cargarse en producción.',
        keyPoints: [
          'Usa `npm ci` en lugar de `npm install` dentro de CI para garantizar instalaciones reproducibles idénticas al lockfile.',
          'Separa claramente el job de verificación/build del job de deploy (`needs: build`) para impedir publicaciones rotas.',
          'Declara el bloque `permissions` con el principio de mínimo privilegio en cada workflow de GitHub Actions.',
          'Almacena tokens y credenciales exclusivamente en GitHub Secrets o mediante OIDC federado sin llaves de larga vida.',
        ],
        codeExample: {
          title: 'Workflow CI/CD con typecheck, build y deploy a GitHub Pages',
          language: 'yaml',
          code: `name: Build and Deploy

on:
  push:
    branches: ['main']
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Clean install
        run: npm ci

      - name: Typecheck and build
        run: npm run typecheck && npm run build

      - name: Upload dist artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4`,
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Usar `npm install` en CI permitiendo que cambien versiones transitivas respecto a tu entorno local.',
        fix: 'Ejecuta `npm ci` para instalar exactamente las versiones bloqueadas en `package-lock.json` y fallar si hay desfase.',
      },
      {
        mistake: 'Cachear `index.html` por un año junto con los assets o dejar rutas absolutas `/assets/...` en subrutas.',
        fix: 'Aplica caché immutable solo a archivos con hash en `/assets/`, usa `max-age=0, must-revalidate` en `index.html` y configura `base` en Vite.',
      },
      {
        mistake: 'Desplegar en la nube sin alertas de presupuesto ni monitoreo básico de disponibilidad.',
        fix: 'Configura billing alerts escalonadas (50%, 80%, 100%) y un healthcheck HTTP con notificaciones ante caídas.',
      },
    ],
    keyTerms: [
      {
        term: 'CI/CD',
        definition: 'Práctica de Integración y Entrega/Despliegue Continuo que automatiza validación, build y publicación del software tras cada cambio en el repositorio.',
      },
      {
        term: 'CDN (Content Delivery Network)',
        definition: 'Red distribuida de servidores de borde que entrega contenido estático y cacheado desde la ubicación más cercana al usuario reduciendo latencia.',
      },
      {
        term: 'FinOps',
        definition: 'Cultura y práctica operativa que combina ingeniería y finanzas para medir, optimizar y predecir el gasto en infraestructura en la nube.',
      },
      {
        term: 'Serverless / FaaS',
        definition: 'Modelo de cómputo en el que el proveedor gestiona los servidores y ejecuta funciones bajo demanda cobrando solo por tiempo y ejecuciones.',
      },
    ],
    selfCheck: [
      {
        question: '¿Por qué es peligroso aplicar `Cache-Control: max-age=31536000, immutable` al archivo `index.html`?',
        answer: 'Porque `index.html` no cambia de nombre entre despliegues. Si el navegador lo cachea un año, seguirá apuntando a bundles antiguos que ya no existen tras un nuevo deploy. Solo los assets con hash único en el nombre deben ser immutable.',
      },
      {
        question: '¿En qué caso preferirías un servicio PaaS/contenedor sobre funciones serverless (FaaS)?',
        answer: 'Cuando el sistema requiere conexiones WebSocket persistentes, procesos largos de varios minutos, carga estable 24/7 donde un contenedor resulta más barato o evitar cold starts en APIs muy sensibles a latencia.',
      },
      {
        question: '¿Qué ventaja ofrece separar los jobs `build` y `deploy` con `needs: build` en GitHub Actions?',
        answer: 'Permite restringir permisos de despliegue únicamente al job final, evita publicar si falla typecheck/tests/build y facilita inspeccionar o reutilizar el artefacto exacto compilado.',
      },
    ],
    resources: [
      {
        title: 'GitHub Actions Documentation',
        url: 'https://docs.github.com/en/actions',
        type: 'docs',
      },
      {
        title: 'Cloudflare Pages Documentation',
        url: 'https://developers.cloudflare.com/pages/',
        type: 'docs',
      },
      {
        title: 'Vercel — Deploying Projects Guide',
        url: 'https://vercel.com/docs/deployments',
        type: 'guide',
      },
    ],
  },

  'p6-testing-quality': {
    topicId: 'p6-testing-quality',
    readingMinutes: 20,
    simpleExplanation:
      'Hacer pruebas automatizadas significa escribir pequeños programas que revisan tu aplicación por ti cada vez que haces un cambio. Sirven para dormir tranquilo sabiendo que arreglar un detalle no rompió silenciosamente otras partes importantes.',
    realLifeAnalogy:
      'Es igual que la lista de revisión que sigue un piloto antes de despegar un avión: en lugar de confiar en la memoria, comprueba paso a paso que cada botón, motor y sensor responda bien antes de subir pasajeros.',
    sections: [
      {
        heading: 'Qué tipos de pruebas existen y cuántas necesitas de cada una',
        body:
          'No todas las pruebas cuestan lo mismo ni revisan lo mismo. La famosa "pirámide de pruebas" sugiere tener muchas pruebas unitarias (rápidas y baratas para funciones pequeñas como cálculos o validadores), un buen grupo de pruebas de integración (revisan que botones, formularios y datos trabajen bien juntos) y unas cuantas pruebas de punta a punta o E2E que abren un navegador real para recorrer los pasos más importantes del usuario.\n\nEn el frontend moderno, el llamado Testing Trophy suele dar aún mayor peso a la integración de componentes: una prueba unitaria excesivamente mockeada puede seguir pasando mientras la aplicación real está rota porque un botón dejó de conectar su handler o una ruta cambió. La regla de oro es simple: cuanto más se parezca tu prueba a la forma real en que el usuario utiliza el software, mayor confianza te dará.\n\nPor eso se evita probar detalles internos de implementación (nombres de variables privadas, si se llamó un `useState` concreto o clases CSS decorativas). En su lugar, se verifica comportamiento observable: lo que aparece en pantalla, el rol accesible, la respuesta al teclear o hacer clic y los efectos finales en la interfaz o la persistencia.',
        keyPoints: [
          'Unitarias (Vitest): ideales para utilidades puras, validadores, cálculos de negocio y parsers con casos borde.',
          'Integración (Testing Library): validan la interacción real entre componentes, estado y eventos desde la perspectiva del usuario.',
          'E2E (Playwright): cubren los recorridos críticos (login, compra, guardado persistente) en navegadores reales.',
          'Evita el "cono de helado" (solo E2E lentas y frágiles) y los mocks excesivos que ocultan bugs reales de integración.',
        ],
      },
      {
        heading: 'Probar funciones pequeñas y componentes como lo haría una persona',
        body:
          'Vitest se volvió el favorito con Vite y React porque aprovecha la misma configuración del proyecto y corre muchas pruebas al mismo tiempo en segundos. Para escribir pruebas fáciles de leer se usa un orden sencillo de tres pasos llamado AAA: *Preparar* los datos (Arrange), *Ejecutar* la función (Act) y *Comprobar* el resultado esperado (Assert).\n\nAl probar componentes React con Testing Library, la jerarquía de selectores importa tanto para la robustez como para la accesibilidad. Prioriza siempre `getByRole` (con `name`), `getByLabelText` o `getByText` antes que `data-testid`, y jamás dependas de selectores CSS como `.btn-primary > span`. Si un elemento resulta difícil de seleccionar por rol o etiqueta accesible, a menudo estás descubriendo un bug real de accesibilidad en tu componente.\n\nComplementa con `@testing-library/user-event` en lugar de `fireEvent` básico, porque `userEvent` simula la secuencia completa de foco, teclado y puntero que produce un usuario real, revelando problemas de controles deshabilitados o eventos faltantes.',
        keyPoints: [
          'Estructura cada test con AAA (Arrange, Act, Assert) y un comportamiento claro por caso de prueba.',
          'Usa `getByRole` y `getByLabelText` primero: garantiza tests resilientes a refactors visuales y valida accesibilidad.',
          'Prefiere `userEvent.setup()` para simular interacciones realistas de teclado y clic.',
          'Asegura determinismo absoluto: controla relojes con `vi.useFakeTimers()` y limpia storage/mocks en `beforeEach`.',
        ],
        codeExample: {
          title: 'Test unitario en Vitest y test de componente en Testing Library',
          language: 'tsx',
          code: `import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { computeCompletionPct, TopicFilter } from './TopicFilter';

describe('computeCompletionPct', () => {
  it('retorna 0 cuando el total es 0 evitando división por cero', () => {
    expect(computeCompletionPct(0, 0)).toBe(0);
  });

  it('redondea correctamente el porcentaje completado', () => {
    expect(computeCompletionPct(2, 3)).toBe(67);
  });
});

describe('TopicFilter', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('filtra temas al escribir y muestra estado vacío cuando no hay coincidencias', async () => {
    const user = userEvent.setup();
    render(<TopicFilter topics={['MQTT', 'Vitest', 'OWASP']} />);

    const input = screen.getByRole('searchbox', { name: /buscar tema/i });
    await user.type(input, 'zzznonexistent');

    expect(screen.getByText(/no se encontraron temas/i)).toBeInTheDocument();
  });
});`,
        },
      },
      {
        heading: 'Probar recorridos completos en un navegador real',
        body:
          'Playwright abre un navegador real (Chrome, Firefox o Safari) para recorrer tu aplicación igual que una persona: hace clic, llena campos y recarga la página. Su mejor truco es la espera automática (*auto-waiting*): antes de tocar un botón comprueba que ya sea visible y esté listo, evitando pausas manuales a ciegas como `waitForTimeout(3000)` que vuelven las pruebas lentas y caprichosas.\n\nPara mantener una suite E2E rápida y confiable, aísla cada prueba con su propio contexto limpio de navegador, utiliza aserciones web-first (`await expect(locator).toBeVisible()`), configura trazas (`trace: "on-first-retry"`) para diagnosticar fallos en CI mediante capturas paso a paso y concentra los recorridos E2E en flujos críticos de negocio: registro/inicio de sesión, creación y persistencia tras recargar la página, filtros y manejo de errores.',
        keyPoints: [
          'Prohibido usar sleeps fijos (`waitForTimeout`): apóyate en auto-waiting y aserciones web-first (`expect(locator).toBeVisible()`).',
          'Verifica persistencia real ejecutando `await page.reload()` y comprobando que el estado guardado sigue presente.',
          'Activa `trace: "on-first-retry"` en Playwright para depurar visualmente cualquier fallo ocurrido únicamente en CI.',
          'Ejecuta E2E sobre el build real (`vite preview` o staging) para detectar fallos de empaquetado o rutas.',
        ],
        codeExample: {
          title: 'Prueba E2E de flujo crítico y persistencia con Playwright',
          language: 'typescript',
          code: `import { test, expect } from '@playwright/test';

test('guarda progreso de un tema y lo conserva tras recargar', async ({ page }) => {
  await page.goto('/');

  // Localiza mediante roles y nombres accesibles
  await page.getByRole('button', { name: /ciberseguridad web/i }).click();
  await expect(page.getByRole('dialog')).toBeVisible();

  await page.getByRole('button', { name: /^dominado$/i }).click();

  const notes = page.getByRole('tab', { name: /mis notas/i });
  await notes.click();
  await page.getByRole('textbox').fill('Revisar CSP y cookies HttpOnly antes del examen.');

  // Comprueba persistencia real en localStorage
  await page.reload();
  await page.getByRole('button', { name: /ciberseguridad web/i }).click();
  await page.getByRole('tab', { name: /mis notas/i }).click();
  await expect(page.getByRole('textbox')).toHaveValue(/CSP y cookies HttpOnly/);
});`,
        },
      },
      {
        heading: 'Revisar la calidad y velocidad en automático antes de publicar',
        body:
          'Una batería de pruebas que solo se corre "cuando alguien se acuerda" pronto se queda desactualizada. Por eso conviene automatizar esos filtros antes de aceptar cualquier cambio en equipo: revisión de tipos (`tsc --noEmit`), estilo (ESLint), pruebas rápidas (Vitest), recorridos en navegador (Playwright) y Lighthouse CI para checar que la página siga siendo rápida y accesible.\n\nAcompañar esto con presupuestos de rendimiento explícitos —por ejemplo LCP < 2.5 s, CLS < 0.1 y tamaño máximo de bundle inicial— convierte la calidad de un deseo subjetivo en un estándar medible y sostenible a lo largo de toda la vida del producto.',
        keyPoints: [
          'Automatiza typecheck, lint, tests y build en cada PR como requisitos obligatorios antes de hacer merge.',
          'Recuerda que un 100% de cobertura artificial no garantiza calidad: prioriza caminos críticos y casos borde reales.',
          'Mide accesibilidad y Core Web Vitals con Lighthouse en CI para detectar imágenes pesadas o regresiones de layout temprano.',
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Escribir pruebas acopladas a clases CSS o detalles internos del estado de React.',
        fix: 'Consulta elementos por roles y etiquetas accesibles (`getByRole`, `getByLabelText`) y verifica únicamente resultados visibles para el usuario.',
      },
      {
        mistake: 'Usar `waitForTimeout(2000)` o `setTimeout` arbitrarios para esperar renderizados en E2E.',
        fix: 'Utiliza las aserciones web-first con auto-waiting de Playwright (`await expect(locator).toBeVisible()`).',
      },
      {
        mistake: 'Perseguir 100% de cobertura con pruebas triviales dejando sin probar los flujos de error y recuperación.',
        fix: 'Cubre explícitamente el camino feliz, entradas inválidas, respuestas vacías y fallos de red/servidor en los módulos de mayor riesgo.',
      },
    ],
    keyTerms: [
      {
        term: 'Pirámide de Pruebas',
        definition: 'Modelo estratégico que combina muchas pruebas unitarias rápidas, una capa media de integración y pocas pruebas E2E enfocadas en flujos críticos.',
      },
      {
        term: 'Flaky Test',
        definition: 'Prueba no determinista que pasa y falla aleatoriamente sin cambios de código, normalmente causada por temporizadores fijos, estado compartido o latencia.',
      },
      {
        term: 'Auto-waiting',
        definition: 'Capacidad de Playwright de esperar automáticamente a que un elemento sea visible, estable y habilitado antes de ejecutar una acción o aserción.',
      },
      {
        term: 'Web-first Assertion',
        definition: 'Aserción asíncrona que reintenta automáticamente la comprobación hasta que se cumpla la condición o venza el timeout configurado.',
      },
    ],
    selfCheck: [
      {
        question: '¿Por qué `getByRole` suele ser superior a usar selectores CSS o XPath en pruebas de interfaz?',
        answer: 'Porque refleja cómo interactúan usuarios y tecnologías asistivas con la aplicación, resiste refactors de diseño/estilos y detecta fallas de accesibilidad cuando un control carece de rol o nombre accesible.',
      },
      {
        question: '¿Qué causa normalmente los flaky tests en suites E2E y cómo se corrigen?',
        answer: 'Sleeps fijos (`waitForTimeout`), datos compartidos entre pruebas, orden dependiente y falta de aislamiento de red. Se corrigen con contextos limpios, auto-waiting, mocks controlados y aserciones web-first.',
      },
      {
        question: '¿Cuándo conviene escribir una prueba unitaria en vez de una prueba E2E?',
        answer: 'Para lógica pura con múltiples combinaciones o casos borde (cálculos, validadores, formateadores), porque una prueba unitaria se ejecuta en milisegundos y señala exactamente qué regla falló.',
      },
    ],
    resources: [
      {
        title: 'Vitest Official Guide',
        url: 'https://vitest.dev/guide/',
        type: 'docs',
      },
      {
        title: 'Testing Library — Guiding Principles',
        url: 'https://testing-library.com/docs/guiding-principles/',
        type: 'guide',
      },
      {
        title: 'Playwright Documentation',
        url: 'https://playwright.dev/docs/intro',
        type: 'docs',
      },
    ],
  },

  'p6-prof-management': {
    topicId: 'p6-prof-management',
    readingMinutes: 16,
    simpleExplanation:
      'La gestión y comunicación profesional te ayudan a organizar un proyecto de principio a fin, trabajar en sintonía con otras personas y explicar con claridad por qué tomaste cada decisión. Saber programar abre puertas, pero saber comunicar y cumplir acuerdos te hace destacar.',
    realLifeAnalogy:
      'Es como dirigir la remodelación de una casa junto con varios oficios: aunque todos sepan usar sus herramientas, si no hay un plano acordado, una lista de qué significa "terminado" y notas claras de los cambios, la obra se atrasa y se llena de malentendidos.',
    sections: [
      {
        heading: 'Organizar tareas, definir qué es "terminado" y anticipar riesgos',
        body:
          'Sacar adelante un proyecto real en equipo no es solo escribir código: también es ponerse de acuerdo en qué se hará, para cuándo y cómo sabrán que quedó bien. Scrum divide el trabajo en ciclos cortos (de 1 o 2 semanas) con una meta clara, revisión de avances y plática para mejorar. Kanban, en cambio, funciona como un tablero visual de flujo continuo (`Por hacer → En curso → En revisión → Listo`) donde se limita cuántas tareas abres a la vez para terminar antes.\n\nUno de los acuerdos más valiosos en cualquier equipo —y en proyectos de titulación— es la Definition of Done (DoD): una lista objetiva que determina cuándo una tarea está realmente terminada (código revisado en PR, sin errores de TypeScript, pruebas pasando, responsive verificado y documentación actualizada). Sin DoD, "terminado al 90%" suele esconder semanas de integración pendiente.\n\nAsimismo, gestionar riesgos de manera honesta significa identificarlos temprano (dependencia de una API externa, curva de aprendizaje en IoT, cambios de alcance), estimar su probabilidad e impacto, y acordar un plan de mitigación concreto en lugar de esperar a la víspera de la entrega.',
        keyPoints: [
          'Limita el trabajo en progreso (WIP) para terminar tareas completas antes de abrir nuevos frentes.',
          'Acuerda una Definition of Done (DoD) explícita y verificable antes de iniciar cada hito.',
          'Registra riesgos técnicos con probabilidad, impacto, dueño y plan de contingencia actualizado.',
          'Divide entregables grandes en incrementos verticales funcionales que puedan mostrarse al stakeholder cada semana.',
        ],
      },
      {
        heading: 'Dejar por escrito qué cambiaste y por qué elegiste esa opción',
        body:
          'El código se lee muchísimas más veces de las que se escribe, así que explicar bien tus cambios le ahorra horas a tu yo del futuro y a tus compañeros. Usar mensajes de commit con un formato corto y claro (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`) deja ver al instante para qué sirvió cada paso.\n\nCuando una decisión técnica tiene impacto significativo o difícil reversión —como elegir MongoDB frente a MySQL, adoptar React Native en lugar de PWA o usar monolito modular en vez de microservicios— conviene documentarla en un Architecture Decision Record (ADR). Un ADR breve (una página) captura el contexto del problema, las opciones evaluadas, la decisión tomada y sus consecuencias positivas y negativas.\n\nAl redactar un Pull Request o presentar avances a clientes no técnicos, estructura el mensaje con claridad: primero el *qué* y el *por qué* (impacto), luego *cómo probarlo* y finalmente riesgos conocidos o capturas de pantalla. Traducir complejidad técnica a decisiones comprensibles multiplica tu valor como ingeniero.',
        keyPoints: [
          'Usa Conventional Commits en inglés o de forma consistente en todo el repositorio para un historial legible y automatizable.',
          'Registra decisiones arquitectónicas clave en ADRs cortos que expliquen tanto lo ganado como los trade-offs aceptados.',
          'Acompaña todo PR de interfaz con capturas o pasos de verificación claros para acelerar la revisión del equipo.',
          'Distingue en presentaciones ejecutivas entre detalles de implementación y resultados de negocio o métricas de usuario.',
        ],
        codeExample: {
          title: 'Plantilla concisa de Architecture Decision Record (ADR) en Markdown',
          language: 'markdown',
          code: `# ADR-004: Adoptar monolito modular con API REST y cola de eventos

- **Estado:** Aceptada
- **Fecha:** 2026-05-12
- **Responsables:** Equipo LDSW Proyecto VIII

## Contexto
El sistema atiende web, app móvil y alertas de sensores ambientales con un equipo de 3 desarrolladores y fecha de entrega en 12 semanas. Debemos evitar sobrecarga operativa sin cerrar la puerta a escalar la ingesta IoT en el futuro.

## Alternativas evaluadas
1. **Microservicios desde el día 1:** Alto aislamiento, pero triplica el costo de CI/CD, trazabilidad y depuración local.
2. **Monolito modular (elegida):** Módulos desacoplados por dominio (\`auth\`, \`telemetry\`, \`alerts\`) en un solo repositorio y despliegue.

## Consecuencias
- **Positivas:** Desarrollo más rápido, transacciones consistentes y onboarding sencillo con un solo \`docker compose up\`.
- **Negativas / Trade-offs:** Requiere disciplina de fronteras entre módulos para facilitar una futura extracción del servicio de ingesta si el tráfico supera 5,000 req/s.`,
        },
      },
      {
        heading: 'Usar inglés técnico y armar un portafolio que cuente tu historia',
        body:
          'En tecnología, el inglés técnico es tu llave de todos los días: te deja entender documentación recién salida, buscar soluciones a errores en GitHub y colaborar con personas de otros países. La manera más natural de practicarlo no es memorizar listas sueltas, sino usarlo al programar: nombres claros en tus funciones, mensajes de commit y resúmenes breves en inglés.\n\nAl construir tu portafolio o defender tu proyecto de titulación, evita listar tecnologías sin contexto ("hecho en React y Node"). Cuenta cada proyecto como un caso de estudio breve: qué problema real resolvía, qué restricciones enfrentó, qué arquitectura elegiste y qué evidencia medible demuestra que funciona (métricas Lighthouse, cobertura de pruebas, usuarios o demo en vivo).\n\nLas optativas creativas —como fundamentos de diseño de juegos— también enriquecen enormemente el perfil de un desarrollador web: refuerzan la comprensión de bucles de retroalimentación, microinteracciones, narrativa visual, máquinas de estados y sensación de respuesta (game feel), habilidades transferibles directamente a interfaces interactivas y productos memorables.',
        keyPoints: [
          'Documenta tus proyectos de portafolio con estructura Problema → Decisión Técnica → Arquitectura → Resultados medibles.',
          'Mantén READMEs claros con demo en vivo, capturas, comandos reproducibles y un resumen técnico en inglés.',
          'Practica la defensa técnica en un pitch de 5 minutos enfocado en valor, demostración real y lecciones aprendidas.',
        ],
        codeExample: {
          title: 'Convención de commits y estructura de README bilingüe',
          language: 'bash',
          code: `# Ejemplos de Conventional Commits claros y atómicos
git commit -m "feat(offline): add idempotent outbox queue for field reports"
git commit -m "fix(auth): enforce owner check on invoice detail endpoint"
git commit -m "docs(adr): document modular monolith decision for capstone"
git commit -m "test(e2e): verify notes persistence across browser reload"

# Breaking change explícito (activa bump de versión major en SemVer)
git commit -m "feat(api)!: rename telemetry timestamp field to ISO-8601 ts"`,
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Escribir mensajes de commit vagos como "cambios finales", "fix" o "avance lunes".',
        fix: 'Aplica Conventional Commits indicando tipo, alcance y propósito breve (`fix(auth): validate token expiration before refresh`).',
      },
      {
        mistake: 'Presentar un portafolio o README lleno de logos de tecnologías sin explicar el problema ni cómo ejecutarlo.',
        fix: 'Incluye resumen ejecutivo, arquitectura, enlace en vivo, pasos exactos de instalación y métricas o aprendizajes concretos.',
      },
      {
        mistake: 'No definir Definition of Done ni gestionar riesgos hasta la semana final de entrega.',
        fix: 'Acuerda criterios objetivos de terminado por tarea y revisa semanalmente los 3 riesgos principales con acciones de mitigación.',
      },
    ],
    keyTerms: [
      {
        term: 'Definition of Done (DoD)',
        definition: 'Checklist acordada por el equipo que define los criterios de calidad y completitud obligatorios para considerar una tarea como terminada.',
      },
      {
        term: 'ADR (Architecture Decision Record)',
        definition: 'Documento breve y versionado que registra una decisión arquitectónica relevante, su contexto, las alternativas descartadas y sus consecuencias.',
      },
      {
        term: 'Conventional Commits',
        definition: 'Especificación ligera sobre mensajes de commit (`tipo(alcance): descripción`) que mejora la legibilidad y habilita changelogs/versionado automático.',
      },
      {
        term: 'WIP Limit (Work in Progress)',
        definition: 'Límite máximo de tareas simultáneas permitidas en una columna Kanban para evitar multitarea excesiva y detectar cuellos de botella.',
      },
    ],
    selfCheck: [
      {
        question: '¿Qué información mínima debería contener un ADR para resultar útil meses después?',
        answer: 'El estado y fecha, el contexto/restricciones del problema, al menos dos alternativas evaluadas, la decisión final tomada y las consecuencias tanto positivas como negativas (trade-offs).',
      },
      {
        question: '¿Cuándo conviene aplicar Kanban en lugar de Scrum?',
        answer: 'Cuando el trabajo llega de forma continua o con prioridades cambiantes (soporte, mantenimiento, corrección de bugs o despliegues diarios) y encasillarlo en sprints rígidos genera fricción.',
      },
      {
        question: '¿Qué diferencia a un portafolio senior de una simple galería de proyectos académicos?',
        answer: 'El enfoque en criterio de ingeniería: explica por qué se tomó cada decisión técnica, cómo se validó calidad/seguridad/rendimiento y cuál fue el impacto o aprendizaje obtenido, acompañado de repositorios ordenados y demos funcionales.',
      },
    ],
    resources: [
      {
        title: 'Conventional Commits 1.0.0 Specification',
        url: 'https://www.conventionalcommits.org/en/v1.0.0/',
        type: 'spec',
      },
      {
        title: 'Architecture Decision Records (ADR) Guide',
        url: 'https://adr.github.io/',
        type: 'guide',
      },
      {
        title: 'Scrum Guide Official',
        url: 'https://scrumguides.org/scrum-guide.html',
        type: 'spec',
      },
    ],
  },
};
