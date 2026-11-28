from flask import Flask, jsonify, request
from flask_cors import CORS
from gmail_service import conectar_gmail

app = Flask(__name__)
CORS(app)


@app.route("/")
def inicio():
    return jsonify({
        "mensagem": "Gmail Cleaner está funcionando!",
        "status": "Servidor online"
    })


@app.route("/emails")
def listar_emails():

    service = conectar_gmail()

    resultado = service.users().messages().list(
        userId="me",
        maxResults=100
    ).execute()

    mensagens = resultado.get("messages", [])
    lista_emails = []

    for mensagem in mensagens:

        email = service.users().messages().get(
            userId="me",
            id=mensagem["id"],
            format="metadata",
            metadataHeaders=["Subject", "From", "Date"]
        ).execute()

        cabecalhos = email["payload"].get("headers", [])
        dados = {}

        for cabecalho in cabecalhos:
            dados[cabecalho["name"]] = cabecalho["value"]

        lista_emails.append({
            "id": mensagem["id"],
            "assunto": dados.get("Subject", "Sem assunto"),
            "remetente": dados.get("From", "Desconhecido"),
            "data": dados.get("Date", "Sem data"),
            "resumo": email.get("snippet", "")
        })

    return jsonify(lista_emails)


@app.route("/excluir", methods=["POST"])
def excluir_emails():

    dados = request.get_json(silent=True) or {}
    ids = dados.get("ids", [])

    if not isinstance(ids, list) or not ids:
        return jsonify({
            "erro": "Nenhum e-mail foi selecionado."
        }), 400

    if not all(isinstance(id_email, str) and id_email for id_email in ids):
        return jsonify({
            "erro": "Identificadores inválidos."
        }), 400

    service = conectar_gmail()
    excluidos = []

    for id_email in ids:
        service.users().messages().delete(
            userId="me",
            id=id_email
        ).execute()

        excluidos.append(id_email)

    return jsonify({
        "mensagem": "E-mails excluídos permanentemente.",
        "quantidade": len(excluidos)
    })


if __name__ == "__main__":
    app.run(debug=True, port=5000)