// Página Planeje: preenche a lista de trilhas do formulário e ajusta os campos.
import { iniciarPagina } from "./comum.js";
import { buscarTrilhas, formatarKm } from "./dados.js";

iniciarPagina();

const formulario = document.querySelector("#form-planeje");
const campoTrilha = document.querySelector("#trilha");
const campoData = document.querySelector("#data");
const campoNome = document.querySelector("#nome");
const CHAVE_NOME = "campos-gerais-nome";

// Data mínima = hoje (no fuso do navegador).
const hoje = new Date();
hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
campoData.min = hoje.toISOString().slice(0, 10);

document.querySelector("#carimbo").value = new Date().toISOString();

// Se a pessoa já preencheu antes, o nome volta preenchido.
campoNome.value = localStorage.getItem(CHAVE_NOME) ?? "";

formulario.addEventListener("submit", () => {
  localStorage.setItem(CHAVE_NOME, campoNome.value.trim());
});

carregarTrilhas();

async function carregarTrilhas() {
  const trilhas = await buscarTrilhas();
  if (!trilhas) {
    campoTrilha.insertAdjacentHTML("beforeend", `<option value="outra">Outra trilha (escreva na mensagem)</option>`);
    return;
  }

  const opcoes = [...trilhas]
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"))
    .map((trilha) => `<option value="${trilha.id}">${trilha.nome} (${trilha.cidade}, ${formatarKm(trilha.distanciaKm)})</option>`)
    .join("");
  campoTrilha.insertAdjacentHTML("beforeend", opcoes);

  // Vindo do botão "Planejar esta trilha", a trilha já chega selecionada.
  const escolhida = new URLSearchParams(window.location.search).get("trilha");
  if (escolhida && trilhas.some((trilha) => trilha.id === escolhida)) {
    campoTrilha.value = escolhida;
  }
}
