// node diagnostico.js vazio  -> erro capturado em silêncio com "5".
// node diagnostico.js pilha  -> erro e pilha em stderr com "5".
// node diagnostico.js tipos  -> compara "5" e 5 (modo padrão).

const modo = process.argv[2] ?? 'tipos';

function formatar(valor) {
  if (modo === 'tipos') {
    console.log(typeof valor);
  }
  return valor.toFixed(0);
}

function executar(valor) {
  try {
    console.log(formatar(valor));
  } catch (erro) {
    if (modo === 'vazio') {
      // Erro ignorado para reproduzir o efeito do catch vazio.
    } else {
      console.error(erro);
    }
  }
}

executar('5');
if (modo === 'tipos') {
  executar(5);
}
