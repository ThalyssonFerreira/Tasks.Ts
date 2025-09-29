

type Pessoa = {
      nome: string,
      idade: number,
      cidade?: string
}
     
const pessoa1: Pessoa={
    nome: "Thalysson",
    idade: 25,
    cidade: "São Raimundo das Mangabeiras"
}
pessoa1.idade=20;
 (pessoa1 as any).profissão="Desenvolvedor";

delete pessoa1.cidade;

if("profissão" in pessoa1){
    console.log("Profissão existe", (pessoa1 as any).profissão);
}else{
    console.log("Profissão não existe");
}
const clone = {...pessoa1, nome: "Teste"};


console.log(pessoa1.nome)
console.log(pessoa1.idade)
console.log(pessoa1.cidade)
console.log(pessoa1)
console.log("Após remover cidade", pessoa1)
console.log("Original:", pessoa1);
console.log("Clone modificado:", clone);

