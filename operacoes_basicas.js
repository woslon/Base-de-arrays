// ------------------------
// 1 Busca Linear
// ------------------------
const buscar = (arr, alvo) => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === alvo) return i
  }
  return -1
}

// ------------------------
// 2 Busca Binária (array precisa estar ordenado)
// ------------------------
const buscarBinaria = (arr, alvo) => {
  let inicio = 0
  let fim = arr.length - 1
  let meio

  while (inicio <= fim) {
    meio = (inicio + fim) / 2

    if (arr[meio] === alvo) return meio
    if (arr[meio] < alvo) inicio = meio + 1
    else fim = meio - 1
  }

  return -1
}

// ------------------------
// 3 Ordenação (Selection Sort)
// ------------------------
const ordenar = (arr) => {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[i]) {
        let aux = arr[i]
        arr[i] = arr[j]
        arr[j] = aux
      }
    }
  }
  return arr
}

// ------------------------
// 4 Adição
// ------------------------
const adicionar = (arr, valor) => {
  arr[arr.length] = valor
  return arr
}

// ------------------------
// 5 Remoção
// ------------------------
const remover = (arr, indice) => {
  for (let i = indice; i < arr.length - 1; i++) {
    arr[i] = arr[i + 1]
  }
  arr.length = arr.length - 1
  return arr
}

// ------------------------
//  Testes simples
// ------------------------
let numeros = [5, 2, 9, 1, 6]

console.log('Array original:', numeros)

console.log('Busca Linear (9):', buscar(numeros, 9))
console.log('Ordenar:', ordenar([...numeros]))
console.log('Busca Binária (em array ordenado):', buscarBinaria([1, 2, 5, 6, 9], 6))

numeros = adicionar(numeros, 10)
console.log('Após adicionar 10:', numeros)

numeros = remover(numeros, 2)
console.log('Após remover índice 2:', numeros)
