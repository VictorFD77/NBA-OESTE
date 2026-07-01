function renderizarTimes(lista) {

    const grid = document.getElementById("grid-times");

    grid.innerHTML = "";

    if (lista.length === 0) {

        grid.innerHTML = `
            <div class="busca-resultado-vazio">
                Nenhum time encontrado para essa busca.
            </div>
        `;

        return;
    }

    lista.forEach(time => {

        grid.innerHTML += `
            <a href="time-detalhes.html?id=${time.id}" class="vitrine-card">

                <div class="vitrine-card-topo">
                    <h3>🏀</h3>
                </div>

                <div class="vitrine-card-corpo">

                    <span class="vitrine-card-tag">${time.cidade}</span>

                    <h3>${time.nome}</h3>

                    <p class="vitrine-card-info">Arena: ${time.arena}</p>
                    <p class="vitrine-card-info">Fundado em ${time.fundacao}</p>
                    <p class="vitrine-card-info">🏆 ${time.titulos} título(s)</p>

                    <span class="vitrine-card-rodape">Ver detalhes →</span>

                </div>

            </a>
        `;
    });
}

function filtrarTimes(termo) {

    const todos = Banco.listar("times");

    const termoBusca = termo.trim().toLowerCase();

    if (termoBusca === "") return todos;

    return todos.filter(time =>
        time.nome.toLowerCase().includes(termoBusca) ||
        time.cidade.toLowerCase().includes(termoBusca) ||
        time.arena.toLowerCase().includes(termoBusca)
    );
}

function iniciarVitrineTimes() {

    renderizarTimes(Banco.listar("times"));

    const campoBusca = document.getElementById("busca");

    campoBusca.addEventListener("input", () => {
        renderizarTimes(filtrarTimes(campoBusca.value));
    });
}

iniciarVitrineTimes();
