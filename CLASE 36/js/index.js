/*JSON = JavaScript Object Notation

se parecen a las arrays pero las claves no tienen comillasç
[
{
 "nombre": "Pedro"
  "edad": 20
},
{
 "nombre": "Juan"
  "edad": 20
},
]

se puede almacenar cualquier tipo de informacion y se puede compartir
Json tiene que estar aiempre en formato string 

fetch('https://api.themoviedb.org/3/movie/550/credits?language=es-ES&api_key=9dce4fe41ddcc83cf433268aaa13f9bd')
.then(response => response.json())
.then(data => {

    console.log(data.cast[0].name)
})

.catch(error => console.error(error))
*/
let charactersContainer = document.getElementById('characters-grid')

fetch('https://hp-api.onrender.com/api/characters')
.then(response => response.json())
.then(data => {
    data.forEach(character => {
        let newCharacter = document.createElement('li')
        newCharacter.classList.add('characters-grid__character')
        newCharacter.innerHTML = `
            <img src="${character.image}">
            <h3>${character.name}</h3>
            <span>${character.house}</span>
        `
        charactersContainer.appendChild(newCharacter)
        

    })

})

.catch(error => console.error(error))