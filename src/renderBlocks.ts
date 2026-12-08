import type { ContentBlock } from "./data/types";
import { renderDiagramSvg } from "./graphics";
import { copyText, esc } from "./state";

export function renderContentBlocks(blocks: ContentBlock[]): string {
  return `<div class="blocks-stack">${blocks.map(renderBlock).join("")}</div>`;
}

function renderBlock(block: ContentBlock): string {
  switch (block.type) {
    case "prose":
      return `
        <section>
          ${block.heading ? `<h3 class="block-heading">${esc(block.heading)}</h3>` : ""}
          <div class="prose-stack">
            ${block.paragraphs.map((p) => `<p class="t-body">${esc(p)}</p>`).join("")}
          </div>
        </section>
      `;

    case "list":
      return `
        <section>
          ${block.heading ? `<h3 class="block-heading">${esc(block.heading)}</h3>` : ""}
          <${block.ordered ? "ol" : "ul"} class="bullet-list">
            ${block.items
              .map(
                (item, i) => `
                <li class="t-body">
                  <span class="bullet-list__mark">${block.ordered ? `${String(i + 1).padStart(2, "0")}.` : "▪"}</span>
                  <span>${esc(item)}</span>
                </li>
              `
              )
              .join("")}
          </${block.ordered ? "ol" : "ul"}>
        </section>
      `;

    case "table":
      return `
        <section>
          ${block.heading ? `<h3 class="block-heading">${esc(block.heading)}</h3>` : ""}
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>${block.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${block.rows
                  .map(
                    (row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          ${block.caption ? `<p class="t-micro t-muted" style="margin-top:8px;">${esc(block.caption)}</p>` : ""}
        </section>
      `;

    case "compare":
      return `
        <section>
          ${block.heading ? `<h3 class="block-heading">${esc(block.heading)}</h3>` : ""}
          <div class="compare-grid">
            <div class="compare-col compare-col--bad">
              <span class="compare-badge compare-badge--bad">✘ ${esc(block.badLabel || "Chưa tốt")}</span>
              <p class="t-body">${esc(block.bad)}</p>
            </div>
            <div class="compare-col compare-col--good">
              <span class="compare-badge compare-badge--good">✔ ${esc(block.goodLabel || "Tốt hơn")}</span>
              <p class="t-body">${esc(block.good)}</p>
            </div>
            ${block.note ? `<div class="compare-note"><strong>Lý do:</strong> ${esc(block.note)}</div>` : ""}
          </div>
        </section>
      `;

    case "quote":
      return `
        <section class="quote-box">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <h3 class="t-h3">${esc(block.heading)}</h3>
            <span class="tag t-mono">TRÍCH DẪN PAPER THẬT</span>
          </div>
          ${block.intro ? `<p class="t-small t-muted">${esc(block.intro)}</p>` : ""}
          ${block.items
            .map(
              (item) => `
              <figure class="quote-item">
                <div class="t-micro t-mono" style="font-weight:700;">${esc(item.role)}</div>
                <blockquote class="quote-item__text">“${esc(item.text)}”</blockquote>
                <figcaption class="t-micro t-muted">— ${esc(item.source)}</figcaption>
              </figure>
            `
            )
            .join("")}
          ${block.sourcesNote ? `<p class="t-micro t-muted">${esc(block.sourcesNote)}</p>` : ""}
        </section>
      `;

    case "callout": {
      const kindMap = {
        note: { cls: "callout-box--note", label: "GHI CHÚ", bg: "#2370E8", fg: "#FFFFFF" },
        warn: { cls: "callout-box--warn", label: "CẠM BẪY & LƯU Ý", bg: "#FF5A5A", fg: "#0A0A0A" },
        reviewer: { cls: "callout-box--reviewer", label: "LỖI REVIEWER THỰC TẾ", bg: "#A98BF7", fg: "#0A0A0A" }
      }[block.kind];
      return `
        <aside class="callout-box ${kindMap.cls}">
          <div class="callout-box__head">
            <span class="tag tag--solid t-mono" style="background:${kindMap.bg};color:${kindMap.fg};">${kindMap.label}</span>
            <h3 class="t-h3">${esc(block.title)}</h3>
          </div>
          <p class="t-body">${esc(block.body)}</p>
          ${
            block.items && block.items.length
              ? `<ul class="bullet-list" style="margin-top:4px;">
                  ${block.items
                    .map(
                      (it) => `<li class="t-small"><span class="bullet-list__mark">▸</span><span>${esc(it)}</span></li>`
                    )
                    .join("")}
                </ul>`
              : ""
          }
        </aside>
      `;
    }

    case "code":
      return `
        <section>
          ${block.heading ? `<h3 class="block-heading">${esc(block.heading)}</h3>` : ""}
          <div class="code-block">
            <div class="code-block__head">
              <span class="t-micro t-mono">${esc(block.lang.toUpperCase())}</span>
              <button type="button" class="code-copy-btn" data-copy-block>Sao chép</button>
            </div>
            <pre><code>${esc(block.code)}</code></pre>
          </div>
          ${block.caption ? `<p class="t-micro t-muted" style="margin-top:8px;">${esc(block.caption)}</p>` : ""}
        </section>
      `;

    case "diagram":
      return `
        <figure class="diagram-frame">
          <div class="diagram-frame__canvas">${renderDiagramSvg(block.id)}</div>
          <figcaption class="diagram-frame__caption"><strong>Sơ đồ:</strong> ${esc(block.caption)}</figcaption>
        </figure>
      `;
  }
}

export function wireCopyButtons(root: HTMLElement): void {
  root.querySelectorAll<HTMLButtonElement>("[data-copy-block]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pre = btn.closest(".code-block")?.querySelector("code");
      if (pre) {
        void copyText(pre.textContent || "", btn);
      }
    });
  });

  root.querySelectorAll<HTMLButtonElement>("[data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.copyText;
      if (!targetId) return;
      const sourceEl = root.querySelector(`[data-copy-source="${targetId}"]`);
      if (sourceEl) {
        void copyText(sourceEl.textContent || "", btn);
      }
    });
  });
}
