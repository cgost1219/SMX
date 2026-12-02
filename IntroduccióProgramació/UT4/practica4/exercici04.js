const prompt = require('prompt-sync')();

let n = Number(prompt("Introdueix un número: "));
let i = 1;
let suma = 0;

while (i <= n) {
    suma = suma + i;
    i++;
}

console.log(`La suma dels números de l'1 al ${n} és: ${suma}`);