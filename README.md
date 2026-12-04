# Clube Xeque-Mate

Site institucional de um clube de xadrez, desenvolvido com HTML5, CSS3 e JavaScript.

## Arquivos

- `index.html`: estrutura e conteúdo do site.
- `style.css`: estilos, cores e responsividade.
- `sobre.html`: página sobre a história do clube.
- `jogadores.html`: catálogo dinâmico de jogadores.
- `jogadores.css`: estilos específicos do catálogo.
- `jogadores.js`: funcionalidades do catálogo.
- `dados.json`: dados dos jogadores em formato JSON.

## Como visualizar

Abra o arquivo `index.html` no navegador (é necessário estar conectado à internet para carregar as fotografias externas), ou entre no link https://quij0.github.io/Site-clube-de-xadrez/index.html.

Para testar o catálogo localmente, utilize um servidor local, como a extensão Live Server do VS Code, e abra `jogadores.html`. O uso de `fetch` exige servidor HTTP; abrir o arquivo diretamente por `file://` não funciona corretamente.

## Validação HTML

![alt text](images/NuAvaliacao.png)

## Atividade 2 — SEO

Arquivos adicionados: `sobre.html`, `favicon.svg`, `imagem-compartilhamento.jpg`, `robots.txt`, `sitemap.xml` e `SEO.md`.

As imagens locais otimizadas estão na pasta `images/` em formato WebP.

## Atividade 3 — Catálogo dinâmico em JSON

A página `jogadores.html` apresenta um catálogo de jogadores de xadrez carregado a partir de `dados.json`.

### Campos do JSON

| Campo | Tipo | Descrição |
|---|---|---|
| `id` | number | Identificador único do jogador |
| `nome` | string | Nome do jogador |
| `titulo` | string | Título enxadrístico |
| `anoNascimento` | number | Ano de nascimento |
| `emAtividade` | boolean | Indica se está em atividade no catálogo |
| `especialidades` | array | Lista de estilos ou áreas associadas ao jogador |
| `origem` | object | Objeto com informações de origem |
| `origem.cidade` | string | Cidade de nascimento |
| `origem.pais` | string | País de origem |
| `origem.continente` | string | Continente |
| `titulosMundiais` | number | Quantidade de títulos mundiais clássicos representada no conjunto |

O arquivo contém 12 registros. Os dados formam uma seleção didática para a atividade; confirme e atualize informações biográficas antes de utilizá-los como referência oficial.

### Funcionalidades

- Carregamento com `fetch`, `async/await` e verificação de `response.ok`.
- Mensagem amigável em caso de falha no carregamento.
- Renderização segura com `<template>`, `cloneNode`, `createElement` e `textContent`.
- Busca por nome, título, país, cidade, continente e especialidade.
- Filtro de título gerado a partir dos dados.
- Ordenação por nome, ano de nascimento e títulos mundiais.
- Resumo com `reduce`, atualizado conforme os filtros.
- Favoritos persistidos com `localStorage`, `JSON.stringify` e restaurados ao abrir.
- Mensagem para resultados vazios e contador com `aria-live`.
