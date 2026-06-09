let distancia // entrada - input
let tempo // entrada - input
let velocidadeMedia // saida - input

distancia = prompt("Informe a distância percorrida")

tempo = prompt("Informe o tempo gasto")

distancia = parseFloat(distancia)

tempo = parseFloat(tempo)

velocidadeMedia = distancia / tempo

alert("Velocidade média: " + velocidadeMedia)