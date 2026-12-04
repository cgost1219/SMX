const prompt = require('prompt-sync')();
const CONTRA = "LLEVANT";
let i = 5;
let int;

  while (i >= 0) {
    int = prompt("Escriu la contrasenya: ");
    console.log(`Queden ${i} intents`);
    if (int === CONTRA) {
      console.log("Accés autoritzat!");
      break; 
    } else if (i === 0) {
      console.log(`Acces bloquejat`);
    } else {
      console.log("Contrasenya incorrecte");
    }
    i--;
  }

