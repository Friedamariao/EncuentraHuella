import { resetDemoData } from "./data/reports-store.js";

// Atajo oculto: Alt + Shift + R restablece los reportes de ejemplo.
document.addEventListener("keydown", (event) => {
    const isShortcut = event.altKey && event.shiftKey && event.code === "KeyR";

    if (!isShortcut) {
        return;
    }

    event.preventDefault();

    const confirmado = window.confirm(
        "Se borrarán los reportes que agregaste y volverán los de ejemplo. ¿Continuar?"
    );

    if (confirmado) {
        resetDemoData();
        window.alert("Demo restablecida.");
    }
});
