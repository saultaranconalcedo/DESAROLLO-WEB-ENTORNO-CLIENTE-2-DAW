document.getElementById("btnOcultar").addEventListener("click", function () {
    document.getElementById("texto").style.display = "none";
    console.log("El texto está oculto.");
    document.getElementById("resultado").textContent = "El texto está oculto.";
});

document.getElementById("btnMostrar").addEventListener("click", function () {
    document.getElementById("texto").style.display = "block";
    console.log("El texto está visible.");
    document.getElementById("resultado").textContent = "El texto está visible.";
});