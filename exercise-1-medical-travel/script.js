/**
 * Renderer for the Medical & Travel Expense Request document.
 *
 * Design:
 *  1. Build every "section" (a title + table, or a privacy line) as a
 *     detached DOM block.
 *  2. Measure each block's real rendered height in the browser.
 *  3. Greedily pack blocks onto pages: page 1 has less room available
 *     because it carries the full letterhead; later pages only carry the
 *     footer, so they have more room.
 *  4. Build the final page elements (header only on page 1, footer with
 *     "Page X of Y" on every page) once the total page count is known.
 *
 * Because packing is driven by *measured* heights rather than hard-coded
 * row counts, this works unmodified whether a table has 0, 1, or 50 rows.
 */

const PAGE_CONTENT_BUDGET_FIRST = 760;  // px available for content on page 1 (header eats the rest)
const PAGE_CONTENT_BUDGET_OTHER = 980;  // px available on continuation pages (footer only)

function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}

function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function buildTableSection(section) {
  const wrap = el("div", "section-block");
  wrap.appendChild(el("h3", "section-title", escapeHtml(section.title) + (section.starred ? "*" : "")));
  if (section.note) {
    wrap.appendChild(el("p", "section-note", escapeHtml(section.note)));
  }
  const table = el("table", "data-table");
  const thead = el("thead");
  const headRow = el("tr");
  section.columns.forEach((c) => headRow.appendChild(el("th", null, escapeHtml(c))));
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = el("tbody");
  section.rows.forEach((row) => {
    const tr = el("tr");
    row.forEach((cell) => tr.appendChild(el("td", null, escapeHtml(cell))));
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrap.appendChild(table);
  return wrap;
}

function buildPrivacyBlock() {
  const wrap = el("div", "privacy-line");
  wrap.appendChild(el("span", "check", "&#10003;"));
  wrap.appendChild(el("span", null,
    'I understand that the <a href="#" onclick="return false;">Privacy Notice</a> applies to the personal information collected in this document.'));
  return wrap;
}

function buildIntroBlock(data) {
  const wrap = el("div", "section-block");
  wrap.appendChild(el("p", "intro-line",
    `<span class="worker-name">${escapeHtml(data.meta.workerName)}</span> requested reimbursement for the following medical and/or travel expenses:`));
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
  titleBlock.appendChild(el("div", "form-title", "Medical &amp; Travel Expense Request"));
  titleBlock.appendChild(el("div", "claim-box", "Claim No. " + escapeHtml(data.meta.claimNo)));
  header.appendChild(titleBlock);

  return header;
}

function buildFooter(data, pageNum, totalPages) {
  const footer = el("div", "doc-footer");
  footer.appendChild(el("div", null, "Worker App ID: " + escapeHtml(data.meta.workerAppId)));
  const right = el("div", "footer-right");
  right.innerHTML = `Submitted: ${escapeHtml(data.meta.submitted)}<span class="page-num">Page ${pageNum} of ${totalPages}</span>`;
  footer.appendChild(right);
  return footer;
}

function renderDocument(data) {
  const root = document.getElementById("document-root");
  root.innerHTML = "";

  // 1. Build the ordered list of content blocks.
  const blocks = [];
  blocks.push(buildIntroBlock(data));
  Object.values(data.sections).forEach((section) => {
    if (section.rows && section.rows.length === 0) return; // hide empty sections entirely
    blocks.push(buildTableSection(section));
  });
  if (data.privacyAccepted) {
    blocks.push(buildPrivacyBlock());
  }

  // 2. Measure blocks off-screen at the real content width.
  const buffer = el("div", "measure-buffer page-content");
  buffer.style.width = (850 - 48 * 2) + "px";
  document.body.appendChild(buffer);
  const heights = blocks.map((b) => {
    buffer.appendChild(b);
    const h = b.getBoundingClientRect().height + 20; // + section margin
    buffer.removeChild(b);
    return h;
  });
  document.body.removeChild(buffer);

  // 3. Greedy-pack blocks into pages.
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

  // 4. Build final page DOM now that total page count is known.
  const totalPages = pages.length;
  pages.forEach((pageBlocks, idx) => {
    const pageNum = idx + 1;
    const pageEl = el("div", "page");
    if (pageNum === 1) {
      pageEl.appendChild(buildHeader(data));
    }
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
    const opt = el("option", null, escapeHtml(DATASETS[key].label));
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
