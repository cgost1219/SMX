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
let totalEquips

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

switch (aules) {
    case 1:
        nomAula = ("Xarxes");
        break;
    case 2:
        nomAula = ("Sistemes");
        break;
    case 3:
        nomAula = ("Programació");
        break;
    case 4:
        nomAula = ("Taller");
        break;
                    
}
console.log(`--- AULA ${aules} · ${nomAula} ---`);
console.log(`Impressora --> 192.168.${octet}.${primAdd}`);
primAdd = aules * 50;
for(let i = 1; i <= equips; i++) {
    console.log(`A1-PC${i} --> 192.168.${octet}.${primAdd + i}`);
}


console.log("distribució:");
for(let i = 1; i <= equips; i++) {
    console.log(`A1-PC${i} --> 192.168.${octet}.${primAdd + i}`);
}


console.log("--- RESUM ---");
console.log(`Equips: ${totalEquips}`);
console.log(`Adreces ocupades: ${}`);
console.log(`Adreces lliures: ${}`);