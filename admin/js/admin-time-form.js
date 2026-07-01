const parametros = new URLSearchParams(window.location.search);
const idEdicao = parametros.get("id");

if (idEdicao) {

    const time = Banco.buscarPorId("times", idEdicao);

    if (time) {

        document.getElementById("titulo-form").textContent = "Editar Time";
        document.getElementById("botao-salvar").textContent = "Salvar Alterações";

        document.getElementById("id").value = time.id;
        document.getElementById("nome").value = time.nome;
        document.getElementById("cidade").value = time.cidade;
        document.getElementById("fundacao").value = time.fundacao;
        document.getElementById("arena").value = time.arena;
        document.getElementById("titulos").value = time.titulos;
        document.getElementById("cores").value = time.cores.join(", ");
    }
}

document.getElementById("form-time")
    .addEventListener("submit", salvarTime);

function salvarTime(e) {

    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const fundacao = parseInt(document.getElementById("fundacao").value);
    const arena = document.getElementById("arena").value.trim();
    const titulos = parseInt(document.getElementById("titulos").value);

    const cores = document.getElementById("cores").value
        .split(",")
        .map(cor => cor.trim())
        .filter(cor => cor !== "");

    if (nome === "") {
        alert("Digite o nome do time.");
        return;
    }

    if (cidade === "") {
        alert("Digite a cidade.");
        return;
    }

    if (fundacao < 1940 || fundacao > 2026) {
        alert("Ano de fundação inválido.");
        return;
    }

    if (arena === "") {
        alert("Digite a arena.");
        return;
    }

    if (titulos < 0) {
        alert("Número de títulos inválido.");
        return;
    }

    if (cores.length === 0) {
        alert("Informe ao menos uma cor.");
        return;
    }

    const idAtual = document.getElementById("id").value;

    const existe = Banco.listar("times").some(time =>
        time.nome.toLowerCase() === nome.toLowerCase() &&
        String(time.id) !== idAtual
    );

    if (existe) {
        alert("Já existe um time com esse nome.");
        return;
    }

    const dadosTime = { nome, cidade, fundacao, arena, titulos, cores };

    if (idAtual) {
        Banco.atualizar("times", idAtual, dadosTime);
    } else {
        Banco.criar("times", dadosTime);
    }

    window.location.href = "times.html";
}
