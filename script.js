document.getElementById("registroForm").addEventListener("submit", function(e) {

    e.preventDefault();

    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    document.getElementById("mensajeExito").textContent = "";

    let valido = true;

    const nombre = document.getElementById("nombre").value.trim();
    const edad = document.getElementById("edad").value;
    const fecha = document.getElementById("fecha").value;
    const entrada = document.getElementById("entrada").value;
    const condiciones = document.getElementById("condiciones").checked;

    if (nombre.length < 3) {
        document.getElementById("errorNombre").textContent =
            "El nombre debe tener al menos 3 caracteres.";
        valido = false;
    }

    if (entrada === "Vip" && edad < 21) {
        document.getElementById("errorEdad").textContent =
            "Para entrada VIP debes tener al menos 21 años.";
        valido = false;
    }

    const hoy = new Date().toISOString().split("T")[0];
    if (fecha < hoy) {
        document.getElementById("errorFecha").textContent =
            "La fecha no puede ser anterior a hoy.";
        valido = false;
    }

    if (!condiciones) {
        document.getElementById("errorCondiciones").textContent =
            "Debes aceptar las condiciones.";
        valido = false;
    }

    if (valido) {
        document.getElementById("mensajeExito").textContent =
            "Formulario enviado correctamente";
    }

});