import * as req from './requests.js'

const N_OF_ATTEMPTS = 6 // Número de tentativas
const WORD_LENGTH = 5;

function getHexColor(color) {
    if(color === "cinza") return "#aaaaaa"
    else if(color === "amarela") return "#bbbb00"
    else return "#00cc00";
}

export class Game {
    // Public variables
    active;
    
    // Private variables (can't be acessed outside)
    #attempt; #col;
    #currentWord;
    #gameId;

    constructor() {
        this.#createTiles();
        this.#currentWord = "";
        this.#attempt = 0;
        this.#col = 0;
        this.active = true;

        req.startGame().then(id => {this.#gameId = id;});
    }

    processLetter(letter) {
        if(this.#col === WORD_LENGTH) return;

        let currentTile = document.getElementById(this.#attempt.toString() + "-" + this.#col.toString());
        currentTile.innerText = letter;
        this.#currentWord += letter;
        this.#col++; // passa para a próxima coluna
    }

    backspace() {
        if(0 < this.#col && this.#col <= WORD_LENGTH) this.#col--;

        let currentTile = document.getElementById(this.#attempt.toString() + "-" + this.#col.toString());
        currentTile.innerText = ""; // apaga a letra do tile

        this.#currentWord = this.#currentWord.slice(0, -1);
    }

    tryAttempt() {
        if(this.#col !== WORD_LENGTH) return;

        req.tryWord(this.#gameId, this.#currentWord).then(data => {
            this.#update(data);
            
            this.#attempt++;
            this.#col = 0;
            this.#currentWord = "";
            
            if(this.#attempt == N_OF_ATTEMPTS)
                this.active = false;
        });
    }

    /**
     * Applies flip animation with colors to letters 
     */
    #update(colorData) {
        for (let c = 0; c < WORD_LENGTH; c++) {
            let currentTile = document.getElementById(this.#attempt.toString() + "-" + c.toString());
            let letter = currentTile.innerText; // letra digitada
            const interval = 200; // intervalo de tempo entre cada animação
            
            setTimeout(() => {
                currentTile.classList.add("animate__flipInX");
                currentTile.style.backgroundColor = getHexColor(colorData[c].status);
            }, interval * c); /*o interval*c é para a animação de cada letra ir uma apos a outra */
        }
    }

    /**
     * Gera um elemento div para cada letra
     */
    #createTiles() {
        for (let r = 0; r < N_OF_ATTEMPTS; r++) {
            for (let c = 0; c < WORD_LENGTH; c++) {
                let tile = document.createElement("div");
                tile.id = r.toString() + "-" + c.toString(); // id no formato "linha-coluna" ex, "0-0", "0-1", etc.
                tile.classList.add("tile"); // adiciona a classe CSS
                tile.classList.add("animate__animated");
                tile.innerText = ""; // inicializa vazio
                document.getElementById("board").appendChild(tile); // adiciona ao tabuleiro
            }
        }
    }
}

/**
 * Salva o número de tentativas no local storages
 *  Utiliza tais dados para o gráfico
 * 
 * @param {number} numeroTentativas 
 */
export function salvarTentativa(numeroTentativas) {
    if (numeroTentativas < 1 || numeroTentativas > 6) return;

    //a segunda parte é para o caso do usuário nunca ter jogado
    const dados = JSON.parse(localStorage.getItem("estatisticasTentativas")) || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    dados[numeroTentativas] = (dados[numeroTentativas] || 0) + 1;
    localStorage.setItem("estatisticasTentativas", JSON.stringify(dados));
}
