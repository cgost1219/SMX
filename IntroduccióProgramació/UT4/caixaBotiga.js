const prompt = require('prompt-sync')();

const EMPRESA = "NetLlevant";
let articles = 0;
let import = 0;
let eleccio;
let nomProducte;
let preu;
let q = 0;

do {
  console.log(`=== Caixa • ${EMPRESA} ===`);
  console.log(`1. Afegir producte`);
  console.log(`2. Veure el tiquet`);
  console.log(`3. Buidar el tiquet`);
  console.log(`0. Cobrar i sortir`);
  eleccio = Number(prompt("Escull una opció: "));
} while (eleccio != 0);

switch (eleccio) {
    case 0:
        .
    case 1:
        console.log("--- CATÀLEG ---");
        for (let i = 1; i < 5; i++) {
            switch (i) {
                case 1:
                    nomProducte = "Ratolí";
                    preu = 15;
                    break;
                case 2:
                    nomProducte = "Teclat";
                    preu = 25;
                    break;
                case 3:
                    nomProducte = "Auriculars";
                    preu = 40;
                    break;
                case 4:
                    nomProducte = "Cable HDMI";
                    preu = 8;
                    break;
                case 5:
                    nomProducte = "Memòria USB";
                    preu = 12;
                    break;
            }
            console.log(`${i}. ${nomProducte} • ${preu}€`);
        }
        while (q === 0) {
            let codi = Number(prompt("Codi del producte"));
            if (codi < 1 || codi > 5) {
                q = 0;
                console.log("Codi no vàlid");
            } else {
                q = 1;
            }
        }
        while (q === 0) {
            let quantitat = Number(prompt("Quantitat: "));
            if (codi < 1) {
                q = 0;
                console.log("La qualitat ha de ser 1 o més");
            } else {
                q = 1;
            }
        }
        articles = articles + quantitat;
        import = import + preu;
        console.log(`Afegit: ${quantitat} x ${nomProducte} = ${quantitat * preu}€`);
        break;
    case 2:
        console.log(`Tiquet: ${articles} articles • ${import} €`);
        break;
    case 3:
        articles = 0;
        import = 0;
        break;
    default:
        console.log("Opció no valida");
} 
