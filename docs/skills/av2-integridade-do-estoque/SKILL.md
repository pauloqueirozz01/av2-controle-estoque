---
name: av2-integridade-do-estoque
description: "Confere a lógica de saldo da AV2 de Controle de Estoque, a precedência entre falta de unidades e saldo mínimo e a independência das duas funções."
---

# Integridade do saldo

Use o [contrato da AV2](../enunciado.md) para conferir qual comportamento vale na etapa atual. O saldo é calculado a partir dos argumentos de cada chamada. Mantenha o cálculo independente de chamadas anteriores e de estado externo.

- Após validar as quantidades, verifique se o pedido supera o estoque. Em `estoqueAposVenda`, esse caso sempre devolve `"Estoque insuficiente"`.
- Na primeira versão e após extrair `dadosValidos`, toda venda com quantidades válidas e suficientes devolve o saldo numérico, inclusive zero.
- Na versão final, com unidades suficientes, verifique o saldo resultante. Saldos `0` e `1` devolvem `"Estoque mínimo atingido"`. O saldo `2` já é aceito e deve sair como número.
- A igualdade entre pedido e estoque continua produzindo `true` em `podeAtenderPedido`, mesmo quando a segunda função sinaliza o saldo mínimo.
