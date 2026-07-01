function carregarDetalhesTime() {

    const parametros = new URLSearchParams(window.location.search);
    const id = parseInt(parametros.get("id"));

    const time = Banco.buscarPorId("times", id);

    if (!time) {
        document.querySelector("main").innerHTML = "<h1>Time não encontrado</h1>";
        return;
    }

    document.getElementById("nome-time").textContent = time.nome;
    document.getElementById("cidade").textContent = time.cidade;
    document.getElementById("fundacao").textContent = time.fundacao;
    document.getElementById("arena").textContent = time.arena;
    document.getElementById("titulos").textContent = time.titulos;
    document.getElementById("cores").textContent = time.cores.join(", ");
}

carregarDetalhesTime();
