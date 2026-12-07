---
name: av2-entradas-e-saidas
description: "Orienta a investigação dos tipos de entrada e a exibição fiel dos resultados no terminal na AV2 de Controle de Estoque."
---

# Entradas e saídas no terminal

Use as [etapas de diagnóstico e teste](../enunciado.md) para distinguir o valor fornecido, o retorno da função e o que foi impresso.

- No diagnóstico, compare as chamadas com `"5"` e `5`. Mostre o tipo antes da chamada a `toFixed` e observe o ponto da falha no terminal depois de adicionar `console.error(erro)`.
- Nos testes, use uma representação que mostre aspas em entradas textuais, como `JSON.stringify` para os argumentos dos exemplos da atividade. Assim, `"10"` e `10` ficam distinguíveis.
- Faça a comparação com o valor retornado em seu tipo original. Imprimir um resultado e retornar um resultado são operações distintas.
- Preserve a grafia e os acentos das mensagens do enunciado. Se o teste falhar, imprima o esperado e o obtido para facilitar o diagnóstico.
