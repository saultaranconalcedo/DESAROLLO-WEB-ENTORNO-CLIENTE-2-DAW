const numeros = [10, 20, 5, 8, 12, 30, 4, 15, 25, 1];

let suma = 0;
let mayor = numeros[0];
let menor = numeros[0];

for(let i = 0; i < numeros.length; i++){
suma = suma + numeros[i];

if (numeros[i] > mayor){
    mayor = numeros[i];
}

if (numeros[i] < menor){
    menos = numeros[i];
}
}

let media = suma / numeros.length;
console.log("La suma es: " + suma);
console.log("la media es: " + media);
console.log("El mayor es: " + mayor);
console.log("El menor es: " + menor);

document.getElementById("resultado").innerHTML = "Suma: " + suma + "<br>" + "Media: " + media + "<br>" + "Mayor: " + mayor + "<br>" + "Menor: " + menor;