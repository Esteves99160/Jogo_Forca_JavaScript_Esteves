let palavras = [
    "banana",
    "computador",
    "javascript",
    "escola",
    "programacao",
    "teclado",
    "internet",
    "celular",
    "desenvolvimento",
    "mouse",
    "monitor",
    "professor",
    "aventura",
    "tecnologia",
    "amizade"
];

let tentativasRestantes = 6;
let codigoOculto = [];
let letrasUtilizadas = [];

let numeroAleatorio = Math.floor(Math.random() * palavras.length);
let palavraSecreta = palavras[numeroAleatorio];

for (let i = 0; i < palavraSecreta.length; i++) {
    codigoOculto.push("*");
}

let codigo = document.querySelector("#codigo");

codigo.innerHTML = codigoOculto.join(" ");

let telaTentativas = document.querySelector("#tentativas");
let telaDescartados = document.querySelector("#descartados");
let CampoDigito = document.querySelector("#campo-digito");
let btnTestar = document.querySelector("#btn-testar");
let statusMensagem = document.querySelector("#status");
let partesBoneco = document.querySelectorAll(".parte");

btnTestar.addEventListener("click", testarCodigo);

function testarCodigo() {

    let digito = CampoDigito.value.toLowerCase();

    CampoDigito.value = "";
    CampoDigito.focus();

    if (digito == "") {
        return;
    }

    if (!/^[a-z]$/.test(digito)) {
        statusMensagem.innerHTML = "Digite apenas uma letra!";
        return;
    }

    if (letrasUtilizadas.includes(digito)) {
        statusMensagem.innerHTML = "Você já tentou essa letra!";
        return;
    }

    letrasUtilizadas.push(digito);

    let encontrou = false;

    for (let i = 0; i < palavraSecreta.length; i++) {

        if (palavraSecreta[i] == digito) {

            codigoOculto[i] = digito;

            encontrou = true;
        }
    }

    telaDescartados.innerHTML = letrasUtilizadas.join(" - ");

    if (encontrou) {

        codigo.innerHTML = codigoOculto.join(" ");

        statusMensagem.innerHTML = "Você acertou uma letra!";

    } else {

        tentativasRestantes--;

        telaTentativas.innerHTML = tentativasRestantes;

        statusMensagem.innerHTML = "Letra incorreta! Você perdeu uma vida.";

        let parteAtual = 6 - tentativasRestantes - 1;

        partesBoneco[parteAtual].style.display = "block";
    }

    if (tentativasRestantes == 0) {

        statusMensagem.innerHTML =
        "❌ Você perdeu! A palavra era: " + palavraSecreta;

        btnTestar.disabled = true;

        CampoDigito.disabled = true;

    } else if (!codigoOculto.includes("*")) {

        statusMensagem.innerHTML =
        "🏆 Parabéns! Você venceu!";

        btnTestar.disabled = true;

        CampoDigito.disabled = true;
    }

}