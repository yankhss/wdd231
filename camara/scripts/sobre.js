// Página Sobre: cartões dos lugares de interesse, janela "Saiba mais"
// e mensagem sobre a última visita (localStorage).
// O comum.js cuida do menu e do rodapé.
import "./comum.js";
import { lugares } from "../dados/lugares.mjs";

const areaLugares = document.querySelector("#lugares");
const modal = document.querySelector("#modal-lugar");
const modalConteudo = document.querySelector("#modal-lugar-conteudo");

// ---------- Cartões ----------
function cartaoHTML(lugar) {
  return `
    <article class="lugar">
      <h2>${lugar.nome}</h2>
      <figure>
        <img src="images/${lugar.imagem}" alt="${lugar.alt}" width="300" height="200" loading="lazy">
      </figure>
      <address>${lugar.endereco}</address>
      <p>${lugar.descricao}</p>
      <button type="button" class="saiba-mais" data-id="${lugar.id}">Saiba mais<span class="sr-only"> sobre ${lugar.nome}</span></button>
    </article>
  `;
}

areaLugares.innerHTML = lugares.map(cartaoHTML).join("");

// ---------- Janela "Saiba mais" ----------
function abrirDetalhes(lugar) {
  const busca = encodeURIComponent(`${lugar.nome}, Ponta Grossa, PR`);
  modalConteudo.innerHTML = `
    <h2 id="modal-lugar-titulo">${lugar.nome}</h2>
    <p class="modal-endereco">${lugar.endereco}</p>
    <p>${lugar.descricao}</p>
    <p><strong>Dica:</strong> ${lugar.dica}</p>
    <p><a href="https://www.google.com/maps/search/?api=1&amp;query=${busca}" target="_blank" rel="noopener">Ver no mapa<span class="sr-only"> (abre em nova aba)</span></a></p>
  `;
  modal.showModal();
}

areaLugares.addEventListener("click", (evento) => {
  const botao = evento.target.closest(".saiba-mais");
  if (!botao) return;
  const lugar = lugares.find((item) => item.id === botao.dataset.id);
  abrirDetalhes(lugar);
});

modal.querySelector(".fechar-modal").addEventListener("click", () => {
  modal.close();
});

// Fecha também com um clique fora da caixa
modal.addEventListener("click", (evento) => {
  if (evento.target === modal) {
    modal.close();
  }
});

// ---------- Mensagem da última visita ----------
const CHAVE_VISITA = "camara-ultima-visita";
const UM_DIA = 24 * 60 * 60 * 1000; // milissegundos em um dia

function mensagemDeVisita() {
  const agora = Date.now();
  const ultimaVisita = Number(localStorage.getItem(CHAVE_VISITA));
  let mensagem;

  if (!ultimaVisita) {
    mensagem = "Boas-vindas! Entre em contato conosco caso tenha alguma dúvida.";
  } else {
    const intervalo = agora - ultimaVisita;
    if (intervalo < UM_DIA) {
      mensagem = "Já voltou? Que legal!";
    } else {
      const dias = Math.floor(intervalo / UM_DIA);
      const palavra = dias === 1 ? "dia" : "dias";
      mensagem = `Seu último acesso foi há ${dias} ${palavra}.`;
    }
  }

  // Guarda a data desta visita para comparar na próxima
  localStorage.setItem(CHAVE_VISITA, agora);
  return mensagem;
}

const aviso = document.querySelector("#aviso-visita");
document.querySelector("#texto-visita").textContent = mensagemDeVisita();
aviso.hidden = false;

document.querySelector("#fechar-aviso").addEventListener("click", () => {
  aviso.hidden = true;
});
