const prompt = require('prompt-sync')();
const CONTRA = "LLEVANT";
const INT = 5;

for (let i = 0; i < INT; i++) {
  let resta = INT - i;
  while (true) {
    console.log(`Queden ${i} intents`);
    int = Number(prompt("Escriu la contrasenya: "));
    if (int === CONTRA) {
      break; 
    } else if (i > 5) {
      console.log(`Acces bloquejat`);
    }
    console.log("Contrasenya incorrecte");
  }
  console.log("Accés autoritzat!");
}
