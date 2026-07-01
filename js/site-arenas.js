function renderizarArenas(lista) {

    const grid = document.getElementById("grid-arenas");

    grid.innerHTML = "";

    if (lista.length === 0) {

        grid.innerHTML = `
            <div class="busca-resultado-vazio">
                Nenhuma arena encontrada para essa busca.
            </div>
        `;

        return;
    }

    lista.forEach(arena => {

        grid.innerHTML += `
            <a href="arena-detalhes.html?id=${arena.id}" class="vitrine-card">

                <div class="vitrine-card-topo">
                    <h3>🏟️</h3>
                </div>

                <div class="vitrine-card-corpo">

                    <span class="vitrine-card-tag">${arena.estado}</span>

                    <h3>${arena.nome}</h3>

                    <p class="vitrine-card-info">${arena.nomeTime}</p>
                    <p class="vitrine-card-info">${arena.cidade}</p>
                    <p class="vitrine-card-info">👥 ${arena.capacidade.toLocaleString("pt-BR")} lugares</p>

                    <span class="vitrine-card-rodape">Ver detalhes →</span>

                </div>

            </a>
        `;
    });
}

function filtrarArenas(termo) {

    const todas = Banco.listar("arenas");

    const termoBusca = termo.trim().toLowerCase();

    if (termoBusca === "") return todas;

    return todas.filter(arena =>
        arena.nome.toLowerCase().includes(termoBusca) ||
        arena.cidade.toLowerCase().includes(termoBusca) ||
        arena.estado.toLowerCase().includes(termoBusca)
    );
}

function iniciarVitrineArenas() {

    renderizarArenas(Banco.listar("arenas"));

    const campoBusca = document.getElementById("busca");

    campoBusca.addEventListener("input", () => {
        renderizarArenas(filtrarArenas(campoBusca.value));
    });
}

iniciarVitrineArenas();
