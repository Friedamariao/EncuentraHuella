import { popUpReportes } from "./popUpReportes.js";
import {
    getReports,
    DEFAULT_LOCATION,
    REPORTS_CHANGED_EVENT,
    REPORT_SELECTED_EVENT,
} from "./data/reports-store.js";

// Leaflet se carga con una etiqueta <script> normal y expone la variable global L.
const map = L.map("map").setView(
    [DEFAULT_LOCATION.latitude, DEFAULT_LOCATION.longitude],
    12
);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

// Marcadores actuales, indexados por id de reporte.
let markersByReportId = new Map();
let markersLayer = L.layerGroup().addTo(map);

function mostrarMarcadores() {
    const reportes = getReports();

    markersLayer.clearLayers();
    markersByReportId = new Map();

    for (const report of reportes) {
        const marker = L.marker([report.latitude, report.longitude], {
            title: "Avistamiento de " + report.animalType,
            // Los reportes ya encontrados se ven atenuados.
            opacity: report.found ? 0.5 : 1,
        });

        marker.bindTooltip(report.animalType + (report.found ? " (encontrado)" : ""));
        marker.on("click", () => popUpReportes(report));

        marker.addTo(markersLayer);
        markersByReportId.set(report.id, marker);
    }

    return reportes;
}

function ajustarVistaATodos(reportes) {
    if (reportes.length === 0) {
        return;
    }

    const limites = L.latLngBounds(
        reportes.map((report) => [report.latitude, report.longitude])
    );

    map.fitBounds(limites, { padding: [40, 40], maxZoom: 15 });
}

// Al elegir una tarjeta, el mapa se centra en su marcador.
window.addEventListener(REPORT_SELECTED_EVENT, (event) => {
    const marker = markersByReportId.get(event.detail.id);

    if (marker) {
        map.flyTo(marker.getLatLng(), 15);
    }
});

// Si cambian los reportes, se redibujan los marcadores sin mover el mapa.
window.addEventListener(REPORTS_CHANGED_EVENT, mostrarMarcadores);

ajustarVistaATodos(mostrarMarcadores());
