let contactos = [];

let formularioContacto = document.getElementById("formularioContacto");
let nombre = document.getElementById("nombre");
let telefono = document.getElementById("telefono");
let email = document.getElementById("email");
let buscar = document.getElementById("buscar");
let btnGuardar = document.getElementById("btnGuardar");
let resultado = document.getElementById("resultado");
let tablaContactos = document.getElementById("tablaContactos");
let contactoEditando = null;

function cargarContactos() {
    let datosGuardados = localStorage.getItem("contactos");

    if (datosGuardados != null) {
        contactos = JSON.parse(datosGuardados);
    }

    listarContactos();
}

function guardarContactos() {
    localStorage.setItem("contactos", JSON.stringify(contactos));
}

function crearContacto() {
    let nuevoId = 1;

    if (contactos.length > 0) {
        nuevoId = contactos[contactos.length - 1].id + 1;
    }

    let nuevoContacto = {
        id: nuevoId,
        nombre: nombre.value,
        telefono: telefono.value,
        email: email.value
    };

    contactos.push(nuevoContacto);
    guardarContactos();
    resultado.textContent = "Contacto creado correctamente.";
    console.log("Contacto creado:", nuevoContacto);
    listarContactos();
}

function listarContactos() {
    tablaContactos.innerHTML = "";

    for (let i = 0; i < contactos.length; i++) {
        let fila = document.createElement("tr");
        fila.innerHTML = "<td>" + contactos[i].id + "</td>" +
            "<td>" + contactos[i].nombre + "</td>" +
            "<td>" + contactos[i].telefono + "</td>" +
            "<td>" + contactos[i].email + "</td>" +
            "<td><button class='editar'>Editar</button> <button class='eliminar'>Eliminar</button></td>";

        let btnEditar = fila.querySelector(".editar");
        let btnEliminar = fila.querySelector(".eliminar");

        btnEditar.addEventListener("click", function() {
            actualizarContacto(contactos[i].id);
        });

        btnEliminar.addEventListener("click", function() {
            eliminarContacto(contactos[i].id);
        });

        tablaContactos.appendChild(fila);
    }
}

function buscarContacto() {
    let textoBuscado = buscar.value.toLowerCase();
    tablaContactos.innerHTML = "";

    for (let i = 0; i < contactos.length; i++) {
        let coincide = contactos[i].nombre.toLowerCase().indexOf(textoBuscado) != -1 ||
            contactos[i].telefono.indexOf(textoBuscado) != -1 ||
            contactos[i].email.toLowerCase().indexOf(textoBuscado) != -1;

        if (coincide) {
            let fila = document.createElement("tr");
            fila.innerHTML = "<td>" + contactos[i].id + "</td>" +
                "<td>" + contactos[i].nombre + "</td>" +
                "<td>" + contactos[i].telefono + "</td>" +
                "<td>" + contactos[i].email + "</td>" +
                "<td><button class='editar'>Editar</button> <button class='eliminar'>Eliminar</button></td>";

            let btnEditar = fila.querySelector(".editar");
            let btnEliminar = fila.querySelector(".eliminar");

            btnEditar.addEventListener("click", function() {
                editarContacto(contactos[i].id);
            });

            btnEliminar.addEventListener("click", function() {
                eliminarContacto(contactos[i].id);
            });

            tablaContactos.appendChild(fila);
        }
    }

    console.log("Búsqueda realizada:", textoBuscado);
}

function editarContacto(id) {
    for (let i = 0; i < contactos.length; i++) {
        if (contactos[i].id == id) {
            contactoEditando = contactos[i].id;
            nombre.value = contactos[i].nombre;
            telefono.value = contactos[i].telefono;
            email.value = contactos[i].email;
            btnGuardar.textContent = "Actualizar";
            resultado.textContent = "Modificando el contacto con ID " + id;
            console.log("Editando contacto:", contactos[i]);
        }
    }
}

function actualizarContacto(id) {
    if (contactoEditando == null) {
        editarContacto(id);
        return;
    }

    for (let i = 0; i < contactos.length; i++) {
        if (contactos[i].id == contactoEditando) {
            contactos[i].nombre = nombre.value;
            contactos[i].telefono = telefono.value;
            contactos[i].email = email.value;
            guardarContactos();
            resultado.textContent = "Contacto actualizado correctamente.";
            console.log("Contacto actualizado:", contactos[i]);
        }
    }

    contactoEditando = null;
    btnGuardar.textContent = "Guardar";
    limpiarFormulario();
    listarContactos();
}

function eliminarContacto(id) {
    for (let i = 0; i < contactos.length; i++) {
        if (contactos[i].id == id) {
            contactos.splice(i, 1);
            guardarContactos();
            resultado.textContent = "Contacto eliminado correctamente.";
            console.log("Contacto eliminado:", id);
        }
    }

    listarContactos();
}

function limpiarFormulario() {
    nombre.value = "";
    telefono.value = "";
    email.value = "";
}

formularioContacto.addEventListener("submit", function(event) {
    event.preventDefault();

    if (contactoEditando == null) {
        crearContacto();
    } else {
        actualizarContacto(contactoEditando);
    }

    limpiarFormulario();
});

buscar.addEventListener("input", buscarContacto);

cargarContactos();