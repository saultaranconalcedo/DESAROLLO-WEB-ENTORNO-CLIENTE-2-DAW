const nombres = ["Ana", "Luis", "Carlos", "Marta", "Mario"];
const nombreBuscado = "Carlos";
let encontrado = false;

for(i = 0; i < nombres.length; i++){
    if (nombres[i] == nombreBuscado){
        encontrado = true;
    }
}

if(encontrado == true){
    console.log("El alumno si esta en la lista")
    document.getElementById("resultado").textContent = "El alumno si esta en la lista"
} else{
    console.log("El alumno no esta en la lista")
    document.getElementById("resultado").textContent = "El alumno no esta en la lista"
}