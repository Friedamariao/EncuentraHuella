if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            document.getElementById("latitud").value = position.coords.latitude;
            document.getElementById("longitud").value = position.coords.longitude;
        },

        (error) => {
            console.error(
                "Error obteniendo ubicación:",
                error.code,
                error.message
            );
        },

        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
} else {
    console.error(
        "Este navegador no soporta geolocalización."
    );
}