// Leia 6 números inteiros, armazene em um array e mostre a soma de todos os elementos.

const usuario = require("./node_modules/readline-sync");

let array_numeros = [];
let soma = 0;

for (let x = 0; x < 6; x++) {
  let numero_recebido = parseInt(
    usuario.question("digite um numero para inserir no array: "),
  );
  array_numeros.push(numero_recebido);
}

array_numeros.forEach((element) => {
  soma = soma + element;
});

let somar = soma / array_numeros.length;

console.log("quand. da media é:", soma);
