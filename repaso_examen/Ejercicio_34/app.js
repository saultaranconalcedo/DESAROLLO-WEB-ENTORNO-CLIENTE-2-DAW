const alumnos = [
    {
        id: 1,
        nombre: "Juan",
        apellidos: "García López",
        edad: 20,
        curso: "2DAW"
    }
];

let nombre = document.getElementById(nombre);
let apellidos = document.getElementById(apellidos);
let edad = document.getElementById(edad);
let curso = document.getElementById(curso);

let btnCrear = document.getElementById(btnCrear);
let btnBuscar = document.getElementById(btnBuscar);
let btnMostrar = document.getElementById(btnMostrar);

let buscarId = document.getElementById(buscarId);
let resultado = document.getElementById(resultado);
let tablaAlumnos = document.getElementById(tablaAlumnos);

function crearAlumno(){
    let nuevoAlumno = {
        id: alumnos.length + 1,
        nombre: nombre.value,
        apellidos: apellidos,
        edad: Number(edad.value),
        curso: curso.value,
    };

    alumnos.push(nuevoAlumno);

    listarAlumnos();

    nombre.value = "";
    apellidos.value = "";
    edad.value = "";
    curso.value = "";
}

function listarAlumnos(){

tablaAlumnos.innerHTML = "";

for (let i = 0; i < alumnos.length; i++){
    let fila = document.createElement("tr");
    fila.innerHTML = `
            <td>${alumnos[i].id}</td>
            <td>${alumnos[i].nombre}</td>
            <td>${alumnos[i].apellidos}</td>
            <td>${alumnos[i].edad}</td>
            <td>${alumnos[i].curso}</td>
            <td>

            <button onclick="actualizarAlumno(${alumnos[i].id})">
                Modificar
            </button>

            <button onclick="eliminarAlumno(${alumnos[i].id})">
                Eliminar
            </button>

            </td>
        `;

    tablaAlumnos.appendChild(fila);
    }
}

function buscarAlumno() {

    let id = Number(buscarId.value);

    let alumno = alumnos.find(function(alumno) {
        return alumno.id === id;
    });

    if (alumno) {

        resultado.textContent =
            "Alumno encontrado: " +
            alumno.nombre + " " +
            alumno.apellidos;

    } else {

        resultado.textContent = "Alumno no encontrado";

    }
}

function actualizarAlumno(id) {

    let alumno = alumnos.find(function(alumno) {
        return alumno.id === id;
    });

    if (alumno) {

        let nuevoNombre = prompt("Introduce el nuevo nombre:");

        let nuevosApellidos = prompt("Introduce los nuevos apellidos:");

        let nuevaEdad = prompt("Introduce la nueva edad:");

        let nuevoCurso = prompt("Introduce el nuevo curso:");

        if (nuevoNombre !== null && nuevosApellidos !== null && nuevaEdad !== null && nuevoCurso !== null) {

            alumno.nombre = nuevoNombre;
            alumno.apellidos = nuevosApellidos;
            alumno.edad = Number(nuevaEdad);
            alumno.curso = nuevoCurso;

            listarAlumnos();
        }
    }
}

function eliminarAlumno(id) {

    let indice = alumnos.findIndex(function(alumno) {
        return alumno.id === id;
    });

    if (indice !== -1) {

        alumnos.splice(indice, 1);

        listarAlumnos();
    }
}

btnCrear.addEventListener("click", crearAlumno);

btnBuscar.addEventListener("click", buscarAlumno);

btnMostrar.addEventListener("click", function() {

    resultado.textContent = "";

    listarAlumnos();

});

listarAlumnos();