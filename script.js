// ELEMENTOS DA PÁGINA
const botaoSim = document.getElementById("sim");
const botaoNao = document.getElementById("nao");
const selecaoAno = document.getElementById("selecaoAno");
const botaoConectar = document.getElementById("conectar");
const botaoConsultar = document.getElementById("consultar");
const resultado = document.getElementById("resultado");

let totalExcluidos = 0;

// MOSTRAR OPÇÕES DE CONSULTA
botaoSim.addEventListener("click", () => {
    selecaoAno.style.display = "block";
});

// ESCONDER OPÇÕES DE CONSULTA
botaoNao.addEventListener("click", () => {
    selecaoAno.style.display = "none";
    alert("Você escolheu não excluir mensagens.");
});

// BOTÃO CONECTAR
botaoConectar.addEventListener("click", () => {
    alert("Sua conta Google já está conectada!");
});

// CONSULTAR E-MAILS
botaoConsultar.addEventListener("click", consultarEmails);


async function consultarEmails() {
    resultado.style.display = "block";
    resultado.innerHTML = "<p>Consultando e-mails...</p>";

    try {
        const resposta = await fetch("http://127.0.0.1:5000/emails");

        if (!resposta.ok) {
            throw new Error("Erro ao consultar os e-mails.");
        }

        const emails = await resposta.json();

        if (emails.length === 0) {
            resultado.innerHTML = "<p>Nenhum e-mail encontrado.</p>";
            return 0;
        }

        resultado.innerHTML = `
            <h3>Mensagens encontradas: ${emails.length}</h3>

            <p>Mensagens excluídas nesta sessão: ${totalExcluidos}</p>

            ${emails.map(email => `
                <article class="email-card">
                    <label>
                        <input
                            type="checkbox"
                            class="email-selecionado"
                            value="${escapeHtml(email.id)}"
                        >
                        Selecionar este e-mail
                    </label>

                    <h4>${escapeHtml(email.assunto)}</h4>

                    <p><strong>Remetente:</strong>
                    ${escapeHtml(email.remetente)}</p>

                    <p><strong>Data:</strong>
                    ${escapeHtml(email.data)}</p>

                    <p>${escapeHtml(email.resumo)}</p>
                </article>
            `).join("")}

            <button id="excluirSelecionados">
                EXCLUIR PERMANENTEMENTE
            </button>
        `;

        document.getElementById("excluirSelecionados")
            .addEventListener("click", excluirSelecionados);

        return emails.length;

    } catch (erro) {
        resultado.innerHTML = `
            <p>Erro: ${escapeHtml(erro.message)}</p>
        `;

        return 0;
    }
}


// EXCLUIR E-MAILS SELECIONADOS
async function excluirSelecionados() {
    const selecionados = document.querySelectorAll(
        ".email-selecionado:checked"
    );

    const ids = Array.from(selecionados).map(item => item.value);

    const totalAntes = document.querySelectorAll(
        ".email-selecionado"
    ).length;

    if (ids.length === 0) {
        alert("Selecione pelo menos um e-mail.");
        return;
    }

    const confirmar = confirm(
        `ATENÇÃO!\n\n${ids.length} e-mail(s) serão excluídos permanentemente e não poderão ser recuperados pela Lixeira do Gmail.\n\nVocê confirma?`
    );

    if (!confirmar) {
        return;
    }

    try {
        const resposta = await fetch("http://127.0.0.1:5000/excluir", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ ids: ids })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.erro || "Falha na exclusão.");
        }

        totalExcluidos += dados.quantidade;

        // ATUALIZAR A LISTA DE E-MAILS
        await consultarEmails();

        // CALCULAR O TOTAL RESTANTE DA LISTA ORIGINAL
        const restante = Math.max(
            0,
            totalAntes - dados.quantidade
        );

        // MOSTRAR POP-UP
        mostrarPopup(dados.quantidade, restante);

    } catch (erro) {
        alert("Erro ao excluir: " + erro.message);
    }
}


// MOSTRAR POP-UP ANIMADO
function mostrarPopup(excluidos, restante) {
    const popup = document.getElementById("popupExclusao");

    document.getElementById("mensagemExcluidos").textContent =
        `${excluidos} mensagem(ns) excluída(s).`;

    document.getElementById("totalRestante").textContent =
        `TOTAL RESTANTE: ${restante}`;

    popup.classList.add("mostrar");
}


// FECHAR POP-UP
function fecharPopup() {
    document.getElementById("popupExclusao")
        .classList.remove("mostrar");
}


// PROTEGER A EXIBIÇÃO DOS DADOS
function escapeHtml(text) {
    return String(text ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}