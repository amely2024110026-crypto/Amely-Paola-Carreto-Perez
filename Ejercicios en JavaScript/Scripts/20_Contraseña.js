function password(str) {
  let res = str.toLowerCase().replace(/\s/g, "");
  res = res.replace(/a/g, "4").replace(/e/g, "3");
  res = res.replace(/i/g, "1").replace(/o/g, "0");
  return res;
}