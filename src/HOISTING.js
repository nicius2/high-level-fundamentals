
// Hoisting -> içamento, puxa as declarações para o topo do escopo, ou seja, as declarações de variáveis e funções são processadas antes da execução do código, permitindo que sejam usadas antes de serem declaradas.
console.log(a)
var a = 1;

// referenceError -> ocorre quando tentamos acessar uma variável que não foi declarada ou está fora do escopo. No caso abaixo, a variável 'y' é declarada usando 'let', que não é hoisted da mesma forma que 'var', resultando em um erro de referência.
console.log(a) // Temporal Dead Zone (TDZ) -> é o período entre o início do bloco de código e a declaração da variável, durante o qual a variável existe, mas não pode ser acessada. No caso abaixo, a variável 'y' está na TDZ até ser declarada, resultando em um erro de referência.
let y = 2;

// ReferenceError -> ocorre quando tentamos acessar uma variável que não foi declarada ou está fora do escopo. No caso abaixo, a variável 'z' é declarada usando 'const', que também não é hoisted da mesma forma que 'var', resultando em um erro de referência.
console.log(a)
const z = 3;

// functions
digaOi() // as funções declaradas usando a sintaxe de declaração de função (function declaration) são hoisted, permitindo que sejam chamadas antes de serem declaradas. No caso abaixo, a função 'digaOi' é chamada antes de sua declaração, mas ainda assim funciona corretamente devido ao hoisting.

// função declarada
function digaOi() {
     console.log('Oi')
}

digaTchau() // as funções declaradas usando a sintaxe de expressão de função (function expression) não são hoisted da mesma forma que as funções declaradas, resultando em um erro de referência se tentarmos chamá-las antes de sua declaração. No caso abaixo, a função 'digaTchau' é chamada antes de sua declaração, o que resulta em um erro de referência.

// função expressa
var digaTchau = function() {
     console.log('Tchau')
}