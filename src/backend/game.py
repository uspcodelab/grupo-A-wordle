from backend.config import LISTA_DE_PALAVRAS
from backend.classes import ResultadoLetra
from datetime import date

def escolher_palavra():
    """ 
    Pra todo mundo jogando ter a msm palavra do dia, pegar a
    dif de dias entre hoje e o dia q comecou o jogo 
    """
    DATA_INICIO = date(2026, 8, 19)
    hoje = date.today()
    dias_passados = (hoje - DATA_INICIO).days
    indice = dias_passados % len(LISTA_DE_PALAVRAS)
    palavra_hoje = LISTA_DE_PALAVRAS[indice]
    print(palavra_hoje)
    return palavra_hoje

def verificar_tentativa(tentativa: str, palavra: str):
    """ 
        Verifica uma tentativa de achar uma palavra
        Retorna uma lista da classe ResultadoLetra do tamanho da palavra
    """
    pass