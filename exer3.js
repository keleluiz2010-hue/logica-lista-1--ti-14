let quantidadeProdutos // entrada - input
let precoUnidade // entrada - input
let valorTotal // saida - input

quantidadeProdutos = prompt("Informe a quantidade de produtos")

precoUnidade = prompt("Informe o preço de cada unidade")

quantidadeProdutos = parseFloat(quantidadeProdutos)

precoUnidade = parseFloat(precoUnidade)

valorTotal = quantidadeProdutos * precoUnidade

alert("Valor total da compra: R$ " + valorTotal)