const nombres = [
    "Juan",
    "María",
    "Pedro",
    "Ana",
    "Luis"
];

for(i = 0; i < nombres.length; i++){
    console.log(nombres[i]);
    document.getElementById("resultado").innerHTML += nombres[i] + "<br>";
}