const upload_field_title = document.getElementById("upload-field-title");
const upload_field_description = document.getElementById("upload-field__description");
const animal_photo = document.getElementById("animal-photo");

animal_photo.addEventListener ("change", function () {
    const cantidad = this.files.length;

    if (cantidad === 1) {
        upload_field_title.textContent = "Archivo seleccionado";
        upload_field_description.textContent = this.files[0].name;
    }

    if (cantidad > 1) {
        upload_field_title.textContent = "Archivos seleccionados";
        upload_field_description.textContent = cantidad + " archivos";
    }

    if (cantidad === 0) {
        upload_field_title.textContent = "Sube una foto al reporte";
    }
});