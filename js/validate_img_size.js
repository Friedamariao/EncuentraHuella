const inputImagen = document.getElementById("animal-photo");
const MAX_FILE_SIZE = 1024 * 1024 * 5; // 5 MB

inputImagen.addEventListener("change", () => {
    for (let x = 0; x < inputImagen.files.length; x++) {
        if (inputImagen.files[x].size > MAX_FILE_SIZE) {
            alert(
                "El archivo " + inputImagen.files[x].name + " excede el tamaño máximo permitido de 5 MB."
            );

            inputImagen.value = "";
            break;
        }
    }
});