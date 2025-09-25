// Exercicio 1 - Estrutura de repetição com while
// Crie um contador que comece em 1 e vá até 10 usando um loop while. Mostre cada número.
let contador = 1;

while (contador < 10) {
  console.log('Executando a interação ' + contador);
  contador = contador + 1;
} else {
  console.log('O valor de contador é 10.');
}


// Exercicio 2 - Estrutura de repetição com while
// Crie um contador que começa em 10 e vá até 0 usando um loop while. Mostre cada número.
let contador2 = 10;

while (contador2 > 0) {
  console.log('Executando a interação ' + contador2);
  contador2 = contador2 - 1;
} else {
  console.log('O valor de contador é 0.');
}


// Exercicio 3 - Estrutura de repetição com while e contagerm regressiva
// Crie um programa de contagem regressiva. 
// Peça um número e conte deste número até 0, usando um loop while no console do navegador.
let numero = (prompt('Digite um número para iniciar a contagem regressiva:'));

while (numero > 0) {
  console.log('Contagem regressiva: ' + numero);
  numero = numero - 1;
} else {
  console.log('Contagem regressiva finalizada! O valor é 0.');
}


// Exercicio 4 - Estrutura de repetição com for
// Crie um programa de contagem progressiva. 
// Peça um número e conte de 0 até esse número, usando um loop while no console do navegador.
let numero2 =(prompt('Digite um número para iniciar a contagem progressiva:'));
let contador 3 = 0;

while (contador3 < numero2) {
  console.log('Contagem progressiva: ' + contador3);
  contador3 = contador3 + 1;
} else {
  console.log('Contagem progressiva finalizada! O valor é ' + numero2 + '.');
}

