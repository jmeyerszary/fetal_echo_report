"use strict";

const measurements = [
  { id: "MV", label: "MV", full: "zastawka mitralna", view: "4C" },
  { id: "LVmin", label: "LV min", full: "lewa komora — wymiar poprzeczny", view: "4C" },
  { id: "LVmaj", label: "LV maj", full: "lewa komora — wymiar podłużny", view: "4C" },
  { id: "AV", label: "AV", full: "zastawka aortalna", view: "5C" },
  { id: "AscAo", label: "AscAo", full: "aorta wstępująca", view: "5C" },
  { id: "3VTist", label: "Isth 3VT", full: "cieśń aorty", view: "3VT" },
  { id: "SAGist", label: "Isth SAG", full: "cieśń aorty", view: "SAG" },
  { id: "DscAo", label: "DscAo", full: "aorta zstępująca", view: "SAG" },
  { id: "TV", label: "TV", full: "zastawka trójdzielna", view: "4C" },
  { id: "RVmin", label: "RV min", full: "prawa komora — wymiar poprzeczny", view: "4C" },
  { id: "RVmaj", label: "RV maj", full: "prawa komora — wymiar podłużny", view: "4C" },
  { id: "PV", label: "PV", full: "zastawka płucna", view: "5C" },
  { id: "MPA", label: "MPA", full: "pień płucny", view: "3VT" },
  { id: "RPA", label: "RPA", full: "prawa tętnica płucna", view: "3VT" },
  { id: "LPA", label: "LPA", full: "lewa tętnica płucna", view: "3VT" },
  { id: "DA", label: "DA", full: "przewód tętniczy", view: "3VT" }
];

const zModels = {
  FL_MV: { c: -1.55, m: 0.8473, mse: 0.1202, um: 10 },
  FL_LVmin: { c: -1.52, m: 0.9554, mse: 0.1403, um: 10 },
  FL_LVmaj: { c: -0.68, m: 0.8772, mse: 0.1216, um: 10 },
  FL_AV: { c: -2.27, m: 0.8972, mse: 0.1103, um: 10 },
  FL_AscAo: { c: -2.14, m: 0.8968, mse: 0.1225, um: 10 },
  FL_3VTist: { c: -2.56, m: 0.967, mse: 0.163, um: 1 },
  FL_SAGist: { c: -2.261, m: 0.879, mse: 0.181, um: 1 },
  FL_DscAo: { c: -2.37, m: 0.9415, mse: 0.1224, um: 10 },
  FL_TV: { c: -1.74, m: 0.9937, mse: 0.1386, um: 10 },
  FL_RVmin: { c: -1.49, m: 0.9625, mse: 0.1435, um: 10 },
  FL_RVmaj: { c: -0.82, m: 0.9305, mse: 0.152, um: 10 },
  FL_PV: { c: -2.15, m: 0.9437, mse: 0.111, um: 10 },
  FL_MPA: { c: -2.07, m: 0.9465, mse: 0.1645, um: 10 },
  FL_RPA: { c: -2.62, m: 0.8685, mse: 0.178, um: 10 },
  FL_LPA: { c: -2.79, m: 0.9219, mse: 0.1935, um: 10 },
  FL_DA: { c: -3.009, m: 1.09, mse: 0.179, um: 1 },
  GA_MV: { c: -4.08, m: 1.173, mse: 0.1315, um: 10 },
  GA_LVmin: { c: -4.29, m: 1.298, mse: 0.156, um: 10 },
  GA_LVmaj: { c: -3.23, m: 1.193, mse: 0.1376, um: 10 },
  GA_AV: { c: -5.02, m: 1.263, mse: 0.1282, um: 10 },
  GA_AscAo: { c: -4.89, m: 1.261, mse: 0.133, um: 10 },
  GA_3VTist: { c: -2.822, m: 1.224, mse: 0.164, um: 1 },
  GA_SAGist: { c: -2.489, m: 1.109, mse: 0.182, um: 1 },
  GA_DscAo: { c: -5.37, m: 1.36, mse: 0.1216, um: 10 },
  GA_TV: { c: -4.77, m: 1.395, mse: 0.1394, um: 10 },
  GA_RVmin: { c: -4.46, m: 1.363, mse: 0.1442, um: 10 },
  GA_RVmaj: { c: -3.57, m: 1.277, mse: 0.1658, um: 10 },
  GA_PV: { c: -5.11, m: 1.352, mse: 0.1208, um: 10 },
  GA_MPA: { c: -5.03, m: 1.347, mse: 0.157, um: 10 },
  GA_RPA: { c: -5.31, m: 1.23, mse: 0.1802, um: 10 },
  GA_LPA: { c: -5.39, m: 1.231, mse: 0.1966, um: 10 },
  GA_DA: { c: -3.359, m: 1.396, mse: 0.176, um: 1 }
};

const findingOptions = [
  { stem: "Ułożenie trzewi", normal: "prawidłowe", abnormal: "nieprawidłowe" },
  { stem: "Oś serca", normal: "prawidłowa", abnormal: "nieprawidłowa" },
  { stem: "Wielkość sylwetki serca", normal: "prawidłowa", abnormal: "nieprawidłowa" },
  { stem: "Osierdzie", normal: "wolne", abnormal: "nieprawidłowe" },
  { stem: "Spływy żylne do przedsionków", normal: "prawidłowe", abnormal: "nieprawidłowe" },
  { stem: "FO", normal: "prawidłowy", abnormal: "nieprawidłowy" },
  { stem: "Przepływ przez FO", normal: "prawidłowy", abnormal: "nieprawidłowy" },
  { stem: "Wiązanie przedsionkowo-komorowe", normal: "zgodne", abnormal: "niezgodne" },
  { stem: "Wiązania komorowo-naczyniowe", normal: "zgodne", abnormal: "niezgodne" },
  { stem: "Wymiary jam serca", normal: "prawidłowe", abnormal: "nieprawidłowe" },
  { stem: "Kurczliwość komór serca", normal: "prawidłowa", abnormal: "nieprawidłowa" },
  { stem: "Zastawki morfologicznie", normal: "prawidłowe", abnormal: "nieprawidłowe" },
  { stem: "Obraz naczyń śródpiersia", normal: "prawidłowy", abnormal: "nieprawidłowy" },
  { stem: "Przepływy przez zastawki, naczynia śródpiersia i badane naczynia obwodowe", normal: "prawidłowe", abnormal: "nieprawidłowe" },
  { stem: "Ubytek w przegrodzie międzykomorowej (VSD)", normal: "nie stwierdzono", abnormal: "uwidoczniono" }
];

const recommendationOptions = [
  { text: "Dalsza opieka położnicza.", checked: true },
  { text: "Kontrolne badanie echo serca płodu za 4 tygodnie.", checked: false },
  { text: "Kontrolne badanie echo serca noworodka.", checked: false },
  { text: "Sugeruję poród w ośrodku referencyjnym z zapleczem kardiologicznym; obraz nie wskazuje z wysokim prawdopodobieństwem na konieczność leczenia kardiochirurgicznego w wieku noworodkowym.", checked: false }
];

const commentOptions = [
  { text: "Pacjentkę poinformowano o wyniku i ograniczeniach badania oraz o zaleceniach.", checked: true },
  { text: "Szczegółowo omówiono rodzaj i naturę wady, możliwości jej leczenia i rokowanie.", checked: false },
  { text: "Układ krążenia płodu istotnie różni się od układu krążenia po porodzie zarówno budową, jak i czynnościowo. Z uwagi na to oraz na ograniczenia metody badania nie wszystkie wady serca i nieprawidłowości są możliwe do zdiagnozowania prenatalnie. W przypadku wskazań po porodzie dziecko będzie wymagało badania ECHO.", checked: true }
];

const $ = (id) => document.getElementById(id);
const measurementInputs = new Map();
let datingUpdateInProgress = false;
let additionalExamCounter = 0;

function parseNumber(value) {
  if (value === null || value === undefined) return null;
  const cleaned = String(value).trim().replace(",", ".");
  if (!cleaned) return null;
  const number = Number(cleaned);
  return Number.isFinite(number) ? number : null;
}

function localIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseLocalDate(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day, 12);
}

function addDays(date, days) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

function daysBetween(start, end) {
  return Math.round((end - start) / 86400000);
}

function getGaDays() {
  const weeks = parseNumber($("gaWeeks").value);
  const days = parseNumber($("gaDays").value);
  if (weeks === null) return null;
  return Math.round(weeks * 7 + (days ?? 0));
}

function getGaDecimal() {
  const totalDays = getGaDays();
  return totalDays === null ? null : totalDays / 7;
}

function formatGa(totalDays = getGaDays()) {
  if (totalDays === null) return "";
  return `${Math.floor(totalDays / 7)}+${totalDays % 7}`;
}

function setGaFromDays(totalDays) {
  if (!Number.isFinite(totalDays) || totalDays < 0) return;
  $("gaWeeks").value = Math.floor(totalDays / 7);
  $("gaDays").value = totalDays % 7;
}

function updateDatingFromLmp() {
  if (datingUpdateInProgress) return;
  const lmp = parseLocalDate($("lmpDate").value);
  const exam = parseLocalDate($("examDate").value);
  if (!lmp || !exam) return;
  datingUpdateInProgress = true;
  $("eddDate").value = localIsoDate(addDays(lmp, 280));
  setGaFromDays(daysBetween(lmp, exam));
  datingUpdateInProgress = false;
  updateAll();
}

function updateDatingFromEdd() {
  if (datingUpdateInProgress) return;
  const edd = parseLocalDate($("eddDate").value);
  const exam = parseLocalDate($("examDate").value);
  if (!edd || !exam) return;
  datingUpdateInProgress = true;
  setGaFromDays(280 - daysBetween(exam, edd));
  datingUpdateInProgress = false;
  updateAll();
}

function updateEddFromGa() {
  if (datingUpdateInProgress) return;
  const exam = parseLocalDate($("examDate").value);
  const gaDays = getGaDays();
  if (!exam || gaDays === null) return;
  datingUpdateInProgress = true;
  $("eddDate").value = localIsoDate(addDays(exam, 280 - gaDays));
  datingUpdateInProgress = false;
  updateAll();
}

function renderChecklists() {
  renderFindings();
  renderChecklist("recommendationsChecklist", recommendationOptions, "recommendation");
  renderChecklist("commentsChecklist", commentOptions, "comment");
}

function renderFindings() {
  $("findingsChecklist").innerHTML = findingOptions.map((item, index) => `
    <div class="finding-option">
      <span>${escapeHtml(item.stem)}</span>
      <label>
        <span class="sr-only">Dopełnienie zdania: ${escapeHtml(item.stem)}</span>
        <select id="finding-${index}" class="finding-state" data-index="${index}">
          <option value="normal">${escapeHtml(item.normal)}</option>
          <option value="abnormal">${escapeHtml(item.abnormal)}</option>
          <option value="unavailable">nie dostępne</option>
        </select>
      </label>
    </div>
  `).join("");
}

function renderChecklist(containerId, items, prefix) {
  const container = $(containerId);
  container.innerHTML = items.map((item, index) => `
    <label class="check-option">
      <input id="${prefix}-${index}" type="checkbox" data-text="${escapeHtml(item.text)}" ${item.checked ? "checked" : ""}>
      <span>${escapeHtml(item.text)}</span>
    </label>
  `).join("");
}

function fieldSelect(id, label, options, selected, dataField = "") {
  return `
    <label>
      ${label}
      <select id="${id}" ${dataField ? `data-field="${dataField}"` : ""}>
        ${options.map(([value, text]) => `<option value="${value}" ${value === selected ? "selected" : ""}>${text}</option>`).join("")}
      </select>
    </label>
  `;
}

function ultrasoundFields(index, values = {}, defaults = {}) {
  return `
    <div class="ultrasound-line four">
      <div class="metric compact-metric">
        <span>GA z daty badania i EDD</span>
        <strong data-field="ga">—</strong>
      </div>
      ${fieldSelect(`exam-${index}-growth`, "Rozwój", [
        ["prawidłowy", "prawidłowy"],
        ["nieprawidłowy", "nieprawidłowy"],
        ["nie oceniano", "nie oceniano"]
      ], values.growth || defaults.growth || "prawidłowy", "growth")}
      <label>EFW [g]<input id="exam-${index}-efw" data-field="efw" type="number" min="0" step="1" value="${escapeHtml(values.efw || "")}"></label>
      <label>EFW [centyl]<input id="exam-${index}-centile" data-field="centile" type="number" min="0" max="100" step="0.1" value="${escapeHtml(values.centile || "")}"></label>
    </div>
    <div class="ultrasound-line three">
      ${fieldSelect(`exam-${index}-cardiac`, "Układ krążenia", [
        ["prawidłowy", "prawidłowy"],
        ["nieprawidłowy", "nieprawidłowy"],
        ["nie oceniano", "nie oceniano"]
      ], values.cardiac || defaults.cardiac || "prawidłowy", "cardiac")}
      ${fieldSelect(`exam-${index}-other`, "Pozostałe układy", [
        ["prawidłowe", "prawidłowe"],
        ["nieprawidłowe", "nieprawidłowe"],
        ["nie oceniano", "nie oceniano"]
      ], values.other || defaults.other || "prawidłowe", "other")}
      ${fieldSelect(`exam-${index}-flows`, "Przepływy", [
        ["prawidłowe", "prawidłowe"],
        ["nieprawidłowe", "nieprawidłowe"],
        ["nie oceniano", "nie oceniano"]
      ], values.flows || defaults.flows || "prawidłowe", "flows")}
    </div>
  `;
}

function renderSecondTrimesterExam(values = {}) {
  const index = "second";
  $("secondTrimesterExam").innerHTML = `
    <article class="prenatal-fixed-exam exam-card" data-exam-type="second">
      <div class="ultrasound-exam-header">
        <h3>Badanie II trymestru</h3>
        <label class="not-performed-toggle">
          <input id="secondTrimesterNotPerformed" type="checkbox" ${values.notPerformed ? "checked" : ""}>
          <span>nie wykonano</span>
        </label>
      </div>
      <div id="secondTrimesterContent">
        <div class="ultrasound-line exam-date-line">
          <label>Data badania<input id="secondTrimesterDate" data-field="date" type="date" value="${escapeHtml(values.date || "")}"></label>
        </div>
        ${ultrasoundFields(index, values)}
        <label class="block-label">Dodatkowe informacje z USG<textarea id="secondTrimesterNotes" data-field="notes" rows="2">${escapeHtml(values.notes || "")}</textarea></label>
      </div>
    </article>
  `;
}

function addAdditionalExam(type = "usg", values = {}) {
  const index = additionalExamCounter++;
  const card = document.createElement("article");
  card.className = "ultrasound-exam additional-exam";
  card.dataset.examId = String(index);
  card.dataset.examType = type;
  const labels = { usg: "USG", echo: "ECHO", genetic: "Badanie genetyczne" };
  let contextualFields = "";
  if (type === "usg") {
    contextualFields = `
      ${ultrasoundFields(index, values, { cardiac: "nie oceniano", other: "nie oceniano", flows: "nie oceniano" })}
      <label class="block-label">Dodatkowe informacje z USG<textarea data-field="notes" rows="2">${escapeHtml(values.notes || "")}</textarea></label>
    `;
  } else if (type === "echo") {
    contextualFields = `
      <div class="ultrasound-line three">
        <div class="metric compact-metric"><span>GA z daty badania i EDD</span><strong data-field="ga">—</strong></div>
        <label>FHR [/min]<input data-field="fhr" type="number" min="40" max="260" step="1" value="${escapeHtml(values.fhr || "")}"></label>
        ${fieldSelect(`exam-${index}-echo-result`, "Wynik ECHO", [
          ["prawidłowy", "prawidłowy"],
          ["nieprawidłowy", "nieprawidłowy"],
          ["niejednoznaczny", "niejednoznaczny"]
        ], values.result || "prawidłowy", "result")}
      </div>
      <label class="block-label">Rozpoznanie / opis ECHO<textarea data-field="details" rows="3">${escapeHtml(values.details || "")}</textarea></label>
    `;
  } else {
    contextualFields = `
      <div class="ultrasound-line four">
        ${fieldSelect(`exam-${index}-genetic-test`, "Rodzaj badania", [
          ["NIPT", "NIPT"],
          ["kariotyp", "kariotyp"],
          ["mikromacierz", "mikromacierz (aCGH/SNP-array)"],
          ["amniopunkcja", "amniopunkcja"],
          ["biopsja kosmówki", "biopsja kosmówki"],
          ["WES", "WES"],
          ["inne", "inne"]
        ], values.test || "NIPT", "test")}
        <label>Materiał<input data-field="material" type="text" value="${escapeHtml(values.material || "")}" placeholder="np. krew matki, płyn owodniowy"></label>
        ${fieldSelect(`exam-${index}-genetic-status`, "Status / interpretacja", [
          ["prawidłowy", "prawidłowy"],
          ["nieprawidłowy", "nieprawidłowy"],
          ["niejednoznaczny", "niejednoznaczny"],
          ["oczekuje", "oczekuje na wynik"]
        ], values.status || "oczekuje", "status")}
        <label>Laboratorium<input data-field="laboratory" type="text" value="${escapeHtml(values.laboratory || "")}"></label>
      </div>
      <label class="block-label">Wynik / wariant / rozpoznanie<textarea data-field="details" rows="3">${escapeHtml(values.details || "")}</textarea></label>
      <label class="block-label">Dodatkowe informacje<textarea data-field="notes" rows="2">${escapeHtml(values.notes || "")}</textarea></label>
    `;
  }
  card.innerHTML = `
    <div class="ultrasound-exam-header">
      <h4>${labels[type]}</h4>
      <button class="remove-exam" type="button">Usuń</button>
    </div>
    <div class="ultrasound-line exam-date-line">
      <label>Data badania<input data-field="date" type="date" value="${escapeHtml(values.date || "")}"></label>
    </div>
    ${contextualFields}
  `;
  $("additionalExams").appendChild(card);
  renumberAdditionalExams();
  return card;
}

function renumberAdditionalExams() {
  const counts = { usg: 0, echo: 0, genetic: 0 };
  const labels = { usg: "USG", echo: "ECHO", genetic: "Badanie genetyczne" };
  document.querySelectorAll(".additional-exam").forEach((card) => {
    const type = card.dataset.examType;
    counts[type] += 1;
    card.querySelector("h4").textContent = `${labels[type]} ${counts[type]}`;
  });
}

function resetPrenatalExams(data = {}) {
  renderSecondTrimesterExam(data.secondTrimester || {});
  $("additionalExams").innerHTML = "";
  additionalExamCounter = 0;
  (data.additionalExams || []).forEach((exam) => addAdditionalExam(exam.type, exam));
}

function fieldValue(card, field) {
  return card.querySelector(`[data-field="${field}"]`)?.value || "";
}

function collectPrenatalExams() {
  const secondCard = document.querySelector('[data-exam-type="second"]');
  const secondTrimester = {
    notPerformed: $("secondTrimesterNotPerformed").checked,
    date: fieldValue(secondCard, "date"),
    growth: fieldValue(secondCard, "growth"),
    efw: fieldValue(secondCard, "efw"),
    centile: fieldValue(secondCard, "centile"),
    cardiac: fieldValue(secondCard, "cardiac"),
    other: fieldValue(secondCard, "other"),
    flows: fieldValue(secondCard, "flows"),
    notes: fieldValue(secondCard, "notes")
  };
  const additionalExams = Array.from(document.querySelectorAll(".additional-exam")).map((card) => {
    const type = card.dataset.examType;
    return {
      type,
      date: fieldValue(card, "date"),
      growth: fieldValue(card, "growth"),
      efw: fieldValue(card, "efw"),
      centile: fieldValue(card, "centile"),
      cardiac: fieldValue(card, "cardiac"),
      other: fieldValue(card, "other"),
      flows: fieldValue(card, "flows"),
      fhr: fieldValue(card, "fhr"),
      result: fieldValue(card, "result"),
      test: fieldValue(card, "test"),
      material: fieldValue(card, "material"),
      status: fieldValue(card, "status"),
      laboratory: fieldValue(card, "laboratory"),
      details: fieldValue(card, "details"),
      notes: fieldValue(card, "notes")
    };
  });
  return { secondTrimester, additionalExams };
}

function ultrasoundGa(dateValue) {
  const examDate = parseLocalDate(dateValue);
  const edd = parseLocalDate($("eddDate").value);
  if (!examDate || !edd) return "";
  const totalDays = 280 - daysBetween(examDate, edd);
  if (totalDays < 0) return "";
  return formatGa(totalDays);
}

function updatePrenatalExamGa() {
  $("firstTrimesterGa").textContent = ultrasoundGa($("firstTrimesterDate").value) || "—";
  document.querySelectorAll(".exam-card, .additional-exam").forEach((card) => {
    const date = card.querySelector('[data-field="date"]').value;
    const output = card.querySelector('[data-field="ga"]');
    if (output) output.textContent = ultrasoundGa(date) || "—";
  });
  $("firstTrimesterContent").hidden = $("firstTrimesterNotPerformed").checked;
  $("secondTrimesterContent").hidden = $("secondTrimesterNotPerformed").checked;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildMeasurementRows() {
  $("measurementsBody").innerHTML = measurements.map((measurement) => `
    <tr data-measurement="${measurement.id}">
      <td class="measurement-name">
        <strong>${measurement.label}</strong> <span>${measurement.full}</span>
      </td>
      <td>${measurement.view}</td>
      <td><input id="measurement-${measurement.id}" type="text" inputmode="decimal" aria-label="${measurement.label} w mm"></td>
      <td class="number-cell" data-result="mean-fl">—</td>
      <td data-result="z-fl"><span class="z-value na">—</span></td>
      <td class="number-cell" data-result="mean-ga">—</td>
      <td data-result="z-ga"><span class="z-value na">—</span></td>
    </tr>
  `).join("");

  measurements.forEach((measurement) => {
    measurementInputs.set(measurement.id, $(`measurement-${measurement.id}`));
  });
}

function expectedAndZ(mode, id, reference, measured) {
  if (reference === null || measured === null || reference <= 0 || measured <= 0) return null;
  const model = zModels[`${mode}_${id}`];
  if (!model) return null;
  const modelReference = mode === "FL" ? reference / model.um : reference;
  const predicted = Math.exp(model.m * Math.log(modelReference) + model.c) * model.um;
  const z = (Math.log(measured) - Math.log(predicted)) / model.mse;
  return { predicted, z };
}

function zClass(z) {
  const abs = Math.abs(z);
  if (abs >= 3) return "abnormal";
  if (abs >= 1.645) return "borderline";
  return "";
}

function formatNumber(value, digits = 2) {
  if (value === null || value === undefined || !Number.isFinite(value)) return "—";
  return value.toFixed(digits).replace(".", ",");
}

function formatZ(z) {
  if (z === null || z === undefined || !Number.isFinite(z)) return "—";
  const sign = z > 0 ? "+" : "";
  return `${sign}${z.toFixed(2).replace(".", ",")}`;
}

function renderZ(value) {
  if (value === null || value === undefined) return '<span class="z-value na">—</span>';
  return `<span class="z-value ${zClass(value)}">${formatZ(value)}</span>`;
}

function normalCdf(z) {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.sqrt(2);
  const t = 1 / (1 + 0.3275911 * x);
  const coefficients = [0.254829592, -0.284496736, 1.421413741, -1.453152027, 1.061405429];
  const erf = sign * (1 - (((((coefficients[4] * t + coefficients[3]) * t) + coefficients[2]) * t + coefficients[1]) * t + coefficients[0]) * t * Math.exp(-x * x));
  return 0.5 * (1 + erf);
}

function calculateBiometry() {
  const bpd = parseNumber($("bpd").value);
  const hc = parseNumber($("hc").value);
  const ac = parseNumber($("ac").value);
  const fl = parseNumber($("flInput").value);
  const ga = getGaDecimal();
  let efw = null;
  let efwZ = null;
  let efwCentile = null;
  let cua = null;

  if ([hc, ac, fl].every((value) => value !== null && value > 0)) {
    const hcCm = hc / 10;
    const acCm = ac / 10;
    const flCm = fl / 10;
    const logWeight = 1.326 - 0.00326 * acCm * flCm + 0.0107 * hcCm + 0.0438 * acCm + 0.158 * flCm;
    efw = 10 ** logWeight;

    if (ga !== null && ga >= 22 && ga <= 40) {
      const mu = -2.42272 + 1.86478 * Math.sqrt(ga) - 1.93299e-5 * ga ** 3;
      const nu = 9.43643 + 9.41579 * (ga / 10) ** -2 - 83.54220 * Math.log(ga / 10) * (ga / 10) ** -2;
      const sigma = 0.0193557 + 0.0310716 * (ga / 10) ** -2 - 0.0657587 * Math.log(ga / 10) * (ga / 10) ** -2;
      efwZ = (((Math.log(efw) / mu) ** nu) - 1) / (sigma * nu);
      efwCentile = normalCdf(efwZ) * 100;
    }
  }

  if ([bpd, hc, ac, fl].every((value) => value !== null && value > 0)) {
    const bpdCm = bpd / 10;
    const hcCm = hc / 10;
    const acCm = ac / 10;
    const flCm = fl / 10;
    cua = 10.85 + 0.060 * hcCm * flCm + 0.670 * bpdCm + 0.1680 * acCm;
  }

  $("efwCalculated").textContent = efw === null ? "—" : `${Math.round(efw)} g`;
  $("efwCentileCalculated").textContent = efwCentile === null
    ? (efw !== null && ga !== null && (ga < 22 || ga > 40) ? "poza zakresem 22–40 tc" : "—")
    : `${formatNumber(efwCentile, 1)} c (Z ${formatZ(efwZ)})`;
  $("cuaCalculated").textContent = cua === null ? "—" : `${formatGa(Math.round(cua * 7))} tc`;
  return { bpd, hc, ac, fl, efw, efwZ, efwCentile, cua };
}

function calculateCardiacSize() {
  const axis = parseNumber($("cardiacAxis").value);
  const heartArea = parseNumber($("heartArea").value);
  const chestArea = parseNumber($("chestArea").value);
  const areaRatio = quotient(heartArea, chestArea);
  const flags = [];
  if (axis !== null && (axis < 25 || axis > 65)) flags.push(`Oś ${formatNumber(axis, 1)}° poza zakresem 25–65°.`);
  if (areaRatio !== null && areaRatio > 0.35) flags.push(`Ha/Ca ${formatNumber(areaRatio, 2)} > 0,35.`);
  $("heartChestRatio").textContent = formatNumber(areaRatio, 2);
  $("heartChestRatio").closest(".metric").classList.toggle("metric-abnormal", areaRatio !== null && areaRatio > 0.35);
  $("cardiacAxis").classList.toggle("input-abnormal", axis !== null && (axis < 25 || axis > 65));
  $("cardiacFlags").textContent = flags.length ? `Nieprawidłowe: ${flags.join(" ")}` : "";
  $("cardiacFlags").classList.toggle("warning-text", flags.length > 0);
  return { axis, heartArea, chestArea, areaRatio, flags };
}

function calculateMeasurements() {
  const fl = parseNumber($("flInput").value);
  const ga = getGaDecimal();
  const results = {};
  let completed = 0;
  let flagged = 0;

  measurements.forEach((measurement) => {
    const measured = parseNumber(measurementInputs.get(measurement.id).value);
    const flResult = expectedAndZ("FL", measurement.id, fl, measured);
    const gaResult = expectedAndZ("GA", measurement.id, ga, measured);
    results[measurement.id] = { measured, fl: flResult, ga: gaResult };

    if (measured !== null) completed += 1;
    if ([flResult?.z, gaResult?.z].some((z) => z !== undefined && Math.abs(z) >= 1.645)) flagged += 1;

    const row = document.querySelector(`[data-measurement="${measurement.id}"]`);
    row.querySelector('[data-result="mean-fl"]').textContent = formatNumber(flResult?.predicted);
    row.querySelector('[data-result="z-fl"]').innerHTML = renderZ(flResult?.z);
    row.querySelector('[data-result="mean-ga"]').textContent = formatNumber(gaResult?.predicted);
    row.querySelector('[data-result="z-ga"]').innerHTML = renderZ(gaResult?.z);
    row.classList.toggle("measurement-abnormal", [flResult?.z, gaResult?.z].some((z) => z !== undefined && Math.abs(z) >= 1.645));
  });

  $("measurementCount").textContent = `${completed} / ${measurements.length}`;
  $("abnormalCount").textContent = String(flagged);
  $("flMetric").textContent = fl === null ? "—" : `${formatNumber(fl, 1)} mm`;
  $("gaMetric").textContent = ga === null ? "—" : `${formatGa()} tc`;
  renderRatios(results);
  return results;
}

function ratio(results, numerator, denominator) {
  const top = results[numerator]?.measured;
  const bottom = results[denominator]?.measured;
  if (top === null || bottom === null || !bottom) return null;
  return top / bottom;
}

function renderRatios(results) {
  const items = [
    ["Isth 3VT / DA", ratio(results, "3VTist", "DA")],
    ["TV / MV", ratio(results, "TV", "MV")],
    ["PV / AV", ratio(results, "PV", "AV")],
    ["RVmin / LVmin", ratio(results, "RVmin", "LVmin")]
  ];
  $("ratioStrip").innerHTML = items
    .map(([label, value]) => `<span>${label}<strong>${formatNumber(value)}</strong></span>`)
    .join("");
}

function pressureGradient(velocity) {
  return velocity === null ? null : 4 * velocity * velocity;
}

function quotient(numerator, denominator) {
  if (numerator === null || denominator === null || denominator === 0) return null;
  return numerator / denominator;
}

function calculateDoppler() {
  ["av", "pv", "isth", "da"].forEach((prefix) => {
    const velocity = parseNumber($(`${prefix}Vmax`).value);
    $(`${prefix}Pg`).textContent = `PG ${formatNumber(pressureGradient(velocity), 1)} mmHg`;
  });

  const mvRatio = quotient(parseNumber($("mvE").value), parseNumber($("mvA").value));
  const tvRatio = quotient(parseNumber($("tvE").value), parseNumber($("tvA").value));
  const dvSd = quotient(parseNumber($("dvS").value), parseNumber($("dvD").value));
  const dvDa = quotient(parseNumber($("dvD").value), parseNumber($("dvA").value));
  const uaSd = quotient(parseNumber($("uaPs").value), parseNumber($("uaEd").value));
  const mcaSd = quotient(parseNumber($("mcaPs").value), parseNumber($("mcaEd").value));

  $("mvEa").textContent = `E/A ${formatNumber(mvRatio)}`;
  $("tvEa").textContent = `E/A ${formatNumber(tvRatio)}`;
  $("dvRatios").textContent = `S/D ${formatNumber(dvSd)} · D/A ${formatNumber(dvDa)}`;
  $("uaSd").textContent = `S/D ${formatNumber(uaSd)}`;
  $("mcaSd").textContent = `S/D ${formatNumber(mcaSd)}`;

  return { mvRatio, tvRatio, dvSd, dvDa, uaSd, mcaSd };
}

function riskText(label, id) {
  const value = $(id).value.trim();
  return value ? `${label} 1:${value}` : null;
}

function selectedTexts(containerId) {
  return Array.from($(`${containerId}`).querySelectorAll('input[type="checkbox"]:checked'))
    .map((input) => input.dataset.text);
}

function selectedFindings() {
  return Array.from(document.querySelectorAll(".finding-state"))
    .map((select) => {
      const item = findingOptions[Number(select.dataset.index)];
      if (select.value === "unavailable") return `${item.stem} nie dostępne ocenie.`;
      if (select.value === "abnormal") {
        const prefix = `${item.stem} ${item.abnormal}`;
        return splitTextLines($("additionalFindings").value).find((line) => line.startsWith(prefix))
          || `${prefix} — [doprecyzuj].`;
      }
      return `${item.stem} ${item.normal}.`;
    })
    .filter(Boolean);
}

function splitTextLines(text) {
  return text.split("\n").map((line) => line.trim()).filter(Boolean);
}

function syncAbnormalFindingLine(select) {
  const item = findingOptions[Number(select.dataset.index)];
  const prefix = `${item.stem} ${item.abnormal}`;
  let lines = splitTextLines($("additionalFindings").value);
  const existingIndex = lines.findIndex((line) => line.startsWith(prefix));
  if (select.value === "abnormal" && existingIndex === -1) {
    lines.push(`${prefix} — [doprecyzuj].`);
  } else if (select.value !== "abnormal" && existingIndex !== -1) {
    lines.splice(existingIndex, 1);
  }
  $("additionalFindings").value = lines.join("\n");
}

function formatDatePl(value) {
  const date = parseLocalDate(value);
  if (!date) return "";
  return new Intl.DateTimeFormat("pl-PL").format(date);
}

function buildMeasurementReport(results) {
  const lines = measurements
    .filter((measurement) => results[measurement.id].measured !== null)
    .map((measurement) => {
      const result = results[measurement.id];
      return `${measurement.label}: ${formatNumber(result.measured, 1)} mm; Z(FL) ${formatZ(result.fl?.z)}, Z(GA) ${formatZ(result.ga?.z)}`;
    });
  if (!lines.length) return "";

  const ratioLines = [];
  const isthDa = ratio(results, "3VTist", "DA");
  const tvMv = ratio(results, "TV", "MV");
  const pvAv = ratio(results, "PV", "AV");
  const rvLv = ratio(results, "RVmin", "LVmin");
  if (isthDa !== null) ratioLines.push(`Isth 3VT/DA ${formatNumber(isthDa)}`);
  if (tvMv !== null) ratioLines.push(`TV/MV ${formatNumber(tvMv)}`);
  if (pvAv !== null) ratioLines.push(`PV/AV ${formatNumber(pvAv)}`);
  if (rvLv !== null) ratioLines.push(`RVmin/LVmin ${formatNumber(rvLv)}`);
  if (ratioLines.length) lines.push(`Proporcje: ${ratioLines.join("; ")}`);
  return lines.join("\n");
}

function dopplerLine(label, values) {
  return values.filter(Boolean).length ? `${label}\t${values.filter(Boolean).join("\t")}` : null;
}

function buildDopplerReport(calculated) {
  const lines = [];
  const av = parseNumber($("avVmax").value);
  const pv = parseNumber($("pvVmax").value);
  const isth = parseNumber($("isthVmax").value);
  const da = parseNumber($("daVmax").value);
  const mvE = parseNumber($("mvE").value);
  const mvA = parseNumber($("mvA").value);
  const tvE = parseNumber($("tvE").value);
  const tvA = parseNumber($("tvA").value);
  const dvS = parseNumber($("dvS").value);
  const dvD = parseNumber($("dvD").value);
  const dvA = parseNumber($("dvA").value);
  const uaPs = parseNumber($("uaPs").value);
  const uaEd = parseNumber($("uaEd").value);
  const mcaPs = parseNumber($("mcaPs").value);
  const mcaEd = parseNumber($("mcaEd").value);

  if (av !== null) lines.push(dopplerLine("AV", [`vmax ${formatNumber(av)} m/s`, `PG ${formatNumber(pressureGradient(av), 1)} mmHg`, $("avReg").value.trim()]));
  if (pv !== null) lines.push(dopplerLine("PV", [`vmax ${formatNumber(pv)} m/s`, `PG ${formatNumber(pressureGradient(pv), 1)} mmHg`, $("pvReg").value.trim()]));
  if (mvE !== null || mvA !== null) lines.push(dopplerLine("MV", [`e/a ${formatNumber(mvE)}/${formatNumber(mvA)}`, `E/A ${formatNumber(calculated.mvRatio)}`, $("mvReg").value.trim()]));
  if (tvE !== null || tvA !== null) lines.push(dopplerLine("TV", [`e/a ${formatNumber(tvE)}/${formatNumber(tvA)}`, `E/A ${formatNumber(calculated.tvRatio)}`, $("tvReg").value.trim()]));
  if (isth !== null) lines.push(dopplerLine("Isth", [`vmax ${formatNumber(isth)} m/s`, `PG ${formatNumber(pressureGradient(isth), 1)} mmHg`, $("isthReverse").value.trim()]));
  if (da !== null) lines.push(dopplerLine("DA", [`vmax ${formatNumber(da)} m/s`, `PG ${formatNumber(pressureGradient(da), 1)} mmHg`, $("daReverse").value.trim()]));
  if (dvS !== null || dvD !== null || dvA !== null) lines.push(dopplerLine("DV", [`s/d/a ${formatNumber(dvS)}/${formatNumber(dvD)}/${formatNumber(dvA)}`, `S/D ${formatNumber(calculated.dvSd)}`, `D/A ${formatNumber(calculated.dvDa)}`, $("dvReverse").value.trim()]));
  if ($("uvPulsatile").value.trim() && $("uvPulsatile").value.trim() !== "puls. –") lines.push(`UV\t${$("uvPulsatile").value.trim()}`);
  if (uaPs !== null || uaEd !== null) lines.push(dopplerLine("UA", [`PS/ED ${formatNumber(uaPs)}/${formatNumber(uaEd)}`, `S/D ${formatNumber(calculated.uaSd)}`, $("uaComment").value.trim()]));
  if (mcaPs !== null || mcaEd !== null) lines.push(dopplerLine("MCA", [`PS/ED ${formatNumber(mcaPs)}/${formatNumber(mcaEd)}`, `S/D ${formatNumber(calculated.mcaSd)}`, $("mcaComment").value.trim()]));
  return lines.filter(Boolean).join("\n");
}

function ultrasoundReportLines(title, exam) {
  const ga = ultrasoundGa(exam.date);
  const headerDetails = [exam.date ? formatDatePl(exam.date) : "", ga ? `GA ${ga}` : ""].filter(Boolean).join(" · ");
  const growthLine = [
    exam.growth ? `Rozwój ${exam.growth}` : "",
    exam.efw ? `EFW ${exam.efw} g${exam.centile ? ` (${formatNumber(parseNumber(exam.centile), 1)} centyl)` : ""}` : ""
  ].filter(Boolean).join(". ");
  return [
    `${title}${headerDetails ? ` — ${headerDetails}` : ""}`,
    growthLine ? `${growthLine}.` : "",
    `Układ krążenia ${exam.cardiac}. Pozostałe układy ${exam.other}. Przepływy ${exam.flows}.`,
    exam.notes?.trim()
  ].filter(Boolean);
}

function buildPrenatalExamsReport() {
  const data = collectPrenatalExams();
  const sections = [];

  if ($("firstTrimesterNotPerformed").checked) {
    sections.push("BADANIE I TRYMESTRU — nie wykonano.");
  } else {
    const date = $("firstTrimesterDate").value;
    const ga = ultrasoundGa(date);
    const details = [date ? formatDatePl(date) : "", ga ? `GA ${ga}` : "", $("firstTrimesterFhr").value ? `FHR ${$("firstTrimesterFhr").value}/min` : ""].filter(Boolean);
    const trisomy = [riskText("T21", "riskT21"), riskText("T18", "riskT18"), riskText("T13", "riskT13")].filter(Boolean);
    const obstetric = [
      riskText("preekl. <34 tc", "riskPe34"),
      riskText("preekl. <37 tc", "riskPe37"),
      riskText("IUGR/FGR <37 tc", "riskFgr37"),
      riskText("poród <34 tc", "riskPrem34")
    ].filter(Boolean);
    sections.push([
      `BADANIE I TRYMESTRU${details.length ? ` — ${details.join(" · ")}` : ""}`,
      trisomy.length ? `Ryzyka trisomii: ${trisomy.join("; ")}.` : "",
      obstetric.length ? `Ryzyka zdarzeń położniczych: ${obstetric.join("; ")}.` : ""
    ].filter(Boolean).join("\n"));
  }

  if (data.secondTrimester.notPerformed) {
    sections.push("BADANIE II TRYMESTRU — nie wykonano.");
  } else {
    sections.push(ultrasoundReportLines("BADANIE II TRYMESTRU", data.secondTrimester).join("\n"));
  }

  const counts = { usg: 0, echo: 0, genetic: 0 };
  data.additionalExams.forEach((exam) => {
    counts[exam.type] += 1;
    if (exam.type === "usg") {
      sections.push(ultrasoundReportLines(`DODATKOWE USG ${counts.usg}`, exam).join("\n"));
    } else if (exam.type === "echo") {
      const header = [exam.date ? formatDatePl(exam.date) : "", ultrasoundGa(exam.date) ? `GA ${ultrasoundGa(exam.date)}` : ""].filter(Boolean).join(" · ");
      sections.push([
        `DODATKOWE ECHO ${counts.echo}${header ? ` — ${header}` : ""}`,
        exam.fhr ? `FHR ${exam.fhr}/min.` : "",
        `Wynik ${exam.result}.`,
        exam.details?.trim()
      ].filter(Boolean).join("\n"));
    } else {
      const header = exam.date ? ` — ${formatDatePl(exam.date)}` : "";
      sections.push([
        `BADANIE GENETYCZNE ${counts.genetic}${header}`,
        `Rodzaj: ${exam.test}. Status: ${exam.status}.`,
        exam.material ? `Materiał: ${exam.material}.` : "",
        exam.laboratory ? `Laboratorium: ${exam.laboratory}.` : "",
        exam.details?.trim(),
        exam.notes?.trim()
      ].filter(Boolean).join("\n"));
    }
  });
  return sections.filter(Boolean).join("\n\n");
}

function buildBiometryReport(result) {
  const values = [
    ["BPD", "bpd"],
    ["HC", "hc"],
    ["AC", "ac"],
    ["FL", "flInput"],
    ["TCD", "cerebellum"]
  ].map(([label, id]) => {
    const value = parseNumber($(id).value);
    return value === null ? null : `${label} ${formatNumber(value, 1)} mm`;
  }).filter(Boolean);
  if (result.efw !== null) values.push(`EFW ${Math.round(result.efw)} g`);
  if (result.efwCentile !== null) values.push(`EFW ${formatNumber(result.efwCentile, 1)} centyl`);
  if (result.cua !== null) values.push(`CUA ${formatGa(Math.round(result.cua * 7))}`);
  return values.join(" · ");
}

function collectMissingFields() {
  const required = [
    ["indication", "Wskazanie"],
    ["gaWeeks", "Wiek ciążowy (GA)"],
    ["fhr", "FHR"],
    ["conclusion", "Wnioski"]
  ];
  return required.filter(([id]) => !$(id).value.trim()).map(([, label]) => label);
}

function buildReport() {
  const biometryResult = calculateBiometry();
  const cardiacSize = calculateCardiacSize();
  const measurementResults = calculateMeasurements();
  const dopplerResults = calculateDoppler();
  const report = [];
  const examDate = formatDatePl($("examDate").value);
  const caseId = $("caseId").value.trim();
  const ga = formatGa();
  const gravida = $("gravida").value.trim();

  report.push("BADANIE ECHOKARDIOGRAFICZNE PŁODU");
  if (caseId || examDate) report.push([caseId ? `ID: ${caseId}` : "", examDate ? `Data: ${examDate}` : ""].filter(Boolean).join(" · "));
  report.push(`Wskazanie: ${$("indication").value.trim() || "[uzupełnij]"}`);
  report.push("");

  const pregnancyParts = [];
  if (gravida) pregnancyParts.push(`Ciąża ${gravida}`);
  if ($("lmpDate").value) pregnancyParts.push(`LMP ${formatDatePl($("lmpDate").value)}`);
  if ($("eddDate").value) pregnancyParts.push(`EDD ${formatDatePl($("eddDate").value)}`);
  pregnancyParts.push(`GA ${ga || "[uzupełnij]"}`);
  report.push(pregnancyParts.join(", "));
  report.push("");

  const prenatalExamsReport = buildPrenatalExamsReport();
  if (prenatalExamsReport) report.push(prenatalExamsReport);
  report.push("");

  const biometryReport = buildBiometryReport(biometryResult);
  if (biometryReport) {
    report.push("BIOMETRIA");
    report.push(biometryReport);
    report.push("");
  }

  const measurementReport = buildMeasurementReport(measurementResults);
  const cardiacSizeParts = [
    cardiacSize.axis !== null ? `Oś ${formatNumber(cardiacSize.axis, 1)}°` : "",
    cardiacSize.heartArea !== null ? `Ha ${formatNumber(cardiacSize.heartArea, 2)}` : "",
    cardiacSize.chestArea !== null ? `Ca ${formatNumber(cardiacSize.chestArea, 2)}` : "",
    cardiacSize.areaRatio !== null ? `Ha/Ca ${formatNumber(cardiacSize.areaRatio, 2)}` : ""
  ].filter(Boolean);
  if (measurementReport || cardiacSizeParts.length) {
    report.push("POMIARY SERCA I Z-SCORE");
    if (cardiacSizeParts.length) report.push(cardiacSizeParts.join(" · "));
    if (measurementReport) report.push(measurementReport);
    report.push("");
  }

  const dopplerReport = buildDopplerReport(dopplerResults);
  if (dopplerReport) {
    report.push("DOPPLER");
    report.push(dopplerReport);
    report.push("");
  }

  report.push("OPIS BADANIA");
  const reducedQuality = $("imageQuality").value !== "standardowa";
  report.push(`Jakość obrazowania ${$("imageQuality").value}${reducedQuality ? ", co obniża czułość i swoistość badania." : "."}`);
  report.push(`${$("fetusCount").value === "pojedynczy" ? "Pojedynczy żywy płód" : `Ciąża ${$("fetusCount").value}`} w położeniu ${$("presentation").value}.`);
  selectedFindings().forEach((text) => report.push(text));
  const abnormalPrefixes = findingOptions.map((item) => `${item.stem} ${item.abnormal}`);
  const freeLines = splitTextLines($("additionalFindings").value).filter((line) => !abnormalPrefixes.some((prefix) => line.startsWith(prefix)));
  freeLines.forEach((line) => report.push(line));
  report.push(`Rytm ${$("rhythm").value}. FHR ${$("fhr").value.trim() || "[uzupełnij]"} /min.`);
  report.push("");

  report.push("WNIOSKI");
  report.push($("conclusion").value.trim() || "[uzupełnij]");
  report.push("Inne układy: nie badano.");
  report.push("");

  report.push("ZALECENIA");
  const recommendations = selectedTexts("recommendationsChecklist");
  if ($("customRecommendations").value.trim()) recommendations.push($("customRecommendations").value.trim());
  report.push(recommendations.length ? recommendations.join("\n") : "—");
  report.push("");

  report.push("KOMENTARZ");
  const comments = selectedTexts("commentsChecklist");
  if (reducedQuality) {
    comments.push("Ze względu na utrudnione warunki obrazowania nie wszystkie struktury serca płodu były widoczne równie dokładnie. Oznacza to, że możliwość wykrycia lub wykluczenia niektórych nieprawidłowości była mniejsza niż w badaniu o standardowej jakości.");
  }
  if ($("customComment").value.trim()) comments.push($("customComment").value.trim());
  report.push(comments.length ? comments.join("\n") : "—");
  report.push("");
  report.push("Z-score obliczono względem FL i GA wg Schneider et al. 2005; dla cieśni aorty i DA wg Pasquini et al. 2007.");

  return report.join("\n");
}

function updateValidation() {
  const missing = collectMissingFields();
  const status = $("reportStatus");
  const message = $("missingFields");
  if (missing.length) {
    status.textContent = `Brakuje: ${missing.length}`;
    status.className = "status warning";
    message.innerHTML = `<strong>Uzupełnij przed finalizacją:</strong> ${missing.join(", ")}`;
    message.classList.add("visible");
  } else {
    status.textContent = "Gotowy do weryfikacji";
    status.className = "status ready";
    message.textContent = "";
    message.classList.remove("visible");
  }
}

function updateDatingNote() {
  const ga = formatGa();
  const edd = formatDatePl($("eddDate").value);
  const lmp = formatDatePl($("lmpDate").value);
  const parts = [];
  if (ga) parts.push(`GA ${ga}`);
  if (edd) parts.push(`EDD ${edd}`);
  if (lmp) parts.push(`LMP ${lmp}`);
  $("datingNote").textContent = parts.length ? `Datowanie robocze: ${parts.join(" · ")}.` : "LMP + data badania wyliczą EDD i GA; GA + data badania wyliczą EDD.";
}

function updateAll() {
  updateDatingNote();
  updatePrenatalExamGa();
  const report = buildReport();
  $("reportPreview").textContent = report;
  updateValidation();
}

function downloadText(filename, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function reportFilename() {
  const id = $("caseId").value.trim().replace(/[^\p{L}\p{N}_-]+/gu, "_") || "fetal_echo";
  const date = $("examDate").value || localIsoDate(new Date());
  return `${id}_${date}_fetal_echo.txt`;
}

function serializeForm() {
  const fields = {};
  document.querySelectorAll(".app-header input, #echoForm input, #echoForm select, #echoForm textarea").forEach((element) => {
    if (!element.id || element.closest(".exam-card") || element.closest(".additional-exam")) return;
    fields[element.id] = element.type === "checkbox" ? element.checked : element.value;
  });
  return {
    version: 3,
    fields,
    prenatalExams: collectPrenatalExams()
  };
}

function restoreForm(data) {
  let fields = data;
  if (data?.version === 3) {
    fields = data.fields;
    resetPrenatalExams(data.prenatalExams);
  } else if (data?.version === 2) {
    fields = data.fields;
    const old = data.ultrasoundExams || [];
    resetPrenatalExams({
      secondTrimester: old[0] || {},
      additionalExams: old.slice(1).map((exam) => ({ ...exam, type: "usg" }))
    });
  }
  Object.entries(fields || {}).forEach(([id, value]) => {
    const element = $(id);
    if (!element) return;
    if (element.type === "checkbox") element.checked = Boolean(value);
    else element.value = value;
  });
}

function saveDraft() {
  localStorage.setItem("fetal-echo-report-draft", JSON.stringify(serializeForm()));
  setFeedback("Szkic zapisano lokalnie w tej przeglądarce.");
}

function loadDraft() {
  const raw = localStorage.getItem("fetal-echo-report-draft");
  if (!raw) return;
  try {
    restoreForm(JSON.parse(raw));
  } catch {
    localStorage.removeItem("fetal-echo-report-draft");
  }
}

function setFeedback(message) {
  $("copyFeedback").textContent = message;
  window.clearTimeout(setFeedback.timer);
  setFeedback.timer = window.setTimeout(() => {
    $("copyFeedback").textContent = "";
  }, 2600);
}

async function copyReport() {
  const text = buildReport();
  try {
    await navigator.clipboard.writeText(text);
    setFeedback("Raport skopiowano do schowka.");
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
    setFeedback("Raport skopiowano do schowka.");
  }
}

function clearForm() {
  if (!window.confirm("Wyczyścić wszystkie wprowadzone dane i zapisany szkic?")) return;
  $("echoForm").reset();
  measurementInputs.forEach((input) => { input.value = ""; });
  localStorage.removeItem("fetal-echo-report-draft");
  $("caseId").value = "";
  $("examDate").value = localIsoDate(new Date());
  resetPrenatalExams();
  updateAll();
}

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  $("themeToggle").textContent = theme === "dark" ? "Tryb jasny" : "Tryb ciemny";
  localStorage.setItem("fetal-echo-report-theme", theme);
}

function setupEvents() {
  $("lmpDate").addEventListener("change", updateDatingFromLmp);
  $("eddDate").addEventListener("change", updateDatingFromEdd);
  $("examDate").addEventListener("change", () => {
    if ($("lmpDate").value) updateDatingFromLmp();
    else if ($("eddDate").value) updateDatingFromEdd();
    else updateAll();
  });
  ["gaWeeks", "gaDays"].forEach((id) => $(id).addEventListener("change", updateEddFromGa));

  document.querySelectorAll(".finding-state").forEach((select) => {
    select.addEventListener("change", () => {
      syncAbnormalFindingLine(select);
      updateAll();
    });
  });
  document.querySelectorAll("#echoForm input, #echoForm select, #echoForm textarea").forEach((element) => {
    if (element.classList.contains("finding-state")) return;
    element.addEventListener(element.type === "checkbox" || element.tagName === "SELECT" ? "change" : "input", updateAll);
  });
  ["secondTrimesterExam", "additionalExams"].forEach((containerId) => {
    $(containerId).addEventListener("input", updateAll);
    $(containerId).addEventListener("change", updateAll);
  });
  $("additionalExams").addEventListener("click", (event) => {
    const removeButton = event.target.closest(".remove-exam");
    if (!removeButton) return;
    removeButton.closest(".additional-exam").remove();
    renumberAdditionalExams();
    updateAll();
  });
  $("addAdditionalExam").addEventListener("click", () => {
    addAdditionalExam($("additionalExamType").value);
    updateAll();
  });

  $("generateReport").addEventListener("click", () => {
    updateAll();
    $("reportPreview").focus();
    if (window.innerWidth < 1180) $("reportPreview").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("copyReport").addEventListener("click", copyReport);
  $("downloadReport").addEventListener("click", () => downloadText(reportFilename(), buildReport()));
  $("saveDraft").addEventListener("click", saveDraft);
  $("clearForm").addEventListener("click", clearForm);
  $("themeToggle").addEventListener("click", () => applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark"));
}

function init() {
  buildMeasurementRows();
  renderChecklists();
  resetPrenatalExams();
  $("examDate").value = localIsoDate(new Date());
  loadDraft();
  applyTheme(localStorage.getItem("fetal-echo-report-theme") || "dark");
  setupEvents();
  updateAll();
}

init();
