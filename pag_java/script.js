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

function formatarDetalhamentoDespesas(listaDespesas) {
    let linhas = "";

    for (let i = 0; i < listaDespesas.length; i++) {
        const item = listaDespesas[i];
        linhas += `${i + 1}. ${item.descricao}: ${formatarMoeda(item.valor)}\n`;
    }

    return linhas.trim();
}

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function executarCalculadoraDescontos() {
    const precoOriginal = parseFloat(prompt("Calculadora de Descontos\nInforme o preço original do produto (R$):"));
    const percentualDesconto = parseFloat(prompt("Informe o percentual de desconto (%):"));

    if (
        isNaN(precoOriginal) || precoOriginal <= 0 ||
        isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100
    ) {
        alert("Erro: informe um preço maior que zero e um percentual entre 0% e 100%.");
        return;
    }

    const precoFinal = calcularPrecoComDesconto(precoOriginal, percentualDesconto);
    const valorEconomizado = precoOriginal - precoFinal;

    alert(
        "=== Resultado: Calculadora de Descontos ===\n" +
        `Preço original: ${formatarMoeda(precoOriginal)}\n` +
        `Desconto: ${percentualDesconto.toFixed(2)}%\n` +
        `Valor economizado: ${formatarMoeda(valorEconomizado)}\n` +
        `Preço final: ${formatarMoeda(precoFinal)}`
    );
}

function executarCalculadoraParcelas() {
    const valorTotal = parseFloat(prompt("Calculadora de Parcelas\nInforme o valor total da compra (R$):"));
    const quantidadeParcelas = parseInt(prompt("Informe a quantidade de parcelas:"), 10);

    if (isNaN(valorTotal) || valorTotal <= 0) {
        alert("Erro: o valor total da compra deve ser maior que zero.");
        return;
    }

    if (isNaN(quantidadeParcelas) || quantidadeParcelas <= 0) {
        alert("Erro: a quantidade de parcelas deve ser um número inteiro maior que zero.");
        return;
    }

    const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

    alert(
        "=== Resultado: Calculadora de Parcelas ===\n" +
        `Valor total: ${formatarMoeda(valorTotal)}\n` +
        `Parcelamento: ${quantidadeParcelas}x sem juros\n` +
        `Valor de cada parcela: ${formatarMoeda(valorParcela)}`
    );
}

function executarSimuladorInvestimentos() {
    const valorInicial = parseFloat(prompt("Simulador de Investimentos\nInforme o valor inicial (R$):"));
    const aporteMensal = parseFloat(prompt("Informe o aporte mensal (R$):"));
    const taxaMensal = parseFloat(prompt("Informe a taxa de rendimento mensal (%):"));
    const meses = parseInt(prompt("Informe o período em meses:"), 10);

    if (
        isNaN(valorInicial) || valorInicial < 0 ||
        isNaN(aporteMensal) || aporteMensal < 0 ||
        isNaN(taxaMensal) || taxaMensal < 0 ||
        isNaN(meses) || meses <= 0
    ) {
        alert("Erro: verifique os dados informados. Valores e taxas não podem ser negativos, e os meses devem ser maiores que zero.");
        return;
    }

    const saldoFinal = simularEvolucaoInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
    const totalInvestido = valorInicial + (aporteMensal * meses);
    const rendimentoObtido = saldoFinal - totalInvestido;

    alert(
        "=== Resultado: Simulador de Investimentos ===\n" +
        `Período: ${meses} meses (${taxaMensal.toFixed(2)}% ao mês)\n` +
        `Total investido: ${formatarMoeda(totalInvestido)}\n` +
        `Rendimento obtido: ${formatarMoeda(rendimentoObtido)}\n` +
        `Saldo final: ${formatarMoeda(saldoFinal)}`
    );
}

function executarDivisorDespesas() {
    const despesas = [];
    let continuar = true;

    do {
        const descricao = prompt("Divisor de Despesas\nInforme a descrição da despesa (ex.: Mercado, Uber) ou deixe vazio / clique Cancelar para encerrar:");

        if (descricao === null || descricao.trim() === "") {
            continuar = false;
        } else {
            const entradaValor = prompt(`Informe o valor de "${descricao.trim()}" (R$):`);
            const valor = parseFloat(entradaValor);

            if (isNaN(valor) || valor <= 0) {
                alert("Valor inválido! Informe um valor numérico maior que zero.");
            } else {
                despesas.push(criarDespesa(descricao, valor));
                alert(`Despesa "${descricao.trim()}" (${formatarMoeda(valor)}) adicionada.`);
            }
        }
    } while (continuar);

    if (despesas.length === 0) {
        alert("Nenhuma despesa foi cadastrada.");
        return;
    }

    const quantidadePessoas = parseInt(prompt("Informe a quantidade de pessoas que participarão da divisão:"), 10);

    if (isNaN(quantidadePessoas) || quantidadePessoas <= 0) {
        alert("Erro: a quantidade de pessoas deve ser um número inteiro maior que zero.");
        return;
    }

    const totalDespesas = calcularTotalDespesas(despesas);
    const valorPorPessoa = calcularValorPorPessoa(totalDespesas, quantidadePessoas);
    const detalhamento = formatarDetalhamentoDespesas(despesas);

    alert(
        "=== Resultado: Divisor de Despesas ===\n" +
        `Total das despesas: ${formatarMoeda(totalDespesas)}\n` +
        `Quantidade de pessoas: ${quantidadePessoas}\n` +
        `Valor por pessoa: ${formatarMoeda(valorPorPessoa)}\n\n` +
        `Detalhamento das despesas:\n${detalhamento}`
    );
}

function iniciarSistema() {
    let opcao;

    do {
        opcao = prompt(
            "=== CENTRAL DE UTILIDADES ===\n" +
            "Escolha uma opção:\n\n" +
            "1 - Calculadora de Descontos\n" +
            "2 - Calculadora de Parcelas\n" +
            "3 - Simulador de Investimentos\n" +
            "4 - Divisor de Despesas\n" +
            "0 - Sair"
        );

        if (opcao === null) {
            break;
        }

        switch (opcao.trim()) {
            case "1":
                executarCalculadoraDescontos();
                break;
            case "2":
                executarCalculadoraParcelas();
                break;
            case "3":
                executarSimuladorInvestimentos();
                break;
            case "4":
                executarDivisorDespesas();
                break;
            case "0":
                alert("Saindo da Central de Utilidades.");
                break;
            default:
                alert("Opção inválida! Escolha um número de 0 a 4.");
                break;
        }
    } while (opcao !== "0");
}
