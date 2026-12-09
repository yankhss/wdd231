// Monta o HTML do cartão de uma trilha com template literals.
import { formatarDuracao, formatarKm } from "./dados.js";

const ICONE_CORACAO = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M12 20s-7-4.5-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.5-9 9-9 9z"/>
  </svg>`;

export function cartaoHTML(trilha, favorita, nivelTitulo = 3) {
  return `
    <article class="cartao">
      <img src="images/${trilha.imagem}" alt="Ilustração da paisagem: ${trilha.nome}" width="480" height="320" loading="lazy">
      <div class="cartao-corpo">
        <h${nivelTitulo}>${trilha.nome}</h${nivelTitulo}>
        <p class="cartao-local">${trilha.local} · ${trilha.cidade}</p>
        <dl class="fatos">
          <div><dt>Dificuldade</dt><dd><span class="etiqueta" data-nivel="${trilha.dificuldade}">${trilha.dificuldade}</span></dd></div>
          <div><dt>Tipo</dt><dd>${trilha.tipo}</dd></div>
          <div><dt>Distância</dt><dd>${formatarKm(trilha.distanciaKm)}</dd></div>
          <div><dt>Duração</dt><dd>${formatarDuracao(trilha.duracaoMin)}</dd></div>
        </dl>
        <div class="cartao-acoes">
          <button class="botao botao-detalhes" type="button" data-id="${trilha.id}">Ver detalhes</button>
          <button class="botao-favorito" type="button" data-id="${trilha.id}" aria-pressed="${favorita}" aria-label="Favoritar ${trilha.nome}">${ICONE_CORACAO}</button>
        </div>
      </div>
    </article>`;
}
