function carregarDetalhesArena() {

    const parametros = new URLSearchParams(window.location.search);
    const id = parseInt(parametros.get("id"));

    const arena = Banco.buscarPorId("arenas", id);

    if (!arena) {
        document.querySelector("main").innerHTML = "<h1>Arena não encontrada</h1>";
        return;
    }

    document.getElementById("nome-arena").textContent = arena.nome;
    document.getElementById("nome-time").textContent = arena.nomeTime;
    document.getElementById("cidade").textContent = arena.cidade;
    document.getElementById("estado").textContent = arena.estado;
    document.getElementById("capacidade").textContent = arena.capacidade.toLocaleString("pt-BR") + " lugares";
    document.getElementById("inauguracao").textContent = arena.inauguracao;
    document.getElementById("superficie").textContent = arena.superficie;
    document.getElementById("descricao").textContent = arena.descricao;
}

carregarDetalhesArena();
