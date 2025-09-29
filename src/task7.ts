//Verificar se uma palavra é palíndromo
//1 import readline
import * as readline from "readline";
//2 criar interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
//3 função normalizartexto
function normalizartexto(texto:string):string {
    return texto
    .toLowerCase()// tudo minúsculo
    .normalize("NFD") // remover espaços
    .replace(/[\u0300-\u036f]/g, "")// seprar acentos
    .replace(/[^a-z0-9]/g, ""); // remove espaços
}
//4 função verificarPalindromo
function verificarPalindromo(texto:string):boolean{
    const normalizado = normalizartexto(texto);
    const invertido = normalizado.split('').reverse().join('');
    return normalizado === invertido;
}
//5 questão
rl.question("Digite uma palavra: ",(entrada)=>{
    if(verificarPalindromo(entrada)){
        console.log(`A palavra ${entrada} é um palíndromo`)
    }else{
        console.log(`A palavra ${entrada} não é um palíndromo`)
    }
    rl.close();
})


