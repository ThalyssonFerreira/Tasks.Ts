//Verificar se um numero é primo
//1 import readline
import * as readline from 'readline';
//2 criar interface
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
//3 funcçao verificarPrimo
function verificarPrimo(n:number):boolean{
    if(n <=1 ) return false; 
    if(n === 2) return true; // 2 é o unico numero primo par
    if(n % 2 === 0) return false;
//4 testar a raiz quadrada do numero
    for(let i = 3; i <= Math.sqrt(n); i += 2){
        if(n % i === 0) return false;
    }
    return true;
}

//5 questão
rl.question("Digite um numero: ",(numero)=>{
    const num = Number(numero)
//6 testar numero valido
    if(isNaN(num) || num <= 0){
        console.log("Digite um numero valido ")
    }else{
        if(verificarPrimo(num)){
            console.log(`${num} é primo`)
//7 else se é primo ou não 
        }else{
            console.log(`${num} não é primo`)
        }
    }
    
//8 rl.close()
    rl.close()
})

