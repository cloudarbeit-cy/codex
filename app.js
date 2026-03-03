const storageKey = "nutrition-entries";

const form = document.getElementById("mealForm");
const entriesBody = document.getElementById("entries");
const emptyState = document.getElementById("emptyState");
const filterDate = document.getElementById("filterDate");
const clearFilter = document.getElementById("clearFilter");
const addSample = document.getElementById("addSample");
const mealDateInput = document.getElementById("mealDate");

const summary = {
  calories: document.getElementById("sumCalories"),
  protein: document.getElementById("sumProtein"),
  carbs: document.getElementById("sumCarbs"),
  fat: document.getElementById("sumFat"),
  goalCalories: document.getElementById("goalCalories"),
  goalProtein: document.getElementById("goalProtein"),
};

const defaultGoals = {
  calories: 2000,
  protein: 150,
};

const loadEntries = () => {
  const raw = localStorage.getItem(storageKey);
  return raw ? JSON.parse(raw) : [];
};

const saveEntries = (entries) => {
  localStorage.setItem(storageKey, JSON.stringify(entries));
};

const formatNumber = (value) =>
  new Intl.NumberFormat("de-DE", {
    maximumFractionDigits: 1,
  }).format(value);

const formatDate = (date) => date.toISOString().slice(0, 10);

const renderSummary = (entries) => {
  const totals = entries.reduce(
    (acc, entry) => {
      acc.calories += entry.calories;
      acc.protein += entry.protein;
      acc.carbs += entry.carbs;
      acc.fat += entry.fat;
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  summary.calories.textContent = `${formatNumber(totals.calories)} kcal`;
  summary.protein.textContent = `${formatNumber(totals.protein)} g`;
  summary.carbs.textContent = `${formatNumber(totals.carbs)} g`;
  summary.fat.textContent = `${formatNumber(totals.fat)} g`;

  summary.goalCalories.value = Math.min(totals.calories, defaultGoals.calories);
  summary.goalCalories.max = defaultGoals.calories;
  summary.goalProtein.value = Math.min(totals.protein, defaultGoals.protein);
  summary.goalProtein.max = defaultGoals.protein;
};

const renderEntries = (entries) => {
  entriesBody.innerHTML = "";
  if (entries.length === 0) {
    emptyState.style.display = "block";
    return;
  }
  emptyState.style.display = "none";

  entries.forEach((entry) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${entry.name}</td>
      <td>${entry.time}</td>
      <td>${formatNumber(entry.calories)} kcal</td>
      <td>${formatNumber(entry.protein)} g</td>
      <td>${formatNumber(entry.carbs)} g</td>
      <td>${formatNumber(entry.fat)} g</td>
      <td><button class="ghost" data-id="${entry.id}">Löschen</button></td>
    `;
    entriesBody.appendChild(row);
  });
};

const applyFilter = (entries) => {
  if (!filterDate.value) {
    renderEntries(entries);
    renderSummary(entries);
    return;
  }

  const filtered = entries.filter((entry) => entry.date === filterDate.value);
  renderEntries(filtered);
  renderSummary(filtered);
};

const addEntry = (data) => {
  const entries = loadEntries();
  const entry = {
    id: crypto.randomUUID(),
    name: data.mealName,
    time: data.mealTime,
    calories: Number(data.mealCalories),
    protein: Number(data.mealProtein),
    carbs: Number(data.mealCarbs),
    fat: Number(data.mealFat),
    date: data.mealDate,
  };
  const next = [entry, ...entries];
  saveEntries(next);
  applyFilter(next);
};

const removeEntry = (id) => {
  const entries = loadEntries().filter((entry) => entry.id !== id);
  saveEntries(entries);
  applyFilter(entries);
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  addEntry(data);
  form.reset();
});

entriesBody.addEventListener("click", (event) => {
  const target = event.target;
  if (target instanceof HTMLButtonElement && target.dataset.id) {
    removeEntry(target.dataset.id);
  }
});

filterDate.addEventListener("change", () => applyFilter(loadEntries()));
clearFilter.addEventListener("click", () => {
  filterDate.value = "";
  applyFilter(loadEntries());
});

addSample.addEventListener("click", () => {
  const sample = [
    {
      id: crypto.randomUUID(),
      name: "Frühstück",
      time: "08:30",
      calories: 420,
      protein: 32,
      carbs: 45,
      fat: 12,
      date: formatDate(new Date()),
    },
    {
      id: crypto.randomUUID(),
      name: "Mittagessen",
      time: "12:45",
      calories: 610,
      protein: 38,
      carbs: 70,
      fat: 18,
      date: formatDate(new Date()),
    },
  ];
  saveEntries(sample);
  applyFilter(sample);
});

mealDateInput.value = formatDate(new Date());
applyFilter(loadEntries());
