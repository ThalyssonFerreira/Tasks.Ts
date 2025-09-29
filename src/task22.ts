//Transforme um array de usuários em um objeto, onde a chave é o nome e o valor é a idade.
const users = [
    {nome: "Thalysson", idade: 25},
    {nome: "t", idade: 19},
]
const mapUsers = users.reduce((acc, user) =>{
    acc[user.nome] = user.idade;
    return acc;
}, {} as Record <string, number>)
console.log(mapUsers)
