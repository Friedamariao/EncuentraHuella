import { addReport, DEFAULT_LOCATION } from "./data/reports-store.js";

const form = document.querySelector(".report-form");
const photoInput = document.getElementById("animal-photo");
const latitudeInput = document.getElementById("latitud");
const longitudeInput = document.getElementById("longitud");
const submitButton = form.querySelector('button[type="submit"]');

// Las fotos se reducen para que ocupen poco espacio en el navegador.
const MAX_IMAGE_SIDE = 800;
const IMAGE_QUALITY = 0.75;

/**
 * Lee un archivo de imagen, lo reduce a MAX_IMAGE_SIDE píxeles por lado
 * y lo devuelve como data URL (JPEG).
 */
function fileToResizedDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onerror = () => reject(new Error("No se pudo leer " + file.name));

        reader.onload = () => {
            const image = new Image();

            image.onerror = () =>
                reject(new Error(file.name + " no es una imagen válida."));

            image.onload = () => {
                const scale = Math.min(
                    1,
                    MAX_IMAGE_SIDE / Math.max(image.width, image.height)
                );

                const canvas = document.createElement("canvas");
                canvas.width = Math.round(image.width * scale);
                canvas.height = Math.round(image.height * scale);

                const context = canvas.getContext("2d");
                context.drawImage(image, 0, 0, canvas.width, canvas.height);

                resolve(canvas.toDataURL("image/jpeg", IMAGE_QUALITY));
            };

            image.src = reader.result;
        };

        reader.readAsDataURL(file);
    });
}

/**
 * Usa la ubicación detectada por get_location.js. Si el usuario no dio
 * permiso, usa el centro de San Luis Potosí con una pequeña variación
 * para que los reportes de la demo no queden todos encimados.
 */
function getReportLocation() {
    const latitude = parseFloat(latitudeInput.value);
    const longitude = parseFloat(longitudeInput.value);

    if (!Number.isNaN(latitude) && !Number.isNaN(longitude)) {
        return { latitude, longitude };
    }

    const randomOffset = () => (Math.random() - 0.5) * 0.03;

    return {
        latitude: DEFAULT_LOCATION.latitude + randomOffset(),
        longitude: DEFAULT_LOCATION.longitude + randomOffset(),
    };
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    submitButton.disabled = true;
    submitButton.textContent = "Publicando...";

    try {
        const images = await Promise.all(
            Array.from(photoInput.files).map(fileToResizedDataUrl)
        );

        const location = getReportLocation();

        addReport({
            latitude: location.latitude,
            longitude: location.longitude,
            animalType: document.getElementById("animal-type").value,
            size: document.getElementById("animal-size").value,
            description:
                document.getElementById("animal-description").value.trim() ||
                "Sin descripción.",
            images,
        });

        window.location.href = "./sightings.html";
    } catch (error) {
        console.error("No se pudo publicar el reporte:", error);
        alert(
            "No se pudo publicar el reporte. Prueba con fotos más pequeñas.\n\n" +
            error.message
        );

        submitButton.disabled = false;
        submitButton.textContent = "Publicar reporte";
    }
});
