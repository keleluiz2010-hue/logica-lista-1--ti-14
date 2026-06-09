let diasAluguel // entrada - input
let valorDia // entrada - input
let totalPagar // saida - input

diasAluguel = prompt("Informe a quantidade de dias alugados")

valorDia = prompt("Informe o valor cobrado por dia")

diasAluguel = parseFloat(diasAluguel)

valorDia = parseFloat(valorDia)

totalPagar = diasAluguel * valorDia

alert("Valor total a pagar: R$ " + totalPagar)