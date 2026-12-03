const prompt = require('prompt-sync')();
let n = 0;
let suma = 0;
let total = 0;
let mitjana = 0;
let i = 0;

while (n === 1) {
    n = Number(prompt("Introdueix un número: "));
    suma = suma + i;
    total = total + n;
    mitjana = total / suma;
    i++
}
console.log(`Nombre de notes: ${suma}`);
console.log(`Suma total: ${total}`);
console.log(`Mitjana: ${mitjana}`);