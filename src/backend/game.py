from backend.config import LISTA_DE_PALAVRAS
from backend.classes import ResultadoLetra
from datetime import date
import unicodedata, re

""" pode ser que nao precisemos dessa funcao, mas to botando aq por precaucao """
def normalizar_palavra(texto: str) -> str:
    tirar_acentos = str.maketrans(
        "ÁÀÂÃÉÈÊÍÌÎÓÒÔÕÚÙÛÜÁàâãéèêíìîóòôõúùûü",
        "AAAAEEEIIIOOOOUUUUAAAAEEEIIIOOOOUUUU"
    )
    return texto.upper().translate(tirar_acentos)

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
    return palavra_hoje

def verificar_tentativa(tentativa: str, palavra: str) -> list[str]:
    tentativa = normalizar_palavra(tentativa)
    palavra = normalizar_palavra(palavra)
    cor = ["cinza"] * 5
    letras_descobertas = [False] * 5 
    #pra qdo a palavra for ONDAS, só um dos Os do chute OLHOS ser verde 

    # letra e posição certas
    for i in range(5):
        if tentativa[i] == palavra[i]:
            cor[i] = "verde"
            letras_descobertas[i] = True

    # só letra certa, posiçao errada
    for letra_tentativa in range(5):
        if cor[letra_tentativa] != "verde":
            for letra_palavra in range(5):
                if not letras_descobertas[letra_palavra] and tentativa[letra_tentativa] == palavra[letra_palavra]:
                    cor[letra_tentativa] = "amarela"
                    letras_descobertas[letra_palavra] = True
                    break  

    resposta_estruturada = []
    
    for i in range(5):
        # um dicionário para cada posição
        item = {
            "letra": tentativa[i],
            "status": cor[i]
        }
        resposta_estruturada.append(item)
        
    return resposta_estruturada

"""
palavra = escolher_palavra()
print(palavra)
print(verificar_tentativa("LEIGO", palavra))
print(verificar_tentativa("JUNTA", palavra))

PULGA
['amarela', 'cinza', 'cinza', 'verde', 'cinza']
['cinza', 'verde', 'cinza', 'cinza', 'verde']

"""