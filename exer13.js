let largura // entrada - input
let comprimento // entrada - input
let perimetro // saida - input

largura = prompt("Informe a largura do terreno")

comprimento = prompt("Informe o comprimento do terreno")

largura = parseFloat(largura)

comprimento = parseFloat(comprimento)

perimetro = 2 * (largura + comprimento)

alert("Perímetro do terreno: " + perimetro)