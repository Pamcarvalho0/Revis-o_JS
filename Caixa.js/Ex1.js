// Exercício Caixa Eletrônico
console.log("----------- Exercício 1 -----------");
let valor = Number(prompt("Digite um valor inteiro: "));
let notas200 = (valor/200);
valor = (valor % 200);

let notas100 = (valor/100);
valor = (valor % 100);

let notas50 = (valor/50);
valor = (valor % 50);

let notas20 = (valor/20);
valor = (valor % 20);

let notas10 = (valor/10);
valor = (valor % 10);

let notas5 = (valor/5);
valor = (valor % 5);

let notas2 = (valor/2);
valor = (valor % 2);

let notas1 = (valor/1);
valor = (valor % 1);

console.log("Notas de 200 " + notas200+ " | ");
console.log("Notas de 100 " + notas100+ " | " );
console.log("Notas de 50 " + notas50+ " | " );
console.log("Notas de 20 " + notas20+ " | " );
console.log("Notas de 10 " + notas10+ " | " );
console.log("Notas de 5 " + notas5+ " | " );
console.log("Notas de 2 " + notas2 + " | " );
console.log("Notas de 1 " + notas1 + " | ");
