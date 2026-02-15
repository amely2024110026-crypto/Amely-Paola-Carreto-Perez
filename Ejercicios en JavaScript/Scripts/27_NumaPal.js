function numerosAPalabras(arreglo) {
  const palabras = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
  let resultado = [];
  for (let i = 0; i < arreglo.length; i++) {
    let num = arreglo[i];
    if (num >= 0 && num <= 9) {
      resultado.push(palabras[num]);
    } else {
      resultado.push("-1");
    }
  }
  return resultado;
}


console.log(numerosAPalabras([0, 1, 2, 10]));