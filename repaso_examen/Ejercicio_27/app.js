let texto = document.getElementById("texto");
let btnCambiar = document.getElementById("btnCambiar");

btnCambiar.addEventListener("click", function() {
    texto.style.color = "white";
    texto.style.fontSize = "24px";
    texto.style.backgroundColor = "blue";

    console.log("Estilos modificados");
});