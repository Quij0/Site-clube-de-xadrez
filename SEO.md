# Relatório de SEO — Clube Xeque-Mate

## Palavras-chave escolhidas

1. **clube de xadrez em Uberaba** — expressão principal, combina o tema do site com a localização informada no conteúdo atual.
2. **aulas de xadrez para iniciantes** — representa a atividade de entrada oferecida pelo clube.
3. **torneios de xadrez** — representa as competições e encontros descritos na página inicial.

## Decisões de otimização

- Foram definidos títulos e meta descriptions diferentes para `index.html` e `sobre.html`.
- Cada página recebeu uma URL canonical própria.
- Foram adicionadas as propriedades Open Graph, incluindo imagem de compartilhamento de 1200 × 630 pixels.
- Foi criado um favicon em SVG.
- Foi adicionado JSON-LD: `Organization` na página inicial e `AboutPage` na página sobre.
- Foram criados `robots.txt` e `sitemap.xml` na raiz do projeto.
- Foram adicionados links internos descritivos entre as duas páginas.
- As imagens do conteúdo foram convertidas para WebP e receberam texto alternativo, dimensões e carregamento tardio (`loading="lazy"`).
- A imagem de fundo principal também foi convertida para WebP.

## Validação de dados estruturados

1. Index.html ![Index.hmtl](images/SchemaAvaliacaoIndex.png)
2. Sobre.html ![Sobre.html](images/SchemaAvaliacaoSobre.png)

## Lighthouse — celular

Executar o Lighthouse no Chrome DevTools, com o modo **Mobile**, uma vez antes das otimizações (usar o relatório inicial, se tiver sido salvo) e outra depois das otimizações. Não preencher com valores estimados.

| Métrica | Antes | Depois |
| Performance | 98 | 100 |
| Acessibilidade | 96 | 96 |
| Boas práticas | 96 | 100 |
| SEO | 100 | 100 |


## Evidências

1. Validação JSON-LD ![Validação JSON-LD](images/validacao.png)
2. Lighthouse mobile antes ![Lighthouse mobile antes](images/LightHouseAntes.png)
3. Lighthouse mobile depois ![Lighthouse mobile depois](images/LightHouseDepois.png)
