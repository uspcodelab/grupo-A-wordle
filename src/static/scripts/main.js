/**
 * Código baseado nos tutoriais
 * Build a Wordle Clone in JavaScript HTML CSS by kenny Yip Coding <https://www.youtube.com/watch?v=ckjRsPaWHX80>
 * Build a Wordle clone using HTML, CSS & Javascript! <https://www.youtube.com/watch?v=j7OhcuZQ-q8> 
 * 
 * Tirei alguns aspectos que seriam atribuições do back-end como lidar a palavra está correta, se o jogo acabou
 * 
 */
import * as game from './game.js'

let currentGame;

window.onload = main;
function main() {
    currentGame = new game.Game();
}

function renderizarGrafico() {
    const container = document.getElementById("grafico-estatisticas");
    container.innerHTML = "";

    const dados = JSON.parse(localStorage.getItem("estatisticasTentativas")) || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    const valores = Object.values(dados);
    const maiorValor = Math.max(...valores, 1); //para ficar proporcional à maior coluna
    const alturaMaximaPx = 160;

    for (let tentativa = 1; tentativa <= 6; tentativa++) {
        const quantidade = dados[tentativa] || 0;
        const alturaPx = (quantidade / maiorValor) * alturaMaximaPx; //regra de 3 (da proporção mencionada em cima)

        const coluna = document.createElement("div");
        coluna.className = "grafico-coluna";

        const valor = document.createElement("span");
        valor.className = "grafico-valor";
        valor.textContent = quantidade;

        const barra = document.createElement("div");
        barra.className = "grafico-barra";
        barra.style.height = `${alturaPx}px`;

        const rotulo = document.createElement("span");
        rotulo.className = "grafico-rotulo";
        rotulo.textContent = tentativa;

        coluna.appendChild(valor);
        coluna.appendChild(barra);
        coluna.appendChild(rotulo);
        container.appendChild(coluna);
    }
}

// Event handlers

const btnTutorial   = document.getElementById("btn-tutorial");
const popupTutorial = document.getElementById("popup-tutorial");
btnTutorial.addEventListener("click", () => popupTutorial.classList.add("ativo"));

const btnEstat   = document.getElementById("btn-estatisticas");
const popupEstat = document.getElementById("popup-estatisticas");
btnEstat.addEventListener("click", () => {
    renderizarGrafico();
    popupEstat.classList.add("ativo");
})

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

// Usando o teclado do dispositivo (Listen for key press)
document.addEventListener("keyup", (e) => {
    if (!currentGame.active) return; // se o jogo acabou, não faz nada

    if ("KeyA" <= e.code && e.code <= "KeyZ")
        currentGame.processLetter(e.code[3]);
    else if (e.code === "Backspace")
        currentGame.backspace();
    else if (e.code === "Enter")
        currentGame.tryAttempt();
});

//Usando o teclado virtual
const keys = document.querySelectorAll(".keyboard-row button");
keys.forEach((key) => key.addEventListener("click", () => {
    if (!currentGame.active) return;

    const letter = key.getAttribute("data-key");
    if (letter === "enter")
        currentGame.tryAttempt();
    else if (letter === "del")
        currentGame.backspace();
    else
        currentGame.processLetter(letter.toUpperCase());
}));