// Garbage Collection -> é um processo que é executado automaticamente pelo JavaScript para liberar memória que não está mais sendo usada.

// Ciclo de vida da memoria
// Aloca -> Usa -> Libera

// Garbage Collection - tem a finalidade de encontrar qual memoria ainda é necessaria

// REACHABILITY -> é um algoritmo que determina se um objeto está sendo usado ou não.
// Se um objeto não está sendo usado, ele é considerado como não necessário e pode ser liberado.

// Map - objeto não pode ser coletado
const cacheMap = new Map();
cacheMap.set(objeto, valor);

// WeakMap - objeto Pode ser coletado
const cacheWeakMap = new WeakMap();
cacheWeakMap.set(objeto, valor)
