import init, { evaluate_exercise } from "./pkg/guardi_wasm.js";

const exercise = {
  type: "mc",
  prompt: "Choose the translation",
  options: ["Adiós", "Hola", "Gracias"],
  answer: 1
};

const result = document.querySelector("#result");
const payload = document.querySelector("#payload");
const choices = [...document.querySelectorAll(".choice")];
payload.textContent = JSON.stringify({ exercise, response: "<selected number>" }, null, 2);

try {
  await init();
  result.textContent = "Motor Rust listo. Elige una respuesta.";
  for (const choice of choices) {
    choice.addEventListener("click", () => {
      const response = Number(choice.dataset.answer);
      const evaluation = JSON.parse(evaluate_exercise(JSON.stringify(exercise), JSON.stringify(response)));
      result.textContent = evaluation.status === "correct"
        ? "¡Correcto! Respuesta evaluada por Rust."
        : "No es correcto. Inténtalo de nuevo.";
      for (const button of choices) button.disabled = evaluation.status === "correct";
    });
  }
} catch (error) {
  result.textContent = "No se pudo iniciar WebAssembly: " + error.message;
  result.setAttribute("data-error", "true");
}
