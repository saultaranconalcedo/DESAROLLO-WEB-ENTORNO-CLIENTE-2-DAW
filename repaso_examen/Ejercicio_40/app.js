let alumnos = [];
let filtroActual = "todos";
let alumnoEditando = null;

let formularioAlumno = document.getElementById("formularioAlumno");
let nombre = document.getElementById("nombre");
let apellidos = document.getElementById("apellidos");
let edad = document.getElementById("edad");
let curso = document.getElementById("curso");
let nota = document.getElementById("nota");
let buscar = document.getElementById("buscar");
let btnGuardar = document.getElementById("btnGuardar");
let btnTodos = document.getElementById("btnTodos");
let btnAprobados = document.getElementById("btnAprobados");
let btnSuspensos = document.getElementById("btnSuspensos");
let estadisticas = document.getElementById("estadisticas");
let resultado = document.getElementById("resultado");
let tablaAlumnos = document.getElementById("tablaAlumnos");

function cargarAlumnos() {
    let datosGuardados = localStorage.getItem("alumnos");

    if (datosGuardados != null) {
        alumnos = JSON.parse(datosGuardados);
    }

    listarAlumnos();
}

function guardarAlumnos() {
    localStorage.setItem("alumnos", JSON.stringify(alumnos));
}

function crearAlumno() {
    let nuevoId = 1;

    if (alumnos.length > 0) {
        nuevoId = alumnos[alumnos.length - 1].id + 1;
    }

    let nuevoAlumno = {
        id: nuevoId,
        nombre: nombre.value,
        apellidos: apellidos.value,
        edad: Number(edad.value),
        curso: curso.value,
        nota: Number(nota.value)
    };

    alumnos.push(nuevoAlumno);
    guardarAlumnos();
    resultado.textContent = "Alumno creado correctamente.";
    console.log("Alumno creado:", nuevoAlumno);
    listarAlumnos();
}

function listarAlumnos() {
    tablaAlumnos.innerHTML = "";
    let textoBuscado = buscar.value.toLowerCase();

    for (let i = 0; i < alumnos.length; i++) {
        let nombreCompleto = alumnos[i].nombre + " " + alumnos[i].apellidos;
        let coincideBusqueda = nombreCompleto.toLowerCase().indexOf(textoBuscado) != -1;
        let coincideFiltro = true;

        if (filtroActual == "aprobados" && alumnos[i].nota < 5) {
            coincideFiltro = false;
        }

        if (filtroActual == "suspensos" && alumnos[i].nota >= 5) {
            coincideFiltro = false;
        }

        if (coincideBusqueda && coincideFiltro) {
            let fila = document.createElement("tr");
            fila.innerHTML = "<td>" + alumnos[i].id + "</td>" +
                "<td>" + alumnos[i].nombre + "</td>" +
                "<td>" + alumnos[i].apellidos + "</td>" +
                "<td>" + alumnos[i].edad + "</td>" +
                "<td>" + alumnos[i].curso + "</td>" +
                "<td>" + alumnos[i].nota + "</td>" +
                "<td><button class='editar'>Editar</button> <button class='eliminar'>Eliminar</button></td>";

            let btnEditar = fila.querySelector(".editar");
            let btnEliminar = fila.querySelector(".eliminar");

            btnEditar.addEventListener("click", function() {
                editarAlumno(alumnos[i].id);
            });

            btnEliminar.addEventListener("click", function() {
                eliminarAlumno(alumnos[i].id);
            });

            tablaAlumnos.appendChild(fila);
        }
    }

    calcularMedia();
}

function buscarAlumno() {
    listarAlumnos();
    console.log("Búsqueda realizada:", buscar.value);
}

function editarAlumno(id) {
    for (let i = 0; i < alumnos.length; i++) {
        if (alumnos[i].id == id) {
            alumnoEditando = alumnos[i].id;
            nombre.value = alumnos[i].nombre;
            apellidos.value = alumnos[i].apellidos;
            edad.value = alumnos[i].edad;
            curso.value = alumnos[i].curso;
            nota.value = alumnos[i].nota;
            btnGuardar.textContent = "Actualizar alumno";
            resultado.textContent = "Modificando el alumno con ID " + id;
            console.log("Editando alumno:", alumnos[i]);
        }
    }
}

function actualizarAlumno() {
    for (let i = 0; i < alumnos.length; i++) {
        if (alumnos[i].id == alumnoEditando) {
            alumnos[i].nombre = nombre.value;
            alumnos[i].apellidos = apellidos.value;
            alumnos[i].edad = Number(edad.value);
            alumnos[i].curso = curso.value;
            alumnos[i].nota = Number(nota.value);
            guardarAlumnos();
            resultado.textContent = "Alumno actualizado correctamente.";
            console.log("Alumno actualizado:", alumnos[i]);
        }
    }

    alumnoEditando = null;
    btnGuardar.textContent = "Guardar alumno";
    limpiarFormulario();
    listarAlumnos();
}

function eliminarAlumno(id) {
    let confirmar = confirm("¿Estás seguro de eliminar este alumno?");

    if (confirmar) {
        for (let i = 0; i < alumnos.length; i++) {
            if (alumnos[i].id == id) {
                alumnos.splice(i, 1);
                guardarAlumnos();
                resultado.textContent = "Alumno eliminado correctamente.";
                console.log("Alumno eliminado:", id);
            }
        }

        listarAlumnos();
    }
}

function filtrarAlumnos(filtro) {
    filtroActual = filtro;
    listarAlumnos();
    console.log("Filtro aplicado:", filtro);
}

function calcularMedia() {
    let sumaNotas = 0;

    for (let i = 0; i < alumnos.length; i++) {
        sumaNotas = sumaNotas + alumnos[i].nota;
    }

    let media = 0;

    if (alumnos.length > 0) {
        media = sumaNotas / alumnos.length;
    }

    estadisticas.textContent = "Número de alumnos: " + alumnos.length + " | Nota media: " + media.toFixed(2);
    console.log(estadisticas.textContent);
}

function limpiarFormulario() {
    nombre.value = "";
    apellidos.value = "";
    edad.value = "";
    curso.value = "";
    nota.value = "";
}

formularioAlumno.addEventListener("submit", function(event) {
    event.preventDefault();

    if (alumnoEditando == null) {
        crearAlumno();
    } else {
        actualizarAlumno();
    }

    limpiarFormulario();
});

buscar.addEventListener("input", buscarAlumno);

btnTodos.addEventListener("click", function() {
    filtrarAlumnos("todos");
});

btnAprobados.addEventListener("click", function() {
    filtrarAlumnos("aprobados");
});

btnSuspensos.addEventListener("click", function() {
    filtrarAlumnos("suspensos");
});

cargarAlumnos();