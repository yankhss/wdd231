// Página inicial: trilhas em destaque, números do guia e mensagem de visita.
import { iniciarPagina } from "./comum.js";
import { buscarTrilhas, formatarKm, mensagemDeErro } from "./dados.js";
import { cartaoHTML } from "./cartao.js";
import { lerFavoritos, alternarFavorita, ehFavorita } from "./favoritos.js";
import { abrirDetalhes } from "./modal.js";

iniciarPagina();

const areaDestaques = document.querySelector("#destaques");
const areaNumeros = document.querySelector("#numeros");
const areaVisita = document.querySelector("#mensagem-visita");

mostrarMensagemDeVisita();
carregar();

async function carregar() {
  const trilhas = await buscarTrilhas();
  if (!trilhas) {
    mensagemDeErro(areaDestaques);
    return;
  }

  // Sorteia 3 trilhas diferentes a cada visita.
  const sorteadas = [...trilhas].sort(() => Math.random() - 0.5).slice(0, 3);
  areaDestaques.innerHTML = sorteadas
    .map((trilha) => cartaoHTML(trilha, ehFavorita(trilha.id)))
    .join("");

  areaDestaques.addEventListener("click", (evento) => {
    const botao = evento.target.closest("button[data-id]");
    if (!botao) return;
    const trilha = trilhas.find((item) => item.id === botao.dataset.id);
    if (botao.classList.contains("botao-favorito")) {
      botao.setAttribute("aria-pressed", String(alternarFavorita(trilha.id)));
      mostrarMensagemDeVisita(false);
    } else {
      abrirDetalhes(trilha);
    }
  });

  mostrarNumeros(trilhas);
}

function mostrarNumeros(trilhas) {
  const totalKm = trilhas.reduce((soma, trilha) => soma + trilha.distanciaKm, 0);
  const cidades = new Set(trilhas.map((trilha) => trilha.cidade));
  const faceis = trilhas.filter((trilha) => trilha.dificuldade === "Fácil").length;

  areaNumeros.innerHTML = `
    <li><h3>${trilhas.length} trilhas</h3><p>em ${cidades.size} cidades: ${[...cidades].join(", ")}.</p></li>
    <li><h3>${formatarKm(totalKm)}</h3><p>de caminhada somando todos os percursos do guia.</p></li>
    <li><h3>${faceis} trilhas fáceis</h3><p>boas para ir com crianças ou para quem está começando.</p></li>
  `;
}

// Conta as visitas com localStorage e mostra uma mensagem diferente para quem volta.
function mostrarMensagemDeVisita(contar = true) {
  const CHAVE = "campos-gerais-visitas";
  let visitas = Number(localStorage.getItem(CHAVE)) || 0;
  if (contar) {
    visitas += 1;
    localStorage.setItem(CHAVE, visitas);
  }

  const favoritas = lerFavoritos().length;
  const textoVisita = visitas === 1
    ? "Primeira vez por aqui? Comece pelas trilhas fáceis e marque com o coração as que quiser fazer."
    : `Que bom ver você de novo! Esta é a sua visita número ${visitas}.`;
  const textoFavoritas = favoritas === 0
    ? "Você ainda não tem trilhas favoritas."
    : `Você tem ${favoritas} ${favoritas === 1 ? "trilha favorita" : "trilhas favoritas"}.`;

  areaVisita.innerHTML = `
    <p>${textoVisita}</p>
    <p>${textoFavoritas} <a href="trilhas.html">Ver todas as trilhas</a></p>
  `;
}
