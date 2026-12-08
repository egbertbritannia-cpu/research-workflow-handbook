import { PILLARS } from "../data/coreData";
import { CHECKLIST_GROUPS } from "../data/toolsData";
import type { PillarId } from "../data/types";
import { copyText, esc, getChecklistProgress, getPillar, resetChecklists, state, toggleChecklistItem } from "../state";

export function renderChecklistsView(main: HTMLElement): void {
  let activePillar: PillarId | "all" = "all";
  let onlyUnchecked = false;
  let confirmReset = false;

  function buildMarkdownExport(): string {
    const prog = getChecklistProgress();
    const lines: string[] = [
      `# Báo cáo Checklist Nghiệm thu Nghiên cứu (RBL/05)`,
      `Tiến độ tổng: **${prog.done}/${prog.total} (${prog.pct}%)**`,
      ""
    ];
    for (const g of CHECKLIST_GROUPS) {
      const gDone = g.items.filter((i) => state.checklists.has(i.id)).length;
      lines.push(`## ${g.code} — ${g.title} (${gDone}/${g.items.length})`);
      for (const it of g.items) {
        lines.push(`- [${state.checklists.has(it.id) ? "x" : " "}] ${it.text}`);
      }
      lines.push("");
    }
    return lines.join("\n");
  }

  function render(): void {
    const prog = getChecklistProgress();
    const visibleGroups = CHECKLIST_GROUPS.filter((g) => activePillar === "all" || g.pillar === activePillar);

    main.innerHTML = `
      <section class="sec sec--tight" data-surface="sodium">
        <div class="container">
          <div class="t-micro t-mono" style="margin-bottom:8px;">NGHIỆM THU QUALITY GATES · LƯU TỰ ĐỘNG TRÊN TRÌNH DUYỆT</div>
          <h1 class="t-h1" style="margin-bottom:14px;">6 Bộ Checklist Nghiệm thu (42 Tiêu chí)</h1>
          <p class="t-lead measure">
            Đánh dấu từng cổng kiểm soát từ Evidence Table (P1–P5), Proposal 8 mục, 7 Gate E1–E7 trước Pilot, Full Run đến Camera-Ready và Kiểm tra văn phong AI RBL-5b.
          </p>

          <div class="box box--strong" style="margin-top:var(--s5);">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px;">
              <div>
                <div class="t-micro t-mono t-muted">TIẾN ĐỘ TOÀN BỘ NGHIÊN CỨU</div>
                <div class="t-h2 t-mono">${prog.done} / ${prog.total} tiêu chí (${prog.pct}%)</div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
                <button type="button" class="btn btn--sm" id="export-md-btn">Sao chép báo cáo Markdown</button>
                ${
                  confirmReset
                    ? `<button type="button" class="btn btn--sm" style="background:#B42318;border-color:#B42318;color:#FFFFFF;" id="confirm-reset-btn">Xác nhận xóa tất cả dấu tích</button>
                       <button type="button" class="btn btn--sm btn--ghost" id="cancel-reset-btn">Hủy</button>`
                    : `<button type="button" class="btn btn--sm btn--ghost" id="ask-reset-btn">Đặt lại tất cả</button>`
                }
              </div>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${prog.pct}%;"></div>
            </div>
          </div>

          <div class="filter-bar" style="margin-top:var(--s4);">
            <button type="button" class="filter-btn ${activePillar === "all" ? "is-active" : ""}" data-cp="all">Tất cả 6 bộ</button>
            ${PILLARS.map(
              (p) => `
              <button type="button" class="filter-btn ${activePillar === p.id ? "is-active" : ""}" data-cp="${esc(p.id)}">
                <span class="swatch" style="background:${p.chipBg};"></span>${esc(p.label)}
              </button>
            `
            ).join("")}
            <button type="button" class="filter-btn ${onlyUnchecked ? "is-active" : ""}" id="toggle-unchecked-btn">
              Chỉ hiện mục chưa xong
            </button>
          </div>
        </div>
      </section>

      <section class="sec" data-surface="paper">
        <div class="container">
          ${visibleGroups
            .map((g) => {
              const pil = getPillar(g.pillar);
              const gDone = g.items.filter((i) => state.checklists.has(i.id)).length;
              const items = onlyUnchecked ? g.items.filter((i) => !state.checklists.has(i.id)) : g.items;
              return `
                <article class="checklist-card">
                  <div class="checklist-card__head">
                    <div>
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
                        <span class="tag tag--solid t-mono" style="background:${pil.chipBg};color:${pil.chipFg};">${esc(g.code)}</span>
                        <span class="t-micro t-mono" style="font-weight:700;">${gDone}/${g.items.length} ĐẠT</span>
                      </div>
                      <h2 class="t-h3">${esc(g.title)}</h2>
                      <p class="t-small t-muted" style="margin-top:4px;">${esc(g.desc)}</p>
                    </div>
                    <div style="min-width:150px;">
                      <div class="progress-track">
                        <div class="progress-fill" style="width:${Math.round((gDone / g.items.length) * 100)}%;"></div>
                      </div>
                    </div>
                  </div>

                  <div>
                    ${
                      items.length === 0
                        ? `<div style="padding:18px var(--s4);color:#146C43;font-weight:600;">✔ Đã hoàn thành toàn bộ ${g.items.length} tiêu chí trong nhóm này.</div>`
                        : items
                            .map((it) => {
                              const done = state.checklists.has(it.id);
                              return `
                                <label class="checklist-item ${done ? "is-done" : ""}">
                                  <input type="checkbox" ${done ? "checked" : ""} data-chk-id="${esc(it.id)}" />
                                  <span class="checklist-item__text t-body">${esc(it.text)}</span>
                                </label>
                              `;
                            })
                            .join("")
                    }
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </section>
    `;

    main.querySelectorAll<HTMLInputElement>("[data-chk-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.dataset.chkId;
        if (id) {
          toggleChecklistItem(id);
          render();
        }
      });
    });

    main.querySelectorAll<HTMLButtonElement>("[data-cp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePillar = (btn.dataset.cp as PillarId | "all") || "all";
        render();
      });
    });

    main.querySelector<HTMLButtonElement>("#toggle-unchecked-btn")?.addEventListener("click", () => {
      onlyUnchecked = !onlyUnchecked;
      render();
    });

    main.querySelector<HTMLButtonElement>("#export-md-btn")?.addEventListener("click", (e) => {
      void copyText(buildMarkdownExport(), e.currentTarget as HTMLElement);
    });

    main.querySelector<HTMLButtonElement>("#ask-reset-btn")?.addEventListener("click", () => {
      confirmReset = true;
      render();
    });

    main.querySelector<HTMLButtonElement>("#cancel-reset-btn")?.addEventListener("click", () => {
      confirmReset = false;
      render();
    });

    main.querySelector<HTMLButtonElement>("#confirm-reset-btn")?.addEventListener("click", () => {
      resetChecklists();
      confirmReset = false;
      render();
    });
  }

  render();
}
