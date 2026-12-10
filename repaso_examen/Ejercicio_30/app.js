let formulario = document.getElementById("formulario");
let nombre = document.getElementById("nombre");
let apellidos = document.getElementById("apellidos");
let edad = document.getElementById("edad");
let email = document.getElementById("email");
let errorNombre = document.getElementById("errorNombre");
let errorApellidos = document.getElementById("errorApellidos");
let errorEdad = document.getElementById("errorEdad");
let errorEmail = document.getElementById("errorEmail");
let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nombreValido = true;
    let apellidosValidos = true;
    let edadValida = true;
    let emailValido = true;

    errorNombre.textContent = "";
    errorApellidos.textContent = "";
    errorEdad.textContent = "";
    errorEmail.textContent = "";
    resultado.textContent = "";

    if (nombre.value == "") {
        errorNombre.textContent = "❌ El nombre es obligatorio.";
        nombreValido = false;
    }

    if (apellidos.value == "") {
        errorApellidos.textContent = "❌ Los apellidos son obligatorios.";
        apellidosValidos = false;
    }

    if (Number(edad.value) < 18 || Number(edad.value) > 100) {
        errorEdad.textContent = "❌ La edad debe estar entre 18 y 100.";
        edadValida = false;
    }

    if (email.value == "") {
        errorEmail.textContent = "❌ El email es obligatorio.";
        emailValido = false;
    } else if (email.value.indexOf("@") == -1 || email.value.indexOf(".") == -1) {
        errorEmail.textContent = "❌ Introduce un email válido.";
        emailValido = false;
    }

    if (nombreValido && apellidosValidos && edadValida && emailValido) {
        resultado.textContent = "Formulario enviado correctamente.";
        console.log("Formulario enviado correctamente.");
    } else {
        console.log("Formulario con errores.");
    }
});