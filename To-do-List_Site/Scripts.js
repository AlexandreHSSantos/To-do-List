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

let tarefas = [];

const formTarefa = document.getElementById("form-tarefa")
const inputTarefa = document.getElementById("input-tarefa")
const listaTarefas = document.getElementById("lista-tarefas")

function renderizarTarefas() {
    listaTarefas.innerHTML = "";
    
    for (const tarefa of tarefas) {
        const item = document.createElement("li");
        item.textContent = tarefa.titulo;
        listaTarefas.appendChild(item);
    }
}

formTarefa.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const titulo = inputTarefa.value.trim();

    if (titulo === ""){
        return;
    }
        const novaTarefa = {
            id: Date.now(),
            titulo: titulo,
            concluida: false
        };

        tarefas.push(novaTarefa);
        console.log("Tarefas na memória:", tarefas);

        renderizarTarefas();
        inputTarefa.value = "";
        inputTarefa.focus();
    
})