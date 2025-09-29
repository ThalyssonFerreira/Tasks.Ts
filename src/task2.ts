// 2 numeros e qual é o maior ou são iguais

import * as readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite un nuemro: ",(n1)=>{
    rl.question("Digite outro numero:", (n2)=>{
        const num1 = Number(n1)
        const num2 = Number(n2)

        if(num1 === num2){
            console.log("Os numeros sao iguais")
        }else if(num1 > num2){
            console.log("o num1 é maior que o num2")
        }else{
            console.log("o num2 é maior que o num1")
        }
        rl.close()
    })
 
})