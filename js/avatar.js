function gerarIniciais(nome) {

    const partes = nome.trim().split(/\s+/);

    const primeira = partes[0]?.[0] || "";
    const ultima = partes.length > 1 ? partes[partes.length - 1][0] : "";

    return (primeira + ultima).toUpperCase();
}
function corAvatar(nome) {

    const paleta = ["#ff6b00", "#1d4ed8", "#7c3aed", "#0891b2", "#dc2626", "#16a34a"];

    let soma = 0;
    for (let i = 0; i < nome.length; i++) {
        soma += nome.charCodeAt(i);
    }

    return paleta[soma % paleta.length];
}

function gerarAvatarDataUrl(nome, tamanho = 200) {

    const canvas = document.createElement("canvas");
    canvas.width = tamanho;
    canvas.height = tamanho;

    const ctx = canvas.getContext("2d");

    ctx.fillStyle = corAvatar(nome);
    ctx.fillRect(0, 0, tamanho, tamanho);

    ctx.fillStyle = "#ffffff";
    ctx.font = `bold ${tamanho * 0.4}px Arial, Helvetica, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(gerarIniciais(nome), tamanho / 2, tamanho / 2 + tamanho * 0.04);

    return canvas.toDataURL("image/png");
}

function fotoDoJogador(jogador, tamanho = 200) {

    if (jogador.foto && jogador.foto.trim() !== "") {
        return jogador.foto;
    }

    return gerarAvatarDataUrl(jogador.nome, tamanho);
}
