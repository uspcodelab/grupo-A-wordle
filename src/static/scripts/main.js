document.addEventListener("DOMContentLoaded", () => {

    // Abrir popups
    document.getElementById("btn-tutorial").addEventListener("click", () => {
        document.getElementById("popup-tutorial").classList.add("ativo");
    });

    document.getElementById("btn-estatisticas").addEventListener("click", () => {
        renderizarGrafico(); // troquei de carregarEstatisticas() pra renderizarGrafico(), que monta o gráfico de barras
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

   
    var height = 6; // número de tentativas
    var width = 5; // número de letras

    var row = 0; // linha/tentativa atual
    var col = 0; // coluna/letra atual
    var gameOver = false; // controla se o jogo já terminou


    createTiles();
    function createTiles() {
        for (let r = 0; r < height; r++) {
            for (let c = 0; c < width; c++) {
                // cria um elemento div para cada letra
                let tile = document.createElement("div");
                tile.id = r.toString() + "-" + c.toString(); // id no formato "linha-coluna" ex, "0-0", "0-1", etc.
                tile.classList.add("tile"); // adiciona a classe CSS
                tile.classList.add("animate__animated");
                tile.innerText = ""; // inicializa vazio
                document.getElementById("board").appendChild(tile); // adiciona ao tabuleiro
            }
        }
    }

//Usando o teclado do dispositivo (Listen for key press)
document.addEventListener("keyup", (e) => {
    if (gameOver) return; // se o jogo acabou, não faz nada

    if ("KeyA" <= e.code && e.code <= "KeyZ") { // se a tecla pressionada é uma letra
        if (col < width) { // se ainda há espaço na linha
            let currentTile = document.getElementById(row.toString() + "-" + col.toString());
            if (currentTile.innerText === "") { // se o tile está vazio
                currentTile.innerText = e.code[3]; // adiciona a letra ao tile e.code = KeyC e.code[3] = C
                col++; // passa para a próxima coluna
            }
        }
    }
    else if (e.code === "Backspace") { // se a tecla pressionada é backspace
        if (0 < col && col <= width) { // se não está na primeira coluna
            col--; // volta uma coluna
        }
        let currentTile = document.getElementById(row.toString() + "-" + col.toString());
        currentTile.innerText = ""; // apaga a letra do tile
    }
    else if (e.code === "Enter") { // se a tecla pressionada é enter
        if (col === width) { // só envia se as 5 letras foram preenchidas
            update();
            row++; // passa para a próxima linha
            col = 0; // volta para a primeira coluna
        }
    }

    if(!gameOver && row === height) { // se o jogo não acabou e chegou na última linha
        gameOver = true; 
    }
});

//Usando o teclado virtual
const keys = document.querySelectorAll(".keyboard-row button");
keys.forEach((key) => {
    key.addEventListener("click", () => {
        if (gameOver) return; // adicionei porque o teclado virtual não travava o jogo depois do fim, igual o físico já fazia

        const letter = key.getAttribute("data-key");
        if (letter === "enter") {
            if (col === width) { // só envia se as 5 letras foram preenchidas
                update();
                row++;
                col = 0;

                if (!gameOver && row === height) { // mesma coisa da alteração de cima
                    gameOver = true;
                }
            }
        } else if (letter === "del") {
            if (0 < col && col <= width) {
                col--;
            }
            let currentTile = document.getElementById(row.toString() + "-" + col.toString());
            currentTile.innerText = "";
        } else {
            if (col < width) {
                let currentTile = document.getElementById(row.toString() + "-" + col.toString());
                if (currentTile.innerText === "") {
                    currentTile.innerText = letter.toUpperCase();
                    col++;
                }
            }
        }
    });


});


function update() {
     for (let c = 0; c < width; c++) {
        let currentTile = document.getElementById(row.toString() + "-" + c.toString());
        let letter = currentTile.innerText; // letra digitada
        const interval = 200; // intervalo de tempo entre cada animação
        
        setTimeout(() => {
            currentTile.classList.add("animate__flipInX");
        }, interval * c); /*o interval*c é para a animação de cada letra ir uma apos a outra */
    }
}

});


// salvar o número de tentativas no local storage e usar os dados para o gráfico
function salvarTentativa(numeroTentativas) {
    if (numeroTentativas < 1 || numeroTentativas > 6) return;

    const dados = JSON.parse(localStorage.getItem("estatisticasTentativas")) || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 }; //a segunda parte é para o caso do usuário nunca ter jogado
    dados[numeroTentativas] = (dados[numeroTentativas] || 0) + 1;
    localStorage.setItem("estatisticasTentativas", JSON.stringify(dados));
}

// substitui a antiga carregarEstatisticas(), monta o gráfico de barras dentro do popup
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


/**
 * Código baseado nos tutoriais
 * Build a Wordle Clone in JavaScript HTML CSS by kenny Yip Coding <https://www.youtube.com/watch?v=ckjRsPaWHX80>
 * Build a Wordle clone using HTML, CSS & Javascript! <https://www.youtube.com/watch?v=j7OhcuZQ-q8> 
 * 
 * Tirei alguns aspectos que seriam atribuições do back-end como lidar a palavra está correta, se o jogo acabou
 * 
 * 
 */