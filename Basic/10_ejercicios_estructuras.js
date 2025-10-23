// 1. Crea un array que almacene cinco animales

let arrayTest=["caballo","tigre","perro","mono","cerdo"];
console.log(arrayTest);

// 2. Añade dos más. Uno al principio y otro al final

arrayTest[0]=("conejo");
arrayTest[5]=("serpiente");
console.log(arrayTest);

// 3. Elimina el que se encuentra en tercera posición

arrayTest.splice(2,1);
console.log(arrayTest);

// 4. Crea un set que almacene cinco libros

let setTest = new Set(["HP1","HP2","HP3","HP4","HP5"]);
console.log(setTest);

// 5. Añade dos más. Uno de ellos repetido

setTest.add("Hp5")
setTest.add("HP6")
setTest.add("HP7")
console.log(setTest)

// 6. Elimina uno concreto a tu elección

setTest.delete("Hp5");
console.log(setTest);

// 7. Crea un mapa que asocie el número del mes a su nombre

let mapaTest = new Map([
        [1,"Enero"],
        [2,"Febrero"],
        [3,"Marzo"],
        [4,"Abril"],
        [5,"Mayo"],
        [6,"Junio"],
        [7,"Julio"],
        [8,"Agosto"],
        [9,"Septiembre"],
        [10,"Octubre"],
        [11,"Noviembre"],
        [12,"Diciembre"]
    ]
)

console.log(mapaTest);

// 8. Comprueba si el mes número 5 existe en el map e imprime su valor

console.log(mapaTest.get(5));

// 9. Añade al mapa una clave con un array que almacene los meses de verano

mapaTest.set(
    "Verano",["Junio","Julio","Agosto"]
);

console.log(mapaTest);

// 10. Crea un Array, transfórmalo a un Set y almacénalo en un Map

console.log("SECCION DE CAMBIO DE ARRAY A SET")

let arrayChange = ["N1","N2","N3","N4"];
console.log(arrayChange);

let setChange = new Set(arrayChange);
console.log(setChange);

console.log("SECCION DE CAMBIO DE SET A ALMACENAMIENTO EN MAP");

let mapSave = new Map([["miSet",setChange]]);
console.log(mapSave);