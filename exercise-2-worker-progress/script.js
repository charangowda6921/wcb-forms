/**
 * Renderer for the Worker Progress Report.
 *
 * Same measure-then-paginate approach as Exercise 1 (see that file for the
 * full rationale). The extra complexity here is conditional rendering:
 * each "Select one" group only reveals its follow-up field (a date, a name,
 * free text) when the matching option is actually selected -- mirroring a
 * real fillable form where unrelated fields stay blank/hidden.
 */

const PAGE_CONTENT_BUDGET_FIRST = 760;
const PAGE_CONTENT_BUDGET_OTHER = 980;

function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}
function esc(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}
function checkbox(checked) {
  return `<span class="box${checked ? " checked" : ""}"></span>`;
}

function choiceItem(checked, labelHtml, followup) {
  const item = el("div", "choice-item");
  let html = checkbox(checked) + `<span>${labelHtml}</span>`;
  item.innerHTML = html;
  if (followup && checked) {
    const f = el("span", null,
      `<span class="followup">${esc(followup.value)}</span><span class="followup-label">${esc(followup.label)}</span>`);
    item.appendChild(f);
  } else if (followup && !checked) {
    // keep layout consistent even when not selected, but do not fabricate a value
  }
  return item;
}

function buildIntro(data) {
  const wrap = el("div", "section-block");
  wrap.appendChild(el("p", "intro-line",
    `<span class="worker-name">${esc(data.meta.workerName)}</span> provided the following updates in relation to their claim:`));
  return wrap;
}

function buildReturnToWorkSection(data) {
  const wrap = el("div", "section-block");
  wrap.appendChild(el("h2", "section-heading", "Return to Work"));

  const box1 = el("div", "choice-box");
  box1.appendChild(el("span", "select-one-label", "Select one:"));
  const row1 = el("div", "choice-row");
  const rtw = data.returnToWork || {};
  row1.appendChild(choiceItem(rtw.selected === "notMissed", "I have not missed time from work"));
  row1.appendChild(choiceItem(rtw.selected === "notReturned", "I have not returned to work"));
  row1.appendChild(choiceItem(rtw.selected === "returnedOn", "I returned to work on:",
    { value: rtw.returnedDate, label: "Date" }));
  box1.appendChild(row1);
  wrap.appendChild(box1);

  const box2 = el("div", "choice-box");
  box2.appendChild(el("span", "select-one-label", "I am working:"));
  const row2 = el("div", "choice-row");
  const wd = data.workDuty || {};
  row2.appendChild(choiceItem(wd.selected === "fullRegular", "Full duties, regular hours"));
  row2.appendChild(choiceItem(wd.selected === "fullReduced", "Full duties, reduced hours"));
  row2.appendChild(choiceItem(wd.selected === "modRegular", "Modified duties, regular hours"));
  row2.appendChild(choiceItem(wd.selected === "modReducedHours", "Modified duties, reduced hours"));
  row2.appendChild(choiceItem(wd.selected === "other", "Other:", { value: wd.otherText, label: "" }));
  box2.appendChild(row2);
  wrap.appendChild(box2);

  const box3 = el("div", "free-response-box tall");
  box3.appendChild(el("p", "prompt", "My return to work is going:"));
  if (data.returnGoing) box3.appendChild(el("p", "answer", esc(data.returnGoing)));
  wrap.appendChild(box3);

  wrap.appendChild(el("div", "inline-field",
    `I expect to return to work on: <span class="answer${data.expectedReturnDate ? "" : " blank"}">${esc(data.expectedReturnDate)}</span><span class="field-label">(Date)</span>`));

  const box4 = el("div", "free-response-box tall");
  box4.appendChild(el("p", "prompt", "I have the following concerns about returning to work:"));
  if (data.concerns) box4.appendChild(el("p", "answer", esc(data.concerns)));
  wrap.appendChild(box4);

  const lc = data.lastContact || {};
  wrap.appendChild(el("div", "inline-field",
    `I was most recently in contact with: <span class="answer${lc.name ? "" : " blank"}">${esc(lc.name)}</span> on <span class="answer${lc.date ? "" : " blank"}">${esc(lc.date)}</span>`));

  return wrap;
}

function buildRecoverySection(data) {
  const wrap = el("div", "section-block");
  wrap.appendChild(el("h2", "section-heading", "Recovery"));

  const box = el("div", "choice-box");
  box.appendChild(el("span", "select-one-label", "Select one:"));
  const row = el("div", "choice-row");
  const rec = data.recovery || {};
  row.appendChild(choiceItem(rec.selected === "notRecovered", "I have not fully recovered from my workplace injury."));
  row.appendChild(choiceItem(rec.selected === "recovered", "I have fully recovered from my workplace injury."));
  box.appendChild(row);
  wrap.appendChild(box);

  const box2 = el("div", "free-response-box tall");
  box2.appendChild(el("p", "prompt", "I have provided the following comments about my recovery:"));
  if (rec.comments) box2.appendChild(el("p", "answer", esc(rec.comments)));
  wrap.appendChild(box2);

  return wrap;
}

function buildPainScale(data) {
  const wrap = el("div", "section-block pain-scale");
  const p = el("p", null, "I rate my current pain/discomfort on a scale of 1-10, where 1 is no pain and 10 is severe pain out of 10.");
  wrap.appendChild(p);
  const nums = el("div", "numbers");
  for (let i = 1; i <= 10; i++) {
    const item = el("div", "num-item");
    item.innerHTML = `${checkbox(data.painScale === i)}<span>${i}</span>`;
    nums.appendChild(item);
  }
  wrap.appendChild(nums);
  return wrap;
}

function buildMedicalTreatmentSection(data) {
  const wrap = el("div", "section-block");
  const mt = data.medicalTreatment || {};

  const box = el("div", "choice-box");
  box.appendChild(el("span", "select-one-label", "Select one:"));
  const row = el("div", "choice-row");
  row.appendChild(choiceItem(mt.selected === "notContinuing", "I am not continuing to receive medical treatment for my workplace injury."));
  row.appendChild(choiceItem(mt.selected === "continuing", "I am continuing to receive medical treatment for my workplace injury from:",
    { value: mt.providerType, label: "(Medical Provider Type)" }));
  box.appendChild(row);
  wrap.appendChild(box);

  const lt = data.lastTreatment || {};
  wrap.appendChild(el("div", "inline-field",
    `My last medical treatment was <span class="answer${lt.date ? "" : " blank"}">${esc(lt.date)}</span> from <span class="answer${lt.providerName ? "" : " blank"}">${esc(lt.providerName)}</span>`));

  const nt = data.nextTreatment || {};
  wrap.appendChild(el("div", "inline-field",
    `My next medical treatment is <span class="answer${nt.date ? "" : " blank"}">${esc(nt.date)}</span> from <span class="answer${nt.providerName ? "" : " blank"}">${esc(nt.providerName)}</span>`));

  wrap.appendChild(el("div", "inline-field",
    `I am attending a Chiropractor or Physiotherapist <span class="answer${data.chiroFrequency ? "" : " blank"}">${esc(data.chiroFrequency)}</span>`));

  return wrap;
}

function buildMedicationSection(data) {
  const wrap = el("div", "section-block");
  const med = data.medication || {};
  const box = el("div", "choice-box");
  box.appendChild(el("span", "select-one-label", "Select one:"));
  const row = el("div", "choice-row");
  row.appendChild(choiceItem(med.selected === "notTaking", "I am not taking medication for my workplace injury."));
  row.appendChild(choiceItem(med.selected === "taking", "I am taking medication for my workplace injury:",
    { value: med.name, label: "(Name of prescribed medication)" }));
  box.appendChild(row);
  wrap.appendChild(box);
  return wrap;
}

function buildHomeExerciseSection(data) {
  const wrap = el("div", "section-block");
  const he = data.homeExercise || {};
  const box = el("div", "choice-box");
  box.appendChild(el("span", "select-one-label", "Select one:"));
  const row = el("div", "choice-row");
  row.appendChild(choiceItem(he.selected === "notDoing", "I am not doing home exercises for my workplace injury."));
  row.appendChild(choiceItem(he.selected === "doing", "I am doing home exercises for my workplace injury."));
  box.appendChild(row);
  wrap.appendChild(box);

  const box2 = el("div", "free-response-box tall");
  box2.appendChild(el("p", "prompt", "List the exercises you are doing:"));
  if (he.list) box2.appendChild(el("p", "answer", esc(he.list)));
  wrap.appendChild(box2);
  return wrap;
}

function buildOtherInfoSection(data) {
  const wrap = el("div", "section-block");
  wrap.appendChild(el("h2", "section-heading", "Other Information"));
  const box = el("div", "free-response-box tall");
  box.appendChild(el("p", "prompt", "I would like to provide the following additional information about my claim/injury:"));
  if (data.otherInfo) box.appendChild(el("p", "answer", esc(data.otherInfo)));
  wrap.appendChild(box);
  return wrap;
}

function buildCertifySection(data) {
  const wrap = el("div", "section-block");
  const p = el("div", "certify-text");
  p.innerHTML = checkbox(!!data.certify) +
    `<span>I certify that the information given on this form is true, correct and complete to the best of my knowledge. I agree to notify the Workers Compensation Board of Manitoba (WCB) immediately once I return to any form of work and/or employment. I understand that it is an offence to knowingly make a false statement to the WCB. I also understand that it is an offence to withhold information from WCB which affects my entitlement to compensation (e.g., full or partial recovery from injury, ability to return to work, sources of additional income, etc.). I understand that refusing to co-operate with, or follow my treatment, may result in the WCB reducing or suspending my benefits.</span>`;
  wrap.appendChild(p);
  return wrap;
}

function buildPrivacySection(data) {
  const wrap = el("div", "section-block privacy-line");
  wrap.innerHTML = `<span class="check-mark"></span><span>I understand that the <a href="#" onclick="return false;">Privacy Notice</a> applies to the personal information collected in this document.</span>`;
  return wrap;
}

function buildHeader(data) {
  const header = el("div", "doc-header");
  const brand = el("div", "brand");
  brand.innerHTML = `
    <svg width="46" height="46" viewBox="0 0 46 46" xmlns="http://www.w3.org/2000/svg" aria-label="Company logo">
      <circle cx="23" cy="23" r="21" fill="#d0021b"/>
      <text x="23" y="29" font-family="Georgia, serif" font-size="16" font-weight="bold" fill="#fff" text-anchor="middle">WCB</text>
    </svg>
    <div class="brand-text">
      <div class="brand-top">WCB</div>
      <div class="brand-bottom">Workers Compensation<br>Board of Manitoba</div>
    </div>`;
  header.appendChild(brand);
  header.appendChild(el("div", "org-address",
    "333 Broadway<br>Winnipeg, MB R3C 4W3<br>Phone: (204) 954-4321<br>Toll Free: 1-855-954-4321<br>wcb.mb.ca"));
  const titleBlock = el("div", "form-title-block");
  titleBlock.appendChild(el("div", "form-title", "Worker Progress Report"));
  const boxes = el("div", "claim-boxes");
  boxes.appendChild(el("div", "claim-box", "Claim No. " + esc(data.meta.claimNo)));
  boxes.appendChild(el("div", "wp-box", "WP"));
  titleBlock.appendChild(boxes);
  header.appendChild(titleBlock);
  return header;
}

function buildFooter(data, pageNum, totalPages) {
  const footer = el("div", "doc-footer");
  footer.appendChild(el("div", null, "Worker App ID: " + esc(data.meta.workerAppId)));
  const right = el("div", "footer-right");
  right.innerHTML = `Submitted: ${esc(data.meta.submitted)}<span class="page-num">Page ${pageNum} of ${totalPages}</span>`;
  footer.appendChild(right);
  return footer;
}

function renderDocument(data) {
  const root = document.getElementById("document-root");
  root.innerHTML = "";

  const blocks = [];
  blocks.push(buildIntro(data));
  blocks.push(buildReturnToWorkSection(data));
  blocks.push(buildRecoverySection(data));
  blocks.push(buildPainScale(data));
  blocks.push(buildMedicalTreatmentSection(data));
  blocks.push(buildMedicationSection(data));
  blocks.push(buildHomeExerciseSection(data));
  blocks.push(buildOtherInfoSection(data));
  blocks.push(buildCertifySection(data));
  if (data.privacyAccepted) blocks.push(buildPrivacySection(data));

  const buffer = el("div", "measure-buffer page-content");
  buffer.style.width = (850 - 48 * 2) + "px";
  document.body.appendChild(buffer);
  const heights = blocks.map((b) => {
    buffer.appendChild(b);
    const h = b.getBoundingClientRect().height + 16;
    buffer.removeChild(b);
    return h;
  });
  document.body.removeChild(buffer);

  const pages = [];
  let current = [];
  let used = 0;
  let budget = PAGE_CONTENT_BUDGET_FIRST;
  blocks.forEach((block, i) => {
    const h = heights[i];
    if (used + h > budget && current.length > 0) {
      pages.push(current);
      current = [];
      used = 0;
      budget = PAGE_CONTENT_BUDGET_OTHER;
    }
    current.push(block);
    used += h;
  });
  if (current.length) pages.push(current);
  if (pages.length === 0) pages.push([]);

  const totalPages = pages.length;
  pages.forEach((pageBlocks, idx) => {
    const pageNum = idx + 1;
    const pageEl = el("div", "page");
    if (pageNum === 1) pageEl.appendChild(buildHeader(data));
    const content = el("div", "page-content");
    pageBlocks.forEach((b) => content.appendChild(b));
    pageEl.appendChild(content);
    pageEl.appendChild(buildFooter(data, pageNum, totalPages));
    root.appendChild(pageEl);
  });
}

function init() {
  const select = document.getElementById("dataset-select");
  Object.keys(DATASETS).forEach((key) => {
    const opt = el("option", null, esc(DATASETS[key].label));
    opt.value = key;
    select.appendChild(opt);
  });
  const render = () => renderDocument(DATASETS[select.value]);
  select.addEventListener("change", render);
  document.getElementById("print-btn").addEventListener("click", () => window.print());
  select.value = "sampleOriginal";
  render();
}

document.addEventListener("DOMContentLoaded", init);
