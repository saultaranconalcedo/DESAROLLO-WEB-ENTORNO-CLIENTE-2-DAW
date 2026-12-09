function factorial(numero) {
    let resultado = 1;

    for (let i = 1; i <= numero; i++) {
        resultado = resultado * i;
    }

    return resultado;
}

let resultadoFactorial = factorial(5);

console.log("El factorial de 5 es: " + resultadoFactorial);
document.getElementById("resultado").textContent = "El factorial de 5 es: " + resultadoFactorial;