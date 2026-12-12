// Etapa 3 - DOM, Eventos, Formulários, Arrays e Objetos

const despesas = [];

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function lerCampoNumerico(idCampo) {
  const texto = document.getElementById(idCampo).value.trim();
  if (texto === "") return NaN;
  return Number(texto);
}

// Funções de cálculo reutilizadas
function calcularPrecoFinal(precoOriginal, percentualDesconto) {
  const desconto = (precoOriginal * percentualDesconto) / 100;
  return precoOriginal - desconto;
}

function calcularValorParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}

function simularInvestimento(valorInicial, aporteMensal, taxaMensalPct, meses) {
  let saldo = valorInicial;
  const taxaDecimal = taxaMensalPct / 100;

  for (let mes = 1; mes <= meses; mes++) {
    saldo += saldo * taxaDecimal;
    saldo += aporteMensal;
  }

  const totalInvestido = valorInicial + aporteMensal * meses;
  const rendimentoObtido = saldo - totalInvestido;

  return {
    saldoFinal: saldo,
    totalInvestido,
    rendimentoObtido
  };
}

function somarDespesas(listaDespesas) {
  let total = 0;
  for (let i = 0; i < listaDespesas.length; i++) {
    total += listaDespesas[i].valor;
  }
  return total;
}

function calcularValorPorPessoa(totalDespesas, quantidadePessoas) {
  return totalDespesas / quantidadePessoas;
}

// Navegação entre vistas
const secaoInicio = document.getElementById("secao-inicio");
const secaoFerramentas = document.getElementById("secao-ferramentas");
const secaoSobre = document.getElementById("secao-sobre");
const paineisFerramentas = document.querySelectorAll(".ferramenta-painel");
const linksNav = document.querySelectorAll("[data-navegar]");
const botoesAbrirFerramenta = document.querySelectorAll("[data-abrir-ferramenta]");
const btnVoltar = document.getElementById("btn-voltar");

function mostrarSecaoPrincipal(alvo) {
  secaoInicio.classList.toggle("secao-oculta", alvo !== "inicio");
  secaoFerramentas.classList.toggle("secao-oculta", alvo !== "ferramentas");
  secaoSobre.classList.toggle("secao-oculta", alvo !== "sobre");

  linksNav.forEach((link) => {
    if (link.classList.contains("nav-link")) {
      link.classList.toggle("ativo", link.dataset.navegar === alvo);
    }
  });
}

function abrirFerramenta(nomeFerramenta) {
  mostrarSecaoPrincipal("ferramentas");
  paineisFerramentas.forEach((painel) => {
    painel.classList.toggle("secao-oculta", painel.id !== `ferramenta-${nomeFerramenta}`);
  });
}

linksNav.forEach((link) => {
  link.addEventListener("click", (evento) => {
    evento.preventDefault();
    const destino = link.dataset.navegar;
    if (destino === "ferramentas") {
      mostrarSecaoPrincipal("inicio");
      document.getElementById("ferramentas").scrollIntoView({ behavior: "smooth" });
    } else {
      mostrarSecaoPrincipal(destino);
    }
  });
});

botoesAbrirFerramenta.forEach((botao) => {
  botao.addEventListener("click", () => {
    abrirFerramenta(botao.dataset.abrirFerramenta);
  });
});

btnVoltar.addEventListener("click", () => {
  mostrarSecaoPrincipal("inicio");
});

// a) Formulário de Descontos
const formDescontos = document.getElementById("form-descontos");
const erroDescontos = document.getElementById("erro-descontos");

formDescontos.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erroDescontos.textContent = "";

  const precoOriginal = lerCampoNumerico("preco-original");
  const percentualDesconto = lerCampoNumerico("percentual-desconto");

  if (Number.isNaN(precoOriginal) || precoOriginal <= 0) {
    erroDescontos.textContent = "Informe um preço original maior que zero.";
    return;
  }

  if (Number.isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
    erroDescontos.textContent = "Informe um percentual de desconto entre 0% e 100%.";
    return;
  }

  const precoFinal = calcularPrecoFinal(precoOriginal, percentualDesconto);
  const valorEconomizado = precoOriginal - precoFinal;

  document.getElementById("res-preco-original").textContent = formatarMoeda(precoOriginal);
  document.getElementById("res-label-desconto").textContent = `Desconto (${percentualDesconto}%):`;
  document.getElementById("res-valor-desconto").textContent = formatarMoeda(valorEconomizado);
  document.getElementById("res-preco-final").textContent = formatarMoeda(precoFinal);
});

// b) Formulário de Parcelas
const formParcelas = document.getElementById("form-parcelas");
const erroParcelas = document.getElementById("erro-parcelas");

formParcelas.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erroParcelas.textContent = "";

  const valorTotal = lerCampoNumerico("valor-compra");
  const quantidadeParcelas = lerCampoNumerico("quantidade-parcelas");

  if (Number.isNaN(valorTotal) || valorTotal <= 0) {
    erroParcelas.textContent = "Informe um valor total da compra maior que zero.";
    return;
  }

  if (!Number.isInteger(quantidadeParcelas) || quantidadeParcelas < 1) {
    erroParcelas.textContent = "Quantidade de parcelas inválida. Informe um inteiro a partir de 1.";
    return;
  }

  const valorParcela = calcularValorParcela(valorTotal, quantidadeParcelas);

  document.getElementById("res-valor-total-parcelas").textContent = formatarMoeda(valorTotal);
  document.getElementById("res-qtd-parcelas").textContent = String(quantidadeParcelas);
  document.getElementById("res-valor-parcela").textContent = formatarMoeda(valorParcela);
});

// c) Formulário de Investimentos
const formInvestimentos = document.getElementById("form-investimentos");
const erroInvestimentos = document.getElementById("erro-investimentos");

formInvestimentos.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erroInvestimentos.textContent = "";

  const investimentoInicial = lerCampoNumerico("investimento-inicial");
  const aporteMensal = lerCampoNumerico("aporte-mensal");
  const taxaMensal = lerCampoNumerico("taxa-mensal");
  const periodoMeses = lerCampoNumerico("periodo-meses");

  if (Number.isNaN(investimentoInicial) || investimentoInicial < 0) {
    erroInvestimentos.textContent = "Informe um investimento inicial válido (maior ou igual a zero).";
    return;
  }
  if (Number.isNaN(aporteMensal) || aporteMensal < 0) {
    erroInvestimentos.textContent = "Informe um aporte mensal válido (maior ou igual a zero).";
    return;
  }
  if (Number.isNaN(taxaMensal) || taxaMensal < 0) {
    erroInvestimentos.textContent = "Informe uma taxa de rendimento mensal válida (maior ou igual a zero).";
    return;
  }
  if (!Number.isInteger(periodoMeses) || periodoMeses < 1) {
    erroInvestimentos.textContent = "O período deve ser um número inteiro de meses maior ou igual a 1.";
    return;
  }

  const simulacao = simularInvestimento(investimentoInicial, aporteMensal, taxaMensal, periodoMeses);
  const totalAportes = aporteMensal * periodoMeses;

  document.getElementById("res-saldo-final").textContent = formatarMoeda(simulacao.saldoFinal);
  document.getElementById("res-total-investido").textContent = formatarMoeda(simulacao.totalInvestido);
  document.getElementById("res-rendimento-obtido").textContent = formatarMoeda(simulacao.rendimentoObtido);
  document.getElementById("res-detalhe-simulacao").innerHTML =
    `Investimento inicial: ${formatarMoeda(investimentoInicial)}<br />` +
    `Aportes (${periodoMeses} meses): ${formatarMoeda(totalAportes)}<br />` +
    `Taxa de rendimento: ${taxaMensal.toFixed(2).replace(".", ",")}% ao mês`;
});

// d) Divisor de Despesas interativo
const formAdicionarDespesa = document.getElementById("form-adicionar-despesa");
const formDividirDespesas = document.getElementById("form-dividir-despesas");
const listaDespesasEl = document.getElementById("lista-despesas");
const erroDespesas = document.getElementById("erro-despesas");

function atualizarResumoDespesas() {
  const total = somarDespesas(despesas);
  const qtdPessoas = lerCampoNumerico("quantidade-pessoas");
  const pessoasValidas = Number.isInteger(qtdPessoas) && qtdPessoas > 0;
  const valorPorPessoa = pessoasValidas ? calcularValorPorPessoa(total, qtdPessoas) : 0;

  document.getElementById("res-total-despesas").textContent = formatarMoeda(total);
  document.getElementById("res-qtd-pessoas").textContent = pessoasValidas ? String(qtdPessoas) : "0";
  document.getElementById("res-valor-pessoa").textContent = formatarMoeda(valorPorPessoa);

  const detalhamentoEl = document.getElementById("res-detalhamento-despesas");
  detalhamentoEl.innerHTML = "";

  if (despesas.length === 0) {
    detalhamentoEl.innerHTML = "<li>Nenhuma despesa cadastrada.</li>";
    return;
  }

  despesas.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.descricao}: ${formatarMoeda(item.valor)}`;
    detalhamentoEl.appendChild(li);
  });
}

function renderizarListaDespesas() {
  listaDespesasEl.innerHTML = "";

  if (despesas.length === 0) {
    listaDespesasEl.innerHTML = '<li class="lista-vazia">Nenhuma despesa adicionada ainda.</li>';
    atualizarResumoDespesas();
    return;
  }

  despesas.forEach((item, indice) => {
    const li = document.createElement("li");

    const spanDescricao = document.createElement("span");
    spanDescricao.textContent = item.descricao;

    const spanValor = document.createElement("strong");
    spanValor.textContent = formatarMoeda(item.valor);

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.className = "btn-remover";
    btnRemover.title = "Remover despesa";
    btnRemover.setAttribute("aria-label", `Remover ${item.descricao}`);
    btnRemover.textContent = "🗑️";
    btnRemover.addEventListener("click", () => {
      despesas.splice(indice, 1);
      renderizarListaDespesas();
    });

    li.appendChild(spanDescricao);
    li.appendChild(spanValor);
    li.appendChild(btnRemover);
    listaDespesasEl.appendChild(li);
  });

  atualizarResumoDespesas();
}

formAdicionarDespesa.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erroDespesas.textContent = "";

  const inputDescricao = document.getElementById("descricao-despesa");
  const inputValor = document.getElementById("valor-despesa");

  const descricao = inputDescricao.value.trim();
  const valor = lerCampoNumerico("valor-despesa");

  if (descricao === "") {
    erroDespesas.textContent = "Informe a descrição da despesa.";
    return;
  }

  if (Number.isNaN(valor) || valor <= 0) {
    erroDespesas.textContent = "Informe um valor de despesa maior que zero.";
    return;
  }

  despesas.push({ descricao, valor });
  inputDescricao.value = "";
  inputValor.value = "";
  inputDescricao.focus();

  renderizarListaDespesas();
});

formDividirDespesas.addEventListener("submit", (evento) => {
  evento.preventDefault();
  erroDespesas.textContent = "";

  const qtdPessoas = lerCampoNumerico("quantidade-pessoas");
  if (!Number.isInteger(qtdPessoas) || qtdPessoas <= 0) {
    erroDespesas.textContent = "Informe uma quantidade de pessoas válida (inteiro maior que zero).";
    return;
  }

  if (despesas.length === 0) {
    erroDespesas.textContent = "Adicione pelo menos uma despesa antes de dividir.";
    return;
  }

  atualizarResumoDespesas();
});
