// Error de Memoria -> ocorre quando uma função cria uma closure que mantém referências a objetos ou variáveis que não são mais necessários, impedindo que o coletor de lixo do JavaScript libere a memória ocupada por esses objetos. Isso pode levar a um consumo excessivo de memória e, eventualmente, a um erro de memória se o programa continuar a criar closures sem liberar recursos adequadamente. Para evitar esse problema, é importante garantir que as closures não mantenham referências desnecessárias a objetos ou variáveis, e que os recursos sejam liberados quando não forem mais necessários.
function processar() {
     const dados = new Array(1000000).fill('dados'); // criando um grande array para simular um consumo significativo de memória

     return function() {
          console.log(dados.length); // a função interna mantém uma referência ao array 'dados', impedindo que ele seja liberado da memória, mesmo que a função processar tenha terminado sua execução.
     }
}

function processar2() {
     const arquivo = new Array(1000000).fill('arquivo'); // criando um grande array para simular um consumo significativo de memória
     const tamanho = arquivo.length; // armazenando o tamanho do array em uma variável local

     return function() {
          console.log(tamanho); // a função interna acessa apenas a variável 'tamanho', permitindo que o array 'arquivo' seja liberado da memória, evitando o erro de memória.
     }
}