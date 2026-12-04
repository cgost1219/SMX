const prompt = require('prompt-sync')();
const CONTRA = "SMX2026";
let int;

while (true) {
  int = prompt("Escriu la contrasenya: ");
  if (int === CONTRA) {
    break; 
  }
  console.log("Contrasenya incorrecte");
}
console.log("Accés autoritzat!");
