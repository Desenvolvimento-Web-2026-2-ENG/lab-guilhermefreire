import { ItemCompra, ControleOrcamento } from "./models.js";
import { ComprasApi } from "./api.js";  

const api = new ComprasApi("https://jsonplaceholder.typicode.com/posts");
const orcamento = new ControleOrcamento(100, 150,0.1);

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



function atualizarTela() {
    listaEl.textContent = "";
    
    for (const item of itens) {
        const li = document.createElement("li");
        li.textContent = item.formatarTexto();
        listaEl.appendChild(li);
    }

    // Resumo numérico
   const resumo = orcamento.calcularResumo(itens);

    qtdItensEl.textContent = resumo.quantidadeItens;
    totalEl.textContent = `R$ ${resumo.total.toFixed(2)}`;
    saldoEl.textContent = `R$ ${resumo.saldo.toFixed(2)}`;

    if (resumo.estourado) {
        statusEl.textContent = "Orçamento estourado!";
        statusEl.classList.add("alerta");
    } else {
        statusEl.textContent = "Dentro do orçamento";
        statusEl.classList.remove("alerta");
    }

    if (resumo.valorComDesconto !== null) {
        descontoEl.textContent = `Desconto de 10% aplicado! Valor final: R$ ${resumo.valorComDesconto.toFixed(2)}`;
    } else {
        descontoEl.textContent = "";
    }
}

async function carregarLista() {
    mensagemEl.textContent = "Carregando lista...";
    listaEl.setAttribute("aria-busy", "true");

    try {
        const dadosBrutos = await api.listar(5);

        itens = dadosBrutos.map((dado) => new ItemCompra(dado));
        atualizarTela();

        if (itens.length === 0) {
            mensagemEl.textContent = "Nenhum item na lista.";
        } else {
            mensagemEl.textContent = "";
        }
    } catch (erro) {
        console.error("Erro ao carregar lista:", erro);
        mensagemEl.textContent = erro.message || "Falha ao carregar os itens.";
    } finally {
        listaEl.removeAttribute("aria-busy");
    }
}

function eventListeners() {
    btnAdicionar.addEventListener("click", async () => {
        const nome = inputNome.value.trim();
        const preco = Number(inputPreco.value);
        const quantidade = Number(inputQuantidade.value);
        const categoriaValor = inputCategoria.value.trim();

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

        const payload = {
            nome,
            preco,
            quantidade,
            detalhes: categoriaValor ? { categoria: categoriaValor } : null,
        };

        mensagemEl.textContent = "Salvando item...";
        btnAdicionar.disabled = true;

        try {
            const itemCriado = await api.criar(payload);
            itens = [...itens, new ItemCompra(itemCriado)];

            mensagemEl.textContent = "";
            inputNome.value = "";
            inputPreco.value = "";
            inputQuantidade.value = "1";
            inputCategoria.value = "";
            inputNome.focus();

            atualizarTela();
        } catch (erro) {
            console.error("Erro ao adicionar item:", erro);
            mensagemEl.textContent = erro.message || "Não foi possível salvar o item.";
        } finally {
            btnAdicionar.disabled = false;
        }
    });

    btnDesfazer.addEventListener("click", () => {
        if (itens.length === 0) {
            mensagemEl.textContent = "A lista já está vazia.";
            return;
        }

        mensagemEl.textContent = "";
        // Remoção imutável com slice (substitui itens.pop)
        itens = itens.slice(0, -1);
        atualizarTela();
    });

    btnLimpar.addEventListener("click", () => {
        itens = [];
        mensagemEl.textContent = "";
        atualizarTela();
    });
}

eventListeners();
carregarLista();