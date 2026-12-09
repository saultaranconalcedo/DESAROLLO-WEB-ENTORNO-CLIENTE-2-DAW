document.getElementById("titulo").textContent = "Título modificado";
document.getElementById("mensaje").textContent = "Mensaje modificado mediante JavaScript";

let textoResultado = document.getElementById("titulo").textContent + " | " + document.getElementById("mensaje").textContent;

console.log(textoResultado);
document.getElementById("resultado").textContent = textoResultado;