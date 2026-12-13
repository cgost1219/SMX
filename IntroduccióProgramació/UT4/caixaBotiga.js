const prompt = require('prompt-sync')();

const EMPRESA = "NetLlevant";
let articles = 0;
let total = 0;
let eleccio;
let nomProducte;
let preu;
let q = 0;
let descompte= 0;
let importdesc = 0;
let lliurat = 0;
let codi;
let quantitat;
let p = 0;

do {
  console.log(`=== Caixa • ${EMPRESA} ===`);
  console.log(`1. Afegir producte`);
  console.log(`2. Veure el tiquet`);
  console.log(`3. Buidar el tiquet`);
  console.log(`0. Cobrar i sortir`);
  eleccio = Number(prompt("Escull una opció: "));

switch (eleccio) {
    case 0:
        if (articles <= 0) {
          console.log("No hi ha cap producte al tiquet.");
          console.log("Fins aviat!");
        } else {
          if (total >= 100) {
            importdesc = total - 10;
            descompte = 10;
          } else if (total >= 50) {
            importdesc = total - 5;
            descompte = 5;
          } else {
            importdesc = total;
            descompte = 0;
          }
          console.log("--- COBRAMENT ---");
          console.log(`Articles: ${articles}`);
          console.log(`Import: ${total}`);
          console.log(`Descompte: ${descompte}`);
          console.log(`TOTAL A PAGAR: ${importdesc}`);
          do {
            lliurat = Number(prompt("Import lliurat pel client: "));
            if (lliurat < importdesc) {
              console.log("Import insuficient");
              console.log(`Falten: ${importdesc - lliurat} €`);
            } else {
              console.log(`Canvi: ${lliurat - importdesc} €`);
            }
          } while (lliurat < importdesc)
          console.log(`Gràcies per la teva compra!`);
        }
        break;
    case 1:
        console.log("--- CATÀLEG ---");
        for (let i = 1; i <= 5; i++) {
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
        q = 0;

        while (q === 0) {
            codi = Number(prompt("Codi del producte"));
            if (codi < 1 || codi > 5) {
                console.log("Codi no vàlid");
            } else {
                q = 1;
            }
        }
        switch (codi) {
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
        p = 0;
        while (p === 0) {
            quantitat = Number(prompt("Quantitat: "));
            if (quantitat < 1) {
                p = 0;
                console.log("La quantitat ha de ser 1 o més");
            } else {
                p = 1;
            }
        }
        articles = articles + quantitat;
        total = total + (quantitat * preu);
        console.log(`Afegit: ${quantitat} x ${nomProducte} = ${quantitat * preu}€`);
        break;
    case 2:
        console.log(`Tiquet: ${articles} articles • ${total} €`);
        break;
    case 3:
        articles = 0;
        total = 0;
        break;
    default:
        console.log("Opció no valida");
} 
} while (eleccio != 0);
  
