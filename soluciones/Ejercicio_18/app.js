const nombres = [
    "Juan",
    "María",
    "Pedro",
    "Ana",
    "Luis"
];

let lista = "";
let nombresTexto = "";

for (let i = 0; i < nombres.length; i++) {
    lista = lista + "<li>" + nombres[i] + "</li>";
    nombresTexto = nombresTexto + nombres[i];
    if (i < nombres.length - 1) {
        nombresTexto = nombresTexto + ", ";
    }
}

document.getElementById("listaNombres").innerHTML = lista;
console.log("Nombres: " + nombresTexto);
document.getElementById("resultado").textContent = "Nombres: " + nombresTexto;