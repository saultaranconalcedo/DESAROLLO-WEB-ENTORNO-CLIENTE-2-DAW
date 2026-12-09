document.getElementById("nombre").addEventListener("input", function () {
    let texto = "Has escrito: " + document.getElementById("nombre").value;

    console.log(texto);
    document.getElementById("resultado").textContent = texto;
});