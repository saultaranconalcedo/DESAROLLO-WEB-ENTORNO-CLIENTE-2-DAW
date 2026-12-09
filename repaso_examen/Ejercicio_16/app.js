const numero = 5;
let factorial = 1;

for(i = 1; i<=5; i++){
factorial = factorial * i
}
console.log("El factorial de " + numero + " es: " + factorial);
document.getElementById("resultado").textContent = "El factorial de " + numero + " es: " + factorial