const prompt = require('prompt-sync')();

let n = Number(prompt("Introdueix un número: "));
for  (i = 1; i <=10 ; i++) {
        console.log( `${n} x ${i} = ${n*i}` );
}