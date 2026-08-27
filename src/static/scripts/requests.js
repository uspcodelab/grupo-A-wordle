let gameId;

export async function startGame() {
    try {
        const response = await fetch(`/iniciar`, {
            method: "POST"
        });

        const data = await response.json();
        gameId = data.game_id;
    } catch(error) {
        console.log(error);
    }
}

async function tryAnswer() {
    try { 
        const response = await fetch('/tentar', {
            method: "POST",
            body: JSON.stringify({
                game_id: gameId,
                palavra: 
            })
        })

        const data = await response.json();

        console.log(data);
    } catch(error) {
        console.log(error);
    }
}