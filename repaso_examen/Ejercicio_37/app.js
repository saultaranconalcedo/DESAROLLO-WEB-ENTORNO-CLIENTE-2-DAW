let formulario = document.getElementById("formulario");
let nombre = document.getElementById("nombre");
let edad = document.getElementById("edad");
let ciudad = document.getElementById("ciudad");
let resultado = document.getElementById("resultado");

function cargarDatos() {
    let nombreGuardado = localStorage.getItem("nombre");
    let edadGuardada = localStorage.getItem("edad");
    let ciudadGuardada = localStorage.getItem("ciudad");

    if (nombreGuardado != null) {
        nombre.value = nombreGuardado;
    }

    if (edadGuardada != null) {
        edad.value = edadGuardada;
    }

    if (ciudadGuardada != null) {
        ciudad.value = ciudadGuardada;
    }

    if (nombreGuardado != null || edadGuardada != null || ciudadGuardada != null) {
        let datos = "Nombre: " + nombre.value + "<br>" +
            "Edad: " + edad.value + "<br>" +
            "Ciudad: " + ciudad.value;

        resultado.innerHTML = datos;
        console.log(datos);
    }
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    localStorage.setItem("nombre", nombre.value);
    localStorage.setItem("edad", edad.value);
    localStorage.setItem("ciudad", ciudad.value);

    let datos = "Nombre: " + nombre.value + "<br>" +
        "Edad: " + edad.value + "<br>" +
        "Ciudad: " + ciudad.value;

    resultado.innerHTML = datos;
    console.log(datos);
});

cargarDatos();