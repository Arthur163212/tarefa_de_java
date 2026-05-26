function entrar() {
  var usuario = document.getElementById("usuario").value;
  var senha = document.getElementById("senha").value;
  var resultado = document.getElementById("resultado");

  if (usuario === "admin" && senha === "1234") {
    resultado.textContent = "Login realizado com sucesso!";
  } else {
    resultado.textContent = "Usuário ou senha inválidos.";
  }
}