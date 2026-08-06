// Criando uma variavel
let nome = "João Vitor";

// Mostrar a variavel no console
console.log(nome);

let profissao = "Professor";

// concatenar texto com variaveis
console.log("meu nome é " + nome + " e minha profissão é " + profissao);

console.log(`Meu nome é ${nome} e minha profissão é ${profissao}`);

// Criando uma constante

const pi = 3.14;

// Estrutura condicional simples

if (pi < 3.14) {
  console.log("Valor incorreto");
}

// Estrutura consicional composta
if (pi < 3.14) {
  console.log("valor insorreto");
} else {
  console.log("Tudo certo");
}

// Condicionais ainhada
let senha = 1234;

if (nome == "João") {
  if (senha == "1234") {
    console.log("Pode logar");
  } else {
    console.log("Senha invalida");
  }
} else {
  console.log("Usuario invalido");
}

//  Estrturas de repetições

// Repetições while

let contador = 1;
while (contador <= 1000) {
  console.log(contador);
  contador += 1;
}

//  Repetição utilizando o FOR

for (let x = 1; x <= 1000; x++) {
  console.log(x);
}

// array (vetor)
let disciplinas = [
  ,
  "Matemática",
  "Português",
  "Física",
  "Química",
  "História",
];

// adicionar um elemento no array
disciplinas.push("Geográfia");

// remover um elemento no array
disciplinas.pop();

// remover um elemento especifico no array
disciplinas.splite(2, 1);

// percorrendo o array com for em casos mais simples
for (let x = 0; x < disciplinas.length; x++) {
  console.log(disciplinas[x]);
}

// percorrendo com foreach
disciplinas.forEach((element) => {
  console.log(element);
});

// objetos
let carro = {
  modelo: "Fusca",
  cor: "Azul",
  ano: 1975,
  multas: false,
  proprietarios: ["Pedro", "Lucas", "João"],
};

console.log(`O ano do veículo é ${carro.ano}`);
console.log(`O segundo proprietário é ${carro.proprietarios[1]}`);

// funcoes
function Somar(n1, n2) {

  // let primeiro_numero = n1;
  // let segundo_numero = n2;
  // let soma = primeiro_numero + segundo_numero;
  // return soma;

  return (n1+n2) //melhor jeito de criar
}

Somar(12, 15);
Somar(20, 340);
Somar(45, 54);

