let suma = 0;

for(i = 1; i<= 100; i++){
suma = suma + i;
}

console.log("La suma total de todos los numeros del 1 al 100 es: " + suma);
document.getElementById("resultado").textContent = "La suma total es: " + suma;