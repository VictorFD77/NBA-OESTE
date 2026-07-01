function preencherSelectTimes(timeIdSelecionado) {

    const select = document.getElementById("timeId");
    const times = Banco.listar("times");

    select.innerHTML = times
        .map(time => `<option value="${time.id}">${time.nome}</option>`)
        .join("");

    if (timeIdSelecionado) {
        select.value = timeIdSelecionado;
    }
}

const parametros = new URLSearchParams(window.location.search);
const idEdicao = parametros.get("id");

let arenaEmEdicao = null;

if (idEdicao) {
    arenaEmEdicao = Banco.buscarPorId("arenas", idEdicao);
}

preencherSelectTimes(arenaEmEdicao ? arenaEmEdicao.timeId : null);

if (arenaEmEdicao) {

    document.getElementById("titulo-form").textContent = "Editar Arena";
    document.getElementById("botao-salvar").textContent = "Salvar Alterações";

    document.getElementById("id").value = arenaEmEdicao.id;
    document.getElementById("nome").value = arenaEmEdicao.nome;
    document.getElementById("cidade").value = arenaEmEdicao.cidade;
    document.getElementById("estado").value = arenaEmEdicao.estado;
    document.getElementById("capacidade").value = arenaEmEdicao.capacidade;
    document.getElementById("inauguracao").value = arenaEmEdicao.inauguracao;
    document.getElementById("superficie").value = arenaEmEdicao.superficie;
    document.getElementById("descricao").value = arenaEmEdicao.descricao;
}

document.getElementById("form-arena")
    .addEventListener("submit", salvarArena);

function salvarArena(e) {

    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const timeId = parseInt(document.getElementById("timeId").value);
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();
    const capacidade = parseInt(document.getElementById("capacidade").value);
    const inauguracao = parseInt(document.getElementById("inauguracao").value);
    const superficie = document.getElementById("superficie").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if (nome === "") {
        alert("Digite o nome da arena.");
        return;
    }

    if (!timeId) {
        alert("Selecione um time.");
        return;
    }

    if (cidade === "") {
        alert("Digite a cidade.");
        return;
    }

    if (estado === "") {
        alert("Digite o estado.");
        return;
    }

    if (isNaN(capacidade) || capacidade <= 0) {
        alert("Capacidade inválida.");
        return;
    }

    if (isNaN(inauguracao) || inauguracao < 1900 || inauguracao > 2026) {
        alert("Ano de inauguração inválido.");
        return;
    }

    if (superficie === "") {
        alert("Digite a superfície.");
        return;
    }

    if (descricao === "") {
        alert("Digite uma descrição.");
        return;
    }

    const time = Banco.buscarPorId("times", timeId);

    const dadosArena = {
        nome,
        timeId,
        nomeTime: time ? time.nome : "",
        cidade,
        estado,
        capacidade,
        inauguracao,
        superficie,
        descricao
    };

    const idAtual = document.getElementById("id").value;

    if (idAtual) {
        Banco.atualizar("arenas", idAtual, dadosArena);
    } else {
        Banco.criar("arenas", dadosArena);
    }

    window.location.href = "arenas.html";
}
