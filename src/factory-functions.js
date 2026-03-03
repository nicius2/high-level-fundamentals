// factory function -> é uma função especializadas fechando para configurações específicas, ou seja, é uma função que retorna um objeto ou outra função, permitindo a criação de múltiplas instâncias com comportamentos semelhantes, mas com dados ou configurações diferentes. As factory functions são úteis para criar objetos personalizados sem a necessidade de usar classes ou construtores, e podem aproveitar closures para manter o estado privado.

function criarMultiplicador(multiplicador) {
     return function (numero) {
          return numero * multiplicador;         
     }
}

const dobrar = criarMultiplicador(2);
const triplicar = criarMultiplicador(3);

console.log(dobrar(5)) // 10
console.log(triplicar(5)) // 15