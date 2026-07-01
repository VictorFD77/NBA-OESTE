const CHAVES = {
    times: "nbaOeste_times",
    jogadores: "nbaOeste_jogadores",
    arenas: "nbaOeste_arenas"
};

const PADROES = {
    times: TIMES_PADRAO,
    jogadores: JOGADORES_PADRAO,
    arenas: ARENAS_PADRAO
};

function inicializarBanco() {

    Object.keys(CHAVES).forEach(entidade => {

        const chave = CHAVES[entidade];

        if (localStorage.getItem(chave) === null) {

            localStorage.setItem(
                chave,
                JSON.stringify(PADROES[entidade])
            );
        }
    });
}

inicializarBanco();

const Banco = {
    listar(entidade) {

        const dados = localStorage.getItem(CHAVES[entidade]);
        return dados ? JSON.parse(dados) : [];
    },
    buscarPorId(entidade, id) {

        return this.listar(entidade)
            .find(item => item.id === Number(id));
    },
    _salvar(entidade, lista) {

        localStorage.setItem(
            CHAVES[entidade],
            JSON.stringify(lista)
        );
    },
    criar(entidade, novoItem) {

        const lista = this.listar(entidade);

        novoItem.id = Date.now();

        lista.push(novoItem);

        this._salvar(entidade, lista);

        return novoItem;
    },
    atualizar(entidade, id, dadosAtualizados) {

        const lista = this.listar(entidade);

        const indice = lista.findIndex(
            item => item.id === Number(id)
        );

        if (indice === -1) return null;

        lista[indice] = {
            ...lista[indice],
            ...dadosAtualizados,
            id: lista[indice].id
        };

        this._salvar(entidade, lista);

        return lista[indice];
    },
    excluir(entidade, id) {

        const lista = this.listar(entidade)
            .filter(item => item.id !== Number(id));

        this._salvar(entidade, lista);
    },
    restaurarPadrao(entidade) {

        this._salvar(entidade, PADROES[entidade]);
    }
};
