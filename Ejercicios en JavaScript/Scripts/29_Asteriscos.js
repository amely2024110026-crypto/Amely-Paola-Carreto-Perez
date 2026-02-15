function numAsteriscos(arreglo) {
  let contador = 0;
  for (let i = 0; i < arreglo.length; i++) {
    if (arreglo[i] === "*") {
      contador++;
    }
  }
  return contador;
}

// Prueba
console.log(numAsteriscos(['*', '', '*', '*']));