function terminanConS(arreglo) {
  let resultado = [];
  for (let i = 0; i < arreglo.length; i++) {
    let palabra = arreglo[i];
    if (palabra.endsWith('s') || palabra.endsWith('S')) {
      resultado.push(palabra.toUpperCase());
    } else {
      resultado.push(palabra);
    }
  }
  return resultado;
}

// Prueba
console.log(terminanConS(["casas", "perro", "soles"]));