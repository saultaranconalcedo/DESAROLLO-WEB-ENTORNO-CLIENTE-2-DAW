const producto = {
    id: 1,
    nombre: "Teclado",
    precio: 25.5,
    stock: 10
};

function mostrarProducto() {
    let datos = producto.nombre + "<br>" +
        "Precio: " + producto.precio + " €<br>" +
        "Stock: " + producto.stock + "<br>" +
        "Valor del stock: " + calcularValorStock() + " €";

    console.log(datos);
    document.getElementById("resultado").innerHTML = datos;
}

function calcularValorStock() {
    let valorStock = producto.precio * producto.stock;
    return valorStock;
}

function actualizarStock(nuevoStock) {
    producto.stock = nuevoStock;
    console.log("Stock actualizado: " + producto.stock);
    mostrarProducto();
}

mostrarProducto();