---
name: av2-testes
description: "Planeja e verifica os testes das duas funções da AV2 de Controle de Estoque no terminal, incluindo regressão, saldo mínimo e o caso adicional sugerido pela IA."
---

# Testes no terminal

Use as chamadas do [contrato da AV2](../enunciado.md) como base. Execute os testes em `estoque.js` com `node estoque.js`. Mostre o nome da função, os argumentos, o valor esperado, o obtido e `PASSOU` ou `FALHOU` com uma comparação estrita (`===`). Deixe visível a diferença entre argumentos de texto e números.

1. **Primeira versão.** Confira e guarde as seis saídas da p. 9. Depois da extração de `dadosValidos`, compare as mesmas saídas.
2. **Teste novo antes da mudança.** Para `estoqueAposVenda(5, 4)`, espere `"Estoque mínimo atingido"` e confira que a versão anterior ainda devolve `1`. Guarde a falha observada.
3. **Depois da mudança.** Repita esse teste, confirme que `estoqueAposVenda(5, 3)` devolve `2` e que `estoqueAposVenda(3, 4)` devolve `"Estoque insuficiente"`. Repita os testes anteriores com a expectativa atualizada apenas onde a regra mudou.
4. **Conjunto final.** Cubra as duas funções com pelo menos seis testes no total e inclua os limites obrigatórios. Ofereça um caso adicional quando o aluno pedir, dando preferência a um limite ainda ausente, como estoque zero com pedido positivo ou pedido exatamente igual ao estoque. Peça que ele calcule o esperado antes de rodar.
