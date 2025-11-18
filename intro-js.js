function sum(a,b){
   return a+b;
}
function multiply(a,b){
   return a*b;
}
console.log(multiply(sum(3,5),sum(1,1)));
// Las ejecuciones van de adentro hacia afuera.
// Primero, se calculará la suma de 3 + 5 y 1 + 1.
// A continuación, se multiplicarán sus respectivos resultados.
let firstSum = sum(3,5);
let secondSum = sum(1,1);
console.log(multiply(firstSum, secondSum));