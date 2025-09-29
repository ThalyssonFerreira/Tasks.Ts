//Crie uma função que receba um valor e retorne uma string dizendo se ele é string ou number.
//function tipoValor
function tipoValor(valor: string | number): string{
    // condicional
    if (typeof valor === "string"){
        return `Voce digitou uma string: ${valor}`
    }else{
        return `Voce digitou um number: ${valor}`
    }
}

//console.log()
console.log(tipoValor("Thalysson"))
console.log(tipoValor(25))