import uuid
import random
import uvicorn
from fastapi import FastAPI, HTTPException

from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

from backend.config import STATIC_DIR, PAGES_DIR, LISTA_DE_PALAVRAS
from backend.classes import PartidaResponse, ResultadoLetra, Tentativa
from backend.game import escolher_palavra, verificar_tentativa


partidas_ativas = {}

app = FastAPI()
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")

@app.get("/")
async def root() -> FileResponse:
    """ Redireciona para a página principal (index.html) """
    return FileResponse(PAGES_DIR / "index.html")


### API

@app.post("/iniciar", response_model=PartidaResponse)
async def iniciar_partida():
    """ Cria um novo jogo, escolhe uma palavra e devolve o id do jogo """
    game_id = str(uuid.uuid4())
    palavra_sorteada = escolher_palavra()

    partidas_ativas[game_id] = {
        "palavra_secreta": palavra_sorteada,
    }

    print(palavra_sorteada)

    return PartidaResponse(game_id=game_id)

@app.post("/tentar", response_model=list[ResultadoLetra])
async def receber_tentativa(tentativa: Tentativa):
    if tentativa.game_id not in partidas_ativas:
        raise HTTPException(status_code=404, detail="Partida não encontrada")

    dados_partida = partidas_ativas[tentativa.game_id]
    
    palavra_secreta = dados_partida["palavra_secreta"]
    chute = tentativa.palavra.upper()

    resultado = verificar_tentativa(chute, palavra_secreta)
    
    return resultado

def main():
    uvicorn.run("backend.main:app", host="127.0.0.1", port=8000, reload=True)