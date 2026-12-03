// ============================================================================
// FUNÇÕES DE CÁLCULO (Com parâmetros e retorno de valores)
// ============================================================================

/**
 * Calcula o preço final após aplicar o desconto.
 */
function calcularPrecoComDesconto(precoOriginal, percentualDesconto) {
    const valorDesconto = precoOriginal * (percentualDesconto / 100);
    return precoOriginal - valorDesconto;
}

/**
 * Calcula o valor de cada parcela sem juros.
 */
function calcularValorParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

/**
 * Simula o crescimento do investimento mês a mês usando laço FOR.
 * Os aportes mensais ocorrem ao final de cada mês, após o rendimento.
 */
function simularEvolucaoInvestimento(valorInicial, aporteMensal, taxaMensalPercentual, meses) {
    let saldoAtual = valorInicial;
    const taxaDecimal = taxaMensalPercentual / 100;

    for (let mes = 1; mes <= meses; mes++) {
        const rendimentoMes = saldoAtual * taxaDecimal;
        saldoAtual = saldoAtual + rendimentoMes + aporteMensal;
    }

    return saldoAtual;
}

/**
 * Calcula o valor individual na divisão de despesas.
 */
function calcularValorPorPessoa(totalDespesas, quantidadePessoas) {
    return totalDespesas / quantidadePessoas;
}

// ============================================================================
// FUNÇÃO AUXILIAR DE FORMATAÇÃO
// ============================================================================

function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// ============================================================================
// CONTROLADORES DAS FERRAMENTAS (Entrada via prompt e saída via alert)
// ============================================================================

function executarCalculadoraDescontos() {
    const precoOriginal = parseFloat(prompt("Calculadora de Descontos\nInforme o preço original do produto (R$):"));
    const percentualDesconto = parseFloat(prompt("Informe o percentual de desconto (%):"));

    if (isNaN(precoOriginal) || precoOriginal <= 0 || isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
        alert("Erro: Informe um preço maior que zero e um desconto válido entre 0% e 100%.");
        return;
    }

    const precoFinal = calcularPrecoComDesconto(precoOriginal, percentualDesconto);
    const valorEconomizado = precoOriginal - precoFinal;

    alert(
        "=== Resultado: Calculadora de Descontos ===\n" +
        `Preço original: ${formatarMoeda(precoOriginal)}\n` +
        `Desconto aplicado: ${percentualDesconto.toFixed(2)}%\n` +
        `Valor economizado: ${formatarMoeda(valorEconomizado)}\n` +
        `Preço final: ${formatarMoeda(precoFinal)}`
    );
}

function executarCalculadoraParcelas() {
    const valorTotal = parseFloat(prompt("Calculadora de Parcelas\nInforme o valor total da compra (R$):"));
    const quantidadeParcelas = parseInt(prompt("Informe a quantidade de parcelas (número inteiro):"), 10);

    if (isNaN(valorTotal) || valorTotal <= 0) {
        alert("Erro: O valor total da compra deve ser maior que zero.");
        return;
    }

    if (isNaN(quantidadeParcelas) || quantidadeParcelas <= 0) {
        alert("Erro: A quantidade de parcelas é inválida. Informe um número inteiro maior que zero.");
        return;
    }

    const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

    alert(
        "=== Resultado: Calculadora de Parcelas ===\n" +
        `Valor total da compra: ${formatarMoeda(valorTotal)}\n` +
        `Parcelamento: ${quantidadeParcelas}x sem juros\n` +
        `Valor de cada parcela: ${formatarMoeda(valorParcela)}`
    );
}

function executarSimuladorInvestimentos() {
    const valorInicial = parseFloat(prompt("Simulador de Investimentos\nInforme o valor inicial do investimento (R$):"));
    const aporteMensal = parseFloat(prompt("Informe o valor do aporte mensal (R$):"));
    const taxaMensal = parseFloat(prompt("Informe a taxa de rendimento mensal (%):"));
    const meses = parseInt(prompt("Informe o período do investimento (em meses):"), 10);

    if (
        isNaN(valorInicial) || valorInicial < 0 ||
        isNaN(aporteMensal) || aporteMensal < 0 ||
        isNaN(taxaMensal) || taxaMensal < 0 ||
        isNaN(meses) || meses <= 0
    ) {
        alert("Erro: Verifique os valores informados. Valores monetários e taxas não podem ser negativos, e o período deve ser de pelo menos 1 mês.");
        return;
    }

    const saldoFinal = simularEvolucaoInvestimento(valorInicial, aporteMensal, taxaMensal, meses);
    const totalInvestido = valorInicial + (aporteMensal * meses);
    const rendimentoObtido = saldoFinal - totalInvestido;

    alert(
        "=== Resultado: Simulador de Investimentos ===\n" +
        `Período: ${meses} meses (Taxa: ${taxaMensal.toFixed(2)}% a.m.)\n` +
        `Total investido: ${formatarMoeda(totalInvestido)}\n` +
        `Rendimento obtido: ${formatarMoeda(rendimentoObtido)}\n` +
        `Saldo final acumulado: ${formatarMoeda(saldoFinal)}`
    );
}

function executarDivisorDespesas() {
    let totalDespesas = 0;
    let valorInformado;
    let contadorDespesas = 0;

    do {
        const entrada = prompt(
            `Divisor de Despesas (Total parcial: ${formatarMoeda(totalDespesas)})\n` +
            "Informe o valor da despesa (ou digite 0 para encerrar):"
        );

        // Caso o usuário clique em "Cancelar", encerra a operação
        if (entrada === null) {
            alert("Operação cancelada pelo usuário.");
            return;
        }

        valorInformado = parseFloat(entrada);

        if (isNaN(valorInformado) || valorInformado < 0) {
            alert("Valor inválido! Informe um número positivo ou 0 para finalizar.");
        } else if (valorInformado > 0) {
            totalDespesas += valorInformado;
            contadorDespesas++;
        }
    } while (valorInformado !== 0);

    if (totalDespesas === 0) {
        alert("Nenhuma despesa foi registrada para divisão.");
        return;
    }

    const quantidadePessoas = parseInt(prompt(`Total acumulado em ${contadorDespesas} despesa(s): ${formatarMoeda(totalDespesas)}\nInforme a quantidade de pessoas para dividir:`), 10);

    if (isNaN(quantidadePessoas) || quantidadePessoas <= 0) {
        alert("Erro: A quantidade de pessoas deve ser um número inteiro maior que zero.");
        return;
    }

    const valorPorPessoa = calcularValorPorPessoa(totalDespesas, quantidadePessoas);

    alert(
        "=== Resultado: Divisor de Despesas ===\n" +
        `Total das despesas: ${formatarMoeda(totalDespesas)}\n` +
        `Quantidade de pessoas: ${quantidadePessoas}\n` +
        `Valor por pessoa: ${formatarMoeda(valorPorPessoa)}`
    );
}

// ============================================================================
// MENU PRINCIPAL (Estrutura SWITCH)
// ============================================================================

function iniciarSistema() {
    let opcao;

    do {
        opcao = prompt(
            "=== CENTRAL DE UTILIDADES ===\n" +
            "Escolha uma ferramenta digitando o número correspondente:\n\n" +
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
                alert("Encerrando a Central de Utilidades. Até logo!");
                break;
            default:
                alert("Opção inválida! Por favor, escolha uma opção entre 0 e 4.");
                break;
        }
    } while (opcao !== "0");
}
