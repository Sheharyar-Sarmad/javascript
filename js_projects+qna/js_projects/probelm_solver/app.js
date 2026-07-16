// ======== GLOBAL STATE ========
let factors = [];
let options = [];

// ======== DOM ELEMENTS ========
const factorForm = document.getElementById("factorForm");
const factorName = document.getElementById("factorName");
const factorWeight = document.getElementById("factorWeight");
const factorsList = document.getElementById("factorsList");

const optionForm = document.getElementById("optionForm");
const optionName = document.getElementById("optionName");
const optionsContainer = document.getElementById("optionsContainer");

const computeBtn = document.getElementById("computeBtn");
const bestChoice = document.getElementById("bestChoice");
const resetAll = document.getElementById("resetAll");

// ======== ADD FACTOR ========
factorForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = factorName.value.trim();
  const weight = parseInt(factorWeight.value);

  if (name && weight) {
    factors.push({ name, weight });
    factorName.value = "";
    renderFactors();
    renderOptions();
  }
});

// ======== ADD OPTION ========
optionForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = optionName.value.trim();

  if (name) {
    const ratings = {};
    factors.forEach(f => (ratings[f.name] = 5));
    options.push({ name, ratings });
    optionName.value = "";
    renderOptions();
  }
});

// ======== EDIT FACTOR ========
function editFactor(index) {
  const f = factors[index];
  const newName = prompt("Edit factor name:", f.name);
  const newWeight = parseInt(prompt("Edit weight (1-10):", f.weight));
  if (newName && newWeight >= 1 && newWeight <= 10) {
    f.name = newName;
    f.weight = newWeight;
    renderFactors();
    renderOptions();
  }
}

// ======== DELETE FACTOR ========
function deleteFactor(index) {
  const removed = factors[index].name;
  factors.splice(index, 1);
  options.forEach(o => delete o.ratings[removed]);
  renderFactors();
  renderOptions();
}

// ======== EDIT OPTION ========
function editOption(index) {
  const o = options[index];
  const newName = prompt("Edit option name:", o.name);
  if (newName) {
    o.name = newName;
    renderOptions();
  }
}

// ======== DELETE OPTION ========
function deleteOption(index) {
  options.splice(index, 1);
  renderOptions();
}

// ======== RENDER FACTORS ========
function renderFactors() {
  factorsList.innerHTML = "";
  factors.forEach((f, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${f.name} (Weight: ${f.weight})
      <span>
        <button class="edit" onclick="editFactor(${i})">Edit</button>
        <button class="delete" onclick="deleteFactor(${i})">Delete</button>
      </span>
    `;
    factorsList.appendChild(li);
  });
}

// ======== RENDER OPTIONS ========
function renderOptions() {
  optionsContainer.innerHTML = "";
  options.forEach((o, i) => {
    const div = document.createElement("div");
    div.className = "option-block";
    let ratingsHTML = "";
    factors.forEach(f => {
      const val = o.ratings[f.name] ?? 5;
      ratingsHTML += `
        <label>${f.name}:
          <input type="range" min="1" max="10" value="${val}" 
          oninput="options[${i}].ratings['${f.name}']=parseInt(this.value)">
        </label>
      `;
    });
    div.innerHTML = `
      <h3>${o.name}</h3>
      ${ratingsHTML}
      <div>
        <button class="edit" onclick="editOption(${i})">Edit</button>
        <button class="delete" onclick="deleteOption(${i})">Delete</button>
      </div>
    `;
    optionsContainer.appendChild(div);
  });
}

// ======== COMPUTE RESULT ========
computeBtn.addEventListener("click", () => {
  if (factors.length === 0 || options.length === 0) {
    bestChoice.textContent = "Add both factors and options!";
    return;
  }

  const scores = options.map(o => {
    let total = 0;
    let weightSum = 0;
    for (const f of factors) {
      total += (o.ratings[f.name] || 0) * f.weight;
      weightSum += f.weight;
    }
    return { name: o.name, score: total / weightSum };
  });

  scores.sort((a, b) => b.score - a.score);
  bestChoice.textContent = `Best choice: ${scores[0].name} (${scores[0].score.toFixed(2)} pts)`;
});

// ======== RESET ========
resetAll.addEventListener("click", () => {
  if (confirm("Clear all data?")) {
    factors = [];
    options = [];
    renderFactors();
    renderOptions();
    bestChoice.textContent = "Add factors & options to see the result.";
  }
});
