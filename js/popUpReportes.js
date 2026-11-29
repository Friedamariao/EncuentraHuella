import { resolveImageUrl } from "./data/reports-store.js";

/**
 * Muestra una ventana emergente con el detalle de un reporte:
 * título, fotografías, descripción y enlace para llegar al lugar.
 */
export function popUpReportes(report) {
    // Evita abrir dos ventanas al mismo tiempo.
    const existingPopUp = document.querySelector(".popup");

    if (existingPopUp) {
        existingPopUp.remove();
    }

    // =========================================================
    // CREAR POPUP
    // =========================================================

    const popUp = document.createElement("div");
    popUp.classList.add("popup");

    const contenidoPopUp = document.createElement("div");
    contenidoPopUp.classList.add("popup-content");

    popUp.appendChild(contenidoPopUp);

    // =========================================================
    // CERRAR (botón, clic fuera de la ventana o tecla Escape)
    // =========================================================

    function cerrarPopUp() {
        popUp.remove();
        document.removeEventListener("keydown", cerrarConEscape);
    }

    function cerrarConEscape(event) {
        if (event.key === "Escape") {
            cerrarPopUp();
        }
    }

    const cerrarBoton = document.createElement("button");
    cerrarBoton.classList.add("popup-close");
    cerrarBoton.type = "button";
    cerrarBoton.setAttribute("aria-label", "Cerrar");
    cerrarBoton.innerHTML = "&times;";
    cerrarBoton.addEventListener("click", cerrarPopUp);

    popUp.addEventListener("click", (event) => {
        if (event.target === popUp) {
            cerrarPopUp();
        }
    });

    document.addEventListener("keydown", cerrarConEscape);

    contenidoPopUp.appendChild(cerrarBoton);

    // =========================================================
    // TÍTULO
    // =========================================================

    const titulo = document.createElement("h2");
    titulo.textContent = "Avistamiento de " + report.animalType;
    contenidoPopUp.appendChild(titulo);

    // =========================================================
    // SLIDER DE IMÁGENES
    // =========================================================

    const sliderContainer = document.createElement("ul");
    sliderContainer.classList.add("slider-container");
    contenidoPopUp.appendChild(sliderContainer);

    const slides = [];
    let imagenActual = 0;

    for (const imagePath of report.images) {
        const listItem = document.createElement("li");

        const imagen = document.createElement("img");
        imagen.src = resolveImageUrl(imagePath);
        imagen.alt = "Fotografía del avistamiento de " + report.animalType;

        listItem.appendChild(imagen);
        sliderContainer.appendChild(listItem);
        slides.push(listItem);
    }

    if (slides.length > 0) {
        slides[0].classList.add("active");
    }

    // =========================================================
    // BOTONES DEL SLIDER
    // =========================================================

    function mostrarImagen(nuevoIndice) {
        slides[imagenActual].classList.remove("active");
        imagenActual = nuevoIndice;
        slides[imagenActual].classList.add("active");
    }

    if (slides.length > 1) {
        const botonAnterior = document.createElement("button");
        botonAnterior.type = "button";
        botonAnterior.textContent = "‹";
        botonAnterior.setAttribute("aria-label", "Imagen anterior");
        botonAnterior.classList.add("slider-prev");

        const botonSiguiente = document.createElement("button");
        botonSiguiente.type = "button";
        botonSiguiente.textContent = "›";
        botonSiguiente.setAttribute("aria-label", "Imagen siguiente");
        botonSiguiente.classList.add("slider-next");

        sliderContainer.appendChild(botonAnterior);
        sliderContainer.appendChild(botonSiguiente);

        botonSiguiente.addEventListener("click", () => {
            mostrarImagen((imagenActual + 1) % slides.length);
        });

        botonAnterior.addEventListener("click", () => {
            mostrarImagen((imagenActual - 1 + slides.length) % slides.length);
        });
    }

    // =========================================================
    // DESCRIPCIÓN
    // =========================================================

    const descripcionContenedor = document.createElement("p");

    const descripcionBold = document.createElement("b");
    descripcionBold.textContent = "Descripción: ";

    const descripcionTexto = document.createTextNode(
        report.animalType +
        " de tamaño " +
        report.size.toLowerCase() +
        ". " +
        report.description
    );

    descripcionContenedor.appendChild(descripcionBold);
    descripcionContenedor.appendChild(descripcionTexto);
    contenidoPopUp.appendChild(descripcionContenedor);

    // =========================================================
    // ESTADO Y FECHA
    // =========================================================

    const estadoContenedor = document.createElement("p");

    const estadoBold = document.createElement("b");
    estadoBold.textContent = "Estado: ";

    const fechaReporte = new Date(report.createdAt).toLocaleString("es-MX", {
        dateStyle: "long",
        timeStyle: "short",
    });

    const estadoTexto = document.createTextNode(
        (report.found ? "Encontrado" : "No encontrado") +
        " · Publicado el " +
        fechaReporte
    );

    estadoContenedor.appendChild(estadoBold);
    estadoContenedor.appendChild(estadoTexto);
    contenidoPopUp.appendChild(estadoContenedor);

    // =========================================================
    // CÓMO LLEGAR
    // Enlace a Google Maps sin API key: abre la ruta en otra pestaña.
    // =========================================================

    const enlaceRuta = document.createElement("a");
    enlaceRuta.classList.add("button", "button--secondary");
    enlaceRuta.href =
        "https://www.google.com/maps/dir/?api=1&destination=" +
        report.latitude +
        "," +
        report.longitude;
    enlaceRuta.target = "_blank";
    enlaceRuta.rel = "noopener noreferrer";
    enlaceRuta.textContent = "Cómo llegar en Google Maps";
    contenidoPopUp.appendChild(enlaceRuta);

    document.body.appendChild(popUp);
}
