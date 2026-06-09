let base // entrada - input
let altura // entrada - input
let areaTerreno // saida - input

base = prompt("Informe a base do terreno")

altura = prompt("Informe a altura do terreno")

base = parseFloat(base)

altura = parseFloat(altura)

areaTerreno = base * altura

alert("Área do terreno: " + areaTerreno + " m²")