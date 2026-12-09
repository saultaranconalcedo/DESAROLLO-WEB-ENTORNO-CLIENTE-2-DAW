function calcularIVA(precio, porcentaje) {
    return precio * porcentaje / 100;
}

let iva = calcularIVA(100, 21);

console.log("El importe del IVA es: " + iva);
document.getElementById("resultado").textContent = "El importe del IVA es: " + iva;