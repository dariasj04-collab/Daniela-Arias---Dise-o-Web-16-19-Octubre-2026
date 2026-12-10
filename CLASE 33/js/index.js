let alumno = {
    nombre: 'Juanito',
    edad: 30,
    saludar: (persona) => {
        console.log(`Hola, ${persona} me llamo ${alumno.nombre} y tengo ${alumno.edad} años.`)
    }
}

alumno.saludar('Daniela')

/* Array */
let carrito = [
/*0*/{ nombre: 'Zapatillas', precio: 50, cantidad: 2 },
/*1*/{ nombre: 'Fregona', precio: 20, cantidad: 5 },
/*2*/{ nombre: 'Casco', precio: 80, cantidad: 10 },
]

let count = 0
console.log(carrito[count].nombre)

document.getElementById('siguiente-producto').addEventListener('click', () =>{
    count++
    console.log(carrito[count].nombre)
})

// Date

let fecha = new Date()
console.log(`${fecha.getHours()}:${fecha.getMinutes()}`)

// RegExp

let patron = /@/
console.log(patron.test())
