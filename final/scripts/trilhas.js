// Página de trilhas: lista completa com filtros, ordenação, favoritas e modal.
import { iniciarPagina } from "./comum.js";
import { buscarTrilhas, mensagemDeErro } from "./dados.js";
import { cartaoHTML } from "./cartao.js";
import { alternarFavorita, ehFavorita } from "./favoritos.js";
import { abrirDetalhes } from "./modal.js";

iniciarPagina();

const CHAVE_FILTROS = "campos-gerais-filtros";
const ORDEM_DIFICULDADE = { "Fácil": 1, "Moderada": 2, "Difícil": 3 };

const lista = document.querySelector("#lista-trilhas");
const contagem = document.querySelector("#contagem");
const campoDificuldade = document.querySelector("#filtro-dificuldade");
const campoCidade = document.querySelector("#filtro-cidade");
const campoOrdem = document.querySelector("#ordenar");
const campoFavoritas = document.querySelector("#so-favoritas");

let trilhas = [];

carregar();

async function carregar() {
  const dados = await buscarTrilhas();
  if (!dados) {
    mensagemDeErro(lista);
    contagem.textContent = "";
    return;
  }
  trilhas = dados;
  preencherCidades();
  restaurarFiltros();
  mostrar();

  [campoDificuldade, campoCidade, campoOrdem, campoFavoritas].forEach((campo) => {
    campo.addEventListener("change", () => {
      salvarFiltros();
      mostrar();
    });
  });

  lista.addEventListener("click", tratarClique);
}

function preencherCidades() {
  const cidades = [...new Set(trilhas.map((trilha) => trilha.cidade))].sort();
  campoCidade.innerHTML += cidades
    .map((cidade) => `<option value="${cidade}">${cidade}</option>`)
    .join("");
}

function mostrar() {
  const dificuldade = campoDificuldade.value;
  const cidade = campoCidade.value;

  const filtradas = trilhas
    .filter((trilha) => dificuldade === "todas" || trilha.dificuldade === dificuldade)
    .filter((trilha) => cidade === "todas" || trilha.cidade === cidade)
    .filter((trilha) => !campoFavoritas.checked || ehFavorita(trilha.id))
    .sort(ordenar(campoOrdem.value));

  contagem.textContent = `Mostrando ${filtradas.length} de ${trilhas.length} trilhas`;

  if (filtradas.length === 0) {
    lista.innerHTML = `<p class="vazio">Nenhuma trilha com esses filtros. Mude a dificuldade, a cidade ou desmarque "Só favoritas".</p>`;
    return;
  }

  lista.innerHTML = filtradas
    .map((trilha) => cartaoHTML(trilha, ehFavorita(trilha.id), 2))
    .join("");
}

function ordenar(criterio) {
  const funcoes = {
    nome: (a, b) => a.nome.localeCompare(b.nome, "pt-BR"),
    distancia: (a, b) => a.distanciaKm - b.distanciaKm,
    duracao: (a, b) => a.duracaoMin - b.duracaoMin,
    dificuldade: (a, b) => ORDEM_DIFICULDADE[a.dificuldade] - ORDEM_DIFICULDADE[b.dificuldade],
  };
  return funcoes[criterio] ?? funcoes.nome;
}

function tratarClique(evento) {
  const botao = evento.target.closest("button[data-id]");
  if (!botao) return;
  const trilha = trilhas.find((item) => item.id === botao.dataset.id);

  if (botao.classList.contains("botao-favorito")) {
    const favorita = alternarFavorita(trilha.id);
    botao.setAttribute("aria-pressed", String(favorita));
    if (campoFavoritas.checked) mostrar();
  } else {
    abrirDetalhes(trilha);
  }
}

// Guarda os filtros escolhidos para a próxima visita.
function salvarFiltros() {
  const filtros = {
    dificuldade: campoDificuldade.value,
    cidade: campoCidade.value,
    ordem: campoOrdem.value,
    soFavoritas: campoFavoritas.checked,
  };
  localStorage.setItem(CHAVE_FILTROS, JSON.stringify(filtros));
}

function restaurarFiltros() {
  let filtros = null;
  try {
    filtros = JSON.parse(localStorage.getItem(CHAVE_FILTROS));
  } catch {
    filtros = null;
  }
  if (!filtros) return;
  campoDificuldade.value = filtros.dificuldade ?? "todas";
  campoCidade.value = filtros.cidade ?? "todas";
  campoOrdem.value = filtros.ordem ?? "nome";
  campoFavoritas.checked = Boolean(filtros.soFavoritas);
  // Se a cidade salva não existir mais na lista, volta para "todas".
  if (!campoCidade.value) campoCidade.value = "todas";
}
