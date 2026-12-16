const botao = document.getElementById("botaoCalcular");

botao.addEventListener("click", function () {
    const conta = document.getElementById("valorConta").value;

    const gorjeta = conta / 10;

    const total = Number(conta) + gorjeta;

    document.getElementById("textoGorjeta").innerText = `R$ ${gorjeta.toFixed(2)}`;

    document.getElementById("textoTotal").innerText = `R$ ${total.toFixed(2)}`;

});