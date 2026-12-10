function calcularIVA(precio, porcentaje) {
    let importeIVA = precio * porcentaje / 100;
    return importeIVA;
}

let resultado = calcularIVA(100, 21);

console.log(resultado);
document.getElementById("resultado").textContent = resultado;