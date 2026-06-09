let quantidadeIngressos // entrada - input
let valorIngresso // entrada - input
let arrecadacao // saida - input

quantidadeIngressos = prompt("Informe a quantidade de ingressos vendidos")

valorIngresso = prompt("Informe o valor do ingresso")

quantidadeIngressos = parseFloat(quantidadeIngressos)

valorIngresso = parseFloat(valorIngresso)

arrecadacao = quantidadeIngressos * valorIngresso

alert("Valor arrecadado: R$ " + arrecadacao)