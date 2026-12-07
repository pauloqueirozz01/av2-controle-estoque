function dadosValidos(estoque, pedido) {
  return Number.isInteger(estoque) && estoque >= 0 &&
    Number.isInteger(pedido) && pedido > 0;
}

function podeAtenderPedido(estoque, pedido) {
  if (!dadosValidos(estoque, pedido)) {
    return "Quantidade inválida";
  }

  return pedido <= estoque;
}

function estoqueAposVenda(estoque, pedido) {
  if (!dadosValidos(estoque, pedido)) {
    return "Quantidade inválida";
  }

  if (pedido > estoque) {
    return "Estoque insuficiente";
  }

  const saldo = estoque - pedido;
  if (saldo < 2) {
    return "Estoque mínimo atingido";
  }

  return saldo;
}

function testar(funcao, estoque, pedido, esperado) {
  const obtido = funcao(estoque, pedido);
  const passou = obtido === esperado;
  const entrada = [estoque, pedido].map(valor => JSON.stringify(valor)).join(", ");
  console.log(
    `${funcao.name}(${entrada}) | esperado: ${JSON.stringify(esperado)} | ` +
    `obtido: ${JSON.stringify(obtido)} | ${passou ? "PASSOU" : "FALHOU"}`
  );

  if (!passou) {
    process.exitCode = 1;
  }
}

testar(podeAtenderPedido, 10, 4, true);
testar(podeAtenderPedido, 3, 4, false);
testar(podeAtenderPedido, "10", 4, "Quantidade inválida");
testar(estoqueAposVenda, 10, 4, 6);
testar(estoqueAposVenda, 3, 4, "Estoque insuficiente");
testar(estoqueAposVenda, 5, 4, "Estoque mínimo atingido");
testar(estoqueAposVenda, 5, 3, 2);
testar(estoqueAposVenda, 10, 0, "Quantidade inválida");

// Pedido igual ao estoque: 4 <= 4 e o saldo 4 - 4 fica abaixo de 2.
testar(podeAtenderPedido, 4, 4, true);
testar(estoqueAposVenda, 4, 4, "Estoque mínimo atingido");
