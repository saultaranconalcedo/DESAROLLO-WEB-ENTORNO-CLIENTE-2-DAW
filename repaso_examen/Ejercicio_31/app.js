let btnContador = document.getElementById("btnContador");
let contador = document.getElementById("contador");
let numero = 0;

btnContador.addEventListener("click", function() {
    numero++;
    contador.textContent = numero;
    console.log(numero);
});