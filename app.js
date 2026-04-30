const API_URL = "https://ed1-jy89.onrender.com/api/conjuntos/operaciones";

const setAInput = document.getElementById("setA");
const setBInput = document.getElementById("setB");
const btnCalcular = document.getElementById("btnCalcular");
const resultados = document.getElementById("resultados");
const errorEl = document.getElementById("error");

const separarElementos = (valor) =>
  valor
    .split(",")
    .map((v) => v.trim())
    .filter((v) => v !== "");

const formatoConjunto = (arr) => `{ ${arr.join(", ")} }`;

const pintarResultados = (data) => {
  const filas = [
    ["A", formatoConjunto(data.A)],
    ["B", formatoConjunto(data.B)],
    ["A union B", formatoConjunto(data.union)],
    ["A interseccion B", formatoConjunto(data.interseccion)],
    ["A - B", formatoConjunto(data.diferencia_A_B)],
    ["B - A", formatoConjunto(data.diferencia_B_A)],
    ["A delta B", formatoConjunto(data.diferencia_simetrica)],
    ["A subset de B", data.A_subconjunto_B],
    ["B subset de A", data.B_subconjunto_A],
    ["A superset de B", data.A_superconjunto_B],
    ["B superset de A", data.B_superconjunto_A],
  ];

  resultados.innerHTML = filas
    .map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`)
    .join("");
};

btnCalcular.addEventListener("click", async () => {
  errorEl.textContent = "";
  resultados.innerHTML = "";

  const A = separarElementos(setAInput.value);
  const B = separarElementos(setBInput.value);

  if (A.length === 0 && B.length === 0) {
    errorEl.textContent = "Ingresa elementos en A o B.";
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ A, B }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "No se pudo calcular.");
    }

    pintarResultados(data);
  } catch (error) {
    errorEl.textContent = error.message;
  }
});
