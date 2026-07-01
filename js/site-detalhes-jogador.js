function carregarDetalhesJogador() {

    const parametros = new URLSearchParams(window.location.search);
    const id = parseInt(parametros.get("id"));

    const jogador = Banco.buscarPorId("jogadores", id);

    if (!jogador) {
        document.querySelector("main").innerHTML = "<h1>Jogador não encontrado</h1>";
        return;
    }

    document.getElementById("foto-jogador").src = fotoDoJogador(jogador, 320);
    document.getElementById("nome-jogador").textContent = jogador.nome;
    document.getElementById("posicao").textContent = jogador.posicao;
    document.getElementById("nome-time").textContent = jogador.nomeTime;
    document.getElementById("temporadas").textContent = jogador.temporadas;
    document.getElementById("jersey").textContent = "#" + jogador.jersey;
    document.getElementById("titulos").textContent = jogador.titulos;

    const statusEl = document.getElementById("status");

    if (jogador.aposentado) {
        statusEl.textContent = "Aposentado";
        statusEl.classList.add("status-aposentado");
    } else {
        statusEl.textContent = "Ativo";
        statusEl.classList.add("status-ativo");
    }

    document.getElementById("descricao").textContent = jogador.descricao;
}

carregarDetalhesJogador();
