let nombre = document.getElementById("nombre");
let btnGuardar = document.getElementById("btnGuardar");
let resultado = document.getElementById("resultado");

function cargarNombre() {
    let nombreGuardado = localStorage.getItem("nombre");

    if (nombreGuardado != null) {
        nombre.value = nombreGuardado;
        resultado.textContent = "Nombre guardado: " + nombreGuardado;
        console.log("Nombre guardado: " + nombreGuardado);
    }
}

btnGuardar.addEventListener("click", function() {
    localStorage.setItem("nombre", nombre.value);
    resultado.textContent = "Nombre guardado: " + nombre.value;
    console.log("Nombre guardado: " + nombre.value);
});

cargarNombre();