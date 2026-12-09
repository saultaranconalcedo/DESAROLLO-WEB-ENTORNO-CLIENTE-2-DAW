let pares = 0;
let impares = 0;
let multiplos5 = 0;

for (let i = 1; i <= 100; i++) {

    if (i % 2 == 0) {
        pares++;
    } else {
        impares++;
    }

    if (i % 5 == 0) {
        multiplos5++;
    }
}

console.log("Pares: " + pares);
console.log("Impares: " + impares);
console.log("Múltiplos de 5: " + multiplos5);

document.getElementById("resultado").innerHTML = "Pares: " + pares + " | " + "Impares: " + impares + " | " +"Multiplos de 5: " + multiplos5;