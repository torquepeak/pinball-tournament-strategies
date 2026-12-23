// Full most-recently-viewed order (newest first), persisted in localStorage under "pinballRecent".
// No cap: every viewed machine keeps its place in the order.
let viewOrder = [];
const expanded = new Set();

function loadViewOrder() {
  let stored = null;
  try { stored = JSON.parse(localStorage.getItem("pinballRecent") || "null"); } catch (e) { stored = null; }
  const valid = new Set(machines.map(m => m.id));
  let ids = Array.isArray(stored) ? stored : [];
  // No saved history yet: seed from the previous "recent" order in data.js
  if (!ids.length && typeof recentIds !== "undefined") ids = recentIds.slice();
  const seen = new Set();
  return ids.filter(id => valid.has(id) && !seen.has(id) && seen.add(id));
}

function markViewed(id) {
  viewOrder = [id, ...viewOrder.filter(x => x !== id)];
  try { localStorage.setItem("pinballRecent", JSON.stringify(viewOrder)); } catch (e) {}
}

function orderedMachines() {
  const viewed = viewOrder.map(id => machines.find(m => m.id === id)).filter(Boolean);
  const rest = machines.filter(m => !viewOrder.includes(m.id))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: "base" }));
  return [...viewed, ...rest];
}

function esc(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function machineBody(m) {
  return `
    <div class="px-4 pb-4 pt-1 border-t border-slate-700">
      <p class="text-slate-400 text-sm mb-3">${esc(m.manufacturer)} · ${esc(m.year)}</p>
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

      <div class="mb-4">
        <h3 class="text-lg font-semibold mb-3 text-blue-300">Strategy</h3>
        <div class="card rounded-lg p-4 text-sm whitespace-pre-line">${m.strategy}</div>
      </div>

      <details class="mt-4 card rounded-lg">
        <summary class="p-4 cursor-pointer font-semibold flex items-center justify-between">
          Playfield Diagram
          <i class="fas fa-chevron-down text-slate-400"></i>
        </summary>
        <div class="p-4 border-t border-slate-700">
          <img src="${m.playfieldImage}" alt="Playfield of ${esc(m.name)}" class="w-full rounded-lg mb-4" onerror="this.style.display='none'">
          <a href="${m.pinside}" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm">
            <i class="fas fa-external-link-alt"></i>
            View on PinSide
          </a>
        </div>
      </details>
    </div>
  `;
}

function backglassPlaceholder() {
  const span = document.createElement("span");
  span.className = "text-slate-500 text-lg";
  span.innerHTML = '<i class="fas fa-image" aria-hidden="true"></i>';
  return span;
}

function cardHtml(m) {
  const open = expanded.has(m.id);
  return `
    <div class="card rounded-xl overflow-hidden ${open ? "ring-1 ring-blue-500" : ""}" data-id="${esc(m.id)}">
      <button type="button" class="w-full text-left px-3 py-2 flex items-center justify-between gap-3 hover:bg-slate-700 transition card-header" aria-expanded="${open}" onclick="toggleCard('${esc(m.id)}')">
        <span class="backglass-thumb shrink-0 w-14 h-11 rounded-md overflow-hidden bg-slate-800 border border-slate-700 flex items-center justify-center">
          ${m.backglass ? `<img src="${esc(m.backglass)}" alt="${esc(m.name)} backglass" loading="lazy" decoding="async" class="w-full h-full object-contain" onerror="this.replaceWith(backglassPlaceholder())">` : '<i class="fas fa-image text-slate-500 text-lg" aria-hidden="true"></i>'}
        </span>
        <span class="min-w-0 flex-1">
          <span class="block font-semibold text-white truncate">${esc(m.name)}</span>
          <span class="block text-xs text-slate-400 truncate">${esc(m.manufacturer)} · ${esc(m.year)}</span>
        </span>
        <i class="fas fa-chevron-${open ? "up" : "down"} text-slate-400 shrink-0"></i>
      </button>
      ${open ? `<div class="section">${machineBody(m)}</div>` : ""}
    </div>
  `;
}

function getFilter() {
  const q = document.getElementById("search").value.trim().toLowerCase();
  const dq = document.getElementById("deepSearch").value.trim().toLowerCase();
  return { q, dq };
}

function visibleMachines() {
  const { q, dq } = getFilter();
  let list = orderedMachines();
  if (q) {
    list = list.filter(m =>
      m.name.toLowerCase().includes(q) ||
      m.manufacturer.toLowerCase().includes(q) ||
      (m.easterEgg || "").toLowerCase().includes(q)
    );
  }
  if (dq) {
    list = list.filter(m => JSON.stringify(m).toLowerCase().includes(dq));
  }
  return list;
}

function renderList() {
  const container = document.getElementById("machineList");
  const { q, dq } = getFilter();
  const list = visibleMachines();
  const heading = document.getElementById("listHeading");
  heading.textContent = (q || dq) ? `Matches (${list.length})` : `All Games (${machines.length})`;

  let html = list.map(cardHtml).join("");
  let requestName = null;
  if (q && selectedSuggestion) {
    html = requestPanelHtml() + html;
    requestName = machineLabel(selectedSuggestion);
  } else if (q && !list.length && !currentSuggestions.length) {
    html = fallbackRequestHtml(document.getElementById("search").value.trim());
    requestName = document.getElementById("search").value.trim();
  } else if (!list.length && q && currentSuggestions.length) {
    html = `<div class="text-center text-slate-400 text-sm py-4">Pick a suggestion above to open a saved strategy or request one.</div>`;
  } else if (!list.length) {
    html = `<div class="card rounded-lg p-6 text-center text-slate-400">No games match your search.</div>`;
  }
  heading.classList.toggle("hidden", !!(q && (selectedSuggestion || (!list.length && !currentSuggestions.length))));
  container.innerHTML = html;
  const btn = document.getElementById("requestBtn");
  if (btn && requestName !== null) btn.addEventListener("click", () => requestMachine(requestName, btn));
}

function toggleCard(id) {
  if (expanded.has(id)) {
    expanded.delete(id);
  } else {
    expanded.add(id);
    markViewed(id);
  }
  renderList();
  if (expanded.has(id)) {
    const el = document.querySelector(`#machineList [data-id="${CSS.escape(id)}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// Backwards compatible entry point (e.g. old links): expand and bring to top
function showMachine(id) {
  const m = machines.find(x => x.id === id);
  if (!m) return;
  expanded.add(id);
  markViewed(id);
  renderList();
}


document.getElementById("search").addEventListener("input", () => {
  selectedSuggestion = null;
  activeIndex = -1;
  renderSuggestions();
  renderList();
});

document.getElementById("search").addEventListener("keydown", (ev) => {
  if (!currentSuggestions.length || selectedSuggestion) return;
  if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
    ev.preventDefault();
    const n = currentSuggestions.length;
    activeIndex = ev.key === "ArrowDown" ? (activeIndex + 1) % n : (activeIndex - 1 + n) % n;
    renderSuggestions();
  } else if (ev.key === "Enter" && activeIndex >= 0) {
    ev.preventDefault();
    chooseSuggestion(activeIndex);
  } else if (ev.key === "Escape") {
    document.getElementById("suggestions").classList.add("hidden");
  }
});

document.getElementById("suggestions").addEventListener("mousedown", ev => ev.preventDefault());
document.getElementById("suggestions").addEventListener("click", (ev) => {
  const btn = ev.target.closest("[data-idx]");
  if (btn) chooseSuggestion(Number(btn.dataset.idx));
});
document.getElementById("deepSearch").addEventListener("input", renderList);


// ---------------------------------------------------------------------------
// Search suggestions (catalog.js = compact OPDB catalog, bundled in the repo)
// ---------------------------------------------------------------------------
const catalogRows = (typeof catalog !== "undefined" ? catalog : []).map(r => ({
  name: r[0], manufacturer: r[1] || "", year: r[2] || "", aliases: r[3] || []
}));

function normText(s) {
  return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, " ").trim();
}

const MANUF_ALIASES = { "jjp": "jersey jack pinball", "jersey jack": "jersey jack pinball" };
function normManuf(s) {
  const n = normText(s);
  return MANUF_ALIASES[n] || n;
}

// Map a saved strategy in data.js to a catalog row (exact name, or name + edition).
function findSavedFor(row) {
  const rn = normText(row.name);
  const rm = normManuf(row.manufacturer);
  return machines.find(m => {
    const mn = normText(m.name);
    const mm = normManuf(m.manufacturer);
    const manufOk = !mm || !rm || mm === rm || mm.includes(rm) || rm.includes(mm);
    return manufOk && (mn === rn);
  }) || null;
}

// All suggestable entries: catalog rows + any saved strategy missing from the catalog.
const suggestEntries = catalogRows.map(r => ({ ...r, saved: findSavedFor(r) }));
for (const m of machines) {
  if (!suggestEntries.some(e => e.saved && e.saved.id === m.id)) {
    suggestEntries.push({ name: m.name, manufacturer: m.manufacturer, year: m.year, aliases: [], saved: m });
  }
}
for (const e of suggestEntries) {
  e.keys = [e.name, ...e.aliases].map(normText).filter(Boolean);
  e.nName = normText(e.name);
}

function editDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      // transposition
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) cur[j] = Math.min(cur[j], prev[j - 1] + 1);
      rowMin = Math.min(rowMin, cur[j]);
    }
    if (rowMin > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

function allowedEdits(len) {
  if (len <= 3) return 0;
  if (len <= 5) return 1;
  if (len <= 10) return 2;
  return 3;
}

// Lower score = better match. Returns null if no match.
function matchScore(q, e) {
  const tol = allowedEdits(q.length);
  let best = null;
  const consider = s => { if (s !== null && (best === null || s < best)) best = s; };
  for (const key of e.keys) {
    if (key === q) { consider(0); continue; }
    if (key.startsWith(q)) { consider(1); continue; }
    const words = key.split(" ");
    if (words.some(w => w.startsWith(q))) { consider(2); continue; }
    if (key.includes(q)) { consider(3); continue; }
    // Multi-word: every query word is a prefix of some key word (any order)
    const qw = q.split(" ");
    if (qw.length > 1 && qw.every(w => words.some(k => k.startsWith(w)))) { consider(3.5); continue; }
    if (tol === 0) continue;
    // Typo tolerance: whole key, key prefix of similar length, and initials-free words
    let d = editDistance(q, key, tol);
    for (let len = Math.max(1, q.length - tol); len <= q.length + tol && len <= key.length; len++) {
      d = Math.min(d, editDistance(q, key.slice(0, len), tol));
    }
    if (qw.length === 1) {
      for (const w of words) d = Math.min(d, editDistance(q, w, tol));
    } else {
      // word-by-word fuzzy: compare against same number of leading words
      const lead = words.slice(0, qw.length).join(" ");
      d = Math.min(d, editDistance(q, lead, tol));
    }
    if (d <= tol) consider(4 + d);
  }
  return best;
}

function findSuggestions(query, limit = 8) {
  const q = normText(query);
  if (!q) return [];
  const scored = [];
  for (const e of suggestEntries) {
    const s = matchScore(q, e);
    if (s !== null) scored.push({ e, s });
  }
  scored.sort((a, b) =>
    a.s - b.s ||
    (b.e.saved ? 1 : 0) - (a.e.saved ? 1 : 0) ||
    a.e.nName.length - b.e.nName.length ||
    (b.e.year || 0) - (a.e.year || 0) ||
    a.e.nName.localeCompare(b.e.nName)
  );
  return scored.slice(0, limit).map(x => x.e);
}

function machineLabel(e) {
  const bits = [e.manufacturer, e.year].filter(Boolean).join(", ");
  return bits ? `${e.name} (${bits})` : e.name;
}

let currentSuggestions = [];
let selectedSuggestion = null; // unsaved catalog entry chosen by the user
let activeIndex = -1;

function renderSuggestions() {
  const box = document.getElementById("suggestions");
  const q = document.getElementById("search").value.trim();
  if (!q || selectedSuggestion) {
    box.innerHTML = "";
    box.classList.add("hidden");
    currentSuggestions = [];
    activeIndex = -1;
    return;
  }
  currentSuggestions = findSuggestions(q);
  if (!currentSuggestions.length) {
    box.innerHTML = "";
    box.classList.add("hidden");
    return;
  }
  box.innerHTML = currentSuggestions.map((e, i) => `
    <button type="button" role="option" data-idx="${i}" aria-selected="${i === activeIndex}"
      class="suggestion w-full text-left px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-700 transition ${i ? "border-t border-slate-700" : ""} ${i === activeIndex ? "bg-slate-700" : ""}">
      <span class="min-w-0">
        <span class="block text-sm font-medium text-white truncate">${esc(e.name)}</span>
        <span class="block text-xs text-slate-400 truncate">${esc([e.manufacturer, e.year].filter(Boolean).join(" · "))}</span>
      </span>
      ${e.saved
        ? '<span class="shrink-0 text-xs font-semibold text-green-300 bg-green-900/40 border border-green-700 rounded-full px-2 py-0.5"><i class="fas fa-check mr-1"></i>Saved</span>'
        : '<span class="shrink-0 text-xs text-slate-400">Not saved</span>'}
    </button>
  `).join("");
  box.classList.remove("hidden");
}

function requestPanelHtml() {
  if (selectedSuggestion) {
    const label = machineLabel(selectedSuggestion);
    return `
      <div class="card rounded-lg p-6 text-center" id="requestPanel">
        <i class="fas fa-robot text-3xl text-blue-400 mb-3"></i>
        <p class="text-lg font-medium">No saved strategy for ${esc(label)}</p>
        <p class="text-slate-400 text-sm mt-2 mb-4">Request it and the Pinball tournament bot will generate the strategy and add it.</p>
        <button id="requestBtn" class="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
          Request “${esc(label)}” from bot
        </button>
        <div class="mt-3"><button type="button" onclick="clearSelection()" class="text-xs text-slate-400 hover:text-white underline">Back to suggestions</button></div>
      </div>
    `;
  }
  return "";
}

function fallbackRequestHtml(q) {
  return `
    <div class="card rounded-lg p-6 text-center" id="requestPanel">
      <i class="fas fa-search text-3xl text-slate-500 mb-3"></i>
      <p class="text-lg font-medium">No known machine matched “${esc(q)}”</p>
      <p class="text-slate-400 text-sm mt-2 mb-4">Nothing in the pinball machine catalog matches what you typed. If this is a real machine, you can still request it using the text you typed.</p>
      <button id="requestBtn" class="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
        Request “${esc(q)}” from bot
      </button>
    </div>
  `;
}

function chooseSuggestion(i) {
  const e = currentSuggestions[i];
  if (!e) return;
  const input = document.getElementById("search");
  if (e.saved) {
    // Open the existing saved card; never request anything.
    selectedSuggestion = null;
    input.value = "";
    document.getElementById("suggestions").classList.add("hidden");
    expanded.add(e.saved.id);
    markViewed(e.saved.id);
    renderSuggestions();
    renderList();
    const el = document.querySelector(`#machineList [data-id="${CSS.escape(e.saved.id)}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    input.blur();
    return;
  }
  selectedSuggestion = e;
  input.value = e.name;
  renderSuggestions();
  renderList();
}

function clearSelection() {
  selectedSuggestion = null;
  renderSuggestions();
  renderList();
  document.getElementById("search").focus();
}

async function requestMachine(machineName, btn) {
  btn = btn || event.target;
  btn.disabled = true;
  btn.textContent = "Requesting from bot...";
  try {
    const res = await fetch("/api/request-machine", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ machine: machineName })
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

viewOrder = loadViewOrder();
renderList();
