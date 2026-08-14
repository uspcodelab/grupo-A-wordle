document.addEventListener("DOMContentLoaded", () => {
    // Abrir popups
    document.getElementById("btn-tutorial").addEventListener("click", () => {
        document.getElementById("popup-tutorial").classList.add("ativo");
    });

    document.getElementById("btn-estatisticas").addEventListener("click", () => {
        carregarEstatisticas();
        document.getElementById("popup-estatisticas").classList.add("ativo");
    });

    // Fechar popups pelo botão X
    document.querySelectorAll(".popup-fechar").forEach((botao) => {
        botao.addEventListener("click", () => {
            const idPopup = botao.getAttribute("data-fechar");
            document.getElementById(idPopup).classList.remove("ativo");
        });
    });

    // Fechar clicando fora do conteúdo
    document.querySelectorAll(".popup-overlay").forEach((overlay) => {
        overlay.addEventListener("click", (evento) => {
            if (evento.target === overlay) {
                overlay.classList.remove("ativo");
            }
        });
    });
});

function carregarEstatisticas() {
    const container = document.getElementById("lista-estatisticas");
    container.innerHTML = "";

    const dados = JSON.parse(localStorage.getItem("respostasDoJogo")) || {};
    const dias = Object.keys(dados);

    if (dias.length === 0) {
        container.innerHTML = "<p>Ainda não há dados salvos.</p>";
        return;
    }

    dias.forEach((dia) => {
        const item = document.createElement("p");
        item.textContent = `${dia}: ${dados[dia]}`;
        container.appendChild(item);
    });
}