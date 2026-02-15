function likes(numero) {
  if (numero >= 1000000) {
    return Math.floor(numero / 1000000) + "M";
  } else if (numero >= 1000) {
    return Math.floor(numero / 1000) + "K";
  } else {
    return numero.toString();
  }
}

console.log(likes(54000))