const botoesNav = document.querySelectorAll(".btn-nav");
const abas = document.querySelectorAll(".aba")

function abrirAba(idDaAba, botaoClicado) {
    for (const aba of abas) {
         aba.classList.remove("ativa");
    }

    for (const botao of botoesNav) {
        botao.classList.remove("ativa")
    }

    const abaEscolhida = document.getElementById(idDaAba);
    abaEscolhida.classList.add("ativa");
    botaoClicado.classList.add("ativa");
}

for (const botao of botoesNav) {
    botao.addEventListener("click", function () {
        const idAlvo = botao.dataset.aba;
        console.log("Trocando para:", idAlvo);
        abrirAba(idAlvo, botao);
        
    });
}