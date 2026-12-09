const numeros = [12, 5, 28, 9, 17, 3, 21, 14, 8, 30];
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
let textoResultado = "Suma: " + suma + " | Media: " + media + " | Mayor: " + mayor + " | Menor: " + menor;

console.log(textoResultado);
document.getElementById("resultado").textContent = textoResultado;