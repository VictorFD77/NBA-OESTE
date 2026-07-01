function renderizarTabelaArenas() {

    const lista = Banco.listar("arenas");

    const tabela = document.getElementById("tabela-arenas");

    tabela.innerHTML = "";

    if (lista.length === 0) {

        tabela.innerHTML = `
            <tr>
                <td colspan="6">Nenhuma arena cadastrada.</td>
            </tr>
        `;

        return;
    }

    lista.forEach(arena => {

        tabela.innerHTML += `
            <tr>

                <td>${arena.nome}</td>
                <td>${arena.nomeTime}</td>
                <td>${arena.cidade}</td>
                <td>${arena.capacidade.toLocaleString("pt-BR")}</td>
                <td>${arena.inauguracao}</td>

                <td class="tabela-acoes">

                    <a href="arena-form.html?id=${arena.id}" class="btn-table">
                        Editar
                    </a>

                    <button class="btn-danger" onclick="excluirArena(${arena.id})">
                        Excluir
                    </button>

                </td>

            </tr>
        `;
    });
}

function excluirArena(id) {

    const arena = Banco.buscarPorId("arenas", id);

    const confirmar = confirm(
        `Tem certeza que deseja excluir a arena "${arena.nome}"?`
    );

    if (!confirmar) return;

    Banco.excluir("arenas", id);

    renderizarTabelaArenas();
}

renderizarTabelaArenas();
