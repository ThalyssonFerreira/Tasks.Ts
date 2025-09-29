//Crie uma função que receba o nome de uma pessoa e, opcionalmente, a idade.
//Se a idade não for passada, assuma o valor 0
//fucntion nome, idade ou 0
function pessoa(nome: string, age: number = 0): string{
   return age > 0 
    ? `olá, me chamo ${nome} e tenho ${age} anos`
    : `olá, me chamo ${nome}`
}
//console.log
console.log(pessoa("Thalysson", 25))
console.log(pessoa("Thalysson"))
