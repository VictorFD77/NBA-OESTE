function renderizarTabelaTimes() {

    const lista = Banco.listar("times");

    const tabela = document.getElementById("tabela-times");

    tabela.innerHTML = "";

    if (lista.length === 0) {

        tabela.innerHTML = `
            <tr>
                <td colspan="6">Nenhum time cadastrado.</td>
            </tr>
        `;

        return;
    }

    lista.forEach(time => {

        tabela.innerHTML += `
            <tr>

                <td>${time.nome}</td>
                <td>${time.cidade}</td>
                <td>${time.fundacao}</td>
                <td>${time.arena}</td>
                <td>${time.titulos}</td>

                <td class="tabela-acoes">

                    <a href="time-form.html?id=${time.id}" class="btn-table">
                        Editar
                    </a>

                    <button class="btn-danger" onclick="excluirTime(${time.id})">
                        Excluir
                    </button>

                </td>

            </tr>
        `;
    });
}

function excluirTime(id) {

    const time = Banco.buscarPorId("times", id);

    const confirmar = confirm(
        `Tem certeza que deseja excluir o time "${time.nome}"?\n\nEsta ação também pode afetar jogadores e arenas vinculados a ele.`
    );

    if (!confirmar) return;

    Banco.excluir("times", id);

    renderizarTabelaTimes();
}

renderizarTabelaTimes();
