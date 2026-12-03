/*

Operadores de comparación devuelve un dato tipo boolean

igual (==) ---> devuelve un true o false
Estrictamente igual (===) ------> si realmente ambos datos son iguales
No igual (!=)
Estrictamente no igual (!==)
Mayor (que >)
Menos que <)
Mayor (igual que >=)
Menor (igual que <=)

*/


let age = 18
console.log(age == 18)

if (age == 18) {
    console.log('Es mayor de edad')
} else {/* sería ejecuta el if, si no aplica, ejecuta el else */
    console.log('Es menor de edad')

} 


/* if me ayuda a comparar datos */


let nota = 100

if (nota >= 50){
    console.log('Aprobaste :)')
} else {
    console.log('Sigue estudiando :(')
}


let bueno = true

if (bueno) { /* no se coloca el true o false ya que al ser boolean lo tiene por default */
    console.log('hay regalo')
} else {
    console.log('no eres bueno :(')
}

/* Operadores lógicos

AND -----> necesita cumplir cambios criterios (&&)
OR -----> con que cumpla un criterio aplica un true (||)
NOT ----> funciona como invertir un if (!)

*/



const MAYORIA_EDAD = 18

let edad = prompt()
let carnet = true

if (edad >= 18 && carnet) {
    console.log('Puedes conducir')
}




if (edad < 18) {
    console.log('Eres joven')
} else if (edad >= 18 && edad < 80) {
    console.log('Estás no tan viejo')
} else {
    console.log('Realmente viejo')

}