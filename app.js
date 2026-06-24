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
  { normal: "Ułożenie trzewi prawidłowe.", abnormal: "Ułożenie trzewi nieprawidłowe." },
  { normal: "Oś serca prawidłowa.", abnormal: "Oś serca nieprawidłowa." },
  { normal: "Wielkość sylwetki serca prawidłowa.", abnormal: "Wielkość sylwetki serca nieprawidłowa." },
  { normal: "Osierdzie wolne.", abnormal: "Osierdzie nie jest wolne." },
  { normal: "Spływy żylne do przedsionków prawidłowe.", abnormal: "Spływy żylne do przedsionków nieprawidłowe." },
  { normal: "FO prawidłowy.", abnormal: "FO nieprawidłowy." },
  { normal: "Przepływ przez FO prawidłowy.", abnormal: "Przepływ przez FO nieprawidłowy." },
  { normal: "Wiązanie przedsionkowo-komorowe zgodne.", abnormal: "Wiązanie przedsionkowo-komorowe niezgodne." },
  { normal: "Wiązania komorowo-naczyniowe zgodne.", abnormal: "Wiązania komorowo-naczyniowe niezgodne." },
  { normal: "Wymiary jam serca prawidłowe.", abnormal: "Wymiary jam serca nieprawidłowe." },
  { normal: "Kurczliwość komór serca prawidłowa.", abnormal: "Kurczliwość komór serca nieprawidłowa." },
  { normal: "Zastawki morfologicznie prawidłowe.", abnormal: "Zastawki morfologicznie nieprawidłowe." },
  { normal: "Obraz naczyń śródpiersia prawidłowy.", abnormal: "Obraz naczyń śródpiersia nieprawidłowy." },
  { normal: "Przepływy przez zastawki, naczynia śródpiersia i badane naczynia obwodowe prawidłowe.", abnormal: "Przepływy przez zastawki, naczynia śródpiersia lub badane naczynia obwodowe nieprawidłowe." },
  { normal: "Nie stwierdzono cech VSD.", abnormal: "Stwierdzono cechy VSD." }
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
let ultrasoundExamCounter = 0;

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
      <span>${escapeHtml(item.normal)}</span>
      <label>
        <span class="sr-only">Stan zdania: ${escapeHtml(item.normal)}</span>
        <select id="finding-${index}" class="finding-state" data-normal="${escapeHtml(item.normal)}" data-abnormal="${escapeHtml(item.abnormal)}">
          <option value="normal">Prawidłowe</option>
          <option value="abnormal">Nieprawidłowe</option>
          <option value="omit">Pomiń</option>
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

function ultrasoundSelect(id, label, options, selected) {
  return `
    <label>
      ${label}
      <select id="${id}">
        ${options.map(([value, text]) => `<option value="${value}" ${value === selected ? "selected" : ""}>${text}</option>`).join("")}
      </select>
    </label>
  `;
}

function addUltrasoundExam(values = {}, fixed = false) {
  const index = ultrasoundExamCounter++;
  const card = document.createElement("article");
  card.className = "ultrasound-exam";
  card.dataset.examId = String(index);
  card.dataset.fixed = String(fixed);
  const title = fixed ? "Badanie II trymestru" : "Dodatkowe badanie USG";
  card.innerHTML = `
    <div class="ultrasound-exam-header">
      <h4>${title}</h4>
      ${fixed ? '<span class="fixed-label">wpis stały</span>' : '<button class="remove-exam" type="button">Usuń</button>'}
    </div>
    <div class="ultrasound-line exam-date-line">
      <label>
        Data badania
        <input id="usg-${index}-date" data-field="date" type="date" value="${escapeHtml(values.date || "")}">
      </label>
    </div>
    <div class="ultrasound-line four">
      <div class="metric compact-metric">
        <span>GA z daty badania i EDD</span>
        <strong data-field="ga">—</strong>
      </div>
      ${ultrasoundSelect(`usg-${index}-growth`, "Rozwój", [
        ["prawidłowy", "prawidłowy"],
        ["nieprawidłowy", "nieprawidłowy"],
        ["nieoceniony", "nieoceniony"]
      ], values.growth || "prawidłowy")}
      <label>
        EFW [g]
        <input id="usg-${index}-efw" data-field="efw" type="number" min="0" step="1" value="${escapeHtml(values.efw || "")}">
      </label>
      <label>
        EFW [centyl]
        <input id="usg-${index}-centile" data-field="centile" type="number" min="0" max="100" step="0.1" value="${escapeHtml(values.centile || "")}">
      </label>
    </div>
    <div class="ultrasound-line three">
      ${ultrasoundSelect(`usg-${index}-cardiac`, "Układ krążenia", [
        ["prawidłowy", "prawidłowy"],
        ["nieprawidłowy", "nieprawidłowy"],
        ["nieoceniony", "nieoceniony"]
      ], values.cardiac || "prawidłowy")}
      ${ultrasoundSelect(`usg-${index}-other`, "Pozostałe układy", [
        ["prawidłowe", "prawidłowe"],
        ["nieprawidłowe", "nieprawidłowe"],
        ["nieocenione", "nieocenione"]
      ], values.other || "prawidłowe")}
      ${ultrasoundSelect(`usg-${index}-flows`, "Przepływy", [
        ["prawidłowe", "prawidłowe"],
        ["nieprawidłowe", "nieprawidłowe"],
        ["nieocenione", "nieocenione"]
      ], values.flows || "prawidłowe")}
    </div>
    <label class="block-label">
      Dodatkowe informacje z USG
      <textarea id="usg-${index}-notes" data-field="notes" rows="2">${escapeHtml(values.notes || "")}</textarea>
    </label>
  `;
  $("ultrasoundExams").appendChild(card);
  renumberUltrasoundExams();
  return card;
}

function renumberUltrasoundExams() {
  document.querySelectorAll(".ultrasound-exam").forEach((card, index) => {
    card.querySelector("h4").textContent = index === 0 ? "Badanie II trymestru" : `Dodatkowe badanie USG ${index}`;
  });
}

function resetUltrasoundExams(exams = null) {
  $("ultrasoundExams").innerHTML = "";
  ultrasoundExamCounter = 0;
  const source = exams?.length ? exams : [{}];
  source.forEach((exam, index) => addUltrasoundExam(exam, index === 0));
}

function collectUltrasoundExams() {
  return Array.from(document.querySelectorAll(".ultrasound-exam")).map((card) => ({
    fixed: card.dataset.fixed === "true",
    date: card.querySelector('[data-field="date"]').value,
    growth: card.querySelector('select[id$="-growth"]').value,
    efw: card.querySelector('[data-field="efw"]').value,
    centile: card.querySelector('[data-field="centile"]').value,
    cardiac: card.querySelector('select[id$="-cardiac"]').value,
    other: card.querySelector('select[id$="-other"]').value,
    flows: card.querySelector('select[id$="-flows"]').value,
    notes: card.querySelector('[data-field="notes"]').value
  }));
}

function ultrasoundGa(dateValue) {
  const examDate = parseLocalDate(dateValue);
  const edd = parseLocalDate($("eddDate").value);
  if (!examDate || !edd) return "";
  const totalDays = 280 - daysBetween(examDate, edd);
  if (totalDays < 0) return "";
  return formatGa(totalDays);
}

function updateUltrasoundGa() {
  document.querySelectorAll(".ultrasound-exam").forEach((card) => {
    const date = card.querySelector('[data-field="date"]').value;
    card.querySelector('[data-field="ga"]').textContent = ultrasoundGa(date) || "—";
  });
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
        <strong>${measurement.label}</strong>
        <span>${measurement.full}</span>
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
      if (select.value === "omit") return null;
      return select.value === "abnormal" ? select.dataset.abnormal : select.dataset.normal;
    })
    .filter(Boolean);
}

function hasAnyValue(ids) {
  return ids.some((id) => $(id).value.trim() !== "");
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

  if (av !== null) lines.push(dopplerLine("AV", [`vmax ${formatNumber(av)} m/s`, `PG ${formatNumber(pressureGradient(av), 1)} mmHg`, `AR ${$("avReg").value}`]));
  if (pv !== null) lines.push(dopplerLine("PV", [`vmax ${formatNumber(pv)} m/s`, `PG ${formatNumber(pressureGradient(pv), 1)} mmHg`, `PR ${$("pvReg").value}`]));
  if (mvE !== null || mvA !== null) lines.push(dopplerLine("MV", [`e/a ${formatNumber(mvE)}/${formatNumber(mvA)}`, `E/A ${formatNumber(calculated.mvRatio)}`, `MR ${$("mvReg").value}`]));
  if (tvE !== null || tvA !== null) lines.push(dopplerLine("TV", [`e/a ${formatNumber(tvE)}/${formatNumber(tvA)}`, `E/A ${formatNumber(calculated.tvRatio)}`, `TR ${$("tvReg").value}`]));
  if (isth !== null) lines.push(dopplerLine("Isth", [`vmax ${formatNumber(isth)} m/s`, `PG ${formatNumber(pressureGradient(isth), 1)} mmHg`, `rev ${$("isthReverse").value}`]));
  if (da !== null) lines.push(dopplerLine("DA", [`vmax ${formatNumber(da)} m/s`, `PG ${formatNumber(pressureGradient(da), 1)} mmHg`, `rev ${$("daReverse").value}`]));
  if (dvS !== null || dvD !== null || dvA !== null) lines.push(dopplerLine("DV", [`s/d/a ${formatNumber(dvS)}/${formatNumber(dvD)}/${formatNumber(dvA)}`, `S/D ${formatNumber(calculated.dvSd)}`, `D/A ${formatNumber(calculated.dvDa)}`, `rev a ${$("dvReverse").value}`]));
  if ($("uvPulsatile").value === "+") lines.push(`UV\tpuls. +`);
  if (uaPs !== null || uaEd !== null) lines.push(dopplerLine("UA", [`PS/ED ${formatNumber(uaPs)}/${formatNumber(uaEd)}`, `S/D ${formatNumber(calculated.uaSd)}`, $("uaComment").value.trim()]));
  if (mcaPs !== null || mcaEd !== null) lines.push(dopplerLine("MCA", [`PS/ED ${formatNumber(mcaPs)}/${formatNumber(mcaEd)}`, `S/D ${formatNumber(calculated.mcaSd)}`, $("mcaComment").value.trim()]));
  return lines.filter(Boolean).join("\n");
}

function hasUltrasoundData(exam) {
  return exam.fixed || Boolean(exam.date || exam.efw || exam.centile || exam.notes);
}

function buildUltrasoundReport() {
  return collectUltrasoundExams()
    .filter(hasUltrasoundData)
    .map((exam, index) => {
      const title = index === 0 ? "BADANIE II TRYMESTRU" : `DODATKOWE BADANIE USG ${index}`;
      const ga = ultrasoundGa(exam.date);
      const headerDetails = [
        exam.date ? formatDatePl(exam.date) : "",
        ga ? `GA ${ga}` : ""
      ].filter(Boolean).join(" · ");
      const growthLine = [
        `Rozwój ${exam.growth}`,
        exam.efw ? `EFW ${exam.efw} g${exam.centile ? ` (${formatNumber(parseNumber(exam.centile), 1)} centyl)` : ""}` : ""
      ].filter(Boolean).join(". ");
      const systemsLine = `Układ krążenia ${exam.cardiac}. Pozostałe układy ${exam.other}. Przepływy ${exam.flows}.`;
      return [
        `${title}${headerDetails ? ` — ${headerDetails}` : ""}`,
        `${growthLine}.`,
        systemsLine,
        exam.notes.trim()
      ].filter(Boolean).join("\n");
    })
    .join("\n\n");
}

function buildBiometryReport() {
  const values = [
    ["BPD", "bpd"],
    ["HC", "hc"],
    ["AC", "ac"],
    ["FL", "flInput"]
  ].map(([label, id]) => {
    const value = parseNumber($(id).value);
    return value === null ? null : `${label} ${formatNumber(value, 1)} mm`;
  }).filter(Boolean);
  return values.join(" · ");
}

function collectMissingFields() {
  const required = [
    ["indication", "Wskazanie"],
    ["gaWeeks", "Wiek ciążowy (GA)"],
    ["flInput", "FL"],
    ["fhr", "FHR"],
    ["conclusion", "Wnioski"]
  ];
  return required.filter(([id]) => !$(id).value.trim()).map(([, label]) => label);
}

function buildReport() {
  const measurementResults = calculateMeasurements();
  const dopplerResults = calculateDoppler();
  const report = [];
  const examDate = formatDatePl($("examDate").value);
  const caseId = $("caseId").value.trim();
  const ga = formatGa();
  const gravida = $("gravida").value.trim();
  const trisomyRisks = [
    riskText("T21", "riskT21"),
    riskText("T18", "riskT18"),
    riskText("T13", "riskT13")
  ].filter(Boolean);
  const obstetricRisks = [
    riskText("preekl. <34 tc", "riskPe34"),
    riskText("preekl. <37 tc", "riskPe37"),
    riskText("IUGR/FGR <37 tc", "riskFgr37"),
    riskText("poród <34 tc", "riskPrem34")
  ].filter(Boolean);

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
  if (trisomyRisks.length) report.push(`Ryzyka trisomii: ${trisomyRisks.join("; ")}.`);
  if (obstetricRisks.length) report.push(`Ryzyka zdarzeń położniczych: ${obstetricRisks.join("; ")}.`);
  report.push("");

  const ultrasoundReport = buildUltrasoundReport();
  if (ultrasoundReport) report.push(ultrasoundReport);
  report.push("");

  const biometryReport = buildBiometryReport();
  if (biometryReport) {
    report.push("BIOMETRIA");
    report.push(biometryReport);
    report.push("");
  }

  const measurementReport = buildMeasurementReport(measurementResults);
  if (measurementReport) {
    report.push("POMIARY SERCA I Z-SCORE");
    report.push(`FL ${formatNumber(parseNumber($("flInput").value), 1)} mm · GA ${ga || "—"}`);
    report.push(measurementReport);
    report.push("");
  }

  const dopplerReport = buildDopplerReport(dopplerResults);
  if (dopplerReport) {
    report.push("DOPPLER");
    report.push(dopplerReport);
    report.push("");
  }

  report.push("OPIS BADANIA");
  report.push(`Jakość obrazowania ${$("imageQuality").value}.`);
  report.push(`${$("fetusCount").value === "pojedynczy" ? "Pojedynczy żywy płód" : `Ciąża ${$("fetusCount").value}`} w położeniu ${$("presentation").value}.`);
  selectedFindings().forEach((text) => report.push(text));
  if ($("additionalFindings").value.trim()) report.push($("additionalFindings").value.trim());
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
  updateUltrasoundGa();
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
    if (!element.id || element.closest(".ultrasound-exam")) return;
    fields[element.id] = element.type === "checkbox" ? element.checked : element.value;
  });
  return {
    version: 2,
    fields,
    ultrasoundExams: collectUltrasoundExams()
  };
}

function restoreForm(data) {
  const fields = data?.version === 2 ? data.fields : data;
  if (data?.version === 2) resetUltrasoundExams(data.ultrasoundExams);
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
  resetUltrasoundExams();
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

  document.querySelectorAll("#echoForm input, #echoForm select, #echoForm textarea").forEach((element) => {
    element.addEventListener(element.type === "checkbox" || element.tagName === "SELECT" ? "change" : "input", updateAll);
  });
  $("ultrasoundExams").addEventListener("input", updateAll);
  $("ultrasoundExams").addEventListener("change", updateAll);
  $("ultrasoundExams").addEventListener("click", (event) => {
    const removeButton = event.target.closest(".remove-exam");
    if (!removeButton) return;
    removeButton.closest(".ultrasound-exam").remove();
    renumberUltrasoundExams();
    updateAll();
  });
  $("addUltrasoundExam").addEventListener("click", () => {
    addUltrasoundExam();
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
  resetUltrasoundExams();
  $("examDate").value = localIsoDate(new Date());
  loadDraft();
  applyTheme(localStorage.getItem("fetal-echo-report-theme") || "light");
  setupEvents();
  updateAll();
}

init();
