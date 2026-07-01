function renderizarTabelaJogadores() {

    const lista = Banco.listar("jogadores");

    const tabela = document.getElementById("tabela-jogadores");

    tabela.innerHTML = "";

    if (lista.length === 0) {

        tabela.innerHTML = `
            <tr>
                <td colspan="6">Nenhum jogador cadastrado.</td>
            </tr>
        `;

        return;
    }

    lista.forEach(jogador => {

        const status = jogador.aposentado ? "Aposentado" : "Ativo";
        const classeStatus = jogador.aposentado ? "status-aposentado" : "status-ativo";

        tabela.innerHTML += `
            <tr>

                <td>${jogador.nome}</td>
                <td>${jogador.posicao}</td>
                <td>${jogador.nomeTime}</td>
                <td>${jogador.temporadas}</td>
                <td class="${classeStatus}"><strong>${status}</strong></td>

                <td class="tabela-acoes">

                    <a href="jogador-form.html?id=${jogador.id}" class="btn-table">
                        Editar
                    </a>

                    <button class="btn-danger" onclick="excluirJogador(${jogador.id})">
                        Excluir
                    </button>

                </td>

            </tr>
        `;
    });
}

function excluirJogador(id) {

    const jogador = Banco.buscarPorId("jogadores", id);

    const confirmar = confirm(
        `Tem certeza que deseja excluir o jogador "${jogador.nome}"?`
    );

    if (!confirmar) return;

    Banco.excluir("jogadores", id);

    renderizarTabelaJogadores();
}

renderizarTabelaJogadores();
