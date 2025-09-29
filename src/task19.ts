//Modele uma pessoa usando type e depois usando interface.
//Depois crie funções que recebam esses tipos.
//type Pessoa
type PessoaType = {
    nome: string,
    idade: number,
}
//interface Pessoa
interface PessoasInterface {
    nome: string,
    idade: number,
}
// function MostrarPessoaType
function MostrarPessoaType(pessoa: PessoaType){
    return `Nome: ${pessoa.nome}, Idade: ${pessoa.idade}`
}
// function MostrarPessoaInterface
function MostrarPessoaInterface(p: PessoasInterface){
    return `Nome: ${p.nome}, Idade: ${p.idade}`
}
//console.log
console.log(MostrarPessoaType({nome: "Thalysson", idade: 25}))
console.log(MostrarPessoaInterface({nome: "Thalysson", idade: 19}))

