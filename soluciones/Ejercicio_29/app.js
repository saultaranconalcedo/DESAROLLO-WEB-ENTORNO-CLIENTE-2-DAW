document.getElementById("formulario").addEventListener("submit", function (event) {
    event.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let apellidos = document.getElementById("apellidos").value;
    let edad = document.getElementById("edad").value;
    let email = document.getElementById("email").value;
    let datos = "Nombre: " + nombre + " | Apellidos: " + apellidos + " | Edad: " + edad + " | Email: " + email;

    console.log(datos);
    document.getElementById("resultado").textContent = datos;
});