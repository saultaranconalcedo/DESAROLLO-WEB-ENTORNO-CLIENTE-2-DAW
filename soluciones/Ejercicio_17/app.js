let filas = 6;
let piramide = "";

for (let i = 1; i <= filas; i++) {
    for (let j = 1; j <= i; j++) {
        piramide = piramide + "*";
    }
    if (i < filas) {
        piramide = piramide + "\n";
    }
}

console.log(piramide);
document.getElementById("resultado").innerHTML = piramide.replace(/\n/g, "<br>");