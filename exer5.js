// 5) Leia 10 números e depois peça um número ao usuário. Mostre se esse número existe ou não no array.

const usuario = require("./node_modules/readline-sync");

let array_numeros = [];

for (let x = 0; x < 10; x++) {
  let numero_recebido = parseInt(
    usuario.question("digite um numero para insetir no array: "),
  );
  array_numeros.push(numero_recebido);
}

let numero_buscar = parseInt(
  usuario.question("digite um numero para ver se tem no array: "),
);

if (array_numeros.includes(numero_buscar)) {
  console.log("O numero tem no array!");
} else {
  console.log("O numero nao tem no array!");
}
