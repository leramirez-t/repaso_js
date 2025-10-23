
// Strings (cadenas de texto)

// Concatenación

let myName = "Brais"
let greeting = "Hola, " + myName + "!"
console.log(greeting)
console.log(typeof greeting)

// Longitud

console.log(greeting.length)

// Acceso a caracteres

console.log(greeting[0])
console.log(greeting[11])

// Métodos comunes

console.log(greeting.toUpperCase()) // Mayúsculas
console.log(greeting.toLowerCase()) // Minúsculas
console.log(greeting.indexOf("Hola")) // Índice
console.log(greeting.indexOf("Brais"))
console.log(greeting.indexOf("MoureDev"))
console.log(greeting.includes("Hola")) // Incluye
console.log(greeting.includes("Brais"))
console.log(greeting.includes("MoureDev"))
console.log(greeting.slice(0, 10)) // Sección
console.log(greeting.replace("Brais", "MoureDev")) // Reemplazo

// Template literals (plantillas literales)

// Strings en varias líneas
let message = `Hola, este
es mi
curso de
JavaScript`
console.log(message)

// Interpolación de valores
let email = "braismoure@mouredev.com"
console.log(`Hola, ${myName}! Tu email es ${email}.`)


//EJERCICIOS

// 1. Concatena dos cadenas de texto

let cad1="Hola ";
let cad2="Eduardo";
let cad3=cad1+cad2+"!";

console.log(cad3);

// 2. Muestra la longitud de una cadena de texto

let cad4="Hola, esta es una prueba de longitud"; //36
console.log(cad4.length);

// 3. Muestra el primer y último carácter de un string

console.log(cad4[0])
console.log(cad4.slice(-1))

// 4. Convierte a mayúsculas y minúsculas un string

console.log(cad4.toUpperCase());
console.log(cad4.toLocaleLowerCase())

// 5. Crea una cadena de texto en varias líneas

let cad5=`Hola, este
es mi
curso de
JavaScript`;

console.log(cad5);

// 6. Interpola el valor de una variable en un string

console.log(`Hola ${cad2}`);

// 7. Reemplaza todos los espacios en blanco de un string por guiones

console.log(cad3.replace(" ","-"));

// 8. Comprueba si una cadena de texto contiene una palabra concreta

console.log(cad3.includes("Hola"));

// 9. Comprueba si dos strings son iguales

console.log(cad1===cad2);

// 10. Comprueba si dos strings tienen la misma longitud

console.log(cad1.length==cad2.length);