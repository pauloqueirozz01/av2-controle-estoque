---
name: av2-revisao
description: "Revisa a entrega individual da AV2 de Controle de Estoque contra o enunciado, conferindo código, testes e evidências do registro."
---

# Revisão da entrega

Compare o material com o [contrato da AV2](../enunciado.md), especialmente as exigências de testes e entrega das páginas 13 a 15.

- Execute `node estoque.js` na pasta da atividade. Leia a saída de cada teste, pois uma sequência de `console.log` pode terminar normalmente mesmo com um `FALHOU`.
- Confira as assinaturas, a validação compartilhada, a precedência e a grafia das mensagens, o limite de duas unidades e o contrato independente de `podeAtenderPedido`.
- Verifique se o conjunto cobre as duas funções, todos os casos obrigatórios e o caso sugerido pela IA. Compare a lógica dos valores esperados com o enunciado.
- Leia `registro.md` e procure as evidências da causa do erro e do silêncio do `catch`, da validação extraída, do antes e depois e da avaliação de uma sugestão da IA. Uma execução final confirma o estado atual. Para as etapas anteriores, use as saídas guardadas.
- Relate divergências com arquivo, função ou trecho do registro e a ação necessária. Marque como pendente qualquer verificação que dependa de arquivo ou saída ausente.
