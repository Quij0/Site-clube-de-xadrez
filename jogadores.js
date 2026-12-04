const URL_DADOS = "dados.json";
const CHAVE_FAVORITOS = "clubeXequeMateFavoritos";
const ANO_ATUAL = new Date().getFullYear();

const campoBusca = document.querySelector("#busca");
const filtroTitulo = document.querySelector("#filtro-titulo");
const ordenacao = document.querySelector("#ordenacao");
const somenteFavoritos = document.querySelector("#somente-favoritos");
const lista = document.querySelector("#lista-jogadores");
const modelo = document.querySelector("#modelo-jogador");
const mensagem = document.querySelector("#mensagem");
const contador = document.querySelector("#contador");

const totalJogadores = document.querySelector("#total-jogadores");
const mediaIdade = document.querySelector("#media-idade");
const maisJovem = document.querySelector("#mais-jovem");
const maisExperiente = document.querySelector("#mais-experiente");

let jogadores = [];
let favoritos = carregarFavoritos();

function carregarFavoritos() {
  try {
    const dadosSalvos = JSON.parse(localStorage.getItem(CHAVE_FAVORITOS));
    return Array.isArray(dadosSalvos) ? dadosSalvos : [];
  } catch {
    return [];
  }
}

function salvarFavoritos() {
  localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(favoritos));
}

async function carregarJogadores() {
  try {
    const resposta = await fetch(URL_DADOS);

    if (!resposta.ok) {
      throw new Error("Não foi possível acessar os dados dos jogadores.");
    }

    jogadores = await resposta.json();

    if (!Array.isArray(jogadores)) {
      throw new Error("O arquivo de dados possui um formato inválido.");
    }

    criarOpcoesDeTitulo();
    atualizarCatalogo();
  } catch (erro) {
    mensagem.hidden = false;
    mensagem.textContent = "Não foi possível carregar o catálogo. Verifique sua conexão e tente novamente.";
    contador.textContent = "Catálogo indisponível.";
    console.error(erro);
  }
}

function criarOpcoesDeTitulo() {
  const titulos = [...new Set(jogadores.map(jogador => jogador.titulo))].sort();

  titulos.forEach(titulo => {
    const opcao = document.createElement("option");
    opcao.value = titulo;
    opcao.textContent = titulo;
    filtroTitulo.appendChild(opcao);
  });
}

function obterJogadoresFiltrados() {
  const termo = campoBusca.value.trim().toLocaleLowerCase("pt-BR");
  const tituloSelecionado = filtroTitulo.value;

  return jogadores.filter(jogador => {
    const textoJogador = [
      jogador.nome,
      jogador.titulo,
      jogador.origem.pais,
      jogador.origem.cidade,
      jogador.origem.continente,
      ...jogador.especialidades
    ].join(" ").toLocaleLowerCase("pt-BR");

    const correspondeBusca = textoJogador.includes(termo);
    const correspondeTitulo = tituloSelecionado === "todos" || jogador.titulo === tituloSelecionado;
    const correspondeFavorito = !somenteFavoritos.checked || favoritos.includes(jogador.id);

    return correspondeBusca && correspondeTitulo && correspondeFavorito;
  });
}

function ordenarJogadores(dados) {
  const criterio = ordenacao.value;
  const copia = [...dados];

  copia.sort((a, b) => {
    if (criterio === "nome-asc") return a.nome.localeCompare(b.nome, "pt-BR");
    if (criterio === "nome-desc") return b.nome.localeCompare(a.nome, "pt-BR");
    if (criterio === "nascimento-asc") return a.anoNascimento - b.anoNascimento;
    if (criterio === "nascimento-desc") return b.anoNascimento - a.anoNascimento;
    if (criterio === "titulos-desc") return b.titulosMundiais - a.titulosMundiais;
    return 0;
  });

  return copia;
}

function criarCartao(jogador) {
  const cartao = modelo.content.cloneNode(true);

  cartao.querySelector(".player-title").textContent = jogador.titulo;
  cartao.querySelector(".player-name").textContent = jogador.nome;
  cartao.querySelector(".player-country").textContent =
    `${jogador.origem.cidade}, ${jogador.origem.pais}`;
  cartao.querySelector(".player-birth").textContent = jogador.anoNascimento;
  cartao.querySelector(".player-world-titles").textContent = jogador.titulosMundiais;
  cartao.querySelector(".player-status").textContent = jogador.emAtividade ? "Em atividade" : "Aposentado";

  const listaEspecialidades = cartao.querySelector(".player-tags");

  jogador.especialidades.forEach(especialidade => {
    const item = document.createElement("li");
    item.textContent = especialidade;
    listaEspecialidades.appendChild(item);
  });

  const botaoFavorito = cartao.querySelector(".favorite-button");
  const estaFavoritado = favoritos.includes(jogador.id);

  botaoFavorito.textContent = estaFavoritado ? "★ Remover dos favoritos" : "☆ Adicionar aos favoritos";
  botaoFavorito.classList.toggle("is-favorite", estaFavoritado);
  botaoFavorito.setAttribute("aria-pressed", String(estaFavoritado));
  botaoFavorito.addEventListener("click", () => alternarFavorito(jogador.id));

  return cartao;
}

function atualizarResumo(dados) {
  const resumo = dados.reduce((acumulado, jogador) => {
    const idade = ANO_ATUAL - jogador.anoNascimento;

    acumulado.total += 1;
    acumulado.somaIdades += idade;

    if (!acumulado.maisJovem || jogador.anoNascimento > acumulado.maisJovem.anoNascimento) {
      acumulado.maisJovem = jogador;
    }

    if (!acumulado.maisExperiente || jogador.anoNascimento < acumulado.maisExperiente.anoNascimento) {
      acumulado.maisExperiente = jogador;
    }

    return acumulado;
  }, {
    total: 0,
    somaIdades: 0,
    maisJovem: null,
    maisExperiente: null
  });

  totalJogadores.textContent = resumo.total;
  mediaIdade.textContent = resumo.total ? `${Math.round(resumo.somaIdades / resumo.total)} anos` : "—";
  maisJovem.textContent = resumo.maisJovem ? resumo.maisJovem.nome : "—";
  maisExperiente.textContent = resumo.maisExperiente ? resumo.maisExperiente.nome : "—";
}

function atualizarCatalogo() {
  const filtrados = ordenarJogadores(obterJogadoresFiltrados());

  lista.replaceChildren();
  atualizarResumo(filtrados);

  contador.textContent = `${filtrados.length} de ${jogadores.length} jogadores exibidos`;
  mensagem.hidden = filtrados.length !== 0;

  if (filtrados.length === 0) {
    mensagem.textContent = "Nenhum jogador encontrado. Altere a busca ou os filtros.";
    return;
  }

  filtrados.forEach(jogador => {
    lista.appendChild(criarCartao(jogador));
  });
}

function alternarFavorito(id) {
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter(favorito => favorito !== id);
  } else {
    favoritos.push(id);
  }

  salvarFavoritos();
  atualizarCatalogo();
}

campoBusca.addEventListener("input", atualizarCatalogo);
filtroTitulo.addEventListener("change", atualizarCatalogo);
ordenacao.addEventListener("change", atualizarCatalogo);
somenteFavoritos.addEventListener("change", atualizarCatalogo);

carregarJogadores();
