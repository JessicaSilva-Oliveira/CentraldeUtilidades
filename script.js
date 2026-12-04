// Formata valores numéricos para moeda brasileira
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Lê e valida um número digitado no prompt()
function solicitarNumero(mensagem) {
  const entrada = prompt(mensagem);
  if (entrada === null) {
    return null;
  }
  const numero = Number(entrada.trim().replace(",", "."));
  if (Number.isNaN(numero)) {
    return NaN;
  }
  return numero;
}

// Lê e valida um texto não vazio no prompt()
function solicitarTexto(mensagem) {
  const entrada = prompt(mensagem);
  if (entrada === null) {
    return null;
  }
  return entrada.trim();
}

// a) Calculadora de Descontos
function calcularPrecoFinal(precoOriginal, percentualDesconto) {
  const valorDesconto = precoOriginal * (percentualDesconto / 100);
  return precoOriginal - valorDesconto;
}

function calculadoraDescontos() {
  const precoOriginal = solicitarNumero("Digite o preço original do produto (R$):");
  if (precoOriginal === null) return;

  const percentualDesconto = solicitarNumero("Digite o percentual de desconto (%):");
  if (percentualDesconto === null) return;

  if (
    Number.isNaN(precoOriginal) ||
    Number.isNaN(percentualDesconto) ||
    precoOriginal <= 0 ||
    percentualDesconto < 0 ||
    percentualDesconto > 100
  ) {
    alert("Valores inválidos! Informe um preço maior que 0 e desconto entre 0 e 100.");
    return;
  }

  const precoFinal = calcularPrecoFinal(precoOriginal, percentualDesconto);
  const valorEconomizado = precoOriginal - precoFinal;

  alert(
    "Calculadora de Descontos\n" +
      "Preço original: " + formatarMoeda(precoOriginal) + "\n" +
      "Desconto: " + percentualDesconto + "%\n" +
      "Valor economizado: " + formatarMoeda(valorEconomizado) + "\n" +
      "Preço final: " + formatarMoeda(precoFinal)
  );
}

// b) Calculadora de Parcelas (sem juros)
function calcularParcela(valorTotal, quantidadeParcelas) {
  return valorTotal / quantidadeParcelas;
}

function calculadoraParcelas() {
  const valorTotal = solicitarNumero("Digite o valor total da compra (R$):");
  if (valorTotal === null) return;

  const quantidadeParcelas = solicitarNumero("Digite a quantidade de parcelas:");
  if (quantidadeParcelas === null) return;

  if (
    Number.isNaN(valorTotal) ||
    Number.isNaN(quantidadeParcelas) ||
    valorTotal <= 0 ||
    quantidadeParcelas <= 0 ||
    !Number.isInteger(quantidadeParcelas)
  ) {
    alert("Quantidade de parcelas ou valor inválido! Digite um valor > 0 e parcelas inteiras >= 1.");
    return;
  }

  const valorParcela = calcularParcela(valorTotal, quantidadeParcelas);

  alert(
    "Calculadora de Parcelas\n" +
      "Valor total: " + formatarMoeda(valorTotal) + "\n" +
      "Quantidade de parcelas: " + quantidadeParcelas + "\n" +
      "Valor de cada parcela: " + formatarMoeda(valorParcela)
  );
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

function simuladorInvestimentos() {
  const valorInicial = solicitarNumero("Digite o valor inicial do investimento (R$):");
  if (valorInicial === null) return;

  const aporteMensal = solicitarNumero("Digite o valor do aporte mensal (R$):");
  if (aporteMensal === null) return;

  const taxaMensal = solicitarNumero("Digite a taxa de rendimento mensal (%):");
  if (taxaMensal === null) return;

  const meses = solicitarNumero("Digite o período do investimento em meses:");
  if (meses === null) return;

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
    alert("Dados inválidos! Verifique os valores e use um período em meses inteiro maior que 0.");
    return;
  }

  const resultado = simularInvestimento(valorInicial, aporteMensal, taxaMensal, meses);

  alert(
    "Simulador de Investimentos\n" +
      "Saldo final: " + formatarMoeda(resultado.saldoFinal) + "\n" +
      "Total investido: " + formatarMoeda(resultado.totalInvestido) + "\n" +
      "Rendimento obtido: " + formatarMoeda(resultado.rendimentoObtido)
  );
}

// d) Divisor de Despesas (array de objetos)
function criarObjetoDespesa(descricao, valor) {
  return {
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

function formatarDetalhamentoDespesas(listaDespesas) {
  let detalhes = "";
  for (let i = 0; i < listaDespesas.length; i++) {
    detalhes += `- ${listaDespesas[i].descricao}: ${formatarMoeda(listaDespesas[i].valor)}\n`;
  }
  return detalhes;
}

function divisorDespesas() {
  const despesas = [];
  let cadastrarNova = true;

  while (cadastrarNova) {
    const descricao = solicitarTexto("Digite a descrição da despesa:");
    if (descricao === null) return;

    if (descricao === "") {
      alert("Descrição inválida! Informe uma descrição para a despesa.");
      continue;
    }

    const valorDespesa = solicitarNumero(`Digite o valor da despesa "${descricao}" (R$):`);
    if (valorDespesa === null) return;

    if (Number.isNaN(valorDespesa) || valorDespesa <= 0) {
      alert("Valor inválido! Digite um número maior que zero.");
      continue;
    }

    despesas.push(criarObjetoDespesa(descricao, valorDespesa));

    while (true) {
      const resposta = solicitarTexto("Deseja adicionar outra despesa? (sim/não)");
      if (resposta === null) {
        cadastrarNova = false;
        break;
      }

      const respostaLimpa = resposta.toLowerCase();
      if (respostaLimpa === "sim" || respostaLimpa === "s") {
        cadastrarNova = true;
        break;
      } else if (respostaLimpa === "não" || respostaLimpa === "nao" || respostaLimpa === "n") {
        cadastrarNova = false;
        break;
      } else {
        alert("Resposta inválida! Digite 'sim' ou 'não'.");
      }
    }
  }

  if (despesas.length === 0) {
    alert("Nenhuma despesa válida foi informada.");
    return;
  }

  const quantidadePessoas = solicitarNumero("Digite a quantidade de pessoas:");
  if (quantidadePessoas === null) return;

  if (
    Number.isNaN(quantidadePessoas) ||
    quantidadePessoas <= 0 ||
    !Number.isInteger(quantidadePessoas)
  ) {
    alert("Quantidade de pessoas inválida! Informe um número inteiro maior que zero.");
    return;
  }

  const totalDespesas = calcularTotalDespesas(despesas);
  const valorPorPessoa = dividirDespesas(totalDespesas, quantidadePessoas);
  const detalhamento = formatarDetalhamentoDespesas(despesas);

  alert(
    "Divisor de Despesas\n\n" +
      "Despesas cadastradas:\n" +
      detalhamento +
      "\nTotal das despesas: " + formatarMoeda(totalDespesas) + "\n" +
      "Quantidade de pessoas: " + quantidadePessoas + "\n" +
      "Valor por pessoa: " + formatarMoeda(valorPorPessoa)
  );
}

function menuPrincipal() {
  const escolha = prompt(
    "Central de Utilidades - Etapa 2\n" +
      "1 - Calculadora de descontos\n" +
      "2 - Calculadora de parcelas\n" +
      "3 - Simulador de investimentos\n" +
      "4 - Divisor de despesas\n" +
      "0 - Sair"
  );

  if (escolha === null) return;

  switch (escolha.trim()) {
    case "1":
      calculadoraDescontos();
      break;
    case "2":
      calculadoraParcelas();
      break;
    case "3":
      simuladorInvestimentos();
      break;
    case "4":
      divisorDespesas();
      break;
    case "0":
      alert("Programa encerrado.");
      break;
    default:
      alert("Opção inválida! Escolha uma opção de 0 a 4.");
      break;
  }
}

//window.addEventListener("DOMContentLoaded", () => {
  //menuPrincipal();
//});