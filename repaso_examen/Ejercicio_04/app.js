function celsiusAFahrenheit(celsius){
let fahrenheit = celsius * 9 / 5 + 32
return fahrenheit;
}

let celsius = 25;
let resultado = celsiusAFahrenheit(celsius);

console.log(celsius + " ºC son " +resultado + " ºF");
document.getElementById("resultado").textContent = celsius + " ºC son " + resultado + " ºF";
