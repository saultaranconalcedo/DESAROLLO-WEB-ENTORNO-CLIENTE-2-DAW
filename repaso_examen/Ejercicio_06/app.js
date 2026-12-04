let numero = 0;

if (numero < 0) {
    document.getElementById("resultado").textContent = "El numero es negativo";
} else if (numero > 0) {
    document.getElementById("resultado").textContent = "El numero es positivo";
} else {
    document.getElementById("resultado").textContent = "El numero es cero";
}