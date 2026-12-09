// Funções usadas em todas as páginas: menu hambúrguer e dados do rodapé.

export function iniciarPagina() {
  const botaoMenu = document.querySelector("#menu-botao");
  const menu = document.querySelector("#menu");

  botaoMenu.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    botaoMenu.setAttribute("aria-expanded", String(aberto));
    botaoMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });

  document.querySelector("#ano").textContent = new Date().getFullYear();
  document.querySelector("#ultima-modificacao").textContent =
    new Date(document.lastModified).toLocaleString("pt-BR");
}
