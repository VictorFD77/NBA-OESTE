function renderizarJogadores(lista) {

    const grid = document.getElementById("grid-jogadores");

    grid.innerHTML = "";

    if (lista.length === 0) {

        grid.innerHTML = `
            <div class="busca-resultado-vazio">
                Nenhum jogador encontrado para essa busca.
            </div>
        `;

        return;
    }

    lista.forEach(jogador => {

        const status = jogador.aposentado ? "Aposentado" : "Ativo";
        const classeStatus = jogador.aposentado ? "status-aposentado" : "status-ativo";

        grid.innerHTML += `
            <a href="jogador-detalhes.html?id=${jogador.id}" class="vitrine-card">

                <div class="vitrine-card-topo">
                    <img
                        class="foto-jogador"
                        src="${fotoDoJogador(jogador)}"
                        alt="Foto de ${jogador.nome}">
                </div>

                <div class="vitrine-card-corpo">

                    <span class="vitrine-card-tag">${jogador.posicao}</span>

                    <h3>${jogador.nome}</h3>

                    <p class="vitrine-card-info">${jogador.nomeTime}</p>
                    <p class="vitrine-card-info">Temporadas: ${jogador.temporadas}</p>
                    <p class="vitrine-card-info ${classeStatus}"><strong>${status}</strong></p>

                    <span class="vitrine-card-rodape">Ver detalhes →</span>

                </div>

            </a>
        `;
    });
}

function filtrarJogadores(termo) {

    const todos = Banco.listar("jogadores");

    const termoBusca = termo.trim().toLowerCase();

    if (termoBusca === "") return todos;

    return todos.filter(jogador =>
        jogador.nome.toLowerCase().includes(termoBusca) ||
        jogador.posicao.toLowerCase().includes(termoBusca) ||
        jogador.nomeTime.toLowerCase().includes(termoBusca)
    );
}

function iniciarVitrineJogadores() {

    renderizarJogadores(Banco.listar("jogadores"));

    const campoBusca = document.getElementById("busca");

    campoBusca.addEventListener("input", () => {
        renderizarJogadores(filtrarJogadores(campoBusca.value));
    });
}

iniciarVitrineJogadores();
