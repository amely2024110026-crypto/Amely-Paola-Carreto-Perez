function removerCeros(arreglo) {
  let resultado = [];
  for (let i = 0; i < arreglo.length; i++) {
    if (arreglo[i] !== 0) {
      resultado.push(arreglo[i]);
    }
  }
  return resultado;
}


console.log(removerCeros([0, 1, 0, 2, 0, 3]));