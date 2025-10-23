
// 1. Crea un objeto con 3 propiedades

let estudiante = {
    name:"Luis Eduardo Ramírez Torres",
    age:35,
    semestre:"noveno"
}


// 2. Accede y muestra su valor

console.log(estudiante.name)

// 3. Agrega una nueva propiedad

estudiante.anioNacimiento=1990
console.log(estudiante["anioNacimiento"])

// 4. Elimina una de las 3 primeras propiedades

console.log(estudiante)
delete estudiante.semestre

console.log(estudiante)

// 5. Agrega una función e invócala
function Actividad(){
    console.log(`El deporte que desempeña el estudiante es `)
    
}

estudiante.actividad=Actividad

console.log(estudiante)

estudiante.actividad()

// 6. Itera las propiedades del objeto

for(let key in estudiante){
    console.log(`${key} = ${estudiante[key]}`)
}

// 7. Crea un objeto anidado

let persona = {
    sexo:"masculino",
    parametros:estudiante
}

console.log(persona)

// 8. Accede y muestra el valor de las propiedades anidadas

console.log(`El valor anidado es el siguiente ${persona.parametros.age}`)

// 9. Comprueba si los dos objetos creados son iguales

console.log(estudiante===persona)

// 10. Comprueba si dos propiedades diferentes son iguales

console.log(estudiante.age===persona.sexo)