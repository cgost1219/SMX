const prompt = require('prompt-sync')();

const EMPRESA = "NETLLEVANT";
let opc;

do {
    console.log(`=== ${EMPRESA} ===`);
    console.log("1. Consultar ordinadors");
    console.log("2. Consultar perifèrics");
    console.log("3. Consultar serveis tècnics");
    console.log("0. Sortir");
    opc = Number(prompt("Tria que vols fer: "));

    switch(opc) {
    case 0:
        console.log(`Gràcies per visitar ${EMPRESA}`);
        break;
    case 1:
        console.log("Has seleccionat consultar ordinadors");
        break;
    case 2:
        console.log("Has seleccionat consultar perifèrics");
        break;
    case 3:
        console.log("Has seleccionat consultar serveis tècnics");
        break;
    default:
        console.log("Dia no vàlid");
    } 
} while (opc != 0)
