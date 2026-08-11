// 2) Leia 5 números, armazene em um array e mostre os valores na ordem inversa.
const usuario = require("./node_modules/readline-sync");

let array_numeros = [];

for (let x = 0; x < 5; x++) {
  let numero_recebido = parseInt(
    usuario.question("digite um numero para inserir no array: "),
  );
  array_numeros.push(numero_recebido);
}

array_numeros.reverse();

array_numeros.forEach((element) => {
  console.log(element);
});
