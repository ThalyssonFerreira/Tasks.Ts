// Fatorial
//1 import readline
import * as readline from 'readline';

//2 criar interface
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
//3 questão
rl.question("Digite um numero: ",(numero)=>{
//4 string => number
    const num = Number(numero)
    //5 criar função fatorial
    function fatorial(num:number):number{
        let fatorial = 1;
        for(let i = 1; i <= num; i++){
            fatorial *=i;
        }
        return fatorial;
    }
    //6 verificar se é um numero ou é maior que 0
    if(isNaN(num) || num <=0){
        console.log("Por favor, digite um numero valido maior que 0")
    }else{
        //7 console 
        console.log(`O fatorial de ${num} é ${fatorial(num)}`)
    }
     //8 rl.close()
    rl.close()
})






