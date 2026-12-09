const nombres = ["Ana", "Carlos", "María", "Pedro", "Luis"];
const nombreBuscado = "Carlos";
let existe = false;

for (let i = 0; i < nombres.length; i++) {
    if (nombres[i] == nombreBuscado) {
        existe = true;
    }
}

let mensaje = "";

if (existe) {
    mensaje = "El alumno existe";
} else {
    mensaje = "El alumno no existe";
}

console.log(mensaje);
document.getElementById("resultado").textContent = mensaje;