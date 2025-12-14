const quizBody = document.getElementById("quizBody");
const searchInput = document.getElementById("search");
const team1CountEl = document.getElementById("team1Count");
const team2CountEl = document.getElementById("team2Count");
const resetBtn = document.getElementById("resetBtn");
const exportBtn = document.getElementById("exportBtn");
const importFile = document.getElementById("importFile");
const addBtn = document.getElementById("addBtn");
const newQuestionEl = document.getElementById("newQuestion");
const newAnswerEl = document.getElementById("newAnswer");
const themeToggle = document.getElementById("themeToggle");
const clearAllBtn = document.getElementById("clearAllBtn");
const bulkTextEl = document.getElementById("bulkText");
const bulkAddBtn = document.getElementById("bulkAddBtn");
const bulkReplaceBtn = document.getElementById("bulkReplaceBtn");


let quizData = [];
const NEW_DEFAULT = [
  { frage: "Wie viele Jahre dauert ein Jahrzehnt?", antwort: "10 Jahre" },
  { frage: "Wie viele Knochen hat ein erwachsener Mensch?", antwort: "206" },
  { frage: "Wer malte die Mona Lisa?", antwort: "Leonardo da Vinci" },
  { frage: "Wie viele Sekunden hat eine Stunde?", antwort: "3600" },
  { frage: "Wie viele Grad hat ein rechter Winkel?", antwort: "90 Grad" },
  { frage: "Wie viele Planeten haben Ringe?", antwort: "4" },
  { frage: "Wie viele Bundesländer hatte die ehemalige DDR?", antwort: "5" },
  { frage: "Wie viele Ziffern hat die Zahl 1 Milliarde?", antwort: "10" },
  { frage: "Wie viele Bundesländer grenzen an Nordrhein-Westfalen?", antwort: "4" },
  { frage: "Wie viele Jahre war Angela Merkel Bundeskanzlerin?", antwort: "16 Jahre" },
  { frage: "Wie viele Monate haben 31 Tage?", antwort: "7" },
  { frage: "Wie viele Hauptstädte hat Südafrika?", antwort: "3" },
  { frage: "Wie viele Spieler sind in einer Volleyballmannschaft auf dem Feld?", antwort: "6" },
  { frage: "Wie viele Farben hat ein Regenbogen?", antwort: "7" },
  { frage: "Wie viele Monde hat der Mars?", antwort: "2" },
  { frage: "Wie viele Punkte gibt es für einen Sieg in der Bundesliga?", antwort: "3" },
  { frage: "Wie viele Länder haben bisher die Fußball-WM gewonnen?", antwort: "8" },
  { frage: "Welches chemische Symbol ist Al?", antwort: "Aluminium" },
  { frage: "Wie viele Kontinente gibt es?", antwort: "7" },
  { frage: "Welches Organ pumpt Blut durch den Körper?", antwort: "Herz" },
  { frage: "Welcher Planet hat die meisten Monde?", antwort: "Saturn" },
  { frage: "Wie nennt man den Prozess, wo Schnee zu Wasser wird?", antwort: "Schmelzen" },
  { frage: "In welchem Monat ist Neujahr?", antwort: "Januar" },
  { frage: "Wie heißt die Hauptstadt von Italien?", antwort: "Rom" },
  { frage: "Wie viele stehen bei einem Eishockey-Team auf dem Feld?", antwort: "6 Spieler" },
  { frage: "Wie viele Titel hat Frankreich? (Fußball-WM)", antwort: "2 Titel" },
  { frage: "Bei wie viel Grad gefriert Wasser?", antwort: "0 Grad Celsius" },
  { frage: "Wofür steht H₂O?", antwort: "Wasser" },
  { frage: "Wie viele Zähne hat ein Erwachsener?", antwort: "32" },
  { frage: "Was ist der pH-Wert von reinem Wasser?", antwort: "7" },
  { frage: "Wie viele Herzen hat ein Oktopus?", antwort: "3" },
  { frage: "Wie viele Chromosomen hat ein Mensch?", antwort: "46" },
  { frage: "Wie viele Ecken hat ein Würfel?", antwort: "8" }
];
 
const PROJECT_ID = (location.pathname.split("/")[1] || "root");
const STORAGE_PREFIX = `quiz_${PROJECT_ID}`;
const LS = {
  data: `${STORAGE_PREFIX}_data`,
  theme: `${STORAGE_PREFIX}_theme`,
  seed: `${STORAGE_PREFIX}_seedReplace_2025-12-v2`
};

function loadTheme() {
  const t = localStorage.getItem(LS.theme);
  if (t === "light") {
    document.documentElement.removeAttribute("data-theme");
    themeToggle.checked = false;
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.checked = true;
    if (t !== "dark") localStorage.setItem(LS.theme, "dark");
  }
}

function saveTheme() {
  const t = themeToggle.checked ? "dark" : "light";
  localStorage.setItem(LS.theme, t);
  if (t === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
}

function loadData() {
  const raw = localStorage.getItem(LS.data);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        quizData = parsed;
        persist();
        return;
      }
    } catch {}
  }
  quizData = [];
  persist();
}

function persist() {
  localStorage.setItem(LS.data, JSON.stringify(quizData));
}

function cryptoId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

 

function render() {
  quizBody.innerHTML = "";
  quizData.forEach((item, idx) => {
    const tr = document.createElement("tr");
    const nr = document.createElement("td");
    nr.textContent = String(idx + 1);
    const q = document.createElement("td");
    q.textContent = item.frage;
    const a = document.createElement("td");
    a.textContent = item.antwort;
    const t1 = document.createElement("td");
    const t1c = document.createElement("input");
    t1c.type = "checkbox";
    t1c.checked = !!item.team1;
    t1c.addEventListener("change", () => {
      item.team1 = t1c.checked;
      persist();
      updateCounts();
    });
    t1.appendChild(t1c);
    const t2 = document.createElement("td");
    const t2c = document.createElement("input");
    t2c.type = "checkbox";
    t2c.checked = !!item.team2;
    t2c.addEventListener("change", () => {
      item.team2 = t2c.checked;
      persist();
      updateCounts();
    });
    t2.appendChild(t2c);

    const actions = document.createElement("td");
    actions.className = "actions";
    const editBtn = document.createElement("button");
    editBtn.className = "action edit";
    editBtn.textContent = "Bearbeiten";
    editBtn.addEventListener("click", () => editItem(item.id));
    const delBtn = document.createElement("button");
    delBtn.className = "action delete";
    delBtn.textContent = "Löschen";
    delBtn.addEventListener("click", () => deleteItem(item.id));
    actions.appendChild(editBtn);
    actions.appendChild(delBtn);

    tr.appendChild(nr);
    tr.appendChild(q);
    tr.appendChild(a);
    tr.appendChild(t1);
    tr.appendChild(t2);
    tr.appendChild(actions);
    quizBody.appendChild(tr);
  });
  updateCounts();
  applyFilter(searchInput.value);
}

function updateCounts() {
  const t1 = quizData.reduce((acc, it) => acc + (it.team1 ? 1 : 0), 0);
  const t2 = quizData.reduce((acc, it) => acc + (it.team2 ? 1 : 0), 0);
  team1CountEl.textContent = String(t1);
  team2CountEl.textContent = String(t2);
}

function addQuestion() {
  const frage = newQuestionEl.value.trim();
  const antwort = newAnswerEl.value.trim();
  if (!frage || !antwort) return alert("Bitte Frage und Antwort ausfüllen!");
  quizData.push({ id: cryptoId(), frage, antwort, team1: false, team2: false });
  newQuestionEl.value = "";
  newAnswerEl.value = "";
  persist();
  render();
}

function parseLine(line) {
  if (!line) return null;
  const arrowPos = line.indexOf("→");
  const altPos = line.indexOf("->");
  const pos = arrowPos >= 0 ? arrowPos : altPos;
  if (pos < 0) return null;
  const left = line.slice(0, pos).trim();
  let right = line.slice(pos + (arrowPos >= 0 ? 1 : 2)).trim();
  right = right.replace(/✅.*$/g, "").trim();
  right = right.split("–")[0].split("—")[0].trim();
  right = right.replace(/\(.*?\)/g, "").trim();
  right = right.replace(/Richtig.*$/i, "").trim();
  if (!left || !right) return null;
  return { frage: left, antwort: right };
}

function bulkAddFromText() {
  const lines = (bulkTextEl.value || "").split(/\r?\n/);
  const added = [];
  lines.forEach(l => {
    const p = parseLine(l.trim());
    if (p) added.push(p);
  });
  if (!added.length) return alert("Keine gültigen Einträge gefunden.");
  added.forEach(({ frage, antwort }) => {
    quizData.push({ id: cryptoId(), frage, antwort, team1: false, team2: false });
  });
  persist();
  render();
  alert(`${added.length} Einträge hinzugefügt.`);
  bulkTextEl.value = "";
}

function bulkReplaceFromText() {
  const lines = (bulkTextEl.value || "").split(/\r?\n/);
  const next = [];
  lines.forEach(l => {
    const p = parseLine(l.trim());
    if (p) next.push(p);
  });
  if (!next.length) return alert("Keine gültigen Einträge gefunden.");
  quizData = next.map(({ frage, antwort }) => ({ id: cryptoId(), frage, antwort, team1: false, team2: false }));
  persist();
  render();
  alert(`Liste ersetzt: ${next.length} Einträge.`);
  bulkTextEl.value = "";
}

function editItem(id) {
  const idx = quizData.findIndex(i => i.id === id);
  if (idx < 0) return;
  const q = prompt("Neue Frage eingeben:", quizData[idx].frage);
  if (q == null) return;
  const a = prompt("Neue Antwort eingeben:", quizData[idx].antwort);
  if (a == null) return;
  quizData[idx].frage = q.trim();
  quizData[idx].antwort = a.trim();
  persist();
  render();
}

function deleteItem(id) {
  const ok = confirm("Frage löschen?");
  if (!ok) return;
  quizData = quizData.filter(i => i.id !== id);
  persist();
  render();
}

function applyFilter(q) {
  const term = (q || "").toLowerCase();
  Array.from(quizBody.querySelectorAll("tr")).forEach((tr, i) => {
    const frage = quizData[i]?.frage?.toLowerCase() || "";
    const antwort = quizData[i]?.antwort?.toLowerCase() || "";
    const visible = !term || frage.includes(term) || antwort.includes(term);
    tr.style.display = visible ? "" : "none";
  });
}

function resetChecks() {
  quizData = quizData.map(i => ({ ...i, team1: false, team2: false }));
  persist();
  render();
}

function exportJson() {
  const blob = new Blob([JSON.stringify(quizData, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "quiz.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function importJson(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data)) return alert("Ungültiges JSON-Format.");
      quizData = data.map(it => ({
        id: it.id || cryptoId(),
        frage: String(it.frage || ""),
        antwort: String(it.antwort || ""),
        team1: !!it.team1,
        team2: !!it.team2
      }));
      persist();
      render();
    } catch {
      alert("Import fehlgeschlagen.");
    }
  };
  reader.readAsText(file);
}

document.addEventListener("DOMContentLoaded", () => {
  loadTheme();
  try {
    localStorage.removeItem("quizData");
    localStorage.removeItem("theme");
  } catch {}
  loadData();
  const seedKey = LS.seed;
  if (localStorage.getItem(seedKey) !== "done") {
    quizData = NEW_DEFAULT.map(({ frage, antwort }) => ({
      id: cryptoId(), frage, antwort, team1: false, team2: false
    }));
    persist();
    localStorage.setItem(seedKey, "done");
  }
  render();
  addBtn.addEventListener("click", addQuestion);
  searchInput.addEventListener("input", e => applyFilter(e.target.value));
  resetBtn.addEventListener("click", resetChecks);
  exportBtn.addEventListener("click", exportJson);
  importFile.addEventListener("change", e => {
    const f = e.target.files?.[0];
    if (f) importJson(f);
    importFile.value = "";
  });
  themeToggle.addEventListener("change", saveTheme);
  if (bulkAddBtn) bulkAddBtn.addEventListener("click", bulkAddFromText);
  if (bulkReplaceBtn) bulkReplaceBtn.addEventListener("click", bulkReplaceFromText);
  if (clearAllBtn) clearAllBtn.addEventListener("click", () => {
    const ok = confirm("Alle Fragen löschen?");
    if (!ok) return;
    quizData = [];
    persist();
    render();
  });
});
