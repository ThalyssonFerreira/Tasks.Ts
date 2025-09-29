// Sequencia de fibonacci
//1 import readline
import * as readline from 'readline';
//2 criar interface
const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
//3 função fibonacci
function fibonacci(n:number):number[]{
// caso invalido
    if(n <=0) return [];
//peça apenas o 1 numero
    if (n === 1) return [0];

// a 2 primeiras seuencias sao 0 e 1
    const sequencia = [0,1];
    for (let i =2; i< n; i++){
        const proximo = sequencia[i-1] + sequencia[i-2];
        sequencia.push(proximo);
    }
    return sequencia;
}

//4 questão
rl.question("Digite um numero: ",(numero)=>{
    const n = Number(numero);
    if(isNaN(n) || n <= 0 ){
        console.log("Digite um numero valido")
    }else{
        const resultado = fibonacci(n)
        console.log(`A sequencia de fibonacci para ${n} e: ${resultado}`)
        console.log(resultado.join(","))
    }
    rl.close();
})
