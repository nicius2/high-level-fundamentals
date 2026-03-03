// ClOSURES -> Clousures é um recurso do JavaScript onde uma função tem acesso às variáveis do seu escopo léxico, mesmo após a função externa ter sido executada. Isso permite que a função interna "lembre-se" do ambiente em que foi criada, possibilitando a criação de funções com estado privado e a implementação de padrões como o módulo.
// função + ambiente onde foi criada -> função + escopo léxico

function criarContador() {
     let contagem = 0; // variável privada, acessível apenas dentro da função criarContador

     return function() {
          contagem++;
          return contagem;
     }
}

const contador1 = criarContador(); // a função interna tem acesso à variável 'contagem' mesmo após a execução de 'criarContador'
console.log(contador1()); // 1
console.log(contador1()); // 2
console.log(contador1()); // 3

const contador2 = criarContador(); // cada chamada de criarContador cria um novo escopo, permitindo que contador2 tenha sua própria contagem independente de contador1
console.log(contador2()); // 1

// completamente independente de contador1, pois cada chamada de criarContador cria um novo escopo e uma nova variável 'contagem' para cada contador.

function criarConta(saldoInicial) {
     let saldo = saldoInicial; // variável privada, acessível apenas dentro da função criarConta

     return {
          depositar(valor) {
               saldo += valor;
               return saldo;
          },

          sacar(valor) {
               saldo -= valor;
               return saldo;
          },

          verSaldo() {
               return saldo;
          }
     }
}


const conta = criarConta(1000)
conta.depositar(100) // 1100
conta.sacar(30) // 1070
conta.verSaldo() // 1070 
console.log(conta.saldo) // undefined, pois a variável 'saldo' é privada e não pode ser acessada diretamente fora da função criarConta, demonstrando o encapsulamento proporcionado pelas closures.

// O exemplo acima mostra como a função criarConta utiliza closures para criar um objeto com métodos que têm acesso à variável 'saldo', permitindo que o estado da conta seja mantido privado e manipulado apenas através dos métodos fornecidos.

