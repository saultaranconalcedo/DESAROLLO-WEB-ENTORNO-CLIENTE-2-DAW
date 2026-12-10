function esMayorDeEdad(edad) {
    if (edad >= 18) {
        return true;
    } else {
        return false;
    }
}

let edad = 20;
let resultado = esMayorDeEdad(edad);

console.log(resultado);
document.getElementById("resultado").textContent = resultado;