const prompt = require('prompt-sync')();

let n = Number(prompt("Introdueix un número: "));

while (n >= 0) {
    console.log(`${n}`);
    n--;
}
console.log("La classe comença ara!");