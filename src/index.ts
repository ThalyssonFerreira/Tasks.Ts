import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Digite um numero: ",(input)=>{
    const numero :number = Number(input);
    if(isNaN(numero)){
        console.log("Digite um numero valido!");

    }else if(numero % 2 === 0){
    console.log(`O numero ${numero} e par`)
    }else{
        console.log(`O numero ${numero} e impar`)
    }
    rl.close();
})