const N_OF_ATTEMPTS = 6 // Número de tentativas
const WORD_LENGTH = 5;

/**
 * Salva o número de tentativas no local storages
 *  Utiliza tais dados para o gráfico
 * 
 * @param {number} numeroTentativas 
 */
export function salvarTentativa(numeroTentativas) {
    if (numeroTentativas < 1 || numeroTentativas > 6) return;

    const dados = JSON.parse(localStorage.getItem("estatisticasTentativas")) || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 }; //a segunda parte é para o caso do usuário nunca ter jogado
    dados[numeroTentativas] = (dados[numeroTentativas] || 0) + 1;
    localStorage.setItem("estatisticasTentativas", JSON.stringify(dados));
}

export class Game {
    // Public variables
    active;
    
    // Private variables (can't be acessed outside)
    #row; #col;
    #currAttempt;

    constructor() {
        this.#createTiles();
        this.#currAttempt = "";
        this.#row = 0;
        this.#col = 0;
        this.active = true;
    }

    processLetter(letter) {
        if(this.#col === WORD_LENGTH) return;

        let currentTile = document.getElementById(this.#row.toString() + "-" + this.#col.toString());
        currentTile.innerText = letter;
        this.#currAttempt += letter;
        this.#col++; // passa para a próxima coluna
    }

    backspace() {
        if(0 < this.#col && this.#col <= WORD_LENGTH) this.#col--;

        let currentTile = document.getElementById(this.#row.toString() + "-" + this.#col.toString());
        currentTile.innerText = ""; // apaga a letra do tile

        this.#currAttempt = this.#currAttempt.slice(0, -1);
    }

    tryAttempt() {
        if(this.#col !== WORD_LENGTH) return;

        this.#update();
        this.#row++;
        this.#col = 0;
        this.#currAttempt = "";
        
        if(this.#row == N_OF_ATTEMPTS)
            this.active = false;
    }

    /**
     * Applies flip animation to letters 
     */
    #update() {
        for (let c = 0; c < WORD_LENGTH; c++) {
            let currentTile = document.getElementById(this.#row.toString() + "-" + c.toString());
            let letter = currentTile.innerText; // letra digitada
            const interval = 200; // intervalo de tempo entre cada animação
            
            setTimeout(() => {
                currentTile.classList.add("animate__flipInX");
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