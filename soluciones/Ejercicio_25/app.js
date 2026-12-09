function mayor(numero1, numero2) {
    if (numero1 > numero2) {
        return numero1;
    } else {
        return numero2;
    }
}

let numeroMayor = mayor(15, 23);

console.log("El número mayor es: " + numeroMayor);
document.getElementById("resultado").textContent = "El número mayor es: " + numeroMayor;