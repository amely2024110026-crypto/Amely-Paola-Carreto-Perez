function imc(peso, altura) {
  let valor = peso / (altura * altura);
  if (valor < 18.5) return "Bajo de peso";
  if (valor <= 24.9) return "Normal";
  if (valor <= 29.9) return "Sobrepeso";
  return "Obeso";
}

console.log(imc(65, 1.8)) 