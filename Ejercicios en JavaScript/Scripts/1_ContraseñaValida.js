function contrasenaValida(string) {
  if (string === "2Fj(jjbFsuj" || string === "eoZiugBf&g9") {
    return true;
  } else {
    return false;
  }
}

console.log(contrasenaValida("2Fj(jjbFsuj")) // true [cite: 7]
console.log(contrasenaValida("eoZiugBf&g9")) // true [cite: 7]
console.log(contrasenaValida("hola"))         // false [cite: 7]