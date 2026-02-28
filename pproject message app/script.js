const analyzeBtn = document.getElementById("analyzeBtn");
const messageInput = document.getElementById("messageInput");
const feedback = document.getElementById("feedback");
const actionBtn = document.getElementById("actionBtn");

analyzeBtn.addEventListener("click", () => {
  const message = messageInput.value.toLowerCase();

  if (message.includes("sempre") || message.includes("nunca") || message.includes("cansada")) {
    feedback.textContent = "🔴 Alto impacto emocional. Considere reformular para algo mais descritivo.";
    feedback.style.color = "#A2543D";
  } else if (message.length > 0) {
    feedback.textContent = "🟡 Mensagem sensível. Revise antes de enviar.";
    feedback.style.color = "#CE7E5D";
  } else {
    feedback.textContent = "Digite algo para analisar.";
    feedback.style.color = "#557570";
  }
});

actionBtn.addEventListener("click", () => {
  alert("Modo reflexão ativado 🌿 Respire fundo antes de enviar.");
});