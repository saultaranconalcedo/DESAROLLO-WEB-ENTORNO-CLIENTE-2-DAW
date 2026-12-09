let num1 = 12;
let num2 = 25;
let num3 = 8;

if (num1 > num2 && num1 > num3) {
    document.getElementById("resultado").textContent = "El mayor es " + num1;
} else if (num2 > num1 && num2 > num3) {
    document.getElementById("resultado").textContent = "El mayor es " + num2;
} else {
    document.getElementById("resultado").textContent = "El mayor es " + num3;
}