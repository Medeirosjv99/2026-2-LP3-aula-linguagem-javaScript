// 1) Crie um programa que leia 10 números inteiros e armazene em um array. Depois, exiba todos os números na ordem em que foram digitados.

const usuario = require("./node_modules/readline-sync");

let array_numeros = [];

for (let x = 0; x < 10; x++) {
  let numero_recebido = parseInt(
    usuario.question("digite um numero para insetir no array: "),
  );
  array_numeros.push(numero_recebido);
}

array_numeros.forEach((element) => {
  console.log(element);
});
