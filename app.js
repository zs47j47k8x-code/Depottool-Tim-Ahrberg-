const STORAGE_KEY = "profidepot-configurator-state-v1";

const PRODUCTS = [
  { name: "Basis-Fonds Nachhaltig", wkn: "847809", family: "B1-Kurz", category: "Nachhaltig / ESG", ter: 0.0, region: "Nachhaltig / ESG", assetClass: "Renten" },
  { name: "Zins Plus", wkn: "A0Q8HX", family: "B1-Kurz", category: "Geldmarkt", ter: 0.001, region: "Geldmarkt", assetClass: "Geldmarkt" },
  { name: "iShares EUR Government Bond", wkn: "A0LGQJ", family: "B1-Kurz", category: "Euro Staatsanleihen", ter: 0.0007, region: "Euro Staatsanleihen", assetClass: "Renten" },
  { name: "BKC Treuhand Portfolio", wkn: "A0YFQ9", family: "B2-Mittel", category: "Multi Asset nachhaltig", ter: 0.0068, region: "Multi Asset nachhaltig", assetClass: "Renten" },
  { name: "DWS Concept DJE Alpha Renten", wkn: "847500", family: "B2-Mittel", category: "Renten aktiv", ter: 0.012, region: "Renten aktiv", assetClass: "Renten" },
  { name: "EB Multi Asset Conservative", wkn: "A0YJMF", family: "B2-Mittel", category: "Multi Asset konservativ", ter: 0.0075, region: "Multi Asset konservativ", assetClass: "Renten" },
  { name: "MEAG EuroBalance", wkn: "975745", family: "B2-Mittel", category: "Aktien/Anleihen Europa ausgewogen", ter: 0.0111, region: "Aktien/Anleihen Europa ausgewogen", assetClass: "Aktien" },
  { name: "Rentenstrategie K", wkn: "A0RPAM", family: "B2-Mittel", category: "Renten Europa", ter: 0.008, region: "Renten Europa", assetClass: "Renten" },
  { name: "ACATIS Value Event", wkn: "A0X7612", family: "B3-Misch", category: "Value/Event Driven", ter: 0.016, region: "Value/Event Driven", assetClass: "Aktien" },
  { name: "DWS Euro High Yield", wkn: "847426", family: "B3-Misch", category: "High Yield Renten", ter: 0.009, region: "High Yield Renten", assetClass: "Renten" },
  { name: "Flossbach v. Storch Multiple Opp.", wkn: "A0M430", family: "B3-Misch", category: "Multi Asset / Sachwerte global", ter: 0.0162, region: "Multi Asset / Sachwerte global", assetClass: "Aktien" },
  { name: "MFS Prudent Capital", wkn: "A1W8QQ", family: "B3-Misch", category: "Global ausgewogen", ter: 0.0085, region: "Global ausgewogen", assetClass: "Aktien" },
  { name: "iShares Core S&P 500", wkn: "A0YEDG", family: "B4-Core", category: "USA Large Cap", ter: 0.0007, region: "USA Large Cap", assetClass: "Aktien" },
  { name: "Vanguard Developed Europe", wkn: "A1JX52", family: "B4-Core", category: "Europa Developed", ter: 0.0012, region: "Europa Developed", assetClass: "Aktien" },
  { name: "Robeco Asia Pacific", wkn: "A0YFRR", family: "B4-Core", category: "Asien-Pazifik", ter: 0.009, region: "Asien-Pazifik", assetClass: "Aktien" },
  { name: "GlobalPortfolioOne", wkn: "A2PT6U", family: "B4-Core", category: "Aktien Welt global prognosefrei", ter: 0.0068, region: "Aktien Welt global prognosefrei", assetClass: "Aktien" },
  { name: "Sauren Global Opportunities", wkn: "930921", family: "B4-Core", category: "Aktien Welt spekulativ Dachfonds", ter: 0.0302, region: "Aktien Welt spekulativ Dachfonds", assetClass: "Aktien" },
  { name: "FSSA China", wkn: "A0LHAL", family: "B4-Satellit", category: "China (optional)", ter: 0.011, region: "China (optional)", assetClass: "Aktien" },
  { name: "Fidelity Germany", wkn: "847115", family: "B4-Satellit", category: "Deutschland", ter: 0.01, region: "Deutschland", assetClass: "Aktien" },
  { name: "Fidelity Global Technology", wkn: "921800", family: "B4-Satellit", category: "Technologie global", ter: 0.011, region: "Technologie global", assetClass: "Aktien" },
  { name: "Global X Uranium", wkn: "A2PPQY", family: "B4-Satellit", category: "Uran / Energie", ter: 0.0069, region: "Uran / Energie", assetClass: "Aktien" },
  { name: "Gold-Fonds (Hansa)", wkn: "847503", family: "B4-Satellit", category: "Gold / Rohstoffe", ter: 0.008, region: "Gold / Rohstoffe", assetClass: "Rohstoffe" },
  { name: "Nomura India", wkn: "A0MQ0V", family: "B4-Satellit", category: "Indien", ter: 0.012, region: "Indien", assetClass: "Aktien" },
  { name: "Pictet Robotics", wkn: "A14TT6", family: "B4-Satellit", category: "Robotics & Automation", ter: 0.012, region: "Robotics & Automation", assetClass: "Aktien" },
  { name: "Sauren Global Balanced", wkn: "930920", family: "B4-Satellit", category: "Global Mischfonds", ter: 0.015, region: "Global Mischfonds", assetClass: "Aktien" },
  { name: "Xtrackers MSCI World Energy", wkn: "DBX0MX", family: "B4-Satellit", category: "Energie global", ter: 0.0025, region: "Energie global", assetClass: "Aktien" },
  { name: "iShares Digital Security", wkn: "A2JDNZ", family: "B4-Satellit", category: "Cyber Security", ter: 0.004, region: "Cyber Security", assetClass: "Aktien" },
  { name: "Xtrackers MSCI Emerging Markets", wkn: "A12GVR", family: "B4-Satellit", category: "Schwellenlaender Asien", ter: 0.002, region: "Schwellenlaender Asien", assetClass: "Aktien" },
];

const PRODUCT_MAP = new Map(PRODUCTS.map((product) => [product.name, product]));

const PRODUCT_FAMILIES = {
  "B1-Kurz": PRODUCTS.filter((item) => item.family === "B1-Kurz").map((item) => item.name),
  "B2-Mittel": PRODUCTS.filter((item) => item.family === "B2-Mittel").map((item) => item.name),
  "B3-Misch": PRODUCTS.filter((item) => item.family === "B3-Misch").map((item) => item.name),
  "B4-Core": PRODUCTS.filter((item) => item.family === "B4-Core").map((item) => item.name),
  "B4-Satellit": PRODUCTS.filter((item) => item.family === "B4-Satellit").map((item) => item.name),
};

const DEFAULT_STATE = {
  client: {
    name: "",
    age: "",
    familyStatus: "",
    occupation: "",
    monthlyRate: 750,
    lumpSum: 10000,
    investmentMode: true,
  },
  buckets: [
    { key: "B1", title: "B1 - Liquiditaet (0-3 J.)", monthlyPct: 0, lumpPct: 50 },
    { key: "B2", title: "B2 - Defensiv (3-6 J.)", monthlyPct: 40, lumpPct: 25 },
    { key: "B3", title: "B3 - Ausgewogen (6-10 J.)", monthlyPct: 40, lumpPct: 25 },
    { key: "B4", title: "B4 - Langfristig (10+ J.)", monthlyPct: 20, lumpPct: 0 },
  ],
  standardSelections: {
    B1: ["Basis-Fonds Nachhaltig", "Zins Plus", "", ""],
    B2: ["DWS Concept DJE Alpha Renten", "MEAG EuroBalance", "BKC Treuhand Portfolio", ""],
    B3: ["ACATIS Value Event", "DWS Euro High Yield", "Flossbach v. Storch Multiple Opp.", ""],
    B4Core: ["iShares Core S&P 500", "Vanguard Developed Europe", "Robeco Asia Pacific", ""],
    B4Sat: ["Gold-Fonds (Hansa)", "Xtrackers MSCI Emerging Markets", "iShares Digital Security", ""],
  },
  investment: {
    allocation: {
      liquidityMonthlyPct: 0,
      liquidityLumpPct: 20,
      satelliteMonthlyPct: 30,
      satelliteLumpPct: 30,
    },
    liquiditySelections: ["Basis-Fonds Nachhaltig", "", ""],
    coreSelections: ["iShares Core S&P 500", "Vanguard Developed Europe", "Robeco Asia Pacific"],
    satelliteSelections: [
      "FSSA China",
      "Pictet Robotics",
      "Xtrackers MSCI World Energy",
      "Nomura India",
      "",
      "",
    ],
  },
};

let state = loadState();

const tabButtons = [...document.querySelectorAll(".tab-button")];
const tabPanels = [...document.querySelectorAll(".tab-panel")];

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    tabButtons.forEach((item) => item.classList.remove("active"));
    tabPanels.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(`tab-${button.dataset.tab}`).classList.add("active");
  });
});

document.getElementById("resetDefaultsBtn").addEventListener("click", () => {
  state = deepClone(DEFAULT_STATE);
  persistState();
  render();
});

document.getElementById("clearStorageBtn").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = deepClone(DEFAULT_STATE);
  render();
});

bindMandantInputs();
render();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_STATE);
    return mergeState(deepClone(DEFAULT_STATE), JSON.parse(raw));
  } catch (error) {
    return deepClone(DEFAULT_STATE);
  }
}

function mergeState(base, incoming) {
  Object.keys(base).forEach((key) => {
    if (typeof base[key] === "object" && base[key] !== null && !Array.isArray(base[key])) {
      base[key] = mergeState(base[key], incoming?.[key] || {});
    } else if (Array.isArray(base[key])) {
      base[key] = Array.isArray(incoming?.[key]) ? incoming[key] : base[key];
    } else if (incoming && incoming[key] !== undefined) {
      base[key] = incoming[key];
    }
  });
  return base;
}

function persistState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function bindMandantInputs() {
  const bindings = [
    ["clientName", "name", "text"],
    ["clientAge", "age", "number"],
    ["clientFamilyStatus", "familyStatus", "text"],
    ["clientOccupation", "occupation", "text"],
    ["monthlyRate", "monthlyRate", "number"],
    ["lumpSum", "lumpSum", "number"],
  ];

  bindings.forEach(([id, key, type]) => {
    const input = document.getElementById(id);
    input.addEventListener("input", (event) => {
      state.client[key] = type === "number" ? toNumber(event.target.value) : event.target.value;
      persistState();
      render();
    });
  });

  document.getElementById("investmentMode").addEventListener("change", (event) => {
    state.client.investmentMode = event.target.checked;
    persistState();
    render();
  });
}

function render() {
  hydrateMandantInputs();
  renderTopSummary();
  renderBucketInputs();
  renderStandardSections();
  renderInvestmentInputs();
  renderInvestmentSections();
  renderDepotComposition();
}

function hydrateMandantInputs() {
  document.getElementById("clientName").value = state.client.name;
  document.getElementById("clientAge").value = state.client.age;
  document.getElementById("clientFamilyStatus").value = state.client.familyStatus;
  document.getElementById("clientOccupation").value = state.client.occupation;
  document.getElementById("monthlyRate").value = state.client.monthlyRate;
  document.getElementById("lumpSum").value = state.client.lumpSum;
  document.getElementById("investmentMode").checked = !!state.client.investmentMode;
  document.getElementById("modePill").textContent = state.client.investmentMode
    ? "Reines Investment aktiv"
    : "Standard-Beratungsportfolio aktiv";
}

function renderTopSummary() {
  const activeSummary = state.client.investmentMode ? computeInvestmentPortfolio() : computeStandardPortfolio();
  const totalMonthly = activeSummary.positions.reduce((sum, item) => sum + item.monthlyAmount, 0);
  const totalLump = activeSummary.positions.reduce((sum, item) => sum + item.lumpAmount, 0);
  const weightedTer = computeWeightedTer(activeSummary.positions, totalMonthly, totalLump);

  document.getElementById("topSummary").innerHTML = [
    metricCard("Mandant", state.client.name || "Noch nicht gepflegt", state.client.occupation || "Berufsangabe offen"),
    metricCard("Monatliche Sparrate", formatCurrency(state.client.monthlyRate), `Einmalanlage ${formatCurrency(state.client.lumpSum)}`),
    metricCard("Aktiver Modus", activeSummary.title, `${activeSummary.positions.filter((item) => item.product).length} Positionen mit Produktzuordnung`),
    metricCard("Geschaetzte TER", formatPercent(weightedTer, 2), `${formatCurrency(totalMonthly)} monatlich | ${formatCurrency(totalLump)} einmalig`),
  ].join("");
}

function metricCard(label, value, subvalue) {
  return `
    <article class="metric-card">
      <div class="label">${escapeHtml(label)}</div>
      <div class="value">${escapeHtml(value)}</div>
      <div class="subvalue">${escapeHtml(subvalue)}</div>
    </article>
  `;
}

function renderBucketInputs() {
  const container = document.getElementById("bucketInputs");
  container.innerHTML = state.buckets
    .map(
      (bucket, index) => `
        <div class="allocation-card">
          <h3>${escapeHtml(bucket.title)}</h3>
          <div class="form-grid">
            <label>
              <span>Sparrate %</span>
              <input type="number" min="0" max="100" step="1" value="${bucket.monthlyPct}" data-bucket-field="monthlyPct" data-bucket-index="${index}" />
            </label>
            <label>
              <span>Sparrate Euro</span>
              <input type="text" value="${formatCurrency((state.client.monthlyRate * bucket.monthlyPct) / 100)}" disabled />
            </label>
            <label>
              <span>Einmalanlage %</span>
              <input type="number" min="0" max="100" step="1" value="${bucket.lumpPct}" data-bucket-field="lumpPct" data-bucket-index="${index}" />
            </label>
            <label>
              <span>Einmalanlage Euro</span>
              <input type="text" value="${formatCurrency((state.client.lumpSum * bucket.lumpPct) / 100)}" disabled />
            </label>
          </div>
        </div>
      `
    )
    .join("");

  container.querySelectorAll("[data-bucket-field]").forEach((input) => {
    input.addEventListener("input", (event) => {
      const index = Number(event.target.dataset.bucketIndex);
      const field = event.target.dataset.bucketField;
      state.buckets[index][field] = clamp(toNumber(event.target.value), 0, 100);
      persistState();
      render();
    });
  });

  const totals = computeBucketTotals();
  const messages = [];
  messages.push(
    isHundred(totals.monthlyPct)
      ? message("ok", "Sparrate vollstaendig verteilt - Summe = 100%.")
      : message("warn", `Sparrate-Summe ist aktuell ${formatPercent(totals.monthlyPct / 100, 1)}.`)
  );
  messages.push(
    isHundred(totals.lumpPct)
      ? message("ok", "Einmalanlage vollstaendig verteilt - Summe = 100%.")
      : message("warn", `Einmalanlage-Summe ist aktuell ${formatPercent(totals.lumpPct / 100, 1)}.`)
  );
  messages.push(
    message(
      "info",
      state.client.investmentMode
        ? "Hinweis: Fuer die Depotzusammensetzung wird aktuell das Reines-Investment-Portfolio verwendet."
        : "Hinweis: Fuer die Depotzusammensetzung wird aktuell das Standard-Portfolio verwendet."
    )
  );
  document.getElementById("bucketMessages").innerHTML = messages.join("");
}

function computeBucketTotals() {
  return state.buckets.reduce(
    (acc, bucket) => {
      acc.monthlyPct += toNumber(bucket.monthlyPct);
      acc.lumpPct += toNumber(bucket.lumpPct);
      return acc;
    },
    { monthlyPct: 0, lumpPct: 0 }
  );
}

function renderStandardSections() {
  const portfolio = computeStandardPortfolio();
  const sections = [
    renderAllocationTable({
      title: "Bucket 1 - Liquiditaet & Sicherheit",
      budgetMonthly: portfolio.sections.B1.budgetMonthly,
      budgetLump: portfolio.sections.B1.budgetLump,
      sectionKey: "B1",
      family: "B1-Kurz",
      rows: portfolio.sections.B1.rows,
    }),
    renderAllocationTable({
      title: "Bucket 2 - Defensives Wachstum",
      budgetMonthly: portfolio.sections.B2.budgetMonthly,
      budgetLump: portfolio.sections.B2.budgetLump,
      sectionKey: "B2",
      family: "B2-Mittel",
      rows: portfolio.sections.B2.rows,
    }),
    renderAllocationTable({
      title: "Bucket 3 - Ausgewogene Kapitalanlage",
      budgetMonthly: portfolio.sections.B3.budgetMonthly,
      budgetLump: portfolio.sections.B3.budgetLump,
      sectionKey: "B3",
      family: "B3-Misch",
      rows: portfolio.sections.B3.rows,
    }),
    renderAllocationTable({
      title: "Bucket 4 - Core (75% von B4)",
      budgetMonthly: portfolio.sections.B4Core.budgetMonthly,
      budgetLump: portfolio.sections.B4Core.budgetLump,
      sectionKey: "B4Core",
      family: "B4-Core",
      rows: portfolio.sections.B4Core.rows,
    }),
    renderAllocationTable({
      title: "Bucket 4 - Satellit (25% von B4)",
      budgetMonthly: portfolio.sections.B4Sat.budgetMonthly,
      budgetLump: portfolio.sections.B4Sat.budgetLump,
      sectionKey: "B4Sat",
      family: "B4-Satellit",
      rows: portfolio.sections.B4Sat.rows,
    }),
  ];

  sections.push(
    message(
      portfolio.bucketCheck.ok ? "ok" : "warn",
      portfolio.bucketCheck.message
    )
  );

  document.getElementById("standardSections").innerHTML = sections.join("");
  bindSelectionInputs("[data-standard-section]", state.standardSelections, "standard");
}

function computeStandardPortfolio() {
  const bucketConfig = Object.fromEntries(state.buckets.map((item) => [item.key, item]));
  const b4Monthly = (state.client.monthlyRate * toNumber(bucketConfig.B4.monthlyPct)) / 100;
  const b4Lump = (state.client.lumpSum * toNumber(bucketConfig.B4.lumpPct)) / 100;

  const sections = {
    B1: buildSection({
      selections: state.standardSelections.B1,
      family: "B1-Kurz",
      budgetMonthly: (state.client.monthlyRate * toNumber(bucketConfig.B1.monthlyPct)) / 100,
      budgetLump: (state.client.lumpSum * toNumber(bucketConfig.B1.lumpPct)) / 100,
      weightMode: "equal",
    }),
    B2: buildSection({
      selections: state.standardSelections.B2,
      family: "B2-Mittel",
      budgetMonthly: (state.client.monthlyRate * toNumber(bucketConfig.B2.monthlyPct)) / 100,
      budgetLump: (state.client.lumpSum * toNumber(bucketConfig.B2.lumpPct)) / 100,
      weightMode: "equal",
    }),
    B3: buildSection({
      selections: state.standardSelections.B3,
      family: "B3-Misch",
      budgetMonthly: (state.client.monthlyRate * toNumber(bucketConfig.B3.monthlyPct)) / 100,
      budgetLump: (state.client.lumpSum * toNumber(bucketConfig.B3.lumpPct)) / 100,
      weightMode: "equal",
    }),
    B4Core: buildSection({
      selections: state.standardSelections.B4Core,
      family: "B4-Core",
      budgetMonthly: b4Monthly * 0.75,
      budgetLump: b4Lump * 0.75,
      weightMode: "coreOptionalFourth",
    }),
    B4Sat: buildSection({
      selections: state.standardSelections.B4Sat,
      family: "B4-Satellit",
      budgetMonthly: b4Monthly * 0.25,
      budgetLump: b4Lump * 0.25,
      weightMode: "equal",
    }),
  };

  return {
    title: "Standard-Beratungsportfolio",
    sections,
    positions: Object.values(sections).flatMap((section) => section.rows).filter((item) => item.product),
    bucketCheck: {
      ok: isHundred(computeBucketTotals().monthlyPct) && isHundred(computeBucketTotals().lumpPct),
      message:
        isHundred(computeBucketTotals().monthlyPct) && isHundred(computeBucketTotals().lumpPct)
          ? "Allokation vollstaendig - alle Bucket-Anteile sind sauber verteilt."
          : "Bitte die Bucket-Allokation im Mandantenbereich pruefen.",
    },
  };
}

function buildSection({ selections, family, budgetMonthly, budgetLump, weightMode }) {
  const weights = buildWeights(selections, weightMode);
  const rows = selections.map((productName, index) => buildPositionRow({
    positionLabel: `${index + 1}`,
    productName,
    weight: weights[index] || 0,
    family,
    budgetMonthly,
    budgetLump,
  }));

  return {
    budgetMonthly,
    budgetLump,
    rows,
  };
}

function buildWeights(selections, mode) {
  const filledIndexes = selections.map((value, index) => (value ? index : -1)).filter((index) => index >= 0);
  if (!filledIndexes.length) return selections.map(() => 0);

  if (mode === "coreOptionalFourth") {
    const hasFourth = !!selections[3];
    return selections.map((value, index) => {
      if (!value) return 0;
      if (hasFourth) return index === 3 ? 0.1 : 0.3;
      return index < 3 ? 1 / 3 : 0;
    });
  }

  const evenWeight = 1 / filledIndexes.length;
  return selections.map((value) => (value ? evenWeight : 0));
}

function buildPositionRow({ positionLabel, productName, weight, family, budgetMonthly, budgetLump }) {
  const product = PRODUCT_MAP.get(productName);
  const monthlyAmount = budgetMonthly * weight;
  const lumpAmount = budgetLump * weight;
  const monthlyOk = monthlyAmount >= 50;
  const lumpOk = lumpAmount >= 2500;
  const anyInvestment = monthlyAmount > 0 || lumpAmount > 0;

  return {
    positionLabel,
    product: productName,
    family,
    wkn: product?.wkn || "",
    category: product?.category || "",
    ter: product?.ter ?? null,
    region: product?.region || "",
    assetClass: product?.assetClass || "",
    weight,
    monthlyAmount,
    lumpAmount,
    monthlyOk,
    lumpOk,
    status:
      !productName || !anyInvestment
        ? "leer"
        : monthlyOk || lumpOk
          ? "ok"
          : "klein",
  };
}

function renderAllocationTable({ title, budgetMonthly, budgetLump, sectionKey, family, rows }) {
  const totalWeight = rows.reduce((sum, item) => sum + item.weight, 0);
  const totalMonthly = rows.reduce((sum, item) => sum + item.monthlyAmount, 0);
  const totalLump = rows.reduce((sum, item) => sum + item.lumpAmount, 0);
  const activeRows = rows.filter((item) => item.product);
  const failingRows = activeRows.filter((item) => !item.monthlyOk && !item.lumpOk);
  const sectionCheckMessage =
    activeRows.length === 0
      ? message("info", "Noch keine Fonds in diesem Bucket ausgewaehlt.")
      : failingRows.length === 0
        ? message("ok", "Bucket-Pruefung bestanden: Jede Position erfuellt mindestens eine Mindestschwelle (50 EUR mtl. oder 2.500 EUR einmalig).")
        : message(
            "warn",
            `Bucket-Pruefung: ${failingRows.length} Position(en) liegen sowohl unter 50 EUR Sparrate als auch unter 2.500 EUR Einmalanlage.`
          );

  return `
    <article class="allocation-card">
      <div class="allocation-headline">
        <div>
          <h3>${escapeHtml(title)}</h3>
          <p class="muted">Automatische Gewichtung auf Basis der ausgewaehlten Produkte.</p>
        </div>
        <div class="budget-chip">Budget: ${formatCurrency(budgetMonthly)} mtl. | ${formatCurrency(budgetLump)} einmal</div>
      </div>
      <div class="table-card">
        <table>
          <thead>
            <tr>
              <th>Pos.</th>
              <th>Produkt</th>
              <th>WKN</th>
              <th>Anteil %</th>
              <th>Mtl. Euro</th>
              <th>Einmal Euro</th>
              <th>Check</th>
              <th>TER</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (row, index) => `
                  <tr>
                    <td>${escapeHtml(row.positionLabel)}</td>
                    <td>
                      ${selectionSelect({
                        sectionKey,
                        family,
                        index,
                        value: row.product,
                        scope: "standard",
                      })}
                    </td>
                    <td>${escapeHtml(row.wkn || "-")}</td>
                    <td>${formatPercent(row.weight, 1)}</td>
                    <td>${formatCurrency(row.monthlyAmount)}</td>
                    <td>${formatCurrency(row.lumpAmount)}</td>
                    <td>${statusBadge(row)}</td>
                    <td>${row.ter === null ? "-" : formatPercent(row.ter, 2)}</td>
                  </tr>
                `
              )
              .join("")}
            <tr class="total-row">
              <td colspan="3">Summe</td>
              <td>${formatPercent(totalWeight, 1)}</td>
              <td>${formatCurrency(totalMonthly)}</td>
              <td>${formatCurrency(totalLump)}</td>
              <td colspan="2"></td>
            </tr>
          </tbody>
        </table>
      </div>
      ${sectionCheckMessage}
    </article>
  `;
}

function selectionSelect({ sectionKey, family, index, value, scope }) {
  const options = PRODUCT_FAMILIES[family] || [];
  return `
    <select data-${scope}-section="${sectionKey}" data-index="${index}">
      <option value="">-- leer --</option>
      ${options
        .map((option) => `<option value="${escapeAttribute(option)}" ${option === value ? "selected" : ""}>${escapeHtml(option)}</option>`)
        .join("")}
    </select>
  `;
}

function bindSelectionInputs(selector, targetState, scope) {
  document.querySelectorAll(selector).forEach((select) => {
    select.addEventListener("change", (event) => {
      const sectionKey = event.target.dataset[`${scope}Section`];
      const index = Number(event.target.dataset.index);
      if (scope === "standard") {
        targetState[sectionKey][index] = event.target.value;
      } else {
        targetState[sectionKey][index] = event.target.value;
      }
      persistState();
      render();
    });
  });
}

function renderInvestmentInputs() {
  const monthlyCore = 100 - toNumber(state.investment.allocation.liquidityMonthlyPct) - toNumber(state.investment.allocation.satelliteMonthlyPct);
  const lumpCore = 100 - toNumber(state.investment.allocation.liquidityLumpPct) - toNumber(state.investment.allocation.satelliteLumpPct);

  document.getElementById("investmentAllocationSummary").innerHTML = [
    miniCard("Liquiditaet", `${state.investment.allocation.liquidityMonthlyPct}% mtl. | ${state.investment.allocation.liquidityLumpPct}% einmal`),
    miniCard("Core Investment", `${monthlyCore}% mtl. | ${lumpCore}% einmal`),
    miniCard("Satellit", `${state.investment.allocation.satelliteMonthlyPct}% mtl. | ${state.investment.allocation.satelliteLumpPct}% einmal`),
  ].join("");

  document.getElementById("investmentAllocationInputs").innerHTML = `
    <label>
      <span>Liquiditaet Sparrate %</span>
      <input data-investment-allocation="liquidityMonthlyPct" type="number" min="0" max="100" step="1" value="${state.investment.allocation.liquidityMonthlyPct}" />
    </label>
    <label>
      <span>Liquiditaet Einmalanlage %</span>
      <input data-investment-allocation="liquidityLumpPct" type="number" min="0" max="100" step="1" value="${state.investment.allocation.liquidityLumpPct}" />
    </label>
    <label>
      <span>Satellit Sparrate %</span>
      <input data-investment-allocation="satelliteMonthlyPct" type="number" min="0" max="100" step="1" value="${state.investment.allocation.satelliteMonthlyPct}" />
    </label>
    <label>
      <span>Satellit Einmalanlage %</span>
      <input data-investment-allocation="satelliteLumpPct" type="number" min="0" max="100" step="1" value="${state.investment.allocation.satelliteLumpPct}" />
    </label>
    <label>
      <span>Core Sparrate %</span>
      <input type="text" disabled value="${monthlyCore}%" />
    </label>
    <label>
      <span>Core Einmalanlage %</span>
      <input type="text" disabled value="${lumpCore}%" />
    </label>
  `;

  document.querySelectorAll("[data-investment-allocation]").forEach((input) => {
    input.addEventListener("input", (event) => {
      const key = event.target.dataset.investmentAllocation;
      state.investment.allocation[key] = clamp(toNumber(event.target.value), 0, 100);
      persistState();
      render();
    });
  });

  const investmentPortfolio = computeInvestmentPortfolio();
  document.getElementById("investmentMessages").innerHTML = [
    message(investmentPortfolio.allocationChecks.monthly.ok ? "ok" : "warn", investmentPortfolio.allocationChecks.monthly.message),
    message(investmentPortfolio.allocationChecks.lump.ok ? "ok" : "warn", investmentPortfolio.allocationChecks.lump.message),
    message(investmentPortfolio.minCheck.ok ? "ok" : "warn", investmentPortfolio.minCheck.message),
  ].join("");
}

function miniCard(title, value) {
  return `
    <div class="mini-card">
      <strong>${escapeHtml(title)}</strong>
      <span>${escapeHtml(value)}</span>
    </div>
  `;
}

function renderInvestmentSections() {
  const portfolio = computeInvestmentPortfolio();
  document.getElementById("investmentSections").innerHTML = [
    renderAllocationTable({
      title: "Liquiditaet - Produktauswahl",
      budgetMonthly: portfolio.sections.liquidity.budgetMonthly,
      budgetLump: portfolio.sections.liquidity.budgetLump,
      sectionKey: "liquiditySelections",
      family: "B1-Kurz",
      rows: portfolio.sections.liquidity.rows,
    }),
    renderAllocationTable({
      title: "Core Investment - Positionsverteilung",
      budgetMonthly: portfolio.sections.core.budgetMonthly,
      budgetLump: portfolio.sections.core.budgetLump,
      sectionKey: "coreSelections",
      family: "B4-Core",
      rows: portfolio.sections.core.rows,
    }),
    renderAllocationTable({
      title: "Satellit - Positionsverteilung",
      budgetMonthly: portfolio.sections.satellite.budgetMonthly,
      budgetLump: portfolio.sections.satellite.budgetLump,
      sectionKey: "satelliteSelections",
      family: "B4-Satellit",
      rows: portfolio.sections.satellite.rows,
    }),
  ].join("");

  bindSelectionInputs("[data-standard-section='liquiditySelections'], [data-standard-section='coreSelections'], [data-standard-section='satelliteSelections']", state.investment, "standard");
}

function computeInvestmentPortfolio() {
  const liquidityMonthlyPct = toNumber(state.investment.allocation.liquidityMonthlyPct);
  const liquidityLumpPct = toNumber(state.investment.allocation.liquidityLumpPct);
  const satelliteMonthlyPct = toNumber(state.investment.allocation.satelliteMonthlyPct);
  const satelliteLumpPct = toNumber(state.investment.allocation.satelliteLumpPct);
  const coreMonthlyPct = 100 - liquidityMonthlyPct - satelliteMonthlyPct;
  const coreLumpPct = 100 - liquidityLumpPct - satelliteLumpPct;

  const sections = {
    liquidity: buildSection({
      selections: state.investment.liquiditySelections,
      family: "B1-Kurz",
      budgetMonthly: (state.client.monthlyRate * liquidityMonthlyPct) / 100,
      budgetLump: (state.client.lumpSum * liquidityLumpPct) / 100,
      weightMode: "equal",
    }),
    core: buildSection({
      selections: state.investment.coreSelections,
      family: "B4-Core",
      budgetMonthly: (state.client.monthlyRate * coreMonthlyPct) / 100,
      budgetLump: (state.client.lumpSum * coreLumpPct) / 100,
      weightMode: "equal",
    }),
    satellite: buildSection({
      selections: state.investment.satelliteSelections,
      family: "B4-Satellit",
      budgetMonthly: (state.client.monthlyRate * satelliteMonthlyPct) / 100,
      budgetLump: (state.client.lumpSum * satelliteLumpPct) / 100,
      weightMode: "equal",
    }),
  };

  const monthlyTotal = liquidityMonthlyPct + coreMonthlyPct + satelliteMonthlyPct;
  const lumpTotal = liquidityLumpPct + coreLumpPct + satelliteLumpPct;

  return {
    title: "Reines Investment Portfolio",
    sections,
    positions: Object.values(sections).flatMap((section) => section.rows).filter((item) => item.product),
    allocationChecks: {
      monthly: {
        ok: isHundred(monthlyTotal),
        message: isHundred(monthlyTotal) ? "Sparrate ist vollstaendig verteilt." : `Sparrate-Summe liegt bei ${monthlyTotal}%.`,
      },
      lump: {
        ok: isHundred(lumpTotal),
        message: isHundred(lumpTotal) ? "Einmalanlage ist vollstaendig verteilt." : `Einmalanlage-Summe liegt bei ${lumpTotal}%.`,
      },
    },
    minCheck: {
      ok: liquidityMonthlyPct >= 20 && liquidityLumpPct >= 20,
      message:
        liquidityMonthlyPct >= 20 && liquidityLumpPct >= 20
          ? "Mindestanforderungen erfuellt: Liquiditaet liegt bei mindestens 20% fuer Sparrate und Einmalanlage."
          : "Warnung: Liquiditaet liegt unter dem Minimum von 20% fuer Sparrate oder Einmalanlage.",
    },
  };
}

function renderDepotComposition() {
  const active = state.client.investmentMode ? computeInvestmentPortfolio() : computeStandardPortfolio();
  const totalsByAsset = new Map();

  active.positions.forEach((position) => {
    const key = position.assetClass || "Unklassifiziert";
    const current = totalsByAsset.get(key) || { monthly: 0, lump: 0 };
    current.monthly += position.monthlyAmount;
    current.lump += position.lumpAmount;
    totalsByAsset.set(key, current);
  });

  const monthlyTotal = [...totalsByAsset.values()].reduce((sum, item) => sum + item.monthly, 0);
  const lumpTotal = [...totalsByAsset.values()].reduce((sum, item) => sum + item.lump, 0);
  const assetRows = [...totalsByAsset.entries()].sort((a, b) => b[1].monthly - a[1].monthly);

  document.getElementById("depotInfo").innerHTML = [
    message("info", `Aktive Berechnungsbasis: ${active.title}. Die Auswertung summiert die investierten Euro-Betraege der aktuell aktiven Positionen.`),
  ].join("");

  document.getElementById("assetTableBody").innerHTML =
    assetRows.length === 0
      ? `<tr><td colspan="5">Noch keine Positionen vorhanden.</td></tr>`
      : assetRows
          .map(
            ([assetClass, values]) => `
              <tr>
                <td>${escapeHtml(assetClass)}</td>
                <td>${formatCurrency(values.monthly)}</td>
                <td>${formatPercent(monthlyTotal === 0 ? 0 : values.monthly / monthlyTotal, 1)}</td>
                <td>${formatCurrency(values.lump)}</td>
                <td>${formatPercent(lumpTotal === 0 ? 0 : values.lump / lumpTotal, 1)}</td>
              </tr>
            `
          )
          .join("") +
        `
          <tr class="total-row">
            <td>Gesamt</td>
            <td>${formatCurrency(monthlyTotal)}</td>
            <td>${formatPercent(monthlyTotal === 0 ? 0 : 1, 1)}</td>
            <td>${formatCurrency(lumpTotal)}</td>
            <td>${formatPercent(lumpTotal === 0 ? 0 : 1, 1)}</td>
          </tr>
        `;

  document.getElementById("fundBreakdownBody").innerHTML =
    active.positions.length === 0
      ? `<tr><td colspan="4">Noch keine Fonds ausgewaehlt.</td></tr>`
      : active.positions
          .map(
            (position) => `
              <tr>
                <td>${escapeHtml(position.product)}</td>
                <td>${escapeHtml(position.assetClass || "Unklassifiziert")}</td>
                <td>${formatCurrency(position.monthlyAmount)}</td>
                <td>${formatCurrency(position.lumpAmount)}</td>
              </tr>
            `
          )
          .join("");

  drawAssetChart(assetRows, monthlyTotal);
}

function drawAssetChart(assetRows, total) {
  const canvas = document.getElementById("assetChart");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!assetRows.length || total === 0) {
    ctx.fillStyle = "#645a4d";
    ctx.font = "16px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Keine Daten fuer das Diagramm", canvas.width / 2, canvas.height / 2);
    return;
  }

  const colors = ["#214b3b", "#c96e3d", "#d3a84e", "#5d6d7d", "#9b3d5b", "#748f63"];
  let startAngle = -Math.PI / 2;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2 - 10;
  const radius = 110;

  assetRows.forEach(([label, values], index) => {
    const slice = (values.monthly / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + slice);
    ctx.closePath();
    ctx.fillStyle = colors[index % colors.length];
    ctx.fill();
    startAngle += slice;
  });

  ctx.beginPath();
  ctx.arc(centerX, centerY, 54, 0, Math.PI * 2);
  ctx.fillStyle = "#fffaf1";
  ctx.fill();

  ctx.fillStyle = "#1f1f1f";
  ctx.font = "700 20px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(formatCurrency(total), centerX, centerY + 6);

  ctx.font = "13px sans-serif";
  ctx.fillStyle = "#645a4d";
  ctx.fillText("monatlich", centerX, centerY + 24);

  const legendStartY = 255;
  assetRows.forEach(([label, values], index) => {
    const y = legendStartY + index * 20;
    ctx.fillStyle = colors[index % colors.length];
    ctx.fillRect(28, y - 10, 12, 12);
    ctx.fillStyle = "#1f1f1f";
    ctx.textAlign = "left";
    ctx.font = "12px sans-serif";
    ctx.fillText(`${label} - ${formatPercent(values.monthly / total, 1)}`, 48, y);
  });
}

function computeWeightedTer(positions, totalMonthly, totalLump) {
  const total = totalMonthly + totalLump;
  if (!total) return 0;

  return positions.reduce((sum, item) => {
    const product = PRODUCT_MAP.get(item.product);
    const base = item.monthlyAmount + item.lumpAmount;
    return sum + (product?.ter || 0) * (base / total);
  }, 0);
}

function message(type, text) {
  return `<div class="message ${type}">${escapeHtml(text)}</div>`;
}

function statusBadge(row) {
  if (row.status === "leer") return `<span class="status-badge info">leer</span>`;
  if (row.status === "ok") {
    if (row.monthlyOk && row.lumpOk) return `<span class="status-badge ok">mtl. + einmal OK</span>`;
    if (row.monthlyOk) return `<span class="status-badge ok">mtl. OK</span>`;
    return `<span class="status-badge ok">einmal OK</span>`;
  }
  if (row.status === "klein") {
    return `<span class="status-badge warn">unter 50 / 2.500</span>`;
  }
  return `<span class="status-badge info">leer</span>`;
}

function formatCurrency(value) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(toNumber(value));
}

function formatPercent(value, digits = 0) {
  return new Intl.NumberFormat("de-DE", {
    style: "percent",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(toNumber(value));
}

function toNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function isHundred(value) {
  return Math.abs(toNumber(value) - 100) < 0.001;
}

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttribute(value) {
  return escapeHtml(value);
}
