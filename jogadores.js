document.addEventListener("DOMContentLoaded", async () => {
  const lista = document.querySelector("#lista-jogadores");
  const contagem = document.querySelector("#resultado-contagem");
  const erroCatalogo = document.querySelector("#erro-catalogo");
  const botoesFiltro = document.querySelectorAll("[data-filtro]");
  const dialogo = document.querySelector("#dialog-jogador");
  const fecharDialogo = document.querySelector(".dialog-close");
  const selectA = document.querySelector("#jogador-a");
  const selectB = document.querySelector("#jogador-b");
  const comparacao = document.querySelector("#resultado-comparacao");
  let jogadores = [];

  function criarCartao(jogador) {
    const artigo = document.createElement("article");
    artigo.className = "player-card";
    artigo.dataset.categorias = jogador.categoria.join(" ");
    artigo.dataset.nome = jogador.nome.toLocaleLowerCase("pt-BR");

    const imagem = document.createElement("img");
    imagem.setAttribute("src", `images/${jogador.id}.svg`);
    imagem.setAttribute("alt", `Ilustração de uma peça de xadrez para o perfil de ${jogador.nome}`);
    imagem.width = 480;
    imagem.height = 360;
    imagem.loading = "lazy";

    const conteudo = document.createElement("div");
    conteudo.className = "player-card-content";
    const titulo = document.createElement("h3");
    titulo.textContent = jogador.nome;
    const resumo = document.createElement("p");
    resumo.textContent = `${jogador.pais} • Nascimento: ${jogador.nascimento}`;
    const meta = document.createElement("div");
    meta.className = "player-meta";
    const periodo = document.createElement("span");
    periodo.textContent = `Destaque: ${jogador.periodo}`;
    const botao = document.createElement("button");
    botao.className = "button";
    botao.type = "button";
    botao.textContent = "Ver detalhes";
    botao.addEventListener("click", () => abrirDetalhes(jogador));

    meta.append(periodo);
    conteudo.append(titulo, resumo, meta, botao);
    artigo.append(imagem, conteudo);
    return artigo;
  }

  function renderizar(filtro = "todos") {
    lista.replaceChildren();
    const filtrados = jogadores.filter((jogador) => filtro === "todos" || jogador.categoria.includes(filtro));
    filtrados.forEach((jogador) => lista.append(criarCartao(jogador)));
    contagem.textContent = `${filtrados.length} jogador(es) encontrado(s).`;
  }

  function abrirDetalhes(jogador) {
    const imagem = document.querySelector("#dialog-imagem");
    imagem.setAttribute("src", `images/${jogador.id}.svg`);
    imagem.setAttribute("alt", `Ilustração de uma peça de xadrez para o perfil de ${jogador.nome}`);
    document.querySelector("#dialog-nome").textContent = jogador.nome;
    document.querySelector("#dialog-descricao").textContent = jogador.descricao;
    document.querySelector("#dialog-pais").textContent = jogador.pais;
    document.querySelector("#dialog-nascimento").textContent = jogador.nascimento;
    document.querySelector("#dialog-titulos").textContent = jogador.titulos;
    dialogo.showModal();
  }

  function preencherComparador() {
    jogadores.forEach((jogador) => {
      [selectA, selectB].forEach((select) => {
        const opcao = document.createElement("option");
        opcao.value = jogador.id;
        opcao.textContent = jogador.nome;
        select.append(opcao);
      });
    });
  }

  function comparar() {
    const a = jogadores.find((jogador) => jogador.id === selectA.value);
    const b = jogadores.find((jogador) => jogador.id === selectB.value);
    if (!a || !b) {
      comparacao.textContent = "Escolha dois jogadores diferentes para iniciar a comparação.";
      return;
    }
    if (a.id === b.id) {
      comparacao.textContent = "Selecione dois jogadores diferentes.";
      return;
    }
    const tabela = document.createElement("table");
    tabela.className = "comparison-table";
    const cabecalho = document.createElement("thead");
    const linhaCabecalho = document.createElement("tr");
    ["Informação", a.nome, b.nome].forEach((texto) => {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = texto;
      linhaCabecalho.append(th);
    });
    cabecalho.append(linhaCabecalho);
    const corpo = document.createElement("tbody");
    [["País", a.pais, b.pais], ["Nascimento", a.nascimento, b.nascimento], ["Período de destaque", a.periodo, b.periodo], ["Conquistou título mundial", a.titulos, b.titulos]].forEach((linha) => {
      const tr = document.createElement("tr");
      linha.forEach((valor, indice) => {
        const celula = document.createElement(indice === 0 ? "th" : "td");
        if (indice === 0) celula.scope = "row";
        celula.textContent = valor;
        tr.append(celula);
      });
      corpo.append(tr);
    });
    tabela.append(cabecalho, corpo);
    comparacao.replaceChildren(tabela);
  }

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      botoesFiltro.forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });
      botao.classList.add("is-active");
      botao.setAttribute("aria-pressed", "true");
      renderizar(botao.dataset.filtro);
    });
  });

  fecharDialogo.addEventListener("click", () => dialogo.close());
  dialogo.addEventListener("click", (evento) => {
    if (evento.target === dialogo) dialogo.close();
  });
  selectA.addEventListener("change", comparar);
  selectB.addEventListener("change", comparar);

  try {
    const resposta = await fetch("dados.json");
    if (!resposta.ok) throw new Error("Não foi possível carregar o arquivo de dados.");
    jogadores = await resposta.json();
    renderizar();
    preencherComparador();
  } catch (erro) {
    contagem.textContent = "O catálogo não pôde ser carregado.";
    erroCatalogo.textContent = "Abra o site por um servidor local (por exemplo, Live Server no VS Code) ou pelo GitHub Pages para permitir a leitura do JSON.";
  }
});