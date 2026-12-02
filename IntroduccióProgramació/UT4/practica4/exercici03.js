const prompt = require('prompt-sync')();
let n;
let positiu = 0;
let negatiu = 0;
let zeros = 0;

for  (i = 1; i <=10 ; i++) {
    n = Number(prompt("Introdueix un número: "));
    if (n === 0) {
        zeros++;
    } else if (n >= 0) {
        positiu++;
    } else {
        negatiu++;
    }
}

console.log(`Positius: ${positiu}`);
console.log(`negatius: ${negatiu}`);
console.log(`zero: ${zeros}`);

