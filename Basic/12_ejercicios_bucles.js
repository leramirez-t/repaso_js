

// NOTA: Explora diferentes sintaxis de bucles para resolver los ejercicios

// 1. Crea un bucle que imprima los números del 1 al 20

for(let i=1;i<=20;i++){
    console.log(`El valor de este bucle es ${i}`)
}

// 2. Crea un bucle que sume todos los números del 1 al 100 y muestre el resultado
let j=0
for(let i=0;i<=5;i++){
    
    
    console.log(i)
    // console.log(`El valor de la suma es ${i+j}`)

    if(i<=5){
        j=j+i
        console.log(`EL VALOR DE LA SUMA ES ${j}`)
    }
}

// 3. Crea un bucle que imprima todos los números pares entre 1 y 50
let moduloOper=0;
for(let i=1;i<=50;i++){
   
   if(i%2==0){
    console.log(i);
   }
    

}

// 4. Dado un array de nombres, usa un bucle para imprimir cada nombre en la consola

let nombres = ["Luis","Eduardo","Jose","Raul"];

for(let i=0;i<nombres.length;i++){
    console.log(nombres[i])
}

// 5. Escribe un bucle que cuente el número de vocales en una cadena de texto

let cadText="Esta es una prueba";
let totVocales=0;

for(let i=0;i<cadText.length;i++){
    console.log(cadText[i]);

    if(cadText[i]=="a"||cadText[i]=="e"||cadText[i]=="i"||cadText[i]=="o"||cadText[i]=="u"||cadText[i]=="A"||cadText[i]=="E"||cadText[i]=="I"||cadText[i]=="O"||cadText[i]=="U"){
        totVocales=totVocales+1;
        console.log(`EL TOTAL DE VOCALES ES ${totVocales}`);
    }

}

// 6. Dado un array de números, usa un bucle para multiplicar todos los números y mostrar el producto

let numArr = [1,2,3,4,5,6,7,8];
let totMulti=1;

for(let i=0;i<numArr.length;i++){

    totMulti=totMulti*numArr[i];

    console.log(`EL NUMERO ACTUAL ES ${totMulti}`);

}

// 7. Escribe un bucle que imprima la tabla de multiplicar del 5

let constCinco = 5;


for(let i=1;i<=10;i++){
    
    console.log(`EL RESULTADO ES ${constCinco*i}`);
}

// 8. Usa un bucle para invertir una cadena de texto

let testCadTex="Esta prueba se invertira";
let ansInv="";

for(let i=testCadTex.length-1;i>=0;i--){

    ansInv=ansInv+testCadTex[i];
    // console.log(ansInv)
    // console.log(testCadTex[i])

}

console.log(ansInv)

// 9. Usa un bucle para generar los primeros 10 números de la secuencia de Fibonacci

let secFibA=0;
let secFibB=1;

for(let i=0;i<10;i++){

    console.log(secFibA);
    let temp = secFibA+secFibB;
    // console.log(temp)

    secFibA=secFibB;
    secFibB=temp;
  
}

// 10. Dado un array de números, usa un bucle para crear un nuevo array que contenga solo los números mayores a 10

let arrayNum=[1,2,3,4,5,10,11,12,13,14,15];
let arrayNumCreate=[];

for(let i=0;i<=arrayNum.length;i++){
    
    
    
    if(arrayNum[i]>10){
        arrayNumCreate.push(arrayNum[i])
    }
    
}
console.log(arrayNumCreate)  