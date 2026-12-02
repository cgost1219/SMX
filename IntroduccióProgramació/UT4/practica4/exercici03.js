const prompt = require('prompt-sync')();
let positiu = 0;
let negatiu = 0;
let zeros = 0;

for  (let i = 1; i <=10 ; i++) {
    let n = Number(prompt("Introdueix un número: "));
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

