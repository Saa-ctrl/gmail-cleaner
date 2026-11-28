import os
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from google.auth.transport.requests import Request

# Caminho da pasta onde está este arquivo
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Caminhos dos arquivos de autenticação
CREDENTIALS_FILE = os.path.join(BASE_DIR, "credentials.json")
TOKEN_FILE = os.path.join(BASE_DIR, "token.json")

# Permissão para visualizar mensagens do Gmail
SCOPES = ["https://mail.google.com/"]


def conectar_gmail():

    creds = None

    # Verifica se já existe um token salvo
    if os.path.exists(TOKEN_FILE):
        creds = Credentials.from_authorized_user_file(
            TOKEN_FILE, SCOPES
        )

    # Realiza a autenticação
    if not creds or not creds.valid:

        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())

        else:
            flow = InstalledAppFlow.from_client_secrets_file(
                CREDENTIALS_FILE, SCOPES
            )

            creds = flow.run_local_server(port=0)

        # Salva o token de acesso
        with open(TOKEN_FILE, "w") as token:
            token.write(creds.to_json())

    # Cria conexão com o Gmail
    service = build("gmail", "v1", credentials=creds)

    return service