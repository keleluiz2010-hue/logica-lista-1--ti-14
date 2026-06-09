let precoProduto // entrada - input
let percentualDesconto // entrada - input
let desconto // saida - input

precoProduto = prompt("Informe o preço do produto")

percentualDesconto = prompt("Informe o percentual de desconto")

precoProduto = parseFloat(precoProduto)

percentualDesconto = parseFloat(percentualDesconto)

desconto = (precoProduto * percentualDesconto) / 100

alert("Valor do desconto: R$ " + desconto)