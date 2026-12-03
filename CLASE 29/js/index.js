/*

------- Functions -------

Bloque de código que podemos declarar (como con las variables) y ejecutar en cualquier momento..


retun permite dejar de ejecutar la función

al declarar variables fuera de una función cumplen como un scope global, si se declara dentro de la función, esta variable sólo se puede utilizar ahí

tipos de scope

-------> global
-------> local
-------> de bolque

Tipos de funciones

Funciones nombradas ---> se les coloca un identificador
Funciones anónimas ----> no tienen un nombre ya que se declararan en una variable, si quiero ejecutarla utilizo la variable
Funciones arrow ----> Es una manera mas limpia de declarar una variable () =>




*/

/* Aquí es como se declara la función antes de ejecutarla */
function saludar(nombre /*Parámetro de la función */) {
    console.log('hola, ' + nombre)
}

saludar('Pedro')



let nombre = prompt('Tu nombre')
let edad = prompt('Tu edad')


function nombrada(n, e) {
    let mensaje
    if (n == 'Pedro') {
        mensaje = 'Eres el profesor'
    } else if (nombre == 'Daniela') {
        mensaje = 'Eres estudiante'
    } else {
        mensaje = 'Quien eres?'
    }
    console.log(`Nombre registrado es ${n}, y tienes ${e} años. ${mensaje}`) 
}

nombrada(nombre, edad)

/* Arrow Functions */

let saludar = nombre => console.log('hola, ' + nombre) /* no se utilizan llaves  porque es una linea de código */
saludar('Pedro')


/* Docment = DOM */