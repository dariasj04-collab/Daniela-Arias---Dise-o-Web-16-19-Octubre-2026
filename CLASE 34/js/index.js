//unshift propiedad de array al inicio
//Push propiedad de array al final 
//Splice pide 3 valores, me permite borrar valores en el array, primer valor donde comienza, que quiero eliminar a partir de ese indice y por cual quiero sustituir lo que eliminé
//indexOf nos permite buscar un elemento y nos devuelve su indice, si no se encuentra lo devuelve en -1
//Reverse nos permite invertir el orden de los elementos dentro de un array
//Join podemos unir los elementos de un array en una cadena de texto
//forEach
//Map ayuda a recorrer un array y ejecutar una funcion en cada elemento, la diferencia a forEach es que devuyelve un array nuevo con los resultados de la funcion que se ejecuto
//Find podemos buscar un elemento en un array y si no lo encuentra devuelve un undefined


//const alumnos = [
//    {nombre: 'Pepe', faltas:2},
//    {nombre: 'Juan', faltas:1},
//    {nombre: 'Maria', faltas:26}
//]

//let alumnosFilter = alumnos.filter((alumno) => {return alumno.faltas < 3})
//let studentList = document.getElementById('students-list')
//let filterButton = document.getElementById('filter')

//window.addEventListener('load', () => {
//    alumnos.forEach((alumno) => {
//    let alumnoLi = document.createElement('li')
//    alumnoLi.innerHTML = `
//    <h3>${alumno.nombre}</h3>
//    <span>Faltas: ${alumno.faltas}</span>
    
//    `
//    studentList.appendChild(alumnoLi)
//  })

//})

//console.log(alumnosFilter)
//filterButton.addEventListener('click', () =>{
//    studentList.innerHTML = '' //me ayuda a limpiar
//    alumnosFilter.forEach((alumno) => {
//    let alumnoLi = document.createElement('li')
//    alumnoLi.innerHTML = `
//    <h3>${alumno.nombre}</h3>
//    <span>Faltas: ${alumno.faltas}</span>
    
//    `
//    studentList.appendChild(alumnoLi)
//  })

//})

let imageInput = document.getElementById('image-url')
let uploadButton = document.getElementById('upload')
let galleryGrid = document.getElementById('gallery-grid')

let gallery = JSON.parse(localStorage.getItem('saved-gallery')) || []
createGallery()

uploadButton.addEventListener('click', (e) => {
    e.preventDefault()

    if (imageInput.value != /*no sea igual*/ '') {
        gallery.push(imageInput.value)
        localStorage.setItem('saved-gallery', JSON.stringify(gallery))
        createGallery()
    } else {
        alert('Eres bobo o que?')
    }
})


function createGallery() {

    galleryGrid.innerHTML = ''
    gallery.forEach((image) => {
        let newImage = document.createElement('li')
        newImage.classList.add('gallery-grid__image')
        newImage.innerHTML = `<img src="${image}">`
        galleryGrid.appendChild(newImage)
    })
}
 
