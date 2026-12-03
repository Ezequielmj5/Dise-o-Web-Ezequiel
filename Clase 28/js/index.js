/*
    ==
    ===
    !=
    !==
    >
    <
    >=
    <=
*/

let mark = 5
console.log('Pasado')

if (mark >= 5) {
    console.log('pass')
} else {
    console.log('failed')
}


let niñoBueno = true

if (niñoBueno) {
    console.log('SantaClaus is here')
} else {
        console.log('niño malo')
    }


/* Operadores logicos */

/*
AND: Sirve para identificar si dos o mas valores devuelven true, devolvera true solamente si todos los valoren dan true, si no todos dan false
Ej= a&&b= False

OR: Esta hecho para detectar si al menos uno de los valores son true, devuelve true si al menos uno de los valores es true aunque los demas sean false
ej= a||b true

NOT: !
*/

const MAYORIA_EDAD = 18

let edad = 18
let carnet = false

if (edad >= 18 && carnet) {
    console.log('Puede conducir')
} else {
    console.log ('No puede conducir')
}

/* comparacion que segun una edad, se es muy joven, se es adulto, o muy viejo */


let Age = prompt()


if (Age <= 17) {
    console.log('young')
} else if (Age >= 18) {
    console.log('Adult')
} else {
    console.log('old')
}