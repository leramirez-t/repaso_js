
// 1. Crea una clase que reciba dos propiedades

class testPersona{

    // #rfc

    constructor(nombre, genero){
        this.nombre = nombre,
        this.genero = genero
    }

    static profesionalInf(rfc){
        return rfc
    }
}

let persona1=new testPersona("Luis Ramirez","Masculino")

console.log(persona1)


class animales {
    constructor(nombre,sexo, desplazamiento, ambiente){
        this.nombre=nombre,
        this.sexo=sexo,
        this.desplazamiento=desplazamiento,
        this.ambiente=ambiente
    }

    movimiento(){
        console.log("El animal se mueve a diferentes posiciones")
    }
}

let jaguar = new animales("jaguar","macho","patas","selva")

console.log(jaguar["nombre"])
console.log(jaguar["sexo"])
console.log(jaguar["desplazamiento"])
console.log(jaguar["ambiente"])

/*
DE ESTE MODO NO SE MUEDE EDITAR EL MENSAJE QUE SE ENCUENTRA EN LA FUNCION
console.log(jaguar.movimiento("El jaguar se mueve en la selva de Chiapas"))

POR LO TANTO SE DEBE HACER USO DE LA HERENCIA
 */

class Jaguar extends animales{

    sound(){
        console.log("Gruñido")
    }

    movimiento(){
        console.log("El jaguar se mueve en la selva de Chiapas")
    }
}

let ocelot = new Jaguar("jaguar","macho","patas","selva")

console.log(ocelot)
console.log(ocelot.nombre)
console.log(ocelot.sexo)
console.log(ocelot.desplazamiento)
console.log(ocelot.ambiente)
ocelot.sound()
ocelot.movimiento()

class juguetes{
    constructor(marca, nombre, costo){

        this.marca=marca,
        this.nombre=nombre,
        this.costo=costo

    }

    funcionTime(){
        console.log("El juguete entretiene a los usuarios")
    }
}

class ajedrez extends juguetes{

    tipo(){
        console.log("mesa")
    }
    funcionTime(){
        console.log("Las partidas dependen si son contrareloj o no")
    }
}

let chess = new ajedrez("NA","ajedrez",15000)

console.log(chess.nombre)
console.log(chess.marca)
console.log(chess.costo)

chess.funcionTime()
chess.tipo()


/**RECORDAR QUE PARA EL USO DE DATOS PRIVADOS SE DEBE USAR GETTERS Y SETTERS NO SOLO CON HERENCIA */

class deportes{

    #sueldo
    #bank
    #cuenta

    constructor(nombre,duracion,sueldo,bank,cuenta){
        this.nombre=nombre,
        this.duracion=duracion,
        this.#sueldo=sueldo,
        this.#bank=bank,
        this.#cuenta=cuenta
    }

    // ubicacion(){
    //     console.log("El deporte se practica en una ubicación adecuada")
    // }

    // pago(){
    //     this.#bank
    //     this.#cuenta
    //     this.#sueldo
    // }

    get personal(){
        return this.#sueldo
    }

    
    set CuentaNum(cuenta){
        this.#cuenta=cuenta
    }

    get bancarios(){
        return this.#cuenta
    }

}

let deportista = new deportes("Tom Brady",12,25000000,"TD Bank",190014011)
console.log(deportista.personal)


let sport = new deportes("Payton Maning",15,15000000,"TD Bank",1140544110)

// sport.ubicacion()
console.log("PRUEBAS SETTERS Y GETTERS")
console.log(sport)
console.log(sport.personal)

console.log("EDICION DE CUENTA DE BANCO")
sport.CuentaNum=150014011
console.log(sport.bancarios)
// console.log(sport.CuentaNum)


//USANDO GETTERS Y SETTERS


// 2. Añade un método a la clase que utilice las propiedades

class testAnimal{
    constructor(animal,raza){
        this.animal = animal,
        this.raza = raza
    }

    comunicacion(){
        console.log("Se emite un sonido generico")
    }
}

let perro = new testAnimal("perro","pastor belga")

// console.log(perro)

// perro.comunicacion()

// 3. Muestra los valores de las propiedades e invoca a la función

console.log("Animal:",perro.animal)
console.log("Raza:",perro.raza)

perro.comunicacion()

// 4. Añade un método estático a la primera clase

// let persona2=new testPersona()

// 5. Haz uso del método estático

console.log(testPersona.profesionalInf("RALT900514HMCMCU0"))

// 6. Crea una clase que haga uso de herencia

class Gato extends testAnimal{
    tipo(){
        console.log("Hogareño")
    }

    sonido(){
        console.log("Maullido")
    }


}

let felino = new Gato("gato","esfinge")

felino.tipo()
felino.sonido()
felino.comunicacion()

console.log(`El animal es un ${felino.animal}`)
console.log(`El animal es un ${felino.animal} y su raza es ${felino.raza}`)

// 7. Crea una clase que haga uso de getters y setters

// 8. Modifica la clase con getters y setters para que use propiedades privadas

// 9. Utiliza los get y set y muestra sus valores

// 10. Sobrescribe un método de una clase que utilice herencia 