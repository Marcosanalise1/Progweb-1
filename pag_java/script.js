function calcularPrecoComDesconto(precoOriginal, percentualDesconto) {
    const valorDesconto = precoOriginal * (percentualDesconto / 100);
    return precoOriginal - valorDesconto;
}

function calcularValorParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

function simularEvolucaoInvestimento(valorInicial, aporteMensal, taxaMensalPercentual, meses) {
    let saldoAtual = valorInicial;
    const taxaDecimal = taxaMensalPercentual / 100;

    for (let mes = 1; mes <= meses; mes++) {
        const rendimentoMes = saldoAtual * taxaDecimal;
        saldoAtual = saldoAtual + rendimentoMes + aporteMensal;
    }

    return saldoAtual;
}

function criarDespesa(descricao, valor) {
    return {
        descricao: descricao.trim(),
        valor: Number(valor)
    };
}

function calcularTotalDespesas(listaDespesas) {
    let total = 0;

    for (let i = 0; i < listaDespesas.length; i++) {
        total += listaDespesas[i].valor;
    }

    return total;
}

function calcularValorPorPessoa(totalDespesas, quantidadePessoas) {
    return totalDespesas / quantidadePessoas;
}

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const despesas = [];

const formDesconto = document.getElementById("form-desconto");
const inputPrecoOriginal = document.getElementById("preco-original");
const inputPercentualDesconto = document.getElementById("percentual-desconto");
const resultadoDesconto = document.getElementById("resultado-desconto");

const formParcelas = document.getElementById("form-parcelas");
const inputValorTotalCompra = document.getElementById("valor-total-compra");
const inputQuantidadeParcelas = document.getElementById("quantidade-parcelas");
const resultadoParcelas = document.getElementById("resultado-parcelas");

const formInvestimento = document.getElementById("form-investimento");
const inputValorInicial = document.getElementById("valor-inicial");
const inputAporteMensal = document.getElementById("aporte-mensal");
const inputTaxaMensal = document.getElementById("taxa-mensal");
const inputPeriodoMeses = document.getElementById("periodo-meses");
const resultadoInvestimento = document.getElementById("resultado-investimento");

const formDespesa = document.getElementById("form-despesa");
const inputDescricaoDespesa = document.getElementById("descricao-despesa");
const inputValorDespesa = document.getElementById("valor-despesa");
const listaDespesasEl = document.getElementById("lista-despesas");

const formDividir = document.getElementById("form-dividir");
const inputQuantidadePessoas = document.getElementById("quantidade-pessoas");
const resultadoDivisor = document.getElementById("resultado-divisor");

function renderizarErro(container, mensagem) {
    container.innerHTML = `<div class="mensagem-erro">${mensagem}</div>`;
}

function renderizarListaDespesas() {
    listaDespesasEl.innerHTML = "";

    if (despesas.length === 0) {
        listaDespesasEl.innerHTML = `<li class="lista-vazia">Nenhuma despesa adicionada ainda.</li>`;
        return;
    }

    for (let i = 0; i < despesas.length; i++) {
        const item = despesas[i];
        const li = document.createElement("li");
        li.className = "item-despesa";

        const textoSpan = document.createElement("span");
        textoSpan.textContent = `${item.descricao} — ${formatarMoeda(item.valor)}`;

        const botaoRemover = document.createElement("button");
        botaoRemover.type = "button";
        botaoRemover.className = "btn-remover";
        botaoRemover.textContent = "Remover";
        botaoRemover.dataset.indice = i;

        li.appendChild(textoSpan);
        li.appendChild(botaoRemover);
        listaDespesasEl.appendChild(li);
    }
}

function atualizarResumoDivisorSePossivel() {
    const quantidadePessoas = parseInt(inputQuantidadePessoas.value, 10);

    if (despesas.length === 0) {
        resultadoDivisor.innerHTML = `<p class="placeholder-resultado">Adicione despesas, informe as pessoas e clique em dividir.</p>`;
        return;
    }

    if (!isNaN(quantidadePessoas) && quantidadePessoas > 0) {
        exibirDivisaoDespesas(quantidadePessoas);
    }
}

function exibirDivisaoDespesas(quantidadePessoas) {
    const totalDespesas = calcularTotalDespesas(despesas);
    const valorPorPessoa = calcularValorPorPessoa(totalDespesas, quantidadePessoas);

    let itensHtml = "";
    for (let i = 0; i < despesas.length; i++) {
        itensHtml += `<li>${despesas[i].descricao}: ${formatarMoeda(despesas[i].valor)}</li>`;
    }

    resultadoDivisor.innerHTML = `
        <div class="resultado-sucesso">
            <h3>Resultado da Divisão</h3>
            <div class="resultado-linha">
                <span>Total das despesas:</span>
                <strong>${formatarMoeda(totalDespesas)}</strong>
            </div>
            <div class="resultado-linha">
                <span>Quantidade de pessoas:</span>
                <strong>${quantidadePessoas}</strong>
            </div>
            <div class="resultado-linha resultado-destaque">
                <span>Valor por pessoa:</span>
                <span>${formatarMoeda(valorPorPessoa)}</span>
            </div>
            <div class="resultado-detalhes">
                <strong>Detalhamento das despesas:</strong>
                <ul>${itensHtml}</ul>
            </div>
        </div>
    `;
}

formDesconto.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const precoOriginal = parseFloat(inputPrecoOriginal.value);
    const percentualDesconto = parseFloat(inputPercentualDesconto.value);

    if (isNaN(precoOriginal) || precoOriginal <= 0) {
        renderizarErro(resultadoDesconto, "Informe um preço original maior que zero.");
        return;
    }

    if (isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
        renderizarErro(resultadoDesconto, "Informe um percentual de desconto entre 0% e 100%.");
        return;
    }

    const precoFinal = calcularPrecoComDesconto(precoOriginal, percentualDesconto);
    const valorEconomizado = precoOriginal - precoFinal;

    resultadoDesconto.innerHTML = `
        <div class="resultado-sucesso">
            <h3>Resumo do Desconto</h3>
            <div class="resultado-linha">
                <span>Preço original:</span>
                <span>${formatarMoeda(precoOriginal)}</span>
            </div>
            <div class="resultado-linha">
                <span>Percentual de desconto:</span>
                <span>${percentualDesconto.toFixed(2)}%</span>
            </div>
            <div class="resultado-linha">
                <span>Valor economizado:</span>
                <span>${formatarMoeda(valorEconomizado)}</span>
            </div>
            <div class="resultado-linha resultado-destaque">
                <span>Preço final:</span>
                <span>${formatarMoeda(precoFinal)}</span>
            </div>
        </div>
    `;
});

formParcelas.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const valorTotal = parseFloat(inputValorTotalCompra.value);
    const quantidadeParcelas = parseInt(inputQuantidadeParcelas.value, 10);

    if (isNaN(valorTotal) || valorTotal <= 0) {
        renderizarErro(resultadoParcelas, "Informe um valor total de compra maior que zero.");
        return;
    }

    if (isNaN(quantidadeParcelas) || quantidadeParcelas <= 0) {
        renderizarErro(resultadoParcelas, "A quantidade de parcelas deve ser um número inteiro maior que zero.");
        return;
    }

    const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

    resultadoParcelas.innerHTML = `
        <div class="resultado-sucesso">
            <h3>Parcelamento sem Juros</h3>
            <div class="resultado-linha">
                <span>Valor total da compra:</span>
                <span>${formatarMoeda(valorTotal)}</span>
            </div>
            <div class="resultado-linha">
                <span>Quantidade de parcelas:</span>
                <span>${quantidadeParcelas}x</span>
            </div>
            <div class="resultado-linha resultado-destaque">
                <span>Valor de cada parcela:</span>
                <span>${formatarMoeda(valorParcela)}</span>
            </div>
        </div>
    `;
});

formInvestimento.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const valorInicial = parseFloat(inputValorInicial.value);
    const aporteMensal = parseFloat(inputAporteMensal.value);
    const taxaMensal = parseFloat(inputTaxaMensal.value);
    const meses = parseInt(inputPeriodoMeses.value, 10);

    if (
        isNaN(valorInicial) || valorInicial < 0 ||
        isNaN(aporteMensal) || aporteMensal < 0 ||
        isNaN(taxaMensal) || taxaMensal < 0 ||
        isNaN(meses) || meses <= 0
    ) {
        renderizarErro(
            resultadoInvestimento,
            "Preencha valores válidos: inicial, aporte e taxa não podem ser negativos, e o período deve ser de pelo menos 1 mês."
        );
        return;
    }

    const saldoFinal = simularEvolucaoInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
    const totalInvestido = valorInicial + (aporteMensal * meses);
    const rendimentoObtido = saldoFinal - totalInvestido;

    resultadoInvestimento.innerHTML = `
        <div class="resultado-sucesso">
            <h3>Simulação (${meses} ${meses === 1 ? "mês" : "meses"})</h3>
            <div class="resultado-linha">
                <span>Total investido:</span>
                <span>${formatarMoeda(totalInvestido)}</span>
            </div>
            <div class="resultado-linha">
                <span>Rendimento obtido:</span>
                <span>${formatarMoeda(rendimentoObtido)}</span>
            </div>
            <div class="resultado-linha resultado-destaque">
                <span>Saldo final:</span>
                <span>${formatarMoeda(saldoFinal)}</span>
            </div>
        </div>
    `;
});

formDespesa.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const descricao = inputDescricaoDespesa.value;
    const valor = parseFloat(inputValorDespesa.value);

    if (!descricao || descricao.trim() === "") {
        renderizarErro(resultadoDivisor, "Informe uma descrição para a despesa.");
        return;
    }

    if (isNaN(valor) || valor <= 0) {
        renderizarErro(resultadoDivisor, "Informe um valor maior que zero para a despesa.");
        return;
    }

    despesas.push(criarDespesa(descricao, valor));
    renderizarListaDespesas();
    atualizarResumoDivisorSePossivel();

    formDespesa.reset();
    inputDescricaoDespesa.focus();
});

listaDespesasEl.addEventListener("click", function (evento) {
    if (!evento.target.classList.contains("btn-remover")) {
        return;
    }

    const indice = parseInt(evento.target.dataset.indice, 10);
    if (!isNaN(indice) && indice >= 0 && indice < despesas.length) {
        despesas.splice(indice, 1);
        renderizarListaDespesas();
        atualizarResumoDivisorSePossivel();
    }
});

formDividir.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (despesas.length === 0) {
        renderizarErro(resultadoDivisor, "Adicione ao menos uma despesa antes de dividir.");
        return;
    }

    const quantidadePessoas = parseInt(inputQuantidadePessoas.value, 10);

    if (isNaN(quantidadePessoas) || quantidadePessoas <= 0) {
        renderizarErro(resultadoDivisor, "Informe uma quantidade de pessoas maior que zero.");
        return;
    }

    exibirDivisaoDespesas(quantidadePessoas);
});
