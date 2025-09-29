

// Média de dos números pares dobrados
const mediaArray = [1, 2, 3, 4];
// filtar pares
const filPares = mediaArray.filter((np)=> np % 2 === 0);

//Dobrar valores
const dobrarValores = filPares.map((np)=> np * 2);

//Media
const somaP = dobrarValores.reduce((acumulador, a)=> acumulador + a,0);
const media  = somaP / dobrarValores.length;

console.log("Os numeros são: ", mediaArray);
console.log("Os numeros pares são: ", filPares);
console.log("Os numeros pares dobrados são: ", dobrarValores);
console.log("A média dos numeros pares dobrados é: ", media);