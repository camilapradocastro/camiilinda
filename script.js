

function mostrarMensagem() {
    document.getElementById("mensagem").innerText =
        "Hmmmmmm, curioso!";
}

document.addEventListener("DOMContentLoaded", function () {
    const musica = document.getElementById("musicaFundo");
    const botao = document.getElementById("botaoMusica");

    if (!musica || !botao) {
        console.error("Não encontrei o áudio ou o botão no HTML.");
        return;
    }

    botao.addEventListener("click", async function () {
        if (musica.paused) {
            try {
                await musica.play();
                botao.textContent = "⏸️ Pausar música";
            } catch (erro) {
                console.error("Erro ao reproduzir a música:", erro);
                alert("Não foi possível tocar a música. Vamos verificar o arquivo.");
            }
        } else {
            musica.pause();
            botao.textContent = "🎵 Ativar música";
        }
    });
});
