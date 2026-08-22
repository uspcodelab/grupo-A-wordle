import json
from pathlib import Path

SRC_DIR: Path = Path(__file__).resolve().parent.parent
STATIC_DIR: Path = SRC_DIR / "static"
PAGES_DIR: Path = STATIC_DIR / "pages"

# Lista de palavras filtradas de https://www.ime.usp.br/~pf/dicios/br-utf8.txt
# Aponta diretamente para src/palavras.json
ARQUIVO_JSON: Path = SRC_DIR / "palavras.json" 


def carregar_palavras() -> list:
    try:
        with open(ARQUIVO_JSON, "r", encoding="utf-8") as arquivo:
            return json.load(arquivo)
    except FileNotFoundError:
        print(f"ERRO: Arquivo {ARQUIVO_JSON} não encontrado!")
        return ["ERRO1", "ERRO2"] 

LISTA_DE_PALAVRAS: list = carregar_palavras()