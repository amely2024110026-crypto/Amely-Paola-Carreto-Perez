function palabrasANumeros(arreglo) {
  const diccionario = {
    "cero": 0, "uno": 1, "dos": 2, "tres": 3, "cuatro": 4,
    "cinco": 5, "seis": 6, "siete": 7, "ocho": 8, "nueve": 9
  };
  let resultado = [];
  for (let i = 0; i < arreglo.length; i++) {
    let palabra = arreglo[i].toLowerCase();
    if (diccionario[palabra] !== undefined) {
      resultado.push(diccionario[palabra]);
    } else {
      resultado.push(-1);
    }
  }
  return resultado;
}

console.log(palabrasANumeros(["cero", "uno", "hola"]));