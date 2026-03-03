// Promises -> uma promisse é um objeto que representa um resultado futuro

// PENDING
// FULFILLED
// REJECTED

const promise = new Promise((resolve, reject) => {
  if (sucesso) {
    resolve("Dados carregados");
  } else {
    reject(new Error("Falha"));
  }
});

promise
.then(resultado => processaDados(resultado)) // processaDados é uma função que retorna um novo valor
.then(processado => console.log(processado))
.catch(erro => console.log(erro)) // trata qualquer erro
.finally(() => limpar()) // roda independentemente de ter sucesso ou falha

// ASYNC / AWAIT
async function carregaDados(id) {
     const usuario = await getUsuario(id)
     const pedidos = await getPedidos(usuario.id)
     const entrega = await getEntrega(pedido[0].entregaId);
     return entrega;
}

// parece SINCRONO mas é ASSINCRONO

const [a, b, c] = await Promise.all([
     fetchA(), fetchB(), fetchC() 
]);