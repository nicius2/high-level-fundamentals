// Escopo é o contexto onde as variáveis e funções são acessíveis. Em JavaScript, existem dois tipos principais de escopo: global, função e bloco.

// Escopo global -> é o escopo mais amplo, onde as variáveis e funções declaradas fora de qualquer função ou bloco de código são acessíveis em todo o programa. No caso abaixo, a variável 'x' é declarada no escopo global, tornando-a acessível em qualquer parte do código.
var x = 10;

// Escopo de função -> é o escopo criado dentro de uma função, onde as variáveis e funções declaradas são acessíveis apenas dentro dessa função. No caso abaixo, a variável 'y' é declarada dentro da função 'minhaFuncao', tornando-a acessível apenas dentro dessa função.
function minhaFuncao() {
     var y = 20;   
}

// Escopo de bloco -> é o escopo criado dentro de um bloco de código, como um loop ou uma estrutura condicional, onde as variáveis declaradas usando 'let' ou 'const' são acessíveis apenas dentro desse bloco. No caso abaixo, a variável 'z' é declarada dentro do bloco 'if', tornando-a acessível apenas dentro desse bloco.
if (true) {
     let z = 30;   
}

// BUG CLASSICO -> ocorre quando tentamos acessar uma variável declarada com 'var' antes de sua declaração, devido ao hoisting. No caso abaixo, a variável 'i' é declarada usando 'var', mas é acessada antes de sua declaração, resultando em um valor 'undefined' em vez de um erro de referência.
// VAR - COMPARTILHA I
for (var i = 0; i < 3; i++) {
     setTimeout(() => console.log(i), 100); // O resultado será 5, pois a variável 'i' é compartilhada em todo o escopo da função, e quando o loop termina, 'i' tem o valor 5.
}
// I = 3 <- Todos veem o mesmo I

// LET - COPIA I
for(let i; i < 3; i++) {
     setTimeout(() => console.log(i), 100); // O resultado será 0, 1 e 2, pois a variável 'i' é declarada usando 'let', que tem escopo de bloco, criando uma nova variável 'i' para cada iteração do loop.
}
// I = 0, I = 1, I = 2 <- Cada um tem seu próprio I

// SCOPE CHAINING -> é o processo pelo qual o JavaScript procura por variáveis e funções em diferentes escopos, começando pelo escopo mais próximo e subindo para os escopos mais amplos até encontrar a variável ou função desejada. No caso abaixo, a função 'minhaFuncao' tem acesso à variável 'x' do escopo global, mas não tem acesso à variável 'y' do escopo de função, resultando em um erro de referência.
const externa = "A";
function primeiro() {
     const media = "B";
     function segunda() {
          console.log(externa, media) // A e B, pois a função 'segunda' tem acesso ao escopo de 'primeiro' e ao escopo global, permitindo que acesse as variáveis 'externa' e 'media'.
     }
}

