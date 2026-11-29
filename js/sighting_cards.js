import { popUpReportes } from "./popUpReportes.js";
import {
    getReports,
    markReportAsFound,
    resetDemoData,
    resolveImageUrl,
    REPORTS_CHANGED_EVENT,
    REPORT_SELECTED_EVENT,
} from "./data/reports-store.js";

const contenedorTarjetas = document.querySelector(".sightings-list");
const contadorReportes = document.getElementById("results-header__count");
const botonReiniciar = document.getElementById("reset-demo");

function crearTarjeta(report) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("card", "sighting-card");
    tarjeta.dataset.reportId = report.id;
    tarjeta.tabIndex = 0;
    tarjeta.style.cursor = "pointer";

    const imagen = document.createElement("img");
    imagen.classList.add("sighting-card__image");
    imagen.src = resolveImageUrl(report.images[0]);
    imagen.alt = "Fotografía del avistamiento de " + report.animalType;
    tarjeta.appendChild(imagen);

    const cuerpo = document.createElement("div");
    cuerpo.classList.add("sighting-card__body");

    // Encabezado: título + etiqueta del tipo de animal
    const encabezado = document.createElement("div");
    encabezado.classList.add("sighting-card__heading");

    const titulo = document.createElement("h3");
    titulo.classList.add("sighting-card__title");
    titulo.textContent = "Avistamiento de " + report.animalType;

    const etiqueta = document.createElement("span");
    etiqueta.classList.add("tag");
    etiqueta.textContent = report.animalType;

    encabezado.appendChild(titulo);
    encabezado.appendChild(etiqueta);

    // Descripción
    const descripcionElemento = document.createElement("p");
    descripcionElemento.classList.add("sighting-card__description");
    descripcionElemento.textContent = report.description;

    // Metadatos: fecha, ubicación, tamaño y estado
    const metadata = document.createElement("div");
    metadata.classList.add("sighting-card__metadata");

    const fechaElemento = document.createElement("p");
    fechaElemento.classList.add("sighting-card__meta");

    const iconoFecha = document.createElement("img");
    iconoFecha.src = new URL("../assets/icons/calendar.svg", import.meta.url).href;
    iconoFecha.alt = "";

    fechaElemento.appendChild(iconoFecha);
    fechaElemento.appendChild(
        document.createTextNode(
            new Date(report.createdAt).toLocaleString("es-MX", {
                dateStyle: "medium",
                timeStyle: "short",
            })
        )
    );

    const ubicacionElemento = document.createElement("p");
    ubicacionElemento.classList.add("sighting-card__meta");

    const iconoUbicacion = document.createElement("img");
    iconoUbicacion.src = new URL("../assets/icons/map-pin.svg", import.meta.url).href;
    iconoUbicacion.alt = "";

    ubicacionElemento.appendChild(iconoUbicacion);
    ubicacionElemento.appendChild(
        document.createTextNode(
            report.latitude.toFixed(4) + ", " + report.longitude.toFixed(4)
        )
    );

    const tamanoElemento = document.createElement("p");
    tamanoElemento.classList.add("sighting-card__meta");
    tamanoElemento.textContent = "Tamaño aproximado: " + report.size;

    const estado = document.createElement("b");
    estado.textContent = "Estado: " + (report.found ? "Encontrado" : "No encontrado");

    metadata.appendChild(fechaElemento);
    metadata.appendChild(ubicacionElemento);
    metadata.appendChild(tamanoElemento);
    metadata.appendChild(estado);

    cuerpo.appendChild(encabezado);
    cuerpo.appendChild(descripcionElemento);
    cuerpo.appendChild(metadata);

    // Botón "Marcar como encontrado" (solo si todavía no lo está)
    if (!report.found) {
        const botonEncontrado = document.createElement("button");
        botonEncontrado.type = "button";
        botonEncontrado.textContent = "Marcar como encontrado";
        botonEncontrado.classList.add("sighting-card__button");

        botonEncontrado.addEventListener("click", (event) => {
            // Evita que el clic también abra la ventana de detalle.
            event.stopPropagation();
            markReportAsFound(report.id);
        });

        cuerpo.appendChild(botonEncontrado);
    }

    tarjeta.appendChild(cuerpo);

    // Abrir el detalle y centrar el mapa en el reporte
    function abrirDetalle() {
        window.dispatchEvent(
            new CustomEvent(REPORT_SELECTED_EVENT, { detail: { id: report.id } })
        );
        popUpReportes(report);
    }

    tarjeta.addEventListener("click", abrirDetalle);

    tarjeta.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && event.target === tarjeta) {
            abrirDetalle();
        }
    });

    return tarjeta;
}

function mostrarReportes() {
    const reportes = getReports();

    contenedorTarjetas.replaceChildren();

    for (const report of reportes) {
        contenedorTarjetas.appendChild(crearTarjeta(report));
    }

    contadorReportes.textContent =
        reportes.length === 1 ? "1 reporte" : reportes.length + " reportes";
}

if (botonReiniciar) {
    botonReiniciar.addEventListener("click", () => {
        const confirmado = window.confirm(
            "Se borrarán los reportes que agregaste y volverán los de ejemplo. ¿Continuar?"
        );

        if (confirmado) {
            resetDemoData();
        }
    });
}

window.addEventListener(REPORTS_CHANGED_EVENT, mostrarReportes);

mostrarReportes();
