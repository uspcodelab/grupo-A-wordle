export async function startGame() {
    try {
        const response = await fetch(`/iniciar`, {
            method: "POST"
        });

        const data = await response.json();
        return data.game_id;
    } catch(error) {
        console.log(error);
    }
}

export async function tryWord(gameId, word) {
    try { 
        const response = await fetch('/tentar', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                game_id: gameId,
                palavra: word
            })
        })

        const data = await response.json();

        return data;
    } catch(error) {
        console.log(error);
    }
}
