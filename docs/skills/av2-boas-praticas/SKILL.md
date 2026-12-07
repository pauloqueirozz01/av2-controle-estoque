---
name: av2-boas-praticas
description: "Orienta o diagnóstico, a implementação e a refatoração da AV2 de Controle de Estoque em JavaScript puro, respeitando a ordem da atividade e registrando as verificações."
---

# Etapas e organização do código

Leia o [contrato da AV2](../enunciado.md) e identifique a etapa atual pelo que o aluno já executou. Oriente um passo por vez e peça a saída real quando a investigação depender dela.

- No diagnóstico, preserve o código inicial até registrar o efeito do `catch` vazio. Depois, exiba o erro e use a pilha e `typeof` para explicar a diferença entre o texto `"5"` e o número `5`. Trate a explicação da IA como hipótese a conferir no terminal.
- Na primeira versão, mantenha a validação em cada função. Escreva funções que recebem argumentos e retornam valores. Reserve `console.log` para o diagnóstico e os testes.
- Depois de guardar as saídas da primeira versão, extraia a regra para `dadosValidos`, mantenha as mensagens e repita as mesmas chamadas.
- Introduza o saldo mínimo depois do teste da nova regra ter rodado contra a versão anterior. Use a [skill de testes](../av2-testes/SKILL.md) para orientar essa comparação.
- Em `registro.md`, registre ação, observação e conclusão. Quando uma execução prévia estiver ausente, marque a evidência como pendente. Mantenha os arquivos simples o suficiente para executar com `node` diretamente.
