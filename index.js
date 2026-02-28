import express from "express";
import {
  buscarHistoricoAno,
  historicoCompleto,
  buscarHistoricoID,
  validaId,
  calculoIPCA,
  validacaoCalculoParametros,
} from "./Servicos/servicos.js";

const app = express();

app.get("/historico", (req, res) => {
  let anoIPCA = parseInt(req.query.busca);
  let IPCAFiltrada = buscarHistoricoAno(anoIPCA);

  if (anoIPCA === undefined) {
    return res.json(historicoCompleto());
  }

  if (isNaN(anoIPCA)) {
    return res
      .status(404)
      .send({ erro: "Você deve informar um número válido" });
  }

  if (anoIPCA < 2015 || anoIPCA > 2023) {
    return res
      .status(404)
      .send({ erro: "Ano inválido, digite um ano entre 2015 e 2023." });
  }
  return res.json(IPCAFiltrada);
});

app.get("/historico/calculo", (req, res) => {
  let valor = parseFloat(req.query.valor);
  let dataInicialMes = parseInt(req.query.mesInicial);
  let dataInicialAno = parseInt(req.query.anoInicial);
  let dataFinalMes = parseInt(req.query.mesFinal);
  let dataFinalAno = parseInt(req.query.anoFinal);

  const validaErro = validacaoCalculoParametros(
    valor,
    dataInicialMes,
    dataInicialAno,
    dataFinalMes,
    dataFinalAno,
  );

  if (validaErro) {
    return res.status(400).send({ status: "erro", erro: validaErro.erro });
  }

  let resultado = calculoIPCA(
    valor,
    dataInicialMes,
    dataInicialAno,
    dataFinalMes,
    dataFinalAno,
  );

  res.json({ resultado: resultado });
});

app.get("/historico/:id", (req, res) => {
  let id = req.params.id;
  let buscaPorID = buscarHistoricoID(id);

  if (!isNaN(id) && validaId(id)) {
    res.json(buscaPorID);
  } else {
    res.status(404).send({ erro: "ID não encontrado" });
  }
});

app.listen(3000, () => {
  console.log("Servidor aberto na porta 3000");
});
