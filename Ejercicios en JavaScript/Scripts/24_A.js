function empiezanConA(arreglo) {
  let resultado = [];
  for (let i = 0; i < arreglo.length; i++) {
    let palabra = arreglo[i];
    if (palabra[0] === 'a' || palabra[0] === 'A') {
      resultado.push(palabra.toUpperCase());
    } else {
      resultado.push(palabra);
    }
  }
  return resultado;
}

console.log(empiezanConA(["azul", "rojo", "amarillo"]));