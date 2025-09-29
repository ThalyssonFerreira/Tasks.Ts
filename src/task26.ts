//Crie uma classe ContaBancaria com: saldo privado, método depositar(valor), método sacar(valor)e método verSaldo()
class ContaBancaria{
    private saldo: number;
    constructor(saldoInicial: number = 0){
        this.saldo = saldoInicial;
    }
    depositar(valor: number): void{
        this.saldo += valor;
    }
    sacar(valor:number):void{
        if(valor >= 0){
            this.saldo -= valor;
        } else{
            console.log("Valor inválido")
        }
    }
    verSaldo():void{
        console.log(`O saldo da conta é: ${this.saldo}`)
    }

}
const conta1 = new ContaBancaria(100);
conta1.depositar(50);
conta1.sacar(30);
conta1.verSaldo();