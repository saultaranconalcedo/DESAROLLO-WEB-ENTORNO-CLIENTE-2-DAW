let formulario = document.getElementById("formulario");
let nombre = document.getElementById("nombre");
let apellidos = document.getElementById("apellidos");
let edad = document.getElementById("edad");
let email = document.getElementById("email");
let resultado = document.getElementById("resultado");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let datos = "Nombre: " + nombre.value + "<br>" +
        "Apellidos: " + apellidos.value + "<br>" +
        "Edad: " + edad.value + "<br>" +
        "Email: " + email.value;

    console.log(datos);
    resultado.innerHTML = datos;
});