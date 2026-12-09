# Trilhas dos Campos Gerais

Projeto final do WDD 231. Site de três páginas com 16 trilhas dos Campos Gerais (Ponta Grossa, Tibagi, Jaguariaíva, Sengés e Lapa), feito com HTML, CSS e JavaScript puros.

## Como abrir no computador

As páginas usam módulos ES e `fetch`, então precisam de um servidor local. Abrir o arquivo com duplo clique não funciona.

- VS Code: botão direito em `index.html` e depois **Open with Live Server**
- Terminal, dentro da pasta `final`: `python -m http.server` e abrir `http://localhost:8000`

## Antes de entregar

1. Gravar o vídeo, publicar no YouTube ou Loom como público e trocar `LINK_DO_VIDEO` pelo link nas 5 páginas (no VS Code: Ctrl+Shift+H, procurar `LINK_DO_VIDEO`, substituir tudo).
2. Na página da semana 01, apontar o link "Final" para `final/index.html`.
3. Enviar no Canvas: `https://yankhss.github.io/wdd231/final/`

## Estrutura

```
final/
├── index.html          Início: herói, 3 trilhas sorteadas, números do guia, mensagem de visita
├── trilhas.html        As 16 trilhas com filtros, ordenação, favoritas e janela de detalhes
├── planeje.html        Formulário de pedido de roteiro e o que levar
├── confirmacao.html    Página de ação do formulário (mostra os dados enviados)
├── atribuicoes.html    Fontes das informações e das imagens
├── data/trilhas.json   16 trilhas, cada uma com 11 propriedades
├── images/             Ilustrações WebP, favicon e imagem de compartilhamento
├── scripts/            Módulos ES (um por página + módulos compartilhados)
└── styles/main.css     CSS mobile-first, consultas de mídia em 40em e 64em
```

## Onde cada requisito de JavaScript aparece

| Requisito | Arquivo |
|---|---|
| Fetch API, `async/await` e `try...catch` | `scripts/dados.js`, função `buscarTrilhas` |
| 15 itens ou mais, 4 propriedades cada | `trilhas.html` mostra 16 cartões com dificuldade, tipo, distância e duração (`scripts/cartao.js`) |
| localStorage | `scripts/favoritos.js` (favoritas), `scripts/trilhas.js` (filtros salvos), `scripts/inicio.js` (contador de visitas), `scripts/planeje.js` (nome) |
| Modal | `scripts/modal.js` com `<dialog>` e `showModal()`, fecha com Esc, botão ou clique fora |
| DOM e eventos | `querySelector`, `classList`, `setAttribute`; eventos `click`, `change` e `submit` |
| Métodos de array | `map`, `filter`, `sort`, `find`, `some`, `reduce`, `forEach` |
| Template literals | `scripts/cartao.js`, `scripts/modal.js`, `scripts/inicio.js` |
| Módulos ES | todos os scripts usam `import`/`export` e são carregados com `type="module"` |
