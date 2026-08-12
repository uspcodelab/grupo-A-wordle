
## Estrutura do projeto

```
src/
├── backend/
│   ├── game.py         # Funções da lógica do jogo
│   ├── config.py       # Configurações do servidor
│   ├── main.py         # Principais funções da API
└── static/
    ├── pages/          # Páginas html
    ├── style/          # Arquivos css
    ├── scripts/        # Arquivos javascript
```
## Rodando Localmente

### Instalando dependências e rodando

#### Com uv

Se você possui ``uv`` instalado, apenas faça:
```sh
uv run wordle
```

#### Sem uv

<details>
<summary>Linux/MacOS</summary>

```sh
# Criando o ambiente virtual
python -m venv .venv   

# Ativando o ambiente virtual
source .venv/bin/activate

# Instalando dependências no ambiente virtual
python -m pip install -e .
```

</details>

<details>
<summary>Windows</summary>

```sh
# Criando o ambiente virtual
python -m venv .venv

# Ativando o ambiente virtual
.venv\Scripts\Activate.ps1

# Instalando dependências no ambiente virtual
python -m pip install -e .
```

</details>

Finalmente, com o ambiente virutal ativado, rode com:
```sh
worlde
```

Ou:
```sh
uvicorn backend.main:app --app-dir src --host 0.0.0.0 --port 8000 --reload --reload-dir src
```

### Abrir o jogo
Abra a página `http://localhost:8000`.