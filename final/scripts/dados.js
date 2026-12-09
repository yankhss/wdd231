// Busca dos dados das trilhas (arquivo JSON local) e funções de formatação.

const URL_DADOS = "data/trilhas.json";

export async function buscarTrilhas() {
  try {
    const resposta = await fetch(URL_DADOS);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP ${resposta.status}`);
    }
    const trilhas = await resposta.json();
    return trilhas;
  } catch (erro) {
    console.error("Não foi possível carregar as trilhas:", erro);
    return null;
  }
}

export function formatarDuracao(minutos) {
  const horas = Math.floor(minutos / 60);
  const resto = minutos % 60;
  if (horas === 0) return `${resto} min`;
  if (resto === 0) return `${horas}h`;
  return `${horas}h${String(resto).padStart(2, "0")}`;
}

export function formatarKm(km) {
  return `${km.toLocaleString("pt-BR")} km`;
}

export function mensagemDeErro(elemento) {
  elemento.innerHTML = `
    <p class="erro">Não foi possível carregar as trilhas agora. Atualize a página ou tente mais tarde.</p>
  `;
}
