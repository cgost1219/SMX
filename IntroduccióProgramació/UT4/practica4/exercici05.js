const prompt = require('prompt-sync')();

while (n < 1) {
    let n = Number(prompt("Introdueix un número: "));
    let suma = suma + i;
    let total = total + n;
    let mitjana = total / suma;
}
console.log(`Nombre de notes: ${suma}`);
console.log(`Suma total: ${total}`);
console.log(`Mitjana: ${mitjana}`);