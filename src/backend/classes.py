from pydantic import BaseModel

class PartidaResponse(BaseModel):
    game_id: str

class Tentativa(BaseModel):
    game_id: str
    palavra: str

class ResultadoLetra(BaseModel):
    letra : str
    status: str