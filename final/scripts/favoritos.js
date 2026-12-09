// Trilhas favoritas guardadas no localStorage do navegador.

const CHAVE = "campos-gerais-favoritas";

export function lerFavoritos() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) ?? [];
  } catch {
    return [];
  }
}

export function ehFavorita(id) {
  return lerFavoritos().includes(id);
}

// Adiciona ou remove a trilha da lista e devolve true se ela ficou favorita.
export function alternarFavorita(id) {
  const favoritas = lerFavoritos();
  const novaLista = favoritas.includes(id)
    ? favoritas.filter((item) => item !== id)
    : [...favoritas, id];
  localStorage.setItem(CHAVE, JSON.stringify(novaLista));
  return novaLista.includes(id);
}
