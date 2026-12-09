const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let suma = 0;
let mayor = numeros[0];
let menor = numeros[0];

for (let i = 0; i < numeros.length; i++) {
    suma = suma + numeros[i];

    if (numeros[i] > mayor) {
        mayor = numeros[i];
    }

    if (numeros[i] < menor) {
        menor = numeros[i];
    }
}

let media = suma / numeros.length;

console.log("Suma: " + suma);
console.log("Media: " + media);
console.log("Mayor: " + mayor);
console.log("Menor: " + menor);

document.getElementById("resultado").innerHTML = 
    "Suma: " + suma + "<br>" +
    "Media: " + media + "<br>" +
    "Mayor: " + mayor + "<br>" +
    "Menor: " + menor;