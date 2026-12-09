document.getElementById("btnCambiar").addEventListener("click", function () {
    document.getElementById("resultado").style.color = "blue";
    document.getElementById("resultado").style.fontSize = "24px";
    document.body.style.backgroundColor = "lightyellow";

    console.log("Color, tamaño de letra y color de fondo modificados.");
    document.getElementById("resultado").textContent = "Color, tamaño de letra y color de fondo modificados.";
});