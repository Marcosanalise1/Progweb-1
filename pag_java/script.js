// Etapa 1 - Fundamentos de JavaScript (prompt e alert)

function lerNumeroPositivo(mensagem, permitirZero = false) {
  const texto = prompt(mensagem);
  if (texto === null) return null;

  const limpo = texto.trim().replace(",", ".");
  if (limpo === "") return NaN;

  const valor = Number(limpo);
  if (Number.isNaN(valor)) return NaN;
  if (permitirZero ? valor < 0 : valor <= 0) return NaN;
  return valor;
}

// a) Calculadora de descontos
function calcularPrecoFinal(precoOriginal, percentualDesconto) {
  const valorDesconto = (precoOriginal * percentualDesconto) / 100;
  return precoOriginal - valorDesconto;
}

function executarCalculadoraDescontos() {
  const precoOriginal = lerNumeroPositivo("Informe o preço original do produto (R$):", false);
  if (precoOriginal === null) return;
  if (Number.isNaN(precoOriginal)) {
    alert("Preço original inválido. Informe um número maior que zero.");
    return;
  }

  const descontoTexto = prompt("Informe o percentual de desconto (%):");
  if (descontoTexto === null) return;
  const descontoLimpo = descontoTexto.trim().replace(",", ".");
  const percentualDesconto = descontoLimpo === "" ? NaN : Number(descontoLimpo);

  if (Number.isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
    alert("Percentual de desconto inválido. Informe um valor entre 0 e 100.");
    return;
  }

  const precoFinal = calcularPrecoFinal(precoOriginal, percentualDesconto);
  const valorEconomizado = precoOriginal - precoFinal;

  alert(
    "=== Calculadora de Descontos ===\n" +
    `Preço original: R$ ${precoOriginal.toFixed(2)}\n` +
    `Percentual de desconto: ${percentualDesconto.toFixed(2)}%\n` +
    `Valor economizado: R$ ${valorEconomizado.toFixed(2)}\n` +
    `Preço final: R$ ${precoFinal.toFixed(2)}`
  );
}

// b) Calculadora de parcelas (sem juros)
function calcularValorParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}

function executarCalculadoraParcelas() {
  const valorTotal = lerNumeroPositivo("Informe o valor total da compra (R$):", false);
  if (valorTotal === null) return;
  if (Number.isNaN(valorTotal)) {
    alert("Valor total inválido. Informe um número maior que zero.");
    return;
  }

  const parcelasTexto = prompt("Informe a quantidade de parcelas (número inteiro >= 1):");
  if (parcelasTexto === null) return;
  const parcelasLimpo = parcelasTexto.trim();
  const quantidadeParcelas = parcelasLimpo === "" ? NaN : Number(parcelasLimpo);

  if (!Number.isInteger(quantidadeParcelas) || quantidadeParcelas < 1) {
    alert("Quantidade de parcelas inválida. Informe um número inteiro maior ou igual a 1.");
    return;
  }

  const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

  alert(
    "=== Calculadora de Parcelas (Sem Juros) ===\n" +
    `Valor total: R$ ${valorTotal.toFixed(2)}\n` +
    `Quantidade de parcelas: ${quantidadeParcelas}x\n` +
    `Valor de cada parcela: R$ ${valorParcela.toFixed(2)}`
  );
}

// c) Simulador de investimentos (uso obrigatório de for)
function simularInvestimento(valorInicial, aporteMensal, taxaMensalPct, meses) {
  let saldo = valorInicial;
  const taxaDecimal = taxaMensalPct / 100;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo + saldo * taxaDecimal;
    saldo = saldo + aporteMensal;
  }

  const totalInvestido = valorInicial + aporteMensal * meses;
  const rendimentoObtido = saldo - totalInvestido;

  return {
    saldoFinal: saldo,
    totalInvestido,
    rendimentoObtido
  };
}

function executarSimuladorInvestimentos() {
  const valorInicial = lerNumeroPositivo("Informe o valor inicial do investimento (R$):", true);
  if (valorInicial === null) return;
  if (Number.isNaN(valorInicial)) {
    alert("Valor inicial inválido.");
    return;
  }

  const aporteMensal = lerNumeroPositivo("Informe o valor do aporte mensal (R$):", true);
  if (aporteMensal === null) return;
  if (Number.isNaN(aporteMensal)) {
    alert("Aporte mensal inválido.");
    return;
  }

  const taxaTexto = prompt("Informe a taxa de rendimento mensal (%):");
  if (taxaTexto === null) return;
  const taxaLimpa = taxaTexto.trim().replace(",", ".");
  const taxaMensalPct = taxaLimpa === "" ? NaN : Number(taxaLimpa);
  if (Number.isNaN(taxaMensalPct) || taxaMensalPct < 0) {
    alert("Taxa de rendimento inválida.");
    return;
  }

  const mesesTexto = prompt("Informe o período em meses (inteiro >= 1):");
  if (mesesTexto === null) return;
  const mesesLimpo = mesesTexto.trim();
  const meses = mesesLimpo === "" ? NaN : Number(mesesLimpo);
  if (!Number.isInteger(meses) || meses < 1) {
    alert("Período inválido. Informe um número inteiro de meses >= 1.");
    return;
  }

  const resultado = simularInvestimento(valorInicial, aporteMensal, taxaMensalPct, meses);

  alert(
    "=== Simulador de Investimentos ===\n" +
    `Saldo final: R$ ${resultado.saldoFinal.toFixed(2)}\n` +
    `Total investido: R$ ${resultado.totalInvestido.toFixed(2)}\n` +
    `Rendimento obtido: R$ ${resultado.rendimentoObtido.toFixed(2)}`
  );
}

// d) Divisor de despesas (uso obrigatório de do...while)
function calcularValorPorPessoa(totalDespesas, quantidadePessoas) {
  return totalDespesas / quantidadePessoas;
}

function executarDivisorDespesas() {
  let totalDespesas = 0;
  let valorInformado;

  do {
    const entrada = prompt("Informe o valor de uma despesa (R$) ou 0 para encerrar:");
    if (entrada === null) {
      alert("Operação cancelada.");
      return;
    }

    const entradaLimpa = entrada.trim().replace(",", ".");
    valorInformado = entradaLimpa === "" ? NaN : Number(entradaLimpa);

    if (Number.isNaN(valorInformado) || valorInformado < 0) {
      alert("Valor inválido! Digite um número maior ou igual a zero.");
      valorInformado = -1;
    } else if (valorInformado > 0) {
      totalDespesas += valorInformado;
    }
  } while (valorInformado !== 0);

  if (totalDespesas === 0) {
    alert("Nenhuma despesa maior que zero foi informada.");
    return;
  }

  const pessoasTexto = prompt("Informe a quantidade de pessoas para dividir a conta:");
  if (pessoasTexto === null) return;
  const pessoasLimpo = pessoasTexto.trim();
  const quantidadePessoas = pessoasLimpo === "" ? NaN : Number(pessoasLimpo);

  if (!Number.isInteger(quantidadePessoas) || quantidadePessoas <= 0) {
    alert("Quantidade de pessoas inválida. Deve ser um número inteiro maior que zero.");
    return;
  }

  const valorPorPessoa = calcularValorPorPessoa(totalDespesas, quantidadePessoas);

  alert(
    "=== Divisor de Despesas ===\n" +
    `Total das despesas: R$ ${totalDespesas.toFixed(2)}\n` +
    `Quantidade de pessoas: ${quantidadePessoas}\n` +
    `Valor por pessoa: R$ ${valorPorPessoa.toFixed(2)}`
  );
}

function iniciarCentralUtilidades() {
  const opcao = prompt(
    "CENTRAL DE UTILIDADES\n" +
    "1 - Calculadora de Descontos\n" +
    "2 - Calculadora de Parcelas\n" +
    "3 - Simulador de Investimentos\n" +
    "4 - Divisor de Despesas\n" +
    "0 - Sair\n\n" +
    "Escolha uma opção:"
  );

  switch (opcao) {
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
    case null:
      alert("Encerrando a Central de Utilidades.");
      break;
    default:
      alert("Opção inválida. Tente novamente.");
      break;
  }
}

document.getElementById("btn-menu").addEventListener("click", iniciarCentralUtilidades);
