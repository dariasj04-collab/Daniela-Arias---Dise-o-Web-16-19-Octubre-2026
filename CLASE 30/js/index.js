/* DOM Document object model

document es el HTML, los objects son las ramas que parten de ese tronco
para entrar dentro del tronco (html) document. seguido de un elemento que este dentro del html
document.getElementByID('miElemento')


se trabajan ID's porque las clases se pueden reutilizar, los ID's no




let title = document.getElementById('pepe')
let parrafo = document.getElementById('juan')

title.style = 'color:blue;'

title.innerText = ''
title.innerHTML = ''

parrafo.classList.add('tucutucu')
parrafo.classList.remove('juanito')

*/

let inputColor = document.getElementById('color')
let titlePreview = document.getElementById('title')

function changeColor() {
    titlePreview.style.color /* aca puedo poner la propiedad que quiera cambiar */ = inputColor.value
} 