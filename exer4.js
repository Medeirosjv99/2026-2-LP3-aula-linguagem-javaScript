// 4) Leia 8 números reais, armazene em um array e mostre a média dos valores digitados.

const usuario = require("./node_modules/readline-sync");

let array_numeros = [];
let soma = 0;

for (let x = 0; x < 8; x++) {
  let numero_recebido = parseInt(
    usuario.question("digite um numero para inserir no array: "),
  );
  array_numeros.push(numero_recebido);
}

array_numeros.forEach(element => {
  soma = soma + element;
});

let media = soma / array_numeros.length;


console.log("quand. da media é:", media);
