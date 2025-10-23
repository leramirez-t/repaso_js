

// NOTA: Explora diferentes sintaxis de funciones para resolver los ejercicios

// 1. Crea una función que reciba dos números y devuelva su suma

function recibeNumero(a,b){
    return a+b;
}

console.log(recibeNumero(1,2));

// 2. Crea una función que reciba un array de números y devuelva el mayor de ellos

let arrayNum = [1,3,5,2,4,7];

function changeArr(arN){

    let maximo=arN[0];

    for(let i=0;i<arN.length;i++){
        if(arN[i]>maximo){
            maximo=arN[i]
        }
    }
    return maximo
}

let mayor=changeArr(arrayNum)

console.log(mayor)

// 3. Crea una función que reciba un string y devuelva el número de vocales que contiene

let conteoV=0;
function strinRecep(strR){
    strR=strR.toUpperCase();
    for(let i=0;i<strR.length;i++){
        if(strR[i]=="A"||strR[i]=="E"||strR[i]=="I"||strR[i]=="O"||strR[i]=="U"){
            conteoV=conteoV+1;
        }
    }

    console.log(`EL TOTAL DE VOCALES ES ${conteoV}`);
}

strinRecep("Test confirma")

// 4. Crea una función que reciba un array de strings y devuelva un nuevo array con las strings en mayúsculas

let arrS=["Hola","soy","developer"];
let arrNuevo=[];

function convArr(strN){

    for(let i=0;i<strN.length;i++){
        arrNuevo.push(strN[i].toUpperCase());
    }
    

    return arrNuevo;
}

let convFin=convArr(arrS);

console.log(convFin)
// 5. Crea una función que reciba un número y devuelva true si es primo, y false en caso contrario

function numRec(nR){
    if(nR>0){
        let eval=((nR%2)==0)?"false":"true"
        console.log(eval)
    }
}

let primoTest=numRec(8);

// 6. Crea una función que reciba dos arrays y devuelva un nuevo array que contenga los elementos comunes entre ambos

let arrUno=[1,2,3,4,5,6]
let arrDos=[1,3,5,7,9,11]
let arrTot=[];

let nuevoArr;

let valueA=0;
let valueB=0;

function recepArr(arrA,arrB){

    for(let i=0;i<arrA.length;i++){
        for(let j=0;j<arrB.length;j++){
            if(arrA[i]===arrB[j]){
                arrTot.push(arrA[i])
            }
        }
    }
    return arrTot
}

let ansArr=recepArr(arrUno,arrDos);

console.log(ansArr)

// arrUno=arrUno.concat(arrDos);








// 7. Crea una función que reciba un array de números y devuelva la suma de todos los números pares

let arrNum=[1,2,3,4,5]
let sumPar=0;

function sumArr(arrS){
    for(let i=0;i<arrS.length;i++){
        // console.log(arrS[i])

        // arrS[i]%2 == 0 ? console.log(`El valor de este ciclo es ${arrS[i]}`):console.log("IMPAR")
        if(arrS[i]%2 == 0){
            console.log(`El valor de este ciclo es ${arrS[i]}`)
            sumPar+=arrS[i]
        }else{
            console.log("IMPAR")
        }
    }
    return sumPar
}

let totalSumado=sumArr(arrNum)

console.log(totalSumado)



// 8. Crea una función que reciba un array de números y devuelva un nuevo array con cada número elevado al cuadrado

let arrNumerico=[1,2,3,4,5,6]
let arrRes=[]
let guardado

function gitArray(arrN){
    for(let i=0;i<arrN.length;i++){
        // arrRes=[arrN[i]**=2]

        arrRes.push(arrN[i]**=2)
        // console.log(`EL VALOR ES EL SIGUIENTE ${arrN[i]**=2}`)
        // console.log(`EL VALOR ES EL SIGUIENTE ${arrRes}`)
    }
    return arrRes
}

let valCuadrado=gitArray(arrNumerico)

console.log(valCuadrado)

// 9. Crea una función que reciba una cadena de texto y devuelva la misma cadena con las palabras en orden inverso

let stringSend = "TEST FUNC SP"
let testStr
let testInv=[]
let inverso=""

function gitText(stTest){
    console.log(stTest)

    let testStr = stTest.split(" ")

    for(let i=testStr.length-1;i>=0;i--){
        // console.log(testStr[i])
        testInv.push(testStr[i])

        inverso=testInv.join(" ");
    }

    // for(let i=stTest.length-1;i>=0;i--){
    //     testStr=testStr+stTest[i]
    //     // console.log(testStr)
    // }

    return inverso
}

let respuestSt=gitText(stringSend)
console.log(respuestSt)

// 10. Crea una función que calcule el factorial de un número dado

let fnum=5
let procesoR=1
let proFnum
let testFact
let arrFact=[]
let factInf
let varFact

function facNum(nuF){
    if(nuF<0){
     console.log("DATO INCORRECTO, NO SE PUEDE CALCULAR EL FACTORIAL DE ESTE NUMERO")
    }

    for(let i=1;i<=nuF;i++){
        procesoR*=i;
        // console.log(`EL RESULTADO ES ${procesoR}`)
    }

    return procesoR
}

let totalFact=facNum(fnum)

console.log(totalFact)