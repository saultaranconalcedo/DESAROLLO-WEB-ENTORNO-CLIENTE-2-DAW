const precio = 150;
const iva = 21;

let importe_iva = precio * iva /100;
let precio_final = precio + importe_iva;
let descuento = precio_final * 10 / 100;
let precio_con_descuento = precio_final - descuento;

document.getElementById("resultados").textContent = "Importe del IVA = " +importe_iva + " - Precio final = " +precio_final + " - Precio con un descuento del 10% = " +precio_con_descuento;
