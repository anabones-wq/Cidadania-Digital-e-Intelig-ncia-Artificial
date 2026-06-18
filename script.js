// Modo escuro
const btn = document.getElementById("darkModeBtn");

btn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

// Quiz
function responderQuiz(resposta) {
  const resultado = document.getElementById("resultadoQuiz");

  if (resposta === false) {
    resultado.textContent = "✔ Correto! Não devemos compartilhar sem checar fontes.";
    resultado.style.color = "green";
  } else {
    resultado.textContent = "❌ Errado! Isso pode espalhar desinformação.";
    resultado.style.color = "red";
  }
}

// Formulário
document.getElementById("formulario").addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const exp = document.getElementById("experiencia").value;

  document.getElementById("mensagem").textContent =
    `Obrigado, ${nome}! Resposta registrada (${exp}).`;
});
