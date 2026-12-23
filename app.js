let currentMachine = null;
let recent = JSON.parse(localStorage.getItem("pinballRecent") || "[]");

function renderRecent() {
  const container = document.getElementById("recentList");
  const ids = recent.length ? recent : recentIds;
  container.innerHTML = ids.map(id => {
    const m = machines.find(x => x.id === id);
    if (!m) return "";
    return `
      <div class="card rounded-xl p-3 min-w-[180px] cursor-pointer hover:bg-slate-700 transition" onclick="showMachine('${m.id}')">
        <div class="font-semibold text-sm">${m.name}</div>
        <div class="text-xs text-slate-400 mt-1">${m.manufacturer} ${m.year}</div>
        <div class="text-xs text-blue-300 mt-2 line-clamp-2">${m.easterEgg}</div>
      </div>
    `;
  }).join("");
}

function showMachine(id) {
  const m = machines.find(x => x.id === id);
  if (!m) return;
  currentMachine = m;

  recent = [id, ...recent.filter(x => x !== id)].slice(0, 8);
  localStorage.setItem("pinballRecent", JSON.stringify(recent));
  renderRecent();

  document.getElementById("home").classList.add("hidden");
  const detail = document.getElementById("detail");
  detail.classList.remove("hidden");

  document.getElementById("searchResults").innerHTML = "";
  document.getElementById("searchResults").classList.add("hidden");

  detail.innerHTML = `
    <div class="section">
      <div class="flex items-start justify-between mb-3">
        <div>
          <h2 class="text-2xl font-bold">${m.name}</h2>
          <p class="text-slate-400 text-sm">${m.manufacturer} · ${m.year}</p>
        </div>
        <button onclick="hideDetail()" class="text-slate-400 hover:text-white"><i class="fas fa-times"></i></button>
      </div>

      <div class="highlight rounded-lg p-3 mb-4 text-sm">
        <i class="fas fa-lightbulb text-yellow-400 mr-1"></i>
        <strong>Note:</strong> ${m.easterEgg}
      </div>

      <div class="mb-6">
        <h3 class="text-lg font-semibold mb-3 text-blue-300">Ball One</h3>
        <div class="grid gap-3">
          <div class="card rounded-lg p-3"><strong class="text-green-400">Skill Shot</strong><p class="text-sm mt-1">${m.ballOne.skillShot}</p></div>
          <div class="card rounded-lg p-3"><strong class="text-yellow-400">Multiball</strong><p class="text-sm mt-1">${m.ballOne.multiball}</p></div>
          <div class="card rounded-lg p-3"><strong class="text-purple-400">Modes</strong><p class="text-sm mt-1">${m.ballOne.modes}</p></div>
          <div class="card rounded-lg p-3"><strong class="text-red-400">Multipliers</strong><p class="text-sm mt-1">${m.ballOne.multipliers}</p></div>
        </div>
      </div>

      <div id="strategySection" class="opacity-0">
        <h3 class="text-lg font-semibold mb-3 text-blue-300">Strategy</h3>
        <div class="card rounded-lg p-4 text-sm whitespace-pre-line">${m.strategy}</div>
      </div>

      <details class="mt-6 card rounded-lg">
        <summary class="p-4 cursor-pointer font-semibold flex items-center justify-between">
          Playfield Diagram
          <i class="fas fa-chevron-down text-slate-400"></i>
        </summary>
        <div class="p-4 border-t border-slate-700">
          <img src="${m.playfieldImage}" alt="Playfield of ${m.name}" class="w-full rounded-lg mb-4" onerror="this.style.display='none'">
          <a href="${m.pinside}" target="_blank" class="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm">
            <i class="fas fa-external-link-alt"></i>
            View on PinSide
          </a>
        </div>
      </details>
    </div>
  `;

  setTimeout(() => {
    const strat = document.getElementById("strategySection");
    if (strat) {
      strat.classList.remove("opacity-0");
      strat.classList.add("section");
    }
  }, 200);
}

function hideDetail() {
  document.getElementById("detail").classList.add("hidden");
  document.getElementById("home").classList.remove("hidden");
  document.getElementById("search").value = "";
  document.getElementById("searchResults").innerHTML = "";
  document.getElementById("searchResults").classList.add("hidden");
}

function filterMachines(query) {
  if (!query) return [];
  const q = query.toLowerCase();
  return machines.filter(m => 
    m.name.toLowerCase().includes(q) || 
    m.manufacturer.toLowerCase().includes(q) ||
    m.easterEgg.toLowerCase().includes(q)
  );
}

async function requestMachine(query) {
  const btn = event.target;
  btn.disabled = true;
  btn.textContent = "Requesting from bot...";
  try {
    const res = await fetch("/api/request-machine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ machine: query })
    });
    if (res.ok) {
      btn.textContent = "Requested! Refresh in a minute";
    } else {
      btn.textContent = "Request failed — try again";
      btn.disabled = false;
    }
  } catch (e) {
    btn.textContent = "Request failed — try again";
    btn.disabled = false;
  }
}

function renderSearchResults(results, query) {
  const container = document.getElementById("searchResults");
  if (!results.length) {
    container.innerHTML = `
      <div class="card rounded-lg p-6 text-center">
        <i class="fas fa-search text-3xl text-slate-500 mb-3"></i>
        <p class="text-lg font-medium">No strategy for “${query}”</p>
        <p class="text-slate-400 text-sm mt-2 mb-4">This machine isn’t in the app yet. Request it and the Pinball tournament bot will generate the strategy and add it.</p>
        <button onclick="requestMachine('${query.replace(/'/g, "\\'")}')" class="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
          Request “${query}” from bot
        </button>
      </div>
    `;
    container.classList.remove("hidden");
    return;
  }
  container.innerHTML = results.map(m => `
    <div class="card rounded-lg p-3 cursor-pointer hover:bg-slate-700 transition" onclick="showMachine('${m.id}')">
      <div class="font-medium">${m.name}</div>
      <div class="text-xs text-slate-400">${m.manufacturer} ${m.year}</div>
      <div class="text-xs text-blue-300 mt-1 line-clamp-1">${m.easterEgg}</div>
    </div>
  `).join("");
  container.classList.remove("hidden");
}

document.getElementById("search").addEventListener("input", (e) => {
  const q = e.target.value.trim();
  const detail = document.getElementById("detail");
  const home = document.getElementById("home");
  const resultsContainer = document.getElementById("searchResults");

  if (!q) {
    detail.classList.add("hidden");
    home.classList.remove("hidden");
    resultsContainer.innerHTML = "";
    resultsContainer.classList.add("hidden");
    return;
  }

  const results = filterMachines(q);
  detail.classList.add("hidden");
  home.classList.add("hidden");
  renderSearchResults(results, q);
});

document.getElementById("deepSearch").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  if (!q || !currentMachine) return;
  const detail = document.getElementById("detail");
  if (detail.textContent.toLowerCase().includes(q)) {
    console.log("Deep dive match found for:", q);
  }
});

renderRecent();
