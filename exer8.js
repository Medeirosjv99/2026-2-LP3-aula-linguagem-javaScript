// 8) Leia 10 elementos de um array A e copie os elementos para um array B. Ao final, exiba os dois arrays.

const usuario = require("./node_modules/readline-sync");

let colunaArray_A = [];
let colunaArray_B = [];

for (let x = 0; x < 10; x++) {
  let numero = parseInt(
    usuario.question("digite um numero para armazenar na coluna A: "),
  );

  colunaArray_A.push(numero);
}

for (let x = 0; x < 10; x++) {
  colunaArray_B.push(colunaArray_A[x]);
}

console.log(`os numero da coluna A ${colunaArray_A}`);
console.log(`os numero da coluna B ${colunaArray_B}`);
