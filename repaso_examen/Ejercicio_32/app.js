document.getElementById("btnDobleClic").addEventListener("dblclick", function () {
    let mensaje = "Has hecho doble clic.";

    console.log(mensaje);
    document.getElementById("resultado").textContent = mensaje;
});