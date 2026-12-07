# Registro de evidências da AV2

Este registro reúne execuções feitas pelos agentes com Node.js v24.12.0. Os agentes registraram as etapas anteriores durante a implementação. Na revisão da documentação, um agente repetiu os comandos dos arquivos finais e conferiu os resultados com o [resumo do enunciado](docs/skills/enunciado.md).

## Diagnóstico

| Comando | Saída padrão (stdout) | Saída de erro (stderr) | Código de saída |
| --- | --- | --- | --- |
| `node diagnostico.js vazio` | Vazia | Vazia | 0 |
| `node diagnostico.js pilha` | Vazia | `TypeError: valor.toFixed is not a function` em `formatar`, linha 11 | 0 |
| `node diagnostico.js tipos` | `string`, `number` e `5`, em linhas separadas | A mesma pilha de erro | 0 |
| `node diagnostico.js` | `string`, `number` e `5`, em linhas separadas | A mesma pilha de erro | 0 |

O modo `vazio` ficou silencioso porque o `catch` capturou e ignorou a exceção. A hipótese investigada era que `toFixed` funciona com um número e falha com a string `"5"`. A comparação confirmou a hipótese. A primeira chamada imprimiu `string` e lançou o erro. A segunda imprimiu `number` e exibiu `5`, a representação textual retornada por `toFixed(0)`.

## Implementação e refatoração

O agente executou `node estoque.js` na primeira versão e novamente após extrair `dadosValidos(estoque, pedido)`. A função auxiliar retorna um booleano e valida se o estoque é um inteiro maior ou igual a zero e o pedido é um inteiro maior que zero. As duas funções passaram a compartilhar essa validação. Os seis exemplos da página 9 tiveram os mesmos resultados nas duas execuções, na ordem apresentada a seguir.

| Chamada | Esperado | Obtido na primeira versão | Obtido após refatorar |
| --- | --- | --- | --- |
| `podeAtenderPedido(10, 4)` | `true` | `true` | `true` |
| `podeAtenderPedido(3, 4)` | `false` | `false` | `false` |
| `podeAtenderPedido("10", 4)` | `"Quantidade inválida"` | `"Quantidade inválida"` | `"Quantidade inválida"` |
| `estoqueAposVenda(10, 4)` | `6` | `6` | `6` |
| `estoqueAposVenda(3, 4)` | `"Estoque insuficiente"` | `"Estoque insuficiente"` | `"Estoque insuficiente"` |
| `estoqueAposVenda(5, 4)` | `1` | `1` | `1` |

## Regra de saldo mínimo

O agente executou o novo teste de `estoqueAposVenda(5, 4)` antes de implementar a regra e repetiu a execução após a alteração.

| Etapa | Esperado | Obtido | Resultado do teste | Código de saída |
| --- | --- | --- | --- | --- |
| Antes da regra | `"Estoque mínimo atingido"` | `1` | FALHOU | 1 |
| Depois da regra | `"Estoque mínimo atingido"` | `"Estoque mínimo atingido"` | PASSOU | 0 |

Com a regra aplicada, `estoqueAposVenda` valida os argumentos, confere se há unidades suficientes e só então calcula o saldo. Um saldo inferior a dois retorna a mensagem de estoque mínimo. O teste com `(5, 3)` confirmou que o saldo de exatamente dois continua numérico.

## Execução final

A IA sugeriu testar um pedido igual ao estoque com `(4, 4)`. O resultado esperado de `podeAtenderPedido` era `true`, pois `4 <= 4`. Para `estoqueAposVenda`, o saldo calculado de `4 - 4 = 0` fica abaixo de dois, então a mensagem esperada era `"Estoque mínimo atingido"`. A execução confirmou os dois resultados.

O comando `node estoque.js` terminou com código 0 e dez testes com `PASSOU`. A verificação independente reproduziu a saída abaixo.

```text
podeAtenderPedido(10, 4) | esperado: true | obtido: true | PASSOU
podeAtenderPedido(3, 4) | esperado: false | obtido: false | PASSOU
podeAtenderPedido("10", 4) | esperado: "Quantidade inválida" | obtido: "Quantidade inválida" | PASSOU
estoqueAposVenda(10, 4) | esperado: 6 | obtido: 6 | PASSOU
estoqueAposVenda(3, 4) | esperado: "Estoque insuficiente" | obtido: "Estoque insuficiente" | PASSOU
estoqueAposVenda(5, 4) | esperado: "Estoque mínimo atingido" | obtido: "Estoque mínimo atingido" | PASSOU
estoqueAposVenda(5, 3) | esperado: 2 | obtido: 2 | PASSOU
estoqueAposVenda(10, 0) | esperado: "Quantidade inválida" | obtido: "Quantidade inválida" | PASSOU
podeAtenderPedido(4, 4) | esperado: true | obtido: true | PASSOU
estoqueAposVenda(4, 4) | esperado: "Estoque mínimo atingido" | obtido: "Estoque mínimo atingido" | PASSOU
```
