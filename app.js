// =============================
// Sample data (so UI shows immediately)
// Replace by importing CSV.
// =============================
let meds = [
  {
    name:"Lisinopril",
    brand:"Prinivil, Zestril",
    ingredient:"Lisinopril",
    category:"cardiovascular",
    crush:"Safe",
    divide:"Safe",
    crush_details:"May be crushed and mixed with water. Stable in water for several hours.",
    divide_details:"Scored tablets can be divided. Use immediately after dividing.",
    important_warnings:"Protect from moisture after crushing or dividing.",
    alternatives:"Oral solution can be compounded."
  },
  {
    name:"Omeprazole",
    brand:"Prilosec",
    ingredient:"Omeprazole",
    category:"gastrointestinal",
    crush:"Do Not",
    divide:"Do Not",
    crush_details:"Do not crush delayed-release pellets or enteric-coated products.",
    divide_details:"Do not divide.",
    important_warnings:"Delayed/enteric release. Crushing can cause dose dumping.",
    alternatives:"Use suspension or a different formulation if appropriate."
  },
  {
    name:"Amoxicillin",
    brand:"Amoxil",
    ingredient:"Amoxicillin trihydrate",
    category:"antibiotics",
    crush:"Safe",
    divide:"Safe",
    crush_details:"Immediate-release tablets may be crushed and mixed with water or food. Stable in suspension for up to 14 days when refrigerated.",
    divide_details:"Scored tablets can be divided. Use immediately after dividing to maintain stability.",
    important_warnings:"Complete the full course of treatment even if symptoms improve. Do not use if allergic to penicillin.",
    alternatives:"Amoxicillin oral suspension or chewable tablets are available."
  },
  {
    name:"Sertraline",
    brand:"Zoloft",
    ingredient:"Sertraline hydrochloride",
    category:"psychiatric",
    crush:"Safe",
    divide:"Safe",
    crush_details:"Immediate-release tablets may be crushed and mixed with food or water. May have a bitter taste.",
    divide_details:"Scored tablets can be divided. Use a pill cutter for accurate splitting.",
    important_warnings:"Do not stop abruptly; taper gradually under medical supervision. May cause drowsiness initially.",
    alternatives:"Sertraline oral solution is available."
  },
  {
    name:"Albuterol",
    brand:"Ventolin",
    ingredient:"Albuterol sulfate",
    category:"respiratory",
    crush:"Safe",
    divide:"Safe",
    crush_details:"Immediate-release tablets may be crushed and mixed with water or food if needed for administration.",
    divide_details:"Scored tablets can be divided. Ensure accurate dosing for proper bronchodilation.",
    important_warnings:"Monitor for increased heart rate or tremors. Use with caution in patients with heart conditions.",
    alternatives:"Albuterol inhaler, nebulizer solution, or syrup formulations are available."
  },
  {
    name:"Warfarin",
    brand:"Coumadin",
    ingredient:"Warfarin sodium",
    category:"cardiovascular",
    crush:"Safe",
    divide:"Safe",
    crush_details:"May be crushed if necessary, but exercise extreme caution due to narrow therapeutic index. Ensure accurate dosing.",
    divide_details:"Scored tablets can be split, but use a pill cutter for accuracy. Inaccurate splitting can affect INR levels.",
    important_warnings:"High-alert medication. Double-check dose & interactions. Monitor INR regularly. Avoid crushing if possible to maintain dose accuracy.",
    alternatives:"Consult healthcare provider for alternative anticoagulants if crushing/dividing is problematic."
  },
  {
    name:"Aspirin",
    brand:"Bayer Aspirin",
    ingredient:"Acetylsalicylic acid",
    category:"analgesics",
    crush:"Safe",
    divide:"Safe",
    crush_details:"Immediate-release tablets may be crushed and mixed with water or food. May cause stomach irritation if not enteric-coated.",
    divide_details:"Scored tablets can be divided. Use immediately after dividing.",
    important_warnings:"Do not use in children with viral infections (Reye's syndrome risk). May increase bleeding risk.",
    alternatives:"Enteric-coated aspirin or chewable formulations are available to reduce stomach irritation."
  },
  {
    name:"Metformin Extended Release",
    brand:"Glucophage XR",
    ingredient:"Metformin hydrochloride",
    category:"diabetes",
    crush:"Do Not",
    divide:"Do Not",
    crush_details:"Extended-release (XR). Crushing alters release profile and can cause dose dumping, leading to increased side effects.",
    divide_details:"Extended-release (XR). Dividing alters release profile. Do not split extended-release tablets.",
    important_warnings:"Extended-release (XR). Crushing alters release profile. Use immediate-release metformin if crushing is necessary.",
    alternatives:"Metformin immediate-release tablets or oral solution are available if crushing is required."
  },
];

let state = { query:"", alpha:"All" };

const grid = document.getElementById("grid");
const countText = document.getElementById("countText");
const searchInput = document.getElementById("searchInput");
const openSearchBtn = document.getElementById("openSearchBtn");
const importBtn = document.getElementById("importBtn");
const fileInput = document.getElementById("fileInput");

const overlay = document.getElementById("overlay");
const closeModalBtn = document.getElementById("closeModal");

// Modal fields
const mTitle = document.getElementById("mTitle");
const mBrand = document.getElementById("mBrand");
const mIng = document.getElementById("mIng");
const crushIcon = document.getElementById("crushIcon");
const crushStatus = document.getElementById("crushStatus");
const crushDetails = document.getElementById("crushDetails");
const divideIcon = document.getElementById("divideIcon");
const divideStatus = document.getElementById("divideStatus");
const divideDetails = document.getElementById("divideDetails");
const warnCallout = document.getElementById("warnCallout");
const warnText = document.getElementById("warnText");
const altCallout = document.getElementById("altCallout");
const altText = document.getElementById("altText");

// =============================
// Category badge colors
// =============================
function categoryStyle(cat){
  const c = String(cat || "").toLowerCase().trim();
  const map = {
    cardiovascular: { bg:"#ffecec", fg:"#b91c1c", bd:"#fecaca" },
    gastrointestinal:{ bg:"#eafff5", fg:"#0f766e", bd:"#bbf7d0" },
    antibiotics:     { bg:"#f2eaff", fg:"#6d28d9", bd:"#e9d5ff" },
    psychiatric:     { bg:"#eef2ff", fg:"#3730a3", bd:"#c7d2fe" },
    respiratory:     { bg:"#e6fbff", fg:"#0369a1", bd:"#bae6fd" },
    analgesics:      { bg:"#fff3e6", fg:"#c2410c", bd:"#fed7aa" },
    diabetes:        { bg:"#eef2ff", fg:"#1d4ed8", bd:"#c7d2fe" },
  };
  return map[c] || { bg:"#f1f5f9", fg:"#334155", bd:"#e2e8f0" };
}

// =============================
// Chips A-Z
// =============================
function buildChips(){
  const wrap = document.getElementById("alphaChips");
  wrap.innerHTML = "";

  const letters = ["All"];
  for(let i=65;i<=90;i++) letters.push(String.fromCharCode(i));

  for(const l of letters){
    const b = document.createElement("button");
    b.className = "chip" + (state.alpha === l ? " active" : "");
    b.textContent = l;
    b.addEventListener("click", () => {
      state.alpha = l;
      [...wrap.querySelectorAll(".chip")].forEach(x => x.classList.remove("active"));
      b.classList.add("active");
      render();
    });
    wrap.appendChild(b);
  }
}

// =============================
// Filtering
// =============================
function normalize(v){ return String(v ?? "").toLowerCase().trim(); }

function passesFilters(m){
  const q = normalize(state.query);
  const alpha = state.alpha;

  if(alpha !== "All"){
    const first = (m.name || "").trim().charAt(0).toUpperCase();
    if(first !== alpha) return false;
  }

  if(!q) return true;

  const hay = [m.name, m.brand, m.ingredient, m.category].map(normalize).join(" | ");
  return hay.includes(q);
}

// =============================
// Icons
// =============================
function iconCrush(){
  return `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
       stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 2s6 7 6 12a6 6 0 0 1-12 0C6 9 12 2 12 2z"></path>
  </svg>`;
}
function iconDivide(){
  return `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
       stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="6" cy="6" r="2"></circle>
    <circle cx="6" cy="18" r="2"></circle>
    <path d="M20 4L8.5 11.5"></path>
    <path d="M20 20L8.5 12.5"></path>
  </svg>`;
}
function iconWarn(){
  return `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
       stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M10.3 3.3L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.3a2 2 0 0 0-3.4 0z"></path>
    <path d="M12 9v4"></path>
    <path d="M12 17h.01"></path>
  </svg>`;
}

function statusTheme(value){
  const v = normalize(value);
  if(v === "safe" || v === "yes" || v === "ok" || v === "allowed") {
    return { bg: css("--safe-bg"), fg: css("--safe-fg") };
  }
  return { bg: css("--no-bg"), fg: css("--no-fg") };
}
function isSafe(v){
  const s = normalize(v);
  return (s === "safe" || s === "yes" || s === "ok" || s === "allowed");
}
function css(varName){ return getComputedStyle(document.documentElement).getPropertyValue(varName).trim(); }

function pillBlock(label, value, type){
  const t = statusTheme(value);
  const icon = type === "crush" ? iconCrush() : iconDivide();

  return `
    <div class="pill">
      <div class="pillIcon" style="background:${t.bg}; color:${t.fg}">
        ${icon}
      </div>
      <div class="stack">
        <div class="pillLabel">${label}</div>
        <div class="pillValue" style="color:${t.fg}">${escapeHtml(value || "—")}</div>
      </div>
    </div>`;
}

// =============================
// Render cards
// =============================
function render(){
  const filtered = meds.filter(passesFilters);
  countText.textContent = `Showing ${filtered.length} medications`;
  grid.innerHTML = "";

  for(const m of filtered){
    const cat = categoryStyle(m.category);
    const hasWarn = !!String(m.important_warnings || m.warning || "").trim();

    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="cardTop">
        <div>
          <div class="title">${escapeHtml(m.name || "")}</div>
          <div class="brandName">${escapeHtml(m.brand || "")}</div>
          <div class="ingredient">${escapeHtml(m.ingredient || "")}</div>
        </div>
        <div class="badge" style="background:${cat.bg}; color:${cat.fg}; border:1px solid ${cat.bd}">
          ${escapeHtml(m.category || "other")}
        </div>
      </div>

      <div class="bottomRow">
        <div class="pills">
          ${pillBlock("Crush", m.crush, "crush")}
          ${pillBlock("Divide", m.divide, "divide")}
        </div>
        <div class="warn ${hasWarn ? "" : "hidden"}" title="Warnings present">
          ${iconWarn()}
        </div>
      </div>
    `;

    // Click card => open modal
    card.addEventListener("click", () => openDetailsModal(m));
    grid.appendChild(card);
  }
}

// =============================
// Modal details
// =============================
function setSection(iconEl, statusEl, detailsEl, safe, statusText, detailsText){
  const bg = safe ? css("--safe-bg") : css("--no-bg");
  const fg = safe ? css("--safe-fg") : css("--no-fg");

  iconEl.style.background = bg;
  iconEl.style.color = fg;

  iconEl.innerHTML = safe
    ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
         <path d="M20 6L9 17l-5-5"></path>
       </svg>`
    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
         <path d="M18 6L6 18"></path>
         <path d="M6 6l12 12"></path>
       </svg>`;

  statusEl.textContent = statusText;
  statusEl.style.color = fg;

  const dt = String(detailsText || "").trim();
  detailsEl.textContent = dt || "No additional guidance provided.";
}

function openDetailsModal(m){
  mTitle.textContent = m.name || "Medication";
  mBrand.textContent = m.brand || "";
  mIng.textContent = m.ingredient || "";

  const crushSafe = isSafe(m.crush);
  const divideSafe = isSafe(m.divide);

  setSection(
    crushIcon, crushStatus, crushDetails,
    crushSafe,
    crushSafe ? "Safe to crush" : "Do not crush",
    m.crush_details || m.warning || ""
  );

  setSection(
    divideIcon, divideStatus, divideDetails,
    divideSafe,
    divideSafe ? "Safe to divide" : "Do not divide",
    m.divide_details || ""
  );

  const warn = String(m.important_warnings || "").trim();
  if(warn){
    warnCallout.style.display = "flex";
    warnText.textContent = warn;
  } else {
    warnCallout.style.display = "none";
    warnText.textContent = "";
  }

  const alt = String(m.alternatives || "").trim();
  if(alt){
    altCallout.style.display = "flex";
    altText.textContent = alt;
  } else {
    altCallout.style.display = "none";
    altText.textContent = "";
  }

  overlay.classList.add("show");
}

function closeModal(){ overlay.classList.remove("show"); }

overlay.addEventListener("click", (e) => { if(e.target === overlay) closeModal(); });
closeModalBtn.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => { if(e.key === "Escape") closeModal(); });

// =============================
// Search
// =============================
searchInput.addEventListener("input", (e) => {
  state.query = e.target.value || "";
  render();
});
openSearchBtn.addEventListener("click", () => {
  searchInput.focus();
  searchInput.select();
});

// =============================
// CSV import
// =============================
importBtn.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", async (e) => {
  const file = e.target.files && e.target.files[0];
  if(!file) return;

  try{
    const text = await file.text();
    const rows = parseCSV(text);

    if(rows.length === 0){
      alert("CSV appears empty.");
      return;
    }

    // Normalize keys to lowercase and underscores
    const normRows = rows.map(r => {
      const o = {};
      for(const [k,v] of Object.entries(r)){
        const nk = String(k).trim().toLowerCase().replace(/\s+/g,"_");
        o[nk] = String(v ?? "").trim();
      }
      return o;
    });

    // Required: name
    const cleaned = normRows
      .map(r => ({
        name: r.name || "",
        brand: r.brand || "",
        ingredient: r.ingredient || "",
        category: r.category || "other",
        crush: r.crush || "",
        divide: r.divide || "",
        crush_details: r.crush_details || "",
        divide_details: r.divide_details || "",
        important_warnings: r.important_warnings || r.warnings || "",
        alternatives: r.alternatives || r.alternative_formulations || ""
      }))
      .filter(x => x.name.trim().length > 0);

    if(cleaned.length === 0){
      alert("Imported CSV, but no rows with a 'name' column were found.");
      return;
    }

    meds = cleaned;
    state.alpha = "All";
    state.query = "";
    searchInput.value = "";
    buildChips();
    render();
  }catch(err){
    console.error(err);
    alert("Failed to import CSV. Make sure it has a header row and is valid CSV.");
  }finally{
    fileInput.value = "";
  }
});

// Robust-ish CSV parser (handles quotes, commas, newlines inside quotes)
function parseCSV(csvText){
  const text = csvText.replace(/\r\n/g,"\n").replace(/\r/g,"\n");
  const rows = [];
  let i = 0;

  function readRow(){
    const row = [];
    let cell = "";
    let inQuotes = false;

    while(i < text.length){
      const ch = text[i];

      if(inQuotes){
        if(ch === '"'){
          if(text[i+1] === '"'){ cell += '"'; i += 2; continue; }
          inQuotes = false; i++; continue;
        } else {
          cell += ch; i++; continue;
        }
      } else {
        if(ch === '"'){ inQuotes = true; i++; continue; }
        if(ch === ","){ row.push(cell); cell=""; i++; continue; }
        if(ch === "\n"){ row.push(cell); i++; return row; }
        cell += ch; i++; continue;
      }
    }
    // end
    row.push(cell);
    return row;
  }

  // Read all rows
  const all = [];
  while(i < text.length){
    const r = readRow();
    // skip trailing empty last line
    if(r.length === 1 && r[0] === "" && i >= text.length) break;
    all.push(r);
  }

  if(all.length === 0) return [];

  const headers = all[0].map(h => String(h || "").trim());
  for(let r=1; r<all.length; r++){
    if(all[r].every(x => String(x).trim() === "")) continue;
    const obj = {};
    for(let c=0; c<headers.length; c++){
      obj[headers[c] || `col_${c}`] = all[r][c] ?? "";
    }
    rows.push(obj);
  }
  return rows;
}

function escapeHtml(str){
  return String(str ?? "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

// Init
buildChips();
render();
