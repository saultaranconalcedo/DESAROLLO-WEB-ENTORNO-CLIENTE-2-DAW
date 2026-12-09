const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let paresBucle = [];

for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 == 0) {
        paresBucle[paresBucle.length] = numeros[i];
    }
}

let paresFiltro = numeros.filter(function (numero) {
    return numero % 2 == 0;
});

let textoBucle = "";
let textoFiltro = "";

for (let i = 0; i < paresBucle.length; i++) {
    textoBucle = textoBucle + paresBucle[i];
    if (i < paresBucle.length - 1) {
        textoBucle = textoBucle + ", ";
    }
}

for (let i = 0; i < paresFiltro.length; i++) {
    textoFiltro = textoFiltro + paresFiltro[i];
    if (i < paresFiltro.length - 1) {
        textoFiltro = textoFiltro + ", ";
    }
}

let textoResultado = "Pares con bucle: " + textoBucle + " | Pares con filter(): " + textoFiltro;

console.log(textoResultado);
document.getElementById("resultado").textContent = textoResultado;