/* ==========================================================================
   Reports store (demo)

   Sustituye al backend PHP + MySQL del proyecto original.

   - Los reportes de ejemplo se definen en createSeedReports().
   - Los reportes nuevos se guardan en localStorage del navegador, para que
     sobrevivan al cambiar de página (report.html -> sightings.html).
   - No hay servidor ni base de datos. Cada visitante ve sus propios datos.
   ========================================================================== */

const STORAGE_KEY = "encuentrahuella:reports:v1";

// Se dispara cuando la lista de reportes cambia (nuevo reporte, marcado, reinicio).
export const REPORTS_CHANGED_EVENT = "reports:changed";

// Se dispara cuando el usuario elige un reporte en la lista, para centrar el mapa.
export const REPORT_SELECTED_EVENT = "report:selected";

// Centro de San Luis Potosí, usado como ubicación por defecto.
export const DEFAULT_LOCATION = { latitude: 22.1565, longitude: -100.9855 };

// Copia en memoria de los reportes. Se llena la primera vez que se necesita.
let reportsCache = null;

/* --------------------------------------------------------------------------
   Datos de ejemplo
   -------------------------------------------------------------------------- */

function hoursAgo(hours) {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

function createSeedReports() {
  return [
    {
      id: 1,
      latitude: 22.1507,
      longitude: -100.9764,
      animalType: "Perro",
      size: "Mediano",
      description:
        "Perro café con manchas blancas en el pecho, collar rojo sin placa. Se ve cansado y se acerca a la gente. Estaba cerca de la Plaza de Armas.",
      found: false,
      createdAt: hoursAgo(3),
      images: ["assets/images/sightings/sample-dog.svg"],
    },
    {
      id: 2,
      latitude: 22.1405,
      longitude: -101.0021,
      animalType: "Gato",
      size: "Pequeño",
      description:
        "Gato gris de ojos verdes, muy asustado. Estaba escondido debajo de un carro en una calle cerca del Parque de Morales.",
      found: false,
      createdAt: hoursAgo(9),
      images: ["assets/images/sightings/sample-cat.svg"],
    },
    {
      id: 3,
      latitude: 22.1297,
      longitude: -101.0108,
      animalType: "Perro",
      size: "Grande",
      description:
        "Perro grande de pelo negro, parece de raza labrador. Traía una correa rota. Lo vi corriendo cerca de la entrada del Parque Tangamanga I.",
      found: false,
      createdAt: hoursAgo(26),
      images: ["assets/images/sightings/sample-dog.svg"],
    },
    {
      id: 4,
      latitude: 22.1493,
      longitude: -100.9801,
      animalType: "Ave",
      size: "Pequeño",
      description:
        "Periquito azul con pecho blanco posado en un árbol de la Alameda. Se deja ver de cerca, probablemente es de alguien.",
      found: false,
      createdAt: hoursAgo(31),
      images: ["assets/images/sightings/sample-bird.svg"],
    },
    {
      id: 5,
      latitude: 22.1621,
      longitude: -101.0124,
      animalType: "Conejo",
      size: "Pequeño",
      description:
        "Conejo blanco con orejas caídas en un jardín de la colonia. No se mueve mucho y parece acostumbrado a las personas.",
      found: false,
      createdAt: hoursAgo(50),
      images: ["assets/images/sightings/sample-rabbit.svg"],
    },
    {
      id: 6,
      latitude: 22.1688,
      longitude: -100.9617,
      animalType: "Gato",
      size: "Mediano",
      description:
        "Gato naranja atigrado, muy tranquilo y bien alimentado. Lleva un collar azul con un cascabel. Duerme en la entrada de una tienda.",
      found: true,
      createdAt: hoursAgo(75),
      images: ["assets/images/sightings/sample-cat.svg"],
    },
  ];
}

/* --------------------------------------------------------------------------
   Lectura y escritura en localStorage
   -------------------------------------------------------------------------- */

function readFromStorage() {
  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);

    if (rawValue === null) {
      return null;
    }

    const parsedValue = JSON.parse(rawValue);

    return Array.isArray(parsedValue) ? parsedValue : null;
  } catch (error) {
    console.warn("No se pudo leer localStorage:", error);
    return null;
  }
}

/**
 * Guarda la lista actual. Lanza un error si el navegador no lo permite
 * (por ejemplo, si se superó el espacio disponible).
 */
function writeToStorage(reports) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
}

function loadReportsIfNeeded() {
  if (reportsCache !== null) {
    return;
  }

  const storedReports = readFromStorage();

  if (storedReports !== null) {
    reportsCache = storedReports;
    return;
  }

  reportsCache = createSeedReports();

  try {
    writeToStorage(reportsCache);
  } catch (error) {
    console.warn("No se pudo guardar los datos de ejemplo:", error);
  }
}

function notifyReportsChanged() {
  window.dispatchEvent(new CustomEvent(REPORTS_CHANGED_EVENT));
}

/* --------------------------------------------------------------------------
   API pública
   -------------------------------------------------------------------------- */

/** Devuelve todos los reportes, del más reciente al más antiguo. */
export function getReports() {
  loadReportsIfNeeded();

  return [...reportsCache].sort((a, b) => b.id - a.id);
}

/** Devuelve un reporte por id, o undefined si no existe. */
export function getReportById(reportId) {
  loadReportsIfNeeded();

  return reportsCache.find((report) => report.id === Number(reportId));
}

/**
 * Agrega un reporte nuevo.
 * `images` debe ser una lista de rutas o data URLs.
 * Lanza un error si no se pudo guardar en el navegador.
 */
export function addReport({
  latitude,
  longitude,
  animalType,
  size,
  description,
  images,
}) {
  loadReportsIfNeeded();

  const nextId =
    reportsCache.reduce((maxId, report) => Math.max(maxId, report.id), 0) + 1;

  const newReport = {
    id: nextId,
    latitude,
    longitude,
    animalType,
    size,
    description,
    found: false,
    createdAt: new Date().toISOString(),
    images,
  };

  const updatedReports = [...reportsCache, newReport];

  writeToStorage(updatedReports);
  reportsCache = updatedReports;
  notifyReportsChanged();

  return newReport;
}

/** Marca un reporte como encontrado. */
export function markReportAsFound(reportId) {
  loadReportsIfNeeded();

  const updatedReports = reportsCache.map((report) =>
    report.id === Number(reportId) ? { ...report, found: true } : report
  );

  try {
    writeToStorage(updatedReports);
  } catch (error) {
    console.warn("No se pudo guardar el cambio:", error);
  }

  reportsCache = updatedReports;
  notifyReportsChanged();
}

/** Borra lo guardado y vuelve a los reportes de ejemplo. */
export function resetDemoData() {
  reportsCache = createSeedReports();

  try {
    writeToStorage(reportsCache);
  } catch (error) {
    console.warn("No se pudo restablecer los datos:", error);
  }

  notifyReportsChanged();
}

/**
 * Convierte la ruta guardada de una imagen en una URL utilizable.
 * - Los data URLs (fotos subidas por el usuario) se usan tal cual.
 * - Las rutas de ejemplo se resuelven desde la raíz del sitio, para que
 *   funcionen sin importar en qué página o subcarpeta de GitHub Pages estén.
 */
export function resolveImageUrl(imagePath) {
  if (imagePath.startsWith("data:")) {
    return imagePath;
  }

  return new URL("../../" + imagePath, import.meta.url).href;
}
