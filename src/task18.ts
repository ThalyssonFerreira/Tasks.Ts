//Crie uma função que receba um array de qualquer tipo e retorne o primeiro elemento.
//function primeiroElemento
function Pelem<T>(lista: T[]): T{
    return lista[0]
}
//console.log
console.log(Pelem([1, 2, 3]))
console.log(Pelem(["a", "b", "c"]))
console.log(Pelem([true, false, true]))
console.log(Pelem(["Thalysson", "Maria", "João"]))
