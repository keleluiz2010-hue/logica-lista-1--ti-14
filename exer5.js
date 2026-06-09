let areaParede // entrada - input
let litrosTinta // saida - input

areaParede = prompt("Informe a área da parede em m²")

areaParede = parseFloat(areaParede)

litrosTinta = areaParede / 5

alert("Quantidade de tinta necessária: " + litrosTinta + " litros")