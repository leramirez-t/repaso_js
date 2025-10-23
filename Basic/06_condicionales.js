// if, else if, else

// if (si)

let age = 37

if (age == 37) {
    console.log("La edad es 37")
}

// else (si no)

if (age == 37) {
    console.log("La edad es 37")
} else {
    console.log("La edad no es 37")
}

// else if (si no, si)

if (age == 37) {
    console.log("La edad es 37")
} else if (age < 18) {
    console.log("Es menor de edad")
} else {
    console.log("La edad no es 37 ni es menor de edad")
}

// Operador ternario

const message = age == 37 ? "La edad es 37" : "La edad no es 37"
console.log(message)

// switch

let day = 1
let dayName

switch (day) {
    case 0:
        dayName = "Lunes"
        break
    case 1:
        dayName = "Martes"
        break
    case 2:
        dayName = "Miércoles"
        break
    case 3:
        dayName = "Jueves"
        break
    case 4:
        dayName = "Viernes"
        break
    case 5:
        dayName = "Sábado"
        break
    case 6:
        dayName = "Domingo"
        break
    default:
        dayName = "Número de día incorrecto"
}

console.log(dayName)


//EJERCICIOS

// 1. Imprime por consola tu nombre si una variable toma su valor

let testName = 14;

if(testName==14){
    console.log("Luis Eduardo Ramírez Torres");
}else{
    console.log("El valor de la variable es incorrecto");
}

// 2. Imprime por consola un mensaje si el usuario y contraseña concide con unos establecidos

let usuario="redx"
let password="lert140590"

if(usuario==="redx"&&password==="lert140590"){
    console.log("Acceso autorizado");
}else{
    console.log("Acceso denegado");
}

// 3. Verifica si un número es positivo, negativo o cero e imprime un mensaje

let numPos=27;

if(numPos>0){
    console.log("EL NUMERO ES POSITIVO")
}else if(numPos<0){
    console.log("EL NUMERO ES NEGATIVO")
}else if(numPos===0){
    console.log("EL NUMERO ES 0")
}else{
    console.log("EL VALOR NO ES NUMERICO")
}

// 4. Verifica si una persona puede votar o no (mayor o igual a 18) e indica cuántos años le faltan

let ciudadanoEdad=19;
let edadMinima=18;
let estatusCiudadano="";

if(ciudadanoEdad>=18){
    console.log("EL CIUDADANO PUEDE VOTAR")
}else {
    let diferenciaEdad=edadMinima-ciudadanoEdad;
    console.log(`Los años que faltan para que la persona pueda votar son ${diferenciaEdad} años`);
}

// 5. Usa el operador ternario para asignar el valor "adulto" o "menor" a una variable
//    dependiendo de la edad 

ciudadanoEdad>=18 ? estatusCiudadano="Mayor" : estatusCiudadano="Menor";

console.log(estatusCiudadano);

// 6. Muestra en que estación del año nos encontramos dependiendo del valor de una variable "mes"


let mes=9;
let mesName="Septiembre";

if(mes===3||mes===4||mes===5){
 console.log(`Nos encontramos en la estación primavera`);
}else if(mes===6||mes===7||mes===8){
 console.log(`Nos encontramos en la estación verano`);
}else if(mes===9||mes===10||mes===11){
 console.log(`Nos encontramos en la estación otoño`); 
}else if(mes===12||mes===1||mes===2){
 console.log(`Nos encontramos en la estación invierno`);  
}else{
 console.log(`EERROR DE INFORMACION`);    
}



switch(mes){
    case 1:
        // mesName="Enero";
        console.log(`Nos encontramos en Enero`);
        break;
        
    case 2:
        // mesName="Febrero";
        console.log(`Nos encontramos en Febrero`);
        break;
    case 3:
        // mesName="Marzo";
        console.log(`Nos encontramos en Marzo`);
        break;
    case 4:
        // mesName="Abril";
        console.log(`Nos encontramos en Abril`);
        break;
    case 5:
        // mesName="Mayo";
        console.log(`Nos encontramos en Mayo`);
        break;
    case 6:
        // mesName="Junio";
        console.log(`Nos encontramos en Junio`);
        break;
    case 7:
        // mesName="Julio";
        console.log(`Nos encontramos en Julio`);
        break;
    case 8:
        // mesName="Agosto";
        console.log(`Nos encontramos en Agosto`);
        break;
    case 9:
        // mesName="Septiembre";
        console.log(`Nos encontramos en Septiembre`);
        break;
    case 10:
        // mesName="Octubre";
        console.log(`Nos encontramos en Octubre`);
        break;
    case 11:
        // mesName="Noviembre";
        console.log(`Nos encontramos en Noviembre`);
        break;
    case 12:
        // mesName="Diciembre";
        console.log(`Nos encontramos en Diciembre`);
        break;
    default:
        console.log("Dato incorrecto");
}

// console.log(mesName)

switch(mesName){
    case "Enero":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 31`);
        break;
    case "Febrero":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 28`);
        break;
    case "Marzo":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 31`);
        break;
    case "Abril":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 30`);
        break;
    case "Mayo":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 31`);
        break;
    case "Junio":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 30`);
        break;
    case "Julio":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 31`);
        break;
    case "Agosto":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 31`);
        break;
    case "Septiembre":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 30`);
        break;
    case "Octubre":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 31`);
        break;
    case "Noviembre":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 30`);
        break;
    case "Diciembre":
        console.log(`Nos encontramos en ${mesName} y los días de este mes son 31`);
        break;
    default:
        console.log("Dato incorrecto");
}

// 7. Muestra el número de días que tiene un mes dependiendo de la variable del ejercicio anterior



// switch

// 8. Usa un switch para imprimir un mensaje de saludo diferente dependiendo del idioma



// 9. Usa un switch para hacer de nuevo el ejercicio 6

// 10. Usa un switch para hacer de nuevo el ejercicio 7