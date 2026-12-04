const prompt = require('prompt-sync')();
let n = 0;
let suma = 0;
let total = 0;
let mitjana = 0;
let i = 0;

while (true) {
    n = Number(prompt("Introdueix un número: "));
    
    if (n === -1){
        break;
    }
    suma = suma + i;
    total = total + n;
    mitjana = total / suma;
    i++
}
if (n >= 0) {
    console.log(`Nombre de notes: ${suma}`);
    console.log(`Suma total: ${total}`);
    console.log(`Mitjana: ${mitjana}`);
}
