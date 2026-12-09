const numero = 7;

for(i = 1; i <= 10; i++){
    let resultado = numero * 1;
    console.log(numero + " x " + i + " = " + resultado);
    document.getElementById("resultado").textContent += numero + " x " + i + " = " + resultado + " || ";
}