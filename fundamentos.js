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

