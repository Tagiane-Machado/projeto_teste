let display = document.getElementById("display");
let novoCalculo = false;

function adicionar(valor) {
  if (novoCalculo) {
    display.value = "";
    novoCalculo = false;
  }
  display.value += valor;
}

function limpar() {
  display.value = "";
}

function apagar() {
  display.value = display.value.slice(0, -1);
}

function calcular() {
  try {
    display.value = eval(display.value);
    novoCalculo = true; // 👈 ativa após calcular
  } catch {
    display.value = "Erro";
  }
}