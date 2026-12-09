let nota = 7.5;

if (nota < 0 || nota > 10) {
    document.getElementById("resultado").textContent = "Nota no valida";
} else if (nota < 5) {
    document.getElementById("resultado").textContent = "Suspenso";
} else if (nota < 6) {
    document.getElementById("resultado").textContent = "Aprobado";
} else if (nota < 7) {
    document.getElementById("resultado").textContent = "Bien";
} else if (nota < 9) {
    document.getElementById("resultado").textContent = "Notable";
} else {
    document.getElementById("resultado").textContent = "Sobresaliente";
}
