// 3) Leia 15 números inteiros, armazene em um array e ao final mostre quantos números são pares e quantos são ímpares.

const usuario = require("./node_modules/readline-sync");

let array_numeros = [];
let impar = 0;
let par = 0;

for (let x = 0; x < 15; x++) {
  let numero_recebido = parseInt(
    usuario.question("digite um numero para inserir no array: "),
  );
  array_numeros.push(numero_recebido);
}

array_numeros.forEach((element) => {
  if (element % 2 === 0) {
    par++;
  } else {
    impar++;
  }
});

console.log("quand. par é:", impar);
console.log("quand. par é:", par);
