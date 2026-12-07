# Contrato da AV2 de Controle de Estoque

Resumo do PDF **AV2_Controle_de_Estoque.pdf**, páginas 3 a 15. Consulte o PDF em caso de dúvida sobre a entrega.

## Arquivos e ordem da atividade

1. **Diagnóstico** (`diagnostico.js`, pp. 3–5). Execute com `node diagnostico.js` o código inicial que chama `valor.toFixed(0)` com `"5"` e tem um `catch` vazio. Observe a primeira execução. Adicione `console.error(erro)` ao `catch`, execute novamente, localize a falha na pilha e peça à IA uma hipótese com base no código e na mensagem do terminal. Coloque `console.log(typeof valor)` antes do `return` e compare as chamadas com `"5"` e `5`. Registre por que a primeira execução ficou silenciosa.
2. **Implementação** (`estoque.js`, pp. 6–9). Implemente `podeAtenderPedido(estoque, pedido)` e `estoqueAposVenda(estoque, pedido)`. Confira os seis exemplos com `console.log` e guarde as saídas.
3. **Refatoração** (p. 10). Extraia a validação repetida para `dadosValidos(estoque, pedido)`, que retorna um booleano. Use a função auxiliar nas duas funções e compare as saídas dos mesmos testes com as da etapa anterior.
4. **Nova regra** (pp. 11–12). Escreva e execute o teste do saldo mínimo antes de alterar `estoqueAposVenda`. Aplique a regra, rode o teste de novo e repita os anteriores. Registre a diferença observada.
5. **Testes e entrega** (pp. 13–15). Execute pelo menos seis testes ao todo, cobrindo as duas funções, uma entrada inválida, um pedido maior que o estoque e saldos de uma e duas unidades. Peça à IA um caso adicional, calcule o esperado e execute para conferir. Mostre entrada, esperado, obtido e resultado em cada caso. A entrega indicada na p. 15 inclui `estoque.js` com funções e testes executáveis e `registro.md` com as evidências. `diagnostico.js` é o arquivo de trabalho da primeira etapa.

## Regras das funções

- `estoque` deve ser um número inteiro maior ou igual a zero. `pedido` deve ser um número inteiro maior que zero. Avalie os argumentos originais com `Number.isInteger`. Se algum falhar, ambas as funções retornam `"Quantidade inválida"`.
- `podeAtenderPedido` retorna `true` quando o pedido é menor ou igual ao estoque e `false` quando é maior. Esse comportamento vale em todas as etapas.
- `estoqueAposVenda` retorna `"Estoque insuficiente"` quando o pedido supera o estoque. Na primeira versão e após refatorar, os demais casos válidos retornam o saldo calculado.
- Com a nova regra, só depois de confirmar que há unidades, calcule o saldo. Se o saldo for menor que dois, retorne `"Estoque mínimo atingido"`. Saldos de dois ou mais continuam numéricos.

## Exemplos de referência

| Chamada | Primeira versão e refatoração | Depois da nova regra |
| --- | --- | --- |
| `podeAtenderPedido(10, 4)` | `true` | `true` |
| `podeAtenderPedido(3, 4)` | `false` | `false` |
| `podeAtenderPedido("10", 4)` | `"Quantidade inválida"` | `"Quantidade inválida"` |
| `estoqueAposVenda(10, 4)` | `6` | `6` |
| `estoqueAposVenda(3, 4)` | `"Estoque insuficiente"` | `"Estoque insuficiente"` |
| `estoqueAposVenda(5, 4)` | `1` | `"Estoque mínimo atingido"` |
| `estoqueAposVenda(5, 3)` | `2` | `2` |

## Evidências para o registro

Inclua a causa do erro inicial e o efeito do `catch` vazio, a validação extraída, o resultado do teste antes e depois da regra nova e uma sugestão da IA com a evidência usada para avaliá-la. Anote apenas observações reais. Identifique valores calculados como esperados e valores impressos pelo programa como obtidos.
