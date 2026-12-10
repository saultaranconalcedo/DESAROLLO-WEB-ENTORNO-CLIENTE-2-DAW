const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let paresConBucle = [];
let paresSegundaVersion = [];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 == 0) {
        paresConBucle.push(numeros[i]);
    }
}

function filtrarPares(array) {
    let pares = [];

    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 == 0) {
            pares.push(array[i]);
        }
    }

    return pares;
}

paresSegundaVersion = filtrarPares(numeros);

console.log("Pares con bucle: " + paresConBucle);
console.log("Pares con segunda versión: " + paresSegundaVersion);
document.getElementById("resultado").innerHTML = "Pares con bucle: " + paresConBucle + "<br>" + "Pares con segunda versión: " + paresSegundaVersion;