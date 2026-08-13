//Leia 7 números inteiros, calcule a média e mostre quais elementos são maiores que a média.

const usuario = require("./node_modules/readline-sync");

let array_numeros = [];
let soma = 0;
let maioresQueMedia = [];

for (let x = 0; x < 7; x++) {
  let numero_recebido = parseInt(
    usuario.question("digite um numero para inserir no array: "),
  );
  array_numeros.push(numero_recebido);
}

array_numeros.forEach((element) => {
  soma = soma + element;
});

let media = soma / array_numeros.length;

console.log(`quand. da media é ${media}`);
console.log(`quand. da maiores que a media`);

for (let x = 0; x < media; x++) {
  if (array_numeros[x] > media) {
    console.log(array_numeros[x]);
  }
}
