//Se existe algum número par no array.
//Se todos os números são positivos.
const valores = [1, 2, 3, -4, 5, 6];
const Epar = valores.some(v => v % 2 === 0)
const Epositivo = valores.every(e => e > 0)
console.log("Existe algum número par?", Epar)
console.log("Todos os números são positivos?", Epositivo)
