let peso // entrada - input
let altura // entrada - input
let imc // saida - input

peso = prompt("Informe o peso em kg")

altura = prompt("Informe a altura em metros")

peso = parseFloat(peso)

altura = parseFloat(altura)

imc = peso / (altura * altura)

alert(" O IMC: " + imc )