/* 
    ==
    === estrictamente igual
    != No igual
    !== estrictamente no igual
    >
    <
    >=
    <=


    && and
    || or = va a revisar que una sea true, con que al menos una sea true se ejecuta el codigo
*/

/* let pepito 

function saludar(nombre, edad, cosa) {
    pepito = 5
    console.log('Hola')
    let juanito 
}

saludar('Pedro', 30, true)
saludar('Carmen')
saludar('Aitor') */


let nombre = prompt('Tu nombre')
let edad = prompt('edad')

function nombrada(n, e) {
    console.log(`Tu nombre es ${n}, y tienes ${e} años.`)
    if (nombre >= 'pedro') {
        console.log('Eres el profesor')
    } else {
        console.log('Eres alumno')
    }
}

nombrada(nombre, edad)

/*  Funcion arrow */

let saludar = nombre => console.log('Hola, ' + nombre)

saludar('Pedro')