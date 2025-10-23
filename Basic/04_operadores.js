//Operadores

/**
 * ARITMETICOS -> SUMA, RESTA, MULTIPLICACION Y DIVISION
 *                  SE PUEDEN DECLARAR VARIABLES ANTES DE REALIZAR OPERACIONES
 * 
 * NOTA: NO OLVIDAR QUE ESTA EL MODULO (%) Y EXPONENTE (**)
 * 
 * NOTA2: RECORDAR IGUAL EL INCREMENTO (++) Y DECREMENTO (--)
 * 
 * NOTA3: RECORDAR LOS OPERADORES DE ASIGNACION (=), 
 *         (+=)->ESTE OPERADOR FUNCIONA PARA INCREMENTAR EL VALOR DEPENDIENDO DEL VALOR DE LADO DERECHO
 *         (-=)->ESTE OPERADOR FUNCIONA PARA DECREMENTAR EL VALOR DEPENDIENDO DEL VALOR DEL LADO DERECHO
 *         (*=)->ESTE OPERADOR FUNCIONA PARA MULTIPLICAR EL VALOR DEPENDIENDO DEL VALOR DEL LADO DERECHO
 *         (/=)->ESTE OPERADOR FUNCIONA PARA DIVIDIR EL VALOR DEPENDIENDO DEL VALOR DEL LADO DERECHO
 *         (%=)->ESTE OPERADOR FUNCIONA PARA OBTENER MODULO EL VALOR DEPENDIENDO DEL VALOR DEL LADO DERECHO 
 *         (**=)->ESTE OPERADOR FUNCIONA PARA MULTIPLICAR EL VALOR DEPENDIENDO DEL VALOR DEL LADO DERECHO
 * 
 * 
 * 
 * OPERADOR DE COMPARACION->EL RESULTADO SERA BOOLEADO DEPENDIENDO DEL RESULTADO DE LA OPERACION
 *          >
 *          <
 *          >=
 *          <=
 *          ==   ->SE COMPARA EL VALOR //INDEPENDIENTEMENTE DEL TIPO DE DATO
 *          ===  ->SE COMPARA EL VALOR Y TIPO DE DATO
 *          !=   ->SE COMPARA EL DATO PERO ESTE SE LLAMA "DESIGUALDAD" POR LO QUE SI ES DIFERENTE UN VALOR DE OTRO EL RESULTADO SERA "TRUE"
 * 
 * 
 * OPERADORES LOGICOS
 * 
 *          &&
 *          ||
 *          ! 
 *
 * 
 * OPERADORES TERNARIOS
 * 
 *        A?B:C  ->     RECORDAR QUE ES COMO UN IF ES DECIR SI EL VALOR DE "A" ES VERDADERO SE EJECUTARA LO QUE ESTA EN B
 *                                                          SI EL VALOR DE "A" ES FALSO SE EJECUTARA LO QUE ESTA EN C
 */

//EJERCICIOS

//1. CREA UNA VARIABLE PARA CADA OPERACION ARITMETICA

console.log("EJERCICIOS DE OPERACION ARITMETICA")

let sumarV = 8;
let restarV = 4;
let multiV= 2;
let diviV=4;

console.log(`EL VALOR DE LA SUMA ES ${sumarV+2}`);
console.log(`EL VALOR DE LA RESTA ES ${restarV-2}`);
console.log(`EL VALOR DE LA MULTIPLICACION ES ${multiV*2}`);
console.log(`EL VALOR DE LA DIVICION ES ${diviV/2}`);

//2. CREA UNA VARIABLE PARA CADA TIPO DE OPERACION DE ASIGNACIÓN, QUE HAGA USO DE LAS VARIABLES UTILIZADAS PARA LAS
//   OPERACIONES ARITMETICAS

let incremento = 2;
let decremento = 1;
let multiplica = 4;
let divide = 4;
let modulo = 2;
let dobleMul = 4;

incremento++
console.log(`EL VALOR DEL INCREMENTO SIMPLE ES ${incremento}`);
console.log(`EL VALOR DEL INCREMENTO ES ${incremento+=3}`);

console.log(`EL VALOR DEL DECREMENTO ES ${decremento-=2}`);
console.log(`EL VALOR DE LA MULTIPLICACION ES ${multiplica*=2}`);
console.log(`EL VALOR DE LA DIVICION ES ${divide/=2}`);
// console.log(`EL VALOR DEL MODULO ES ${modulo%=1.5}`);
console.log(`EL VALOR DEL MODULO ES ${modulo%=2}`);
console.log(`EL MODULO ES ${modulo%2}`)
console.log(`EL VALOR DEL DOBLE MULT ES ${dobleMul**=2}`);

//3. IMPRIME 5 COMPARACIONES VERDADES CON DIFERENTES OPERADORES DE COMPARACION

console.log(incremento<sumarV);
console.log(restarV>decremento);
console.log(multiV>=modulo);
console.log(decremento<=divide);
console.log(restarV==multiplica);

//4. IMPRIME 5 COMPARACIONES FALSAS CON DIFERENTES OPERADORES DE COMPARACION

console.log(sumarV<incremento);
console.log(decremento>restarV);
console.log(multiV >= diviV);
console.log(diviV <= modulo);
console.log(restarV == sumarV);

//5. UTILIZA EL OPERADOR LOGICO AND

console.log((sumarV>dobleMul)&&(incremento<multiplica));

//6. UTILIZA EL OPERADOR LOGICO OR

console.log((sumarV>dobleMul)||(incremento<multiplica));

//7. COMBINA AMBOS OPERADORES LOGICOS

console.log(((sumarV>dobleMul)&&(incremento<multiplica))||((sumarV>dobleMul)||(incremento<multiplica)));

//8. AÑADE ALGUNA NEGACIÓN

console.log(!((sumarV>dobleMul)&&(incremento<multiplica))||((sumarV>dobleMul)||(incremento<multiplica)));

//9. UTILIZA EL OPERADOR TERNARIO

console.log("OPERADOR TERNARIO");
console.log(((sumarV>dobleMul)&&!(incremento<multiplica))?"LA OPERACION ES CORRECTA":"LA OPERACION ES INCORRECTA");

//10. COMBINA OPERADORES ARITMETICOS, DE COMPARACION Y LÓGICOS
