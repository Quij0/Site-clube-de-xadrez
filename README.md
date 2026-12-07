# Clube Xeque-Mate — Atividade 4

Site integrado do Clube Xeque-Mate, desenvolvido com HTML, CSS e JavaScript puro.

## Publicação

- Repositório: https://github.com/Quij0/Site-clube-de-xadrez
- GitHub Pages: https://quij0.github.io/Site-clube-de-xadrez/

## Páginas

- `index.html`: página inicial, atividades, agenda e formulário de contato.
- `sobre.html`: história e valores do clube.
- `jogadores.html`: catálogo de jogadores, filtros e comparador.

## Funcionalidades da Atividade 4

1. Menu responsivo com botão, `aria-expanded` e atributo `hidden`.
2. Tema claro/escuro controlado por `data-tema` e persistido em `localStorage`.
3. Catálogo gerado pelo arquivo `dados.json`.
4. Cards com atributos `data-*` e filtros por botões usando `dataset` e classe ativa.
5. Detalhes de jogadores em `<dialog>`, com atualização de `src` e `alt` por `setAttribute`.
6. Formulário com `required`, `pattern`, `min`, `minlength`, `aria-invalid` e mensagens visíveis.
7. Funcionalidade extra: comparador de dois jogadores, mostrando país, nascimento, período de destaque e títulos mundiais.

## Estrutura

```text
/
├── index.html
├── sobre.html
├── jogadores.html
├── style.css
├── app.js
├── jogadores.js
├── dados.json
├── README-ATIVIDADE4.md
├── favicon.svg                 (já existente no projeto)
├── imagem-compartilhamento.jpg (já existente no projeto)
├── robots.txt                  (já existente no projeto)
├── sitemap.xml                 (já existente no projeto)
└── images/
    ├── hero-xadrez.webp        (já existente no projeto)
    ├── ...                     (imagens já existentes)
    └── ilustrações SVG dos perfis
```

## Como testar localmente

1. Baixe e extraia o pacote.
2. Copie os arquivos para a pasta do projeto, mantendo a pasta `images`.
3. Não apague as imagens WebP, o favicon, o arquivo de compartilhamento, `robots.txt` ou `sitemap.xml` já existentes.
4. Abra a pasta no VS Code e inicie o **Live Server**. O uso de servidor local é necessário para o `fetch("dados.json")` funcionar em navegadores que bloqueiam `fetch` em arquivos `file://`.
5. Teste os três links do menu, o menu móvel, os dois temas, cada filtro, o diálogo, o comparador e o formulário.

## Observação sobre as imagens do catálogo

As imagens SVG do catálogo são ilustrações genéricas de peça de xadrez, não fotografias dos jogadores. Elas evitam atribuir uma fotografia incorreta a uma pessoa. Você pode substituí-las por retratos com licença adequada, mantendo os nomes dos arquivos e os textos alternativos coerentes.

## Formulário

O formulário valida os campos no navegador e prepara o envio por `mailto:` para `contato@clubexequemate.com.br`. O funcionamento depende de um aplicativo de e-mail configurado no dispositivo; não existe servidor para armazenar inscrições.

## Lighthouse e acessibilidade

Execute o Lighthouse no Chrome ou Edge, em modo mobile e desktop. A meta do enunciado é 90 ou mais nas categorias Performance, Accessibility, Best Practices e SEO. A pontuação depende do navegador, rede, imagens e ambiente de execução; portanto, precisa ser medida depois da publicação. Otimize imagens se necessário e corrija os avisos apontados pela auditoria.

## Capturas de tela

Adicione nesta seção capturas reais do site publicado:
- `screenshots/inicio.png`
- `screenshots/catalogo.png`
- `screenshots/tema-escuro.png`
- `screenshots/dialogo.png`

Não inclua capturas ilustrativas como se fossem resultados reais do Lighthouse.
