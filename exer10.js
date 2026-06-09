let litrosConsumidos // entrada - input
let precoLitro // entrada - input
let gastoTotal // saida - input

litrosConsumidos = prompt("Informe os litros consumidos")

precoLitro = prompt("Informe o preço do litro")

litrosConsumidos = parseFloat(litrosConsumidos)

precoLitro = parseFloat(precoLitro)

gastoTotal = litrosConsumidos * precoLitro

alert("Gasto total com combustível: R$ " + gastoTotal)