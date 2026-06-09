let quantidadeProduzida // entrada - input
let custoUnidade // entrada - input
let custoTotal // saida - input

quantidadeProduzida = prompt("Informe a quantidade produzida")

custoUnidade = prompt("Informe o custo de fabricação por unidade")

quantidadeProduzida = parseFloat(quantidadeProduzida)

custoUnidade = parseFloat(custoUnidade)

custoTotal = quantidadeProduzida * custoUnidade

alert("Custo total de produção: R$ " + custoTotal)