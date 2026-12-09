const LIMITE = 100;
const LIMITE_DESCONTO = 150;
const PERCENTUAL_DESCONTO = 0.1;
const CHAVE_STORAGE = "lista_compras_itens";


const inputNome = document.querySelector("#nome");
const inputPreco = document.querySelector("#preco");
const inputQuantidade = document.querySelector("#quantidade");
const btnAdicionar = document.querySelector("#btn-adicionar");
const btnDesfazer = document.querySelector("#btn-desfazer");
const btnLimpar = document.querySelector("#btn-limpar");
const mensagemEl = document.querySelector("#mensagem");
const qtdItensEl = document.querySelector("#qtd-itens");
const totalEl = document.querySelector("#total");
const saldoEl = document.querySelector("#saldo");
const descontoEl = document.querySelector("#desconto");
const statusEl = document.querySelector("#status-orcamento");
const listaEl = document.querySelector("#lista");


function carregarItens() {
    try {
        const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);

        if (!dadosSalvos) {
            return [];
        }

        const dadosConvertidos = JSON.parse(dadosSalvos);

        if (!Array.isArray(dadosConvertidos)) {
            return [];
        }

        return dadosConvertidos;
    } catch (erro) {
        console.error("Erro ao carregar itens do localStorage:", erro);
        return [];
    }
}

function salvarItens() {
    try {
        const dadosSerializados = JSON.stringify(itens);
        localStorage.setItem(CHAVE_STORAGE, dadosSerializados);
    } catch (erro) {
        console.error("Erro ao salvar itens no localStorage:", erro);
    }
}

let itens = carregarItens();


function atualizarTela() {
    listaEl.innerHTML = "";
    let total = 0;

    for (let i = 0; i < itens.length; i++) {
        const item = itens[i];
        const subtotal = item.preco * item.quantidade;
        total = total + subtotal;

        const li = document.createElement("li");
        li.textContent =
            item.nome +
            " (" + item.quantidade + "x R$ " + item.preco.toFixed(2) + ")" +
            " - Subtotal: R$ " + subtotal.toFixed(2);

        listaEl.appendChild(li);
    }

    // Resumo numérico
    const saldo = LIMITE - total;
    qtdItensEl.textContent = itens.length;
    totalEl.textContent = "R$ " + total.toFixed(2);
    saldoEl.textContent = "R$ " + saldo.toFixed(2);

    if (total > LIMITE) {
        statusEl.textContent = "Orçamento estourado!";
        statusEl.classList.add("alerta");
    } else {
        statusEl.textContent = "Dentro do orçamento";
        statusEl.classList.remove("alerta");
    }

    // Desconto progressivo (10% acima de R$ 150)
    if (total > LIMITE_DESCONTO) {
        const totalComDesconto = total * (1 - PERCENTUAL_DESCONTO);
        descontoEl.textContent =
            "Desconto de 10% aplicado! Valor final: R$ " +
            totalComDesconto.toFixed(2);
    } else {
        descontoEl.textContent = "";
    }
}

btnAdicionar.addEventListener("click", function () {
    const nome = inputNome.value.trim();
    const preco = Number(inputPreco.value);
    const quantidade = Number(inputQuantidade.value);

    // Validação
    if (nome === "") {
        mensagemEl.textContent = "Diga o nome do item.";
        inputNome.focus();
        return;
    }

    if (Number.isNaN(preco) || preco <= 0) {
        mensagemEl.textContent = "Informe um preço válido maior que zero.";
        inputPreco.focus();
        return;
    }

    if (Number.isNaN(quantidade) || quantidade < 1) {
        mensagemEl.textContent = "A quantidade deve ser no mínimo 1.";
        inputQuantidade.focus();
        return;
    }

    mensagemEl.textContent = "";
    itens.push({
        nome: nome,
        preco: preco,
        quantidade: quantidade,
    });
    salvarItens();


    inputNome.value = "";
    inputPreco.value = "";
    inputQuantidade.value = "1";
    inputNome.focus();

    atualizarTela();
});

// Desfazer último item
btnDesfazer.addEventListener("click", function () {
    if (itens.length === 0) {
        mensagemEl.textContent = "A lista já está vazia.";
        return;
    }

    mensagemEl.textContent = "";
    itens.pop();
    salvarItens();
    atualizarTela();
});

// Limpar toda a lista
btnLimpar.addEventListener("click", function () {
    itens = [];
    salvarItens();
    mensagemEl.textContent = "";
    atualizarTela();
});

atualizarTela();