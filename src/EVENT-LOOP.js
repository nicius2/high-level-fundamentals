// Event loop -> é um mecanismo que permite que o JavaScript execute código assíncrono, mesmo que o código principal esteja em execução. Ele funciona como uma fila de tarefas, onde as funções assíncronas são adicionadas à fila quando são chamadas, e são executadas uma a uma, na ordem em que foram adicionadas. Isso permite que o JavaScript continue a execução de código principal, mesmo que haja tarefas assíncronas pendentes.

// Call Stack -> é uma pilha de execução que armazena as funções que estão sendo executadas. Quando uma função é chamada, ela é adicionada ao topo da pilha, e quando a função termina de ser executada, ela é removida do topo da pilha. O JavaScript executa as funções na ordem em que elas são adicionadas à pilha, e essa ordem é chamada de ordem de execução.

console.log("inicio")

setTimeout(() => console.log("setTimeout"), 0)

Promise.resolve().then(() => console.log("Promise"))

console.log("fim")

// INICIO
// FIM 
// Promise
// setTimeout

// Call Stack
// Web API
// Fila


// MICROTASKS -> Promises, Queues de Microtarefas
// MACROTASKS -> setTimeout, setInterval, I/O, UI Rendering
