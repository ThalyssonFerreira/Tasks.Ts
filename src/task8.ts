//Manipulação de Array de Objetos (Lista de Alunos
//tipo Aluno
type Aluno ={
    nome:string,
    nota:number
}
//2 Array de obejtos
const Alunos:Aluno[]=[
    {nome: "T", nota:8},
    {nome: "Th", nota:4},
    {nome: "Tha", nota:6},
    {nome: "Thal", nota:8},
]
//3 filtar alunos com nota maior ou igual a 7
const aprovados = Alunos.filter(aluno => aluno.nota >=7)
//4 imprimer os alunos aprovados
console.log("Alunos aprovados:")
aprovados.forEach(aluno => console.log(aluno.nome))
