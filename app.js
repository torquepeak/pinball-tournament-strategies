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

function cardHtml(m) {
  const open = expanded.has(m.id);
  return `
    <div class="card rounded-xl overflow-hidden ${open ? "ring-1 ring-blue-500" : ""}" data-id="${esc(m.id)}">
      <button type="button" class="w-full text-left px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-700 transition card-header" aria-expanded="${open}" onclick="toggleCard('${esc(m.id)}')">
        <span class="min-w-0">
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
  if (q && !list.length) {
    html = `
      <div class="card rounded-lg p-6 text-center">
        <i class="fas fa-search text-3xl text-slate-500 mb-3"></i>
        <p class="text-lg font-medium">No strategy for “${esc(q)}”</p>
        <p class="text-slate-400 text-sm mt-2 mb-4">This machine isn’t in the app yet. Request it and the Pinball tournament bot will generate the strategy and add it.</p>
        <button onclick="requestMachine('${q.replace(/'/g, "\\'").replace(/"/g, "&quot;")}')" class="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
          Request “${esc(q)}” from bot
        </button>
      </div>
    `;
  } else if (!list.length) {
    html = `<div class="card rounded-lg p-6 text-center text-slate-400">No games match your deep dive search.</div>`;
  }
  container.innerHTML = html;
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

document.getElementById("search").addEventListener("input", renderList);
document.getElementById("deepSearch").addEventListener("input", renderList);

viewOrder = loadViewOrder();
renderList();
