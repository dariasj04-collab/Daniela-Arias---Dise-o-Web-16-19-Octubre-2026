// DOM = document object model (nos permoite utiliar el html como objeto)
//otra manera de llamar un objeto se puede usar querySelector (cuando no tengo acceso al html)
//let miObjeto = document.getElementById('')
//document.querySelector('')
//miObjeto.style = ''
//miObjeto.classList.add('')


//Atributo onClick que le doy un nombre de indentificador y funcion en el html para que haga la acción que le pedimos

// Eventos = la interaccion que tiene el usuario dentro de la pagina web, desencadena varios sucesos / funciones dentro del Javaacript. utilizar el atributo onClick no es la manera correcta, en este caso la forma correcta es crear un evento. "addEventListener()", me pide cual evento quiero que escuche, y cual funcion que va a ejecutar, los eventos son 
//click, change, input, keydown, keyup, mouseenter, mouseleave, submit, load, scroll

let miBoton = document.getElementById('mi-boton')

miBoton.addEventListener('click', (e) => {
    miBoton.style.backgroundColor='coral'
    console.log(e) //para almacenar la funcion en la consola
}) 



//siempre el evento en formato string, esto de arriba es lo mismo que crear una funcion

//
//miBoton.addEventListener('click',changeColor)
//function changeColor(){
//       miBoton.style.backgroundColor='coral'
//}

// BOM = browser object model (Dios del JS) //