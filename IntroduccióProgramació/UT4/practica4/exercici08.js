const prompt = require('prompt-sync')();
const CONTRA = "SMX2026"

while (true) {
  int = Number(prompt("Escriu la contrasenya: "));
  if (int === CONTRA) {
    break; 
  }
  console.log("Contrasenya incorrecte");
}
console.log("Accés autoritzat!");
