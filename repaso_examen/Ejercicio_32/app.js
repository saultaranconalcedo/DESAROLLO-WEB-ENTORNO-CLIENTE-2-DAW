let btnDobleClic = document.getElementById("btnDobleClic");
let resultado = document.getElementById("resultado");

btnDobleClic.addEventListener("dblclick", function() {
    resultado.textContent = "Has hecho doble clic.";
    console.log("Has hecho doble clic.");
});