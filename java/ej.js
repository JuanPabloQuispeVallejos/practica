function convertir() {
    let num = document.getElementById('num-dec').value;
    let txt = document.getElementById('resultado-calc');

    if (num === "") {
        txt.innerText = "Ingresa un número primero.";
        return;
    }

    let binario = parseInt(num, 10).toString(2);
    txt.innerText = "Resultado Binario: " + binario;
}
