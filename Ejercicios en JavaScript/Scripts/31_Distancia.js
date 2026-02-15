function distancia(str1, str2) {
  let dif = 0;
  for (let i = 0; i < str1.length; i++) {
    if (str1[i] !== str2[i]) dif++;
  }
  return dif;
}