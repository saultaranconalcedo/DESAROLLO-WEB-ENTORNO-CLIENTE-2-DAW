let num1 = 20;
let num2 = 10;

let suma = num1 + num2;
let resta = num1 - num2;
let multiplicacion = num1 * num2;
let division = num1 / num2;
let resto = num1 % num2

console.log("Suma: " +suma);
console.log("Resta: " +resta);
console.log("Multiplicacion: " +multiplicacion);
console.log("division: " +division);
console.log("resto: " +resto);

document.getElementById("operaciones").textContent = "Suma = " +suma + " - Resta = " + resta + " - Multiplicacion = " +multiplicacion + " - Division = " +division + " - Resto = " +resto;
