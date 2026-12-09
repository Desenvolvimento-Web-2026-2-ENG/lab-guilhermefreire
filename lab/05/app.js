const LIMITE = 100
let itens = []

function adicionarItem(nome, preco, quantidade) {
    itens.push({ nome, preco, quantidade })
}

function atualizarTela() {
    const lista = document.getElementById("lista")
    lista.innerHTML = ""

    let total = 0
    for (let item of itens) {
        total += Number(item.preco) * Number(item.quantidade)

        const li = document.createElement("li")
        li.textContent = item.nome + " - " + item.quantidade + " x R$ " + item.preco
        lista.appendChild(li)
    }

    document.getElementById("qtd-itens").textContent = itens.length
    document.getElementById("total").textContent = "R$ " + total.toFixed(2)
    document.getElementById("saldo").textContent = "R$ " + (LIMITE - total).toFixed(2)

    const status = document.getElementById("status-orcamento")
    if (total > LIMITE) {
        status.textContent = "Acima do orçamento"
        status.classList.add("alerta")
    } else {
        status.textContent = "Dentro do orçamento"
        status.classList.remove("alerta")
    }

    if (total > 150) {
        const comDesconto = total * 0.9
        document.getElementById("total").textContent = "R$ " + total.toFixed(2) + " (com 10% de desconto: R$ " + comDesconto.toFixed(2) + ")"
    }
}

const btnAdicionar = document.getElementById("btn-adicionar")
btnAdicionar.addEventListener("click", function () {
    const nome = document.getElementById("nome").value
    const preco = Number(document.getElementById("preco").value)
    const quantidade = Number(document.getElementById("quantidade").value)

    if (nome === "") {
        document.getElementById("mensagem").textContent = "Preencha o nome do item."
        return
    }
    if (Number.isNaN(preco) || preco <= 0) {
        document.getElementById("mensagem").textContent = "Preço inválido."
        return
    }
    if (Number.isNaN(quantidade) || quantidade <= 0) {
        document.getElementById("mensagem").textContent = "Quantidade inválida."
        return
    }

    document.getElementById("mensagem").textContent = ""
    adicionarItem(nome, preco, quantidade)
    atualizarTela()
})

const btnDesfazer = document.getElementById("btn-desfazer")
btnDesfazer.addEventListener("click", function () {
    itens.pop()
    atualizarTela()
})

const btnLimpar = document.getElementById("btn-limpar")
btnLimpar.addEventListener("click", function () {
    itens = []
    document.getElementById("mensagem").textContent = ""
    atualizarTela()
})