let age = 26 /* cuando usamos numeros no se necesita comillas */
console.log(age) /* console para activar la consola */

age = 28
console.log(age)

/* Const funciona para fijar valores, estos no se puede cambiar duarante la ejecución del código 

cuando vayamos a crear un let/variable estos se crean con camel case

Let

camelCase

holaMundo

===================

Cuando son const

se escriben con Upper snake case
palabras en mayúsculas separadas por _

HOLA_MUNDO

===================

Puedo crear let sin valor pero los cons siempre deben llevar valor 

===================

TIPOS DE DATOS

String ------> cadena de texto utilizando las "" o ''
Number ------> un número que no rwquiere poner comillas 
Boolean ------> true / false , se escribe sin comilla
Undefined ------> variables que no están definidos, nosotros no lo identificamos, es la consola que lo indica, indica que un valor no esta definido en el código
Null ------> para que no quede nada vacío, como una almohadilla
NaN ------> dato de error de que no se encuentra ningún valor numérico 

================

Operadores

*
+
-
/
% módulo
++
--
=
+=
-=

===============

Operadores de comparación

igual (==) ---> devuelve un true o false
Estrictamente igual (===) ------> si realmente ambos datos son iguales
No igual (!=)
Estrictamente no igual (!==)
Mayor (que >)
Menos que <)
Mayor (igual que >=)
Menor (igual que <=)



*/

let string = 'Texto'
console.log(string)
let number = 42466 * 728475
console.log(number)
let boolean = true + 1 /* true es 1 y false 0, por eso aparece 2 en la consola */
console.log(boolean)

string = 'Hola, ' + 'este es mi numero ' + number
console.log(string)

age = 23
const NAME = 'Lucas '

console.log ('Hola, me llamo ' +  NAME  + 'y tengo ' + age)