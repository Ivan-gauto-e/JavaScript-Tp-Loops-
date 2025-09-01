//Loops: Ejercicio 1

// let i = 0;
// while (i < 30) {
//   console.log("Valor de i:");
//   i = i + 2;
//   console.log(i);
// }

//Loops: Ejercicio 2 hacer mas tarde

//Loops: Ejercicio 4

let numeros = [2, 5, 50, 70, 10, 98, -2];
for (let j = 0; j < numeros.length; j++) {
  let numero = numeros[j];
  if (numero < 0) {
    console.log("Número negativo");
    break;
  }
  console.log(`${numero}^2 es: ${numero ** 2}`);
}
