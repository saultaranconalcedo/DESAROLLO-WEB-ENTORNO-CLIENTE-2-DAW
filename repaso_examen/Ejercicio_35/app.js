const productos = [
    {
        id: 1,
        nombre: "Teclado",
        precio: 25.5,
        stock: 10,
        categoria: "Periféricos"
    }
];

let formularioProducto = document.getElementById("formularioProducto");
let nombre = document.getElementById("nombre");
let precio = document.getElementById("precio");
let stock = document.getElementById("stock");
let categoria = document.getElementById("categoria");
let btnGuardar = document.getElementById("btnGuardar");
let resultado = document.getElementById("resultado");
let tablaProductos = document.getElementById("tablaProductos");
let productoEditando = null;

function crearProducto() {
    let nuevoProducto = {
        id: productos.length + 1,
        nombre: nombre.value,
        precio: Number(precio.value),
        stock: Number(stock.value),
        categoria: categoria.value
    };

    productos.push(nuevoProducto);
    resultado.textContent = "Producto creado correctamente.";
    console.log("Producto creado:", nuevoProducto);
    listarProductos();
}

function listarProductos() {
    tablaProductos.innerHTML = "";

    for (let i = 0; i < productos.length; i++) {
        let fila = document.createElement("tr");
        fila.innerHTML = "<td>" + productos[i].id + "</td>" +
            "<td>" + productos[i].nombre + "</td>" +
            "<td>" + productos[i].precio + " €</td>" +
            "<td>" + productos[i].stock + "</td>" +
            "<td>" + productos[i].categoria + "</td>" +
            "<td><button class='editar'>Editar</button> <button class='eliminar'>Eliminar</button></td>";

        let btnEditar = fila.querySelector(".editar");
        let btnEliminar = fila.querySelector(".eliminar");

        btnEditar.addEventListener("click", function() {
            editarProducto(productos[i].id);
        });

        btnEliminar.addEventListener("click", function() {
            eliminarProducto(productos[i].id);
        });

        tablaProductos.appendChild(fila);
    }
}

function editarProducto(id) {
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id == id) {
            productoEditando = productos[i].id;
            nombre.value = productos[i].nombre;
            precio.value = productos[i].precio;
            stock.value = productos[i].stock;
            categoria.value = productos[i].categoria;
            btnGuardar.textContent = "Actualizar";
            resultado.textContent = "Modificando el producto con ID " + id;
            console.log("Editando producto:", productos[i]);
        }
    }
}

function actualizarProducto() {
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id == productoEditando) {
            productos[i].nombre = nombre.value;
            productos[i].precio = Number(precio.value);
            productos[i].stock = Number(stock.value);
            productos[i].categoria = categoria.value;
            resultado.textContent = "Producto actualizado correctamente.";
            console.log("Producto actualizado:", productos[i]);
        }
    }

    productoEditando = null;
    btnGuardar.textContent = "Guardar";
    listarProductos();
}

function eliminarProducto(id) {
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id == id) {
            productos.splice(i, 1);
            resultado.textContent = "Producto eliminado correctamente.";
            console.log("Producto eliminado:", id);
        }
    }

    listarProductos();
}

function limpiarFormulario() {
    nombre.value = "";
    precio.value = "";
    stock.value = "";
    categoria.value = "";
}

formularioProducto.addEventListener("submit", function(event) {
    event.preventDefault();

    if (productoEditando == null) {
        crearProducto();
    } else {
        actualizarProducto();
    }

    limpiarFormulario();
});

listarProductos();