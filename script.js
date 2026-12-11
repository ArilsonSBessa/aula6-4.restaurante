// script.js do Restaurante Sabor Caseiro — corrigido.
// Mostra no Console (F12 → Console) o prato do dia e os dados do restaurante.

const nomeRestaurante = "Sabor Caseiro";   // erro 1: faltava fechar as aspas
const pratoDoDia = "Feijoada completa";     // erro 2: const precisa de valor na mesma linha
let clientesHoje = 0;
clientesHoje = 5;                           // erro 3: reatribuir sem "let" de novo
let precoMarmita = 22;                      // erro 4: o preço muda, então é let
precoMarmita = 24;
console.log(`Hoje: ${pratoDoDia}`);         // erro 5: pratoDoDia com D maiúsculo

console.log(`${nomeRestaurante}: ${clientesHoje} clientes hoje, marmita a R$ ${precoMarmita}`);
