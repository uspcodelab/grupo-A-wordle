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
        const letter = key.getAttribute("data-key");
        if (letter === "enter") {
            if (col === width) { // só envia se as 5 letras foram preenchidas
                update();
                row++;
                col = 0;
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


/**
 * Código baseado nos tutoriais
 * Build a Wordle Clone in JavaScript HTML CSS by kenny Yip Coding <https://www.youtube.com/watch?v=ckjRsPaWHX80>
 * Build a Wordle clone using HTML, CSS & Javascript! <https://www.youtube.com/watch?v=j7OhcuZQ-q8> 
 * 
 * Tirei alguns aspectos que seriam atribuições do back-end como lidar a palavra está correta, se o jogo acabou
 * 
 * 
 */