function cadastrar() {
  var nome = document.getElementById("nome").value;
  var email = document.getElementById("email").value;
  var senha = document.getElementById("senha").value;
  var resultado = document.getElementById("resultado");

  if (nome === "" || email === "" || senha === "") {
    resultado.textContent = "Preencha todos os campos.";
  } else if (senha.length < 6) {
    resultado.textContent = "Senha muito curta.";
  } else {
    resultado.textContent = "Cadastro realizado com sucesso!";
  }
}