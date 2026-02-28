import { historicoInflacao } from "../Dados/dados.js";

export function historicoCompleto() {
  return historicoInflacao;
}

export function buscarHistoricoAno(anoIPCA) {
  let ano = parseInt(anoIPCA);
  return historicoInflacao.filter((item) => item.ano === ano);
}

export function buscarHistoricoID(idIPCA) {
  let id = parseInt(idIPCA);
  return historicoInflacao.find((item) => item.id === id);
}

export function validaId(id) {
  if (id > historicoInflacao.length || id < 1) {
    return false;
  } else {
    return true;
  }
}

export function calculoIPCA(valor, mesInicial, anoInicial, mesFinal, anoFinal) {
  const historicoFiltrado = historicoInflacao.filter((historico) => {
    if (anoInicial === anoFinal) {
      return (
        historico.ano === anoInicial &&
        historico.mes >= mesInicial &&
        historico.mes <= mesFinal
      );
    } else {
      return (
        (historico.ano === anoInicial && historico.mes >= mesInicial) ||
        (historico.ano > anoInicial && historico.ano < anoFinal) ||
        (historico.ano === anoFinal && historico.mes <= mesFinal)
      );
    }
  });

  let taxasMensais = 1;

  for (const item of historicoFiltrado) {
    taxasMensais *= item.ipca / 100 + 1;
  }

  let resultado = taxasMensais * valor;
  return resultado.toFixed(2);
}

export function validacaoCalculoParametros(
  valor,
  mesInicial,
  anoInicial,
  mesFinal,
  anoFinal,
) {
  const anoLimiteFinal = historicoInflacao[historicoInflacao.length - 1].ano;
  const anoLimiteInicial = historicoInflacao[0].ano;
  const mesLimiteFinal = historicoInflacao[historicoInflacao.length - 1].mes;

  // 1️⃣ Validação de tipo
  if (
    isNaN(valor) ||
    isNaN(mesInicial) ||
    isNaN(anoInicial) ||
    isNaN(mesFinal) ||
    isNaN(anoFinal)
  ) {
    return { erro: "Todos os parametros devem ser números válidos." };
  }

  // 2️⃣ Validação de valor
  if (valor <= 0) {
    return { erro: "O valor tem que ser maior que zero" };
  }

  // 3️⃣ Validação de mês
  if (mesInicial < 1 || mesInicial > 12 || mesFinal < 1 || mesFinal > 12) {
    return { erro: "O mes inicial e final tem que ser entre 1 e 12." };
  }

  // 4️⃣ Validação de ano
  if (
    anoInicial < anoLimiteInicial ||
    anoInicial > anoLimiteFinal ||
    anoFinal < anoLimiteInicial ||
    anoFinal > anoLimiteFinal
  ) {
    return {
      erro: `Os anos devem estar entre ${anoLimiteInicial} e ${anoLimiteFinal}.`,
    };
  }

  // 5️⃣ Validação de limite do último ano
  if (anoFinal === anoLimiteFinal && mesFinal > mesLimiteFinal) {
    return {
      erro: `Para o ${anoLimiteFinal}, o mês máximo permitido é ${mesLimiteFinal}`,
    };
  }

  // 6️⃣ Validação de ordem cronológia
  if (
    anoInicial > anoFinal ||
    (anoInicial === anoFinal && mesInicial > mesFinal)
  ) {
    return { erro: "A data final não pode ser menor que a inicial" };
  }
  return null;
}
