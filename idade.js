function verificar() {
  var idade = parseInt(document.getElementById("idade").value);
  var resultado = document.getElementById("resultado");

  if (isNaN(idade)) {
    resultado.textContent = "Digite uma idade válida.";
  } else if (idade < 18) {
    resultado.textContent = "Você é menor de idade.";
  } else {
    resultado.textContent = "Você é maior de idade.";
  }
}