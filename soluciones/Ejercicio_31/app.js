let contador = 0;

document.getElementById("btnContador").addEventListener("click", function () {
    contador++;
    document.getElementById("contador").textContent = contador;
    console.log("Contador: " + contador);
    document.getElementById("resultado").textContent = "Contador: " + contador;
});