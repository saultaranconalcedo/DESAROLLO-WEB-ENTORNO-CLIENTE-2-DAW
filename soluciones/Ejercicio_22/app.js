function saludar(nombre) {
    return "Hola, " + nombre;
}

let saludo = saludar("Salvador");

console.log(saludo);
document.getElementById("resultado").textContent = saludo;