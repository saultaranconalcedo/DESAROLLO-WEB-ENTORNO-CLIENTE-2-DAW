function saludar(nombre) {
    let mensaje = "Hola, " + nombre;
    console.log(mensaje);
    document.getElementById("resultado").textContent = mensaje;
}

saludar("Hola, Salvador");