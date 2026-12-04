const nombre = "Saul";
const apellidos = "Tarancon Alcedo";
let edad = 19;
let ciudad = "San Fernando";
let altura = 1.8;
let esMayorDeEdad = true;

console.log("Nombre: " +nombre);
console.log("Apellidos: " +apellidos);
console.log("Edad: " +edad);
console.log("Ciudad: " +ciudad);
console.log("Altura: " +altura);
console.log("¿Es Mayor de Edad?: " +esMayorDeEdad);

document.getElementById("datos").textContent = "Nombre: " +nombre + " y tiene "+edad +" años";

