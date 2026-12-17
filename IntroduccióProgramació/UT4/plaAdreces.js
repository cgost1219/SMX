const prompt = require('prompt-sync')();

const maxAules = 4;
const minAules = 1;
const maxEquips = 30;
const minEquips = 1;

let octet;
let aules;
let equips;
let nomAula;
let primAdd;
let totalEquips = 0;

console.log("=== MONITOR DE CONNEXIÓ · NETLLEVANT ===");
do {
    octet = Number(prompt("Tercer octet de la xarxa (192.168.X.0): "));
} while (octet > 255 || octet < 0)
do {
    aules = Number(prompt("Nombre d'aules (1-4): "));
} while (aules > maxAules || aules < minAules)
do {
    equips = Number(prompt("Equips per aula (1-30): "));
} while (equips > maxEquips || equips < minEquips)
console.log(`Xarxa: 192.168.${octet}.0/24 · Router: 192.168.${octet}.1/24`);

for (let aula = 1; aula <= aules; aula++) {

    switch (aula) {
        case 1:
            nomAula = "Xarxes";
            break;
        case 2:
            nomAula = "Sistemes";
            break;
        case 3:
            nomAula = "Programació";
            break;
        case 4:
            nomAula = "Taller";
            break;
    }

    console.log(`--- AULA ${aula} · ${nomAula} ---`);

    primAdd = aula * 50;

    console.log(`Impressora --> 192.168.${octet}.${primAdd}`);

    for (let i = 1; i <= equips; i++) {
        let numEquip = i;

        console.log(`A${aula}-PC${numEquip} --> 192.168.${octet}.${primAdd + i}`);

        totalEquips++;
    }
    console.log("Distribució:");

    let fila = "";

    for (let i = 1; i <= equips; i++) {
        let numEquip = i;

        fila += `[${numEquip}]`;


        if (i % 5 === 0 || i === equips) {
            console.log(fila);
            fila = "";

        }
    }
}





console.log("--- RESUM ---");
console.log(`Equips: ${totalEquips}`);
console.log(`Adreces ocupades: ${totalEquips + aules + 1}`);
console.log(`Adreces lliures: ${254 - (totalEquips + aules + 1)}`);

