// Bucles: While i for
// Quan passa algo --> s'executa el codi, quan ja no es compleix surt.

//WHILE
while (condition) {
    codi
}
    //EXEMPLE:
    let i = 0;
    while (i < 3) {
      console.log( i );
        i++;
    }

//DO
    //diferència --> primer s'executa i després ho comprova.
do {
    codi
} while (condició);

//FOR
for  (Començament; fer durant...; passa) {
    codi;
}
    //EXEMPLE:
    for  (let i = 0; i < 3; i++) {
        console.log( i );
    }
    //la variable només és per al bucle. Per tant no es veurà fora del bucle.
    for (;;) {
        Infinit...
    } 