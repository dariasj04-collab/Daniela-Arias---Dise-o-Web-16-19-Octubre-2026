/*
window es el objeto global que abarca javaScript, no es obligatorio escriir siempre window como en document, se sobre entiende que todo pasa por el window 
Propiedades

window.location propiedad que permite acceder a la URL actual o modificarla 
window.location.href es el equivalente de hacer clic en un enlace por medio del codigo
window.location.reload() es un metodo por eso en parentesis, hace que la pagina se reinicie 
window.location.hostname me devuelve el dominio principal de la pagina
window.location.search devuelve los parametros de la url y podemos sacar informacion de filtrado para formularios de busqueda es importante 
window.open
window.close el open y close funciona como cuando nos registramos para entrar a un sitio, y luego registrados estas ventanas JS las abre y las cierra

timers

settimeout se establece un tiempo de espera  y permite ejecutar el codugi una vez setermine, los tiempos van en milisegundos por ejemplo 1000 es igual a 1s

SetInterval repite la funcion cada x tiempo que le de, es como un bucle 

console.log('Esto no es con set time out')
setTimeout(() => {
    console.log('Esto es con set time out')

}, 2000)*/


let contador = 0

setInterval(() => {
    console.clear()
    contador ++
    console.log(contador)
}, 1000)

animation()

const ANIM = setInterval(animation, 4500)