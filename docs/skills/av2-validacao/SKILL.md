---
name: av2-validacao
description: "Revisa a validação de estoque e pedido na AV2, incluindo limites dos argumentos, retorno exato para dados inválidos e extração de dadosValidos."
---

# Validação das quantidades

Consulte as [regras de entrada e a ordem das etapas](../enunciado.md).

- Use `Number.isInteger` nos valores recebidos. Estoque zero é válido, pedido zero é inválido. Strings numéricas, números fracionários, negativos, `NaN` e valores ausentes falham na validação.
- Evite coerção com `Number`, `parseInt` ou igualdade frouxa. Valide os dois argumentos antes de comparar quantidades ou calcular saldo.
- Nas duas funções, devolva exatamente `"Quantidade inválida"` em caso de falha de validação. A regra vale mesmo quando uma comparação numérica por acaso produziria um resultado aparentemente coerente.
- Na etapa de refatoração, centralize o critério em `dadosValidos(estoque, pedido)`. Faça a auxiliar devolver um booleano. As funções públicas cuidam dos textos de retorno.
