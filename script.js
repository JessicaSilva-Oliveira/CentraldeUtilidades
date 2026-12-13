// ==========================================
// FUNÇÕES UTILITÁRIAS E CÁLCULOS (REAPROVEITADAS)
// ==========================================

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function lerNumeroCampo(inputElement) {
  const texto = inputElement.value.trim().replace(",", ".");
  if (texto === "") {
    return NaN;
  }
  return Number(texto);
}

// a) Calculadora de Descontos
function calcularPrecoFinal(precoOriginal, percentualDesconto) {
  const valorDesconto = precoOriginal * (percentualDesconto / 100);
  return precoOriginal - valorDesconto;
}

// b) Calculadora de Parcelas (sem juros)
function calcularParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}

// c) Simulador de Investimentos (laço for)
function simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses) {
  let saldo = valorInicial;
  const taxaDecimal = taxaMensal / 100;

  for (let mes = 1; mes <= meses; mes++) {
    saldo = saldo + saldo * taxaDecimal;
    saldo = saldo + aporteMensal;
  }

  const totalInvestido = valorInicial + aporteMensal * meses;
  const rendimentoObtido = saldo - totalInvestido;

  return {
    saldoFinal: saldo,
    totalInvestido: totalInvestido,
    rendimentoObtido: rendimentoObtido,
  };
}

// d) Divisor de Despesas (array de objetos)
function criarObjetoDespesa(descricao, valor) {
  return {
    id: Date.now() + Math.random(),
    descricao: descricao,
    valor: valor,
  };
}

function calcularTotalDespesas(listaDespesas) {
  let total = 0;
  for (let i = 0; i < listaDespesas.length; i++) {
    total += listaDespesas[i].valor;
  }
  return total;
}

function dividirDespesas(totalDespesas, quantidadePessoas) {
  return totalDespesas / quantidadePessoas;
}

// ==========================================
// INTEGRAÇÃO COM DOM, EVENTOS E FORMULÁRIOS
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  configurarCalculadoraDescontos();
  configurarCalculadoraParcelas();
  configurarSimuladorInvestimentos();
  configurarDivisorDespesas();
});

// 1. Evento Calculadora de Descontos
function configurarCalculadoraDescontos() {
  const form = document.getElementById("form-desconto");
  const inputPreco = document.getElementById("preco-original");
  const inputDesconto = document.getElementById("percentual-desconto");
  const msgErro = document.getElementById("msg-desconto");
  const areaResultado = document.getElementById("resultado-desconto");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    msgErro.textContent = "";
    areaResultado.innerHTML = "";

    const precoOriginal = lerNumeroCampo(inputPreco);
    const percentualDesconto = lerNumeroCampo(inputDesconto);

    if (
      Number.isNaN(precoOriginal) ||
      Number.isNaN(percentualDesconto) ||
      precoOriginal <= 0 ||
      percentualDesconto < 0 ||
      percentualDesconto > 100
    ) {
      msgErro.textContent =
        "Valores inválidos! Informe um preço maior que 0 e desconto entre 0 e 100.";
      return;
    }

    const precoFinal = calcularPrecoFinal(precoOriginal, percentualDesconto);
    const valorEconomizado = precoOriginal - precoFinal;

    areaResultado.innerHTML = `
      <p><strong>Preço original:</strong> ${formatarMoeda(precoOriginal)}</p>
      <p><strong>Desconto:</strong> ${percentualDesconto}%</p>
      <p><strong>Valor economizado:</strong> ${formatarMoeda(valorEconomizado)}</p>
      <p><strong>Preço final:</strong> ${formatarMoeda(precoFinal)}</p>
    `;
  });
}

// 2. Evento Calculadora de Parcelas
function configurarCalculadoraParcelas() {
  const form = document.getElementById("form-parcelas");
  const inputValorTotal = document.getElementById("valor-total-compra");
  const inputParcelas = document.getElementById("quantidade-parcelas");
  const msgErro = document.getElementById("msg-parcelas");
  const areaResultado = document.getElementById("resultado-parcelas");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    msgErro.textContent = "";
    areaResultado.innerHTML = "";

    const valorTotal = lerNumeroCampo(inputValorTotal);
    const quantidadeParcelas = lerNumeroCampo(inputParcelas);

    if (
      Number.isNaN(valorTotal) ||
      Number.isNaN(quantidadeParcelas) ||
      valorTotal <= 0 ||
      quantidadeParcelas <= 0 ||
      !Number.isInteger(quantidadeParcelas)
    ) {
      msgErro.textContent =
        "Dados inválidos! Informe um valor maior que 0 e parcelas inteiras a partir de 1.";
      return;
    }

    const valorParcela = calcularParcela(valorTotal, quantidadeParcelas);

    areaResultado.innerHTML = `
      <p><strong>Valor total:</strong> ${formatarMoeda(valorTotal)}</p>
      <p><strong>Quantidade de parcelas:</strong> ${quantidadeParcelas}x</p>
      <p><strong>Valor de cada parcela:</strong> ${formatarMoeda(valorParcela)}</p>
    `;
  });
}

// 3. Evento Simulador de Investimentos
function configurarSimuladorInvestimentos() {
  const form = document.getElementById("form-investimento");
  const inputInicial = document.getElementById("valor-inicial");
  const inputAporte = document.getElementById("aporte-mensal");
  const inputTaxa = document.getElementById("taxa-mensal");
  const inputMeses = document.getElementById("meses-investimento");
  const msgErro = document.getElementById("msg-investimento");
  const areaResultado = document.getElementById("resultado-investimento");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    msgErro.textContent = "";
    areaResultado.innerHTML = "";

    const valorInicial = lerNumeroCampo(inputInicial);
    const aporteMensal = lerNumeroCampo(inputAporte);
    const taxaMensal = lerNumeroCampo(inputTaxa);
    const meses = lerNumeroCampo(inputMeses);

    if (
      Number.isNaN(valorInicial) ||
      Number.isNaN(aporteMensal) ||
      Number.isNaN(taxaMensal) ||
      Number.isNaN(meses) ||
      valorInicial < 0 ||
      aporteMensal < 0 ||
      taxaMensal < 0 ||
      meses <= 0 ||
      !Number.isInteger(meses)
    ) {
      msgErro.textContent =
        "Dados inválidos! Use valores não negativos e período em meses inteiro maior que 0.";
      return;
    }

    const resultado = simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses);

    areaResultado.innerHTML = `
      <p><strong>Período:</strong> ${meses} meses</p>
      <p><strong>Total investido:</strong> ${formatarMoeda(resultado.totalInvestido)}</p>
      <p><strong>Rendimento obtido:</strong> ${formatarMoeda(resultado.rendimentoObtido)}</p>
      <p><strong>Saldo final:</strong> ${formatarMoeda(resultado.saldoFinal)}</p>
    `;
  });
}

// 4. Evento Divisor de Despesas (com lista, remoção e recálculo automático)
function configurarDivisorDespesas() {
  const despesas = [];

  const formDespesa = document.getElementById("form-despesa");
  const inputDescricao = document.getElementById("descricao-despesa");
  const inputValor = document.getElementById("valor-despesa");
  const inputQtdPessoas = document.getElementById("quantidade-pessoas");
  const listaEl = document.getElementById("lista-despesas");
  const msgErro = document.getElementById("msg-divisor");
  const areaResultado = document.getElementById("resultado-divisor");

  function atualizarDivisor() {
    msgErro.textContent = "";
    listaEl.innerHTML = "";

    for (let i = 0; i < despesas.length; i++) {
      const item = despesas[i];
      const li = document.createElement("li");
      li.className = "item-despesa";

      const textoSpan = document.createElement("span");
      textoSpan.textContent = `${item.descricao} — ${formatarMoeda(item.valor)}`;

      const btnRemover = document.createElement("button");
      btnRemover.type = "button";
      btnRemover.className = "btn-remover-despesa";
      btnRemover.textContent = "Remover";
      btnRemover.addEventListener("click", () => {
        const indice = despesas.findIndex((d) => d.id === item.id);
        if (indice !== -1) {
          despesas.splice(indice, 1);
          atualizarDivisor();
        }
      });

      li.appendChild(textoSpan);
      li.appendChild(btnRemover);
      listaEl.appendChild(li);
    }

    const qtdPessoas = lerNumeroCampo(inputQtdPessoas);
    const totalDespesas = calcularTotalDespesas(despesas);

    if (
      Number.isNaN(qtdPessoas) ||
      qtdPessoas <= 0 ||
      !Number.isInteger(qtdPessoas)
    ) {
      msgErro.textContent =
        "Quantidade de pessoas inválida! Informe um número inteiro maior que 0.";
      areaResultado.innerHTML = `
        <p><strong>Total das despesas:</strong> ${formatarMoeda(totalDespesas)}</p>
        <p><strong>Valor por pessoa:</strong> Indisponível (verifique a quantidade de pessoas)</p>
      `;
      return;
    }

    const valorPorPessoa = dividirDespesas(totalDespesas, qtdPessoas);

    areaResultado.innerHTML = `
      <p><strong>Total das despesas:</strong> ${formatarMoeda(totalDespesas)}</p>
      <p><strong>Quantidade de pessoas:</strong> ${qtdPessoas}</p>
      <p><strong>Valor por pessoa:</strong> ${formatarMoeda(valorPorPessoa)}</p>
    `;
  }

  formDespesa.addEventListener("submit", (event) => {
    event.preventDefault();
    msgErro.textContent = "";

    const descricao = inputDescricao.value.trim();
    const valor = lerNumeroCampo(inputValor);

    if (descricao === "") {
      msgErro.textContent = "Descrição inválida! Informe uma descrição para a despesa.";
      return;
    }

    if (Number.isNaN(valor) || valor <= 0) {
      msgErro.textContent = "Valor inválido! Digite um número maior que zero.";
      return;
    }

    despesas.push(criarObjetoDespesa(descricao, valor));

    inputDescricao.value = "";
    inputValor.value = "";
    inputDescricao.focus();

    atualizarDivisor();
  });

  inputQtdPessoas.addEventListener("input", atualizarDivisor);

  atualizarDivisor();
}