//Crie uma classe Pessoa com atributos nome e idade, e um método apresentar() que imprime uma frase no console.
class Person {
    nome: string;
    idade: number;
    constructor(nome: string, idade: number){
        this.nome = nome;
        this.idade = idade;
    }
    apresentar():void{
        console.log(`Meu nome é ${this.nome} e tenho ${this.idade} anos.`)
    }
}
class Alunoo extends Person{
    curso: string;
    constructor(nome: string, idade: number, curso: string){
        super(nome, idade)
        this.curso = curso;

    }
    apresentar():void{
        console.log(`Meu nome é ${this.nome} e tenho ${this.idade} anos. Estou matriculado no curso de ${this.curso}`)
    }
}
const pesso1 = new Person("Thalysson", 25);
pesso1.apresentar();
const aluno1 = new Alunoo("Thalysson", 19, "Análise e Desenvolvimento de Sistemas");
aluno1.apresentar();
