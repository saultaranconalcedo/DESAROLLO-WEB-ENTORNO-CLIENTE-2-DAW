let texto = document.getElementById("texto");
let btnOcultar = document.getElementById("btnOcultar");
let btnMostrar = document.getElementById("btnMostrar");

btnOcultar.addEventListener("click", function() {
    texto.style.display = "none";
    console.log("Texto oculto");
});

btnMostrar.addEventListener("click", function() {
    texto.style.display = "block";
    console.log("Texto mostrado");
});