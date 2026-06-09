let horasTrabalhadas // entrada - input
let valorHora // entrada - input
let salarioSemanal // saida - input

horasTrabalhadas = prompt("Informe a quantidade de horas trabalhadas")

valorHora = prompt("Informe o valor pago por hora")

horasTrabalhadas = parseFloat(horasTrabalhadas)

valorHora = parseFloat(valorHora)

salarioSemanal = horasTrabalhadas * valorHora

alert("Salário semanal: R$ " + salarioSemanal)