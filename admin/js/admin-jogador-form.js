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

let jogadorEmEdicao = null;

if (idEdicao) {
    jogadorEmEdicao = Banco.buscarPorId("jogadores", idEdicao);
}

preencherSelectTimes(jogadorEmEdicao ? jogadorEmEdicao.timeId : null);

if (jogadorEmEdicao) {

    document.getElementById("titulo-form").textContent = "Editar Jogador";
    document.getElementById("botao-salvar").textContent = "Salvar Alterações";

    document.getElementById("id").value = jogadorEmEdicao.id;
    document.getElementById("nome").value = jogadorEmEdicao.nome;
    document.getElementById("posicao").value = jogadorEmEdicao.posicao;
    document.getElementById("temporadas").value = jogadorEmEdicao.temporadas;
    document.getElementById("jersey").value = jogadorEmEdicao.jersey;
    document.getElementById("titulos").value = jogadorEmEdicao.titulos;
    document.getElementById("aposentado").checked = jogadorEmEdicao.aposentado;
    document.getElementById("foto").value = jogadorEmEdicao.foto || "";
    document.getElementById("descricao").value = jogadorEmEdicao.descricao;
}

document.getElementById("form-jogador")
    .addEventListener("submit", salvarJogador);

function salvarJogador(e) {

    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const posicao = document.getElementById("posicao").value.trim();
    const timeId = parseInt(document.getElementById("timeId").value);
    const temporadas = document.getElementById("temporadas").value.trim();
    const jersey = parseInt(document.getElementById("jersey").value);
    const titulos = parseInt(document.getElementById("titulos").value);
    const aposentado = document.getElementById("aposentado").checked;
    const foto = document.getElementById("foto").value.trim();
    const descricao = document.getElementById("descricao").value.trim();

    if (nome === "") {
        alert("Digite o nome do jogador.");
        return;
    }

    if (posicao === "") {
        alert("Digite a posição do jogador.");
        return;
    }

    if (!timeId) {
        alert("Selecione um time.");
        return;
    }

    if (temporadas === "") {
        alert("Informe as temporadas do jogador.");
        return;
    }

    if (isNaN(jersey) || jersey < 0) {
        alert("Número de camisa inválido.");
        return;
    }

    if (isNaN(titulos) || titulos < 0) {
        alert("Número de títulos inválido.");
        return;
    }

    if (descricao === "") {
        alert("Digite uma descrição.");
        return;
    }

    const time = Banco.buscarPorId("times", timeId);

    const dadosJogador = {
        nome,
        posicao,
        timeId,
        nomeTime: time ? time.nome : "",
        temporadas,
        titulos,
        jersey,
        aposentado,
        foto,
        descricao
    };

    const idAtual = document.getElementById("id").value;

    if (idAtual) {
        Banco.atualizar("jogadores", idAtual, dadosJogador);
    } else {
        Banco.criar("jogadores", dadosJogador);
    }

    window.location.href = "jogadores.html";
}
