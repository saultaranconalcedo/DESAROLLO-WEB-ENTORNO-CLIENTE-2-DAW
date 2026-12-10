let nombre = document.getElementById("nombre");
let resultado = document.getElementById("resultado");

nombre.addEventListener("input", function() {
    let mensaje = "Has escrito: " + nombre.value;
    resultado.textContent = mensaje;
    console.log(mensaje);
});