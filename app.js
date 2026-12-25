const MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro",
];

const PALETA = [
  { nome: "Branco", hex: "#fdfcf9" },
  { nome: "Preto", hex: "#1f1b1d" },
  { nome: "Vermelho", hex: "#d62839" },
  { nome: "Vinho", hex: "#7b1e3a" },
  { nome: "Rosa", hex: "#f4a6c0" },
  { nome: "Lilás", hex: "#b9a3d9" },
  { nome: "Azul-marinho", hex: "#1d2f5a" },
  { nome: "Azul-claro", hex: "#9cc9ec" },
  { nome: "Verde-oliva", hex: "#6b7a3a" },
  { nome: "Verde-esmeralda", hex: "#1f8a6a" },
  { nome: "Amarelo", hex: "#f6d55c" },
  { nome: "Mostarda", hex: "#d4a017" },
  { nome: "Terracota", hex: "#c2613f" },
  { nome: "Coral", hex: "#ff7f6b" },
  { nome: "Bege", hex: "#e3cfb4" },
  { nome: "Marrom", hex: "#6f4a35" },
  { nome: "Cinza", hex: "#9a9a9e" },
];

const STORAGE_KEY = "nossas-cores-do-ano";
const grid = document.getElementById("months");
const btn = document.getElementById("draw");
const btnLabel = btn.querySelector(".btn-label");

function embaralhar(lista) {
  const a = lista.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sortearAno() {
  const [base, ...resto] = PALETA;
  const ano = embaralhar(resto).slice(0, 11);
  ano.splice(8, 0, base);
  return ano;
}

function montarCards() {
  grid.innerHTML = MESES.map((mes) => `
    <article class="card">
      <div class="swatch">?</div>
      <div class="info">
        <div class="month">${mes}</div>
        <div class="color-name">a sortear…</div>
      </div>
    </article>`).join("");
  return [...grid.querySelectorAll(".card")];
}

function pintar(card, cor, revelado) {
  const sw = card.querySelector(".swatch");
  sw.style.backgroundColor = cor.hex;
  sw.textContent = "";
  card.querySelector(".color-name").textContent = revelado ? cor.nome : "…";
  card.classList.toggle("revealed", revelado);
}

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

async function sortear() {
  btn.disabled = true;
  btnLabel.textContent = "Sorteando…";
  const resultado = sortearAno();
  const cards = montarCards();
  const pendentes = new Set(cards);

  // embaralha visualmente todas as cores por um instante
  const giro = setInterval(() => {
    pendentes.forEach((c) =>
      pintar(c, PALETA[Math.floor(Math.random() * PALETA.length)], false)
    );
  }, 90);

  await esperar(1200);

  for (let i = 0; i < cards.length; i++) {
    pendentes.delete(cards[i]);
    pintar(cards[i], resultado[i], true);
    await esperar(220);
  }
  clearInterval(giro);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(resultado.map((c) => c.nome)));
  chuvaDeCoracoes();
  btn.disabled = false;
  btnLabel.textContent = "Sortear de novo";
}

function chuvaDeCoracoes() {
  const r = btn.getBoundingClientRect();
  const simbolos = ["♥", "💕", "💖", "♡", "💗"];
  for (let i = 0; i < 26; i++) {
    const h = document.createElement("span");
    h.className = "burst";
    h.textContent = simbolos[i % simbolos.length];
    h.style.left = r.left + r.width / 2 + "px";
    h.style.top = r.top + r.height / 2 + "px";
    h.style.color = "#e0607e";
    h.style.setProperty("--dx", (Math.random() - 0.5) * 520 + "px");
    h.style.setProperty("--dy", (Math.random() - 0.8) * 420 + "px");
    h.style.setProperty("--rot", (Math.random() - 0.5) * 120 + "deg");
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1700);
  }
}

function restaurar() {
  const cards = montarCards();
  try {
    const salvos = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(salvos) || salvos.length !== 12) return;
    salvos.forEach((nome, i) => {
      const cor = PALETA.find((c) => c.nome === nome);
      if (cor) pintar(cards[i], cor, true);
    });
    btnLabel.textContent = "Sortear de novo";
  } catch { /* nada salvo ainda */ }
}

function coracoesDeFundo() {
  const bg = document.querySelector(".hearts-bg");
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("span");
    s.textContent = "♥";
    s.style.left = Math.random() * 100 + "%";
    s.style.fontSize = 12 + Math.random() * 22 + "px";
    s.style.animationDuration = 12 + Math.random() * 14 + "s";
    s.style.animationDelay = -Math.random() * 20 + "s";
    bg.appendChild(s);
  }
}

btn.addEventListener("click", sortear);
coracoesDeFundo();
restaurar();
