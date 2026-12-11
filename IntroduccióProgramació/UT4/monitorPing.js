const prompt = require('prompt-sync')();
let m = 0;
let i = 1;
let ping;
let perdut = 0;
let perdutTotal = 0;
let rebut = 0;
let percentatge;
let minim = 1000;
let maxim = 0;
let resultat = 1;
let qualitat;
let mitja;
let barra;

console.log("=== MONITOR DE CONNEXIÓ · NETLLEVANT ===");
do {
    mesures = Number(prompt("Quantes mesures vols fer? "));
    if (mesures < 3 || mesures > 10) {
        console.log("Has d indicar un número entre 3 i 10.");
    } else {
        m = 1
    }
} while (m != 1)

while (i <= mesures) {
    //    for (let i = 1; i <= mesures; i++) {
        ping = Number(prompt(`Ping de la mesura ${i}(ms, 0 = perdut): `));
        if (ping < 0) {
            console.log("El ping no pot ser negatiu.");
        } else {
            if (ping === 0) {
                console.log(`Mesura ${i}: PERDUT`);
                perdut = perdut + 1;
                perdutTotal = perdutTotal + 1;
                resultat = resultat + 1;
                if (perdut === 3) {
                    break;
                }
            } else if (ping > 0) {
                            barra = "";
                for (let l = 0; l < ping / 10; l++) {
                    barra = barra + "#";
                }
                console.log(`Mesura ${i}: ${barra}   ${ping}ms`);
                perdut = 0;
                rebut = rebut + 1;
                if (ping < minim) { 
                    minim = ping; 
                }
                if (ping > maxim) {
                    maxim = ping;
                }
                resultat = resultat + ping;
            }
        i++;
        }
}

console.log("--- RESULTATS ---");
percentatge = (perdutTotal / (i -1))*100;
mitja = resultat / rebut;

if (rebut <= 0) {
    qualitat = "Sense connexió";
} else if (percentatge > 20) {
    qualitat = "INESTABLE";
} else if (mitja < 50) {
    qualitat = "BONA";
} else if (mitja <= 150) {
    qualitat = "ACCEPTABLE";
} else if (miutja > 150) {
    qualitat = "DOLENTA"
}

if (perdut === 3) {
    console.log("Prova aturada: 3 paquets perduts seguits.");
}
    console.log(`Paquets enviats: ${i - 1}`);
    console.log(`Paquets rebuts: ${rebut} `);
    console.log(`Paquets perduts: ${perdutTotal} (${percentatge}%)`);
    console.log(`Ping mínim: ${minim} ms`);
    console.log(`Ping màxim: ${maxim} ms`);
    console.log(`Ping mitjà: ${mitja} ms`);
    console.log(`Qualitat: ${qualitat}`);