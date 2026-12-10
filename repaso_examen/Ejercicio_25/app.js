function mayor(numero1, numero2) {
    if (numero1 > numero2) {
        return numero1;
    } else {
        return numero2;
    }
}

let resultado = mayor(12, 25);

console.log(resultado);
document.getElementById("resultado").textContent = "El número mayor es: " + resultado;