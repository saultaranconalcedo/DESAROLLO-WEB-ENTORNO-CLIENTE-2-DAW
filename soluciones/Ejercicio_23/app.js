function esMayorDeEdad(edad) {
    if (edad >= 18) {
        return true;
    } else {
        return false;
    }
}

let resultadoEdad = esMayorDeEdad(20);

console.log(resultadoEdad);
document.getElementById("resultado").textContent = resultadoEdad;