document.getElementById("formulario").addEventListener("submit", function (event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let apellidos = document.getElementById("apellidos").value.trim();
    let edad = Number(document.getElementById("edad").value);
    let edadTexto = document.getElementById("edad").value;
    let email = document.getElementById("email").value.trim();
    let errorNombre = "";
    let errorApellidos = "";
    let errorEdad = "";
    let errorEmail = "";
    let hayErrores = false;

    if (nombre == "") {
        errorNombre = "❌ El nombre es obligatorio.";
        hayErrores = true;
    }

    if (apellidos == "") {
        errorApellidos = "❌ Los apellidos son obligatorios.";
        hayErrores = true;
    }

    if (edadTexto == "" || edad < 18 || edad > 100) {
        errorEdad = "❌ La edad debe estar entre 18 y 100.";
        hayErrores = true;
    }

    if (email == "") {
        errorEmail = "❌ El email es obligatorio.";
        hayErrores = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEmail = "❌ Introduce un email válido.";
        hayErrores = true;
    }

    document.getElementById("errorNombre").textContent = errorNombre;
    document.getElementById("errorApellidos").textContent = errorApellidos;
    document.getElementById("errorEdad").textContent = errorEdad;
    document.getElementById("errorEmail").textContent = errorEmail;

    if (errorNombre != "") {
        console.log(errorNombre);
    }

    if (errorApellidos != "") {
        console.log(errorApellidos);
    }

    if (errorEdad != "") {
        console.log(errorEdad);
    }

    if (errorEmail != "") {
        console.log(errorEmail);
    }

    let mensaje = "";

    if (hayErrores) {
        mensaje = "Revisa los errores del formulario.";
    } else {
        mensaje = "Formulario enviado correctamente.";
    }

    console.log(mensaje);
    document.getElementById("resultado").textContent = mensaje;
});