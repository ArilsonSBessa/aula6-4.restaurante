# Restaurante Sabor Caseiro — os cinco erros do script do sobrinho

Corrigidos um de cada vez, na ordem em que o Console mostrou (o JavaScript para no primeiro erro).

| # | Linha original | Mensagem do Console | Explicação (uma linha) | Correção |
|---|----------------|---------------------|------------------------|----------|
| 1 | `const nomeRestaurante = "Sabor Caseiro;` | `SyntaxError: Invalid or unexpected token` | As aspas foram abertas e não fechadas, então o texto "engole" o resto da linha. | `const nomeRestaurante = "Sabor Caseiro";` |
| 2 | `const pratoDoDia;` | `SyntaxError: Missing initializer in const declaration` | Uma `const` não pode ser declarada sem valor, porque depois não dá para atribuir. | `const pratoDoDia = "Feijoada completa";` |
| 3 | `let clientesHoje = 5;` | `SyntaxError: Identifier 'clientesHoje' has already been declared` | `clientesHoje` já tinha sido declarada na linha de cima; não se declara o mesmo nome duas vezes. | `clientesHoje = 5;` (só reatribui, sem `let`) |
| 4 | `const precoMarmita = 22;` + `precoMarmita = 24;` | `TypeError: Assignment to constant variable.` | Uma `const` recebeu um valor novo; se o preço precisa mudar, era um `let`. | `let precoMarmita = 22;` |
| 5 | `` console.log(`Hoje: ${pratodoDia}`); `` | `ReferenceError: pratodoDia is not defined` | O JavaScript diferencia maiúsculas de minúsculas: `pratodoDia` não é `pratoDoDia`. | `` console.log(`Hoje: ${pratoDoDia}`); `` |

## Saída no Console depois das correções

```
Hoje: Feijoada completa
Sabor Caseiro: 5 clientes hoje, marmita a R$ 24
```

Nenhuma linha vermelha.
