const botao = document.getElementById('classificarBotao');

botao.addEventListener('click', function() {

const inputElement = document.getElementById('nota');
const valorCapturado = inputElement.value;
  
const nota = Number(valorCapturado);
  
  if (nota >= 7) {
    console.log('Aprovado');
  } else if (nota >= 5 && nota < 7) {
    console.log('Recuperação');
  } else {
    console.log('Reprovado');
  }
});