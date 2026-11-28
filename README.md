# ✉️ Gmail Cleaner

### Menos mensagens indesejadas, mais espaço e organização!

## 💡 Sobre o projeto

O **Gmail Cleaner** é uma aplicação desenvolvida para facilitar a limpeza e a organização de contas de e-mail.

Um problema comum entre usuários do Gmail é o acúmulo de mensagens antigas, propagandas, notificações e e-mails indesejados, que ocupam espaço de armazenamento e tornam a organização da caixa de entrada mais trabalhosa.

Normalmente, o usuário precisa localizar e selecionar as mensagens uma por uma para removê-las.

A proposta do Gmail Cleaner é simplificar esse processo, permitindo consultar mensagens, selecionar várias de uma só vez e realizar a exclusão permanente com apenas uma operação.

A ideia é proporcionar mais praticidade, economia de tempo e controle sobre a organização dos e-mails.

## 🚀 Funcionalidades

### Já desenvolvidas
- Integração com o Gmail por autenticação Google OAuth 2.0.
- Consulta de até 100 mensagens por solicitação.
- Exibição de assunto, remetente, data e resumo das mensagens.
- Seleção individual de várias mensagens.
- Exclusão permanente das mensagens selecionadas.
- Confirmação antes de realizar a exclusão.
- Atualização da listagem após a exclusão.
- Aviso visual informando a quantidade de mensagens excluídas.

### Em desenvolvimento
- Filtro de mensagens por ano.
- Seleção de pastas específicas, como Caixa de entrada, Enviados, Arquivados, Spam e Lixeira.
- Consulta direcionada às mensagens conforme os filtros escolhidos.

## 🎯 Objetivo

O objetivo principal é oferecer uma ferramenta que ajude o usuário a:

- Liberar espaço de armazenamento ocupado por e-mails desnecessários.
- Excluir várias mensagens em uma única operação.
- Economizar o tempo gasto com seleções manuais.
- Organizar melhor suas mensagens.
- Ter mais controle sobre o conteúdo da sua conta de e-mail.

## 🛠️ Tecnologias utilizadas

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Python
- Flask
- Flask-CORS
- Google Gmail API
- Google OAuth 2.0

## 📂 Estrutura do projeto

```text
GMAIL-CLEANER/
│
├── BACKEND/
│   ├── app.py
│   ├── gmail_service.py
│   └── .gitignore
│
├── index.html
├── script.js
├── style.css
├── requirements.txt
└── README.md
```

## 📚 Aprendizado e desenvolvimento

Este projeto faz parte da minha trajetória acadêmica em Análise e Desenvolvimento de Sistemas.

Por meio dele, estou colocando em prática conhecimentos de programação, desenvolvimento web, integração entre sistemas, consumo de APIs, autenticação e comunicação entre frontend e backend.

## 👩‍💻 Desenvolvedora

**Sabrina da Silva Souza**

Estudante de Análise e Desenvolvimento de Sistemas — 4º semestre.

Projeto desenvolvido para aprendizado e construção de portfólio na área de Tecnologia da Informação.

## ⚠️ Observações

- O projeto está em desenvolvimento e funciona localmente.
- A aplicação ainda não está hospedada para acesso público.
- É necessário configurar as credenciais da API do Google para executar o sistema.
- A exclusão realizada pelo aplicativo é permanente e não envia as mensagens para a Lixeira do Gmail.
- As funcionalidades de filtragem por ano e pasta ainda estão em desenvolvimento.
- Não compartilhe credenciais ou tokens de autenticação.

---

**Desenvolvido por Sabrina da Silva Souza © 2026**
