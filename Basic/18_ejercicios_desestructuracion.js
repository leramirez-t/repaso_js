
// 1. Usa desestructuración para extraer los dos primeros elementos de un array 

let arrayExercise = [1,2,3,4,5]

console.log(arrayExercise[0])
console.log(arrayExercise[1])

let [a0,a1,a2,a3,a4]=arrayExercise

console.log(a0)
console.log(a1)

// 2. Usa desestructuración en un array y asigna un valor predeterminado a una variable

let arrayTwo = [6,7,8,9]

let [b0,b1,b2,b3] = arrayTwo

console.log(b0)

// 3. Usa desestructuración para extraer dos propiedades de un objeto

let objTesDes ={
    name:"Eduardo Ramírez",
    age:35,
    job:"Web Developer"

}

let {name:nombre, age:edad} = objTesDes;

console.log(nombre)
console.log(edad)

// 4. Usa desestructuración para extraer dos propiedades de un objeto y asígnalas
//    a nuevas variables con nombres diferentes



// 5. Usa desestructuración para extraer dos propiedades de un objeto anidado

let objTesDesTwo = {
    name:"Luis Eduardo Ramirez",
    age:35,
    job:{
        position:"FrontEnd Developer",
        country:"Mexico"
    }
}

let {job:{position:posicion}, job:{country:pais}} = objTesDesTwo

console.log(posicion)
console.log(pais)

// 6. Usa propagación para combinar dos arrays en uno nuevo

let arrayThree = [...arrayExercise,...arrayTwo,9,10]

console.log(arrayThree)

// 7. Usa propagación para crear una copia de un array

let arrayFour = [...arrayThree]

console.log(arrayFour)

// 8. Usa propagación para combinar dos objetos en uno nuevo

let objProUno = {
    name: "Luis Eduardo Ramirez Torres",
    age: 35
}

let objProDos = {
    area: "Information Technology",
    position: "FrontEnd Developer"
}

let objFinal = {...objProUno,...objProDos}

console.log(objFinal)



// 9. Usa propagación para crear una copia de un objeto

let copyFinalObj={...objFinal}

console.log(copyFinalObj)

// 10. Combina desestructuración y propagación

let {name:nombreFin,age:edadFin,area:areaFin,position:posicionFin  } = {...copyFinalObj}

console.log(nombreFin)
console.log(edadFin)
console.log(areaFin)
console.log(posicionFin)