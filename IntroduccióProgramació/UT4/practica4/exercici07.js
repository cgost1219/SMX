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
} while (opc != 0)