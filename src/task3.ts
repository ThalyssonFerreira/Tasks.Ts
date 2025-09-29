//tabudad

//1 import readline
import * as readline from "readline";
//2 criar interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
//3 questão
rl.question("Digite um numro e receba sua tabuada: ",(numero)=>{
    //4 string => number
    const num = Number(numero)
    //5 condição
    if(isNaN(num)){
        console.log("Por favor, insira um numero valido")
    }else{
        //6  for com console.log(`${numero} x ${i} = ${numero * i}`);
        for (let i = 1; i <=10 ; i++){
            console.log(`${num} x ${i} = ${num * i}`);
        }
    }
    //7 rl.close()
    rl.close()
})



