// Janela modal (<dialog>) com os detalhes de uma trilha.
import { formatarDuracao, formatarKm } from "./dados.js";

const dialogo = document.querySelector("#detalhes");

// Fecha ao clicar fora da caixa (no fundo escurecido).
dialogo.addEventListener("click", (evento) => {
  if (evento.target === dialogo) dialogo.close();
});

export function abrirDetalhes(trilha) {
  dialogo.innerHTML = `
    <button class="modal-fechar" type="button" aria-label="Fechar detalhes">&times;</button>
    <img src="images/${trilha.imagem}" alt="" width="480" height="320">
    <div class="modal-corpo">
      <h2 id="detalhes-titulo">${trilha.nome}</h2>
      <p class="cartao-local">${trilha.local} · ${trilha.cidade}</p>
      <p>${trilha.descricao}</p>
      <dl class="fatos">
        <div><dt>Dificuldade</dt><dd><span class="etiqueta" data-nivel="${trilha.dificuldade}">${trilha.dificuldade}</span></dd></div>
        <div><dt>Tipo</dt><dd>${trilha.tipo}</dd></div>
        <div><dt>Distância (ida e volta)</dt><dd>${formatarKm(trilha.distanciaKm)}</dd></div>
        <div><dt>Duração média</dt><dd>${formatarDuracao(trilha.duracaoMin)}</dd></div>
      </dl>
      <p class="dica"><strong>Dica:</strong> ${trilha.dica}</p>
      <a class="botao" href="planeje.html?trilha=${trilha.id}">Planejar esta trilha</a>
    </div>`;

  dialogo.querySelector(".modal-fechar").addEventListener("click", () => dialogo.close());
  dialogo.showModal();
}
