# Restaurante Sabor Caseiro — os cinco problemas

| # | Problema | Explicação (uma linha) | Correção |
|---|----------|------------------------|----------|
| 1 | `style.css` ligado **antes** do Bootstrap | Com a mesma especificidade vence quem vem depois, então o Bootstrap apagava as cores do restaurante. | Ligar o Bootstrap primeiro e o `style.css` depois. |
| 2 | Falta o `bootstrap.bundle.min.js` | O menu de celular é JavaScript: sem o bundle no fim do `<body>`, o botão não faz nada. | Incluir o `<script>` do bundle no fim do `<body>`. |
| 3 | `data-bs-target="#menu"` não bate com `id="menu-restaurante"` | O botão manda abrir um elemento `#menu` que não existe. | `data-bs-target="#menu-restaurante"` (e `aria-controls` igual). |
| 4 | `col-md-4` sem `row` em volta | As colunas só se organizam dentro de uma `row` (o contêiner flex com wrap), e ela dentro do `container`. | Envolver as colunas numa `<div class="row g-4">`. |
| 5 | Quatro `col-md-4` somam 16 colunas | A grade tem 12: a quarta coluna "sobra" e desce sozinha para a linha de baixo. | Fazer a conta fechar: `col-12 col-md-6 col-lg-3` (1, 2 e 4 por linha). |

## Ajustes extras (não são os cinco do enunciado)

- `navbar-dark` na navbar: sem ela, o ícone do hambúrguer e os links ficam escuros sobre o fundo escuro.
- `aria-controls`, `aria-expanded` e `aria-label` no botão, para o leitor de tela.
- `integrity` e `crossorigin` nos dois arquivos do CDN, copiados da documentação oficial.
- O `style.css` perdeu o layout feito à mão (`.container` próprio, flex do cabeçalho, `@media`), que brigava com o Bootstrap, e ficou só com a identidade.

## Testado

- 375 px: 1 prato por linha; o hambúrguer abre e fecha.
- 800 px: 2 pratos por linha.
- 1280 px: 4 pratos por linha, menu aberto na barra.
- Console sem erros.
