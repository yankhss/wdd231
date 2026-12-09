// Página de confirmação: mostra os dados enviados pelo formulário (lidos da URL).
import { iniciarPagina } from "./comum.js";
import { buscarTrilhas } from "./dados.js";

iniciarPagina();

const parametros = new URLSearchParams(window.location.search);
const resumo = document.querySelector("#resumo");
const saudacao = document.querySelector("#saudacao");

mostrarResumo();

async function mostrarResumo() {
  if (!parametros.has("nome")) {
    saudacao.textContent = "Nenhum pedido foi enviado ainda.";
    resumo.hidden = true;
    return;
  }

  const trilhas = await buscarTrilhas();
  const idTrilha = parametros.get("trilha");
  const trilha = trilhas?.find((item) => item.id === idTrilha);
  const nomeTrilha = trilha ? `${trilha.nome} (${trilha.cidade})` : idTrilha;

  const data = parametros.get("data");
  const dataFormatada = data
    ? new Date(`${data}T12:00`).toLocaleDateString("pt-BR", { dateStyle: "long" })
    : "";
  const enviadoEm = parametros.get("carimbo")
    ? new Date(parametros.get("carimbo")).toLocaleString("pt-BR")
    : "";

  const linhas = [
    ["Nome", parametros.get("nome")],
    ["E-mail", parametros.get("email")],
    ["Telefone", parametros.get("telefone") || "Não informado"],
    ["Trilha", nomeTrilha],
    ["Data da visita", dataFormatada],
    ["Pessoas no grupo", parametros.get("grupo")],
    ["Experiência", parametros.get("experiencia")],
    ["Mensagem", parametros.get("mensagem") || "Sem mensagem"],
    ["Enviado em", enviadoEm],
  ];

  saudacao.textContent = `Obrigado, ${parametros.get("nome")}! Recebemos o seu pedido de roteiro.`;

  // textContent evita que algo digitado no formulário vire HTML na página.
  linhas.forEach(([rotulo, valor]) => {
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = rotulo;
    dd.textContent = valor;
    resumo.append(dt, dd);
  });
}
