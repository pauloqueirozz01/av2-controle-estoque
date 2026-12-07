---
name: av2-apresentacao
description: "Organiza a demonstração da AV2 de Controle de Estoque no terminal e no registro, com saídas legíveis e evidências para conferir os testes."
---

# Apresentação da demonstração

O meio de demonstração da AV2 é o terminal. Use o [contrato da atividade](../enunciado.md) para escolher o que mostrar em cada etapa.

- Para cada caso, mostre em sequência a chamada, o esperado, o obtido e o veredito. O exemplo abaixo mostra o formato para um teste de saldo mínimo.

```text
estoqueAposVenda(5, 4)
Esperado  "Estoque mínimo atingido"
Obtido    "Estoque mínimo atingido"
PASSOU
```

- Mostre a comparação antes e depois usando a mesma entrada e a mesma expectativa de teste. Isso deixa visível a falha antes da mudança e a passagem depois.
- Em `registro.md`, organize trechos reais do terminal perto da decisão que cada um sustenta. Identifique a etapa e o comando executado.
- Na demonstração final, confirme que a saída continua fácil de ler em um terminal comum. Use rótulos que funcionem em texto simples.
