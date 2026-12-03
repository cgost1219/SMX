const prompt = require('prompt-sync')();
let i;

do {
  let edat = Number(prompt("Introdueix un número: "));
  if (edat >= 16 || edat <=100) {
    console.log("Edat registrada correctament");
  else {
    console.log("Edat no valida, torna a intentar-ho");
    i = 1
  }
} while (i === 1);
