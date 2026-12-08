import { PHASES, PILLARS } from "../data/coreData";
import type { PillarId } from "../data/types";
import { renderDiagramSvg } from "../graphics";
import { esc, getPillar, state, toggleBookmark } from "../state";

export function renderRoadmapView(main: HTMLElement, query: URLSearchParams): void {
  let activePhaseId = query.get("phase") || PHASES[0].id;
  if (!PHASES.some((p) => p.id === activePhaseId)) activePhaseId = PHASES[0].id;
  let activePillar: PillarId | "all" = "all";
  let onlyBookmarked = false;

  function render(): void {
    const phase = PHASES.find((p) => p.id === activePhaseId) || PHASES[0];
    const filteredSteps = phase.steps.filter((st) => {
      if (activePillar !== "all" && st.pillar !== activePillar) return false;
      if (onlyBookmarked && !state.bookmarks.has(st.moduleId)) return false;
      return true;
    });

    main.innerHTML = `
      <section class="sec sec--tight" data-surface="sodium">
        <div class="container">
          <div class="t-micro t-mono" style="margin-bottom:8px;">LỘ TRÌNH 5 GIAI ĐOẠN · RBL-1 → RBL-5b</div>
          <h1 class="t-h1" style="margin-bottom:14px;">Quy trình Nghiên cứu Thực nghiệm</h1>
          <p class="t-lead measure">
            Chọn từng giai đoạn bên dưới để xem mục tiêu, sơ đồ vận hành, sản phẩm bàn giao, cổng kiểm soát chất lượng (Quality Gates), chính sách dùng AI và cạm bẫy cần tránh.
          </p>

          <div class="tab-strip" style="margin-top:var(--s5);" role="tablist" aria-label="Chọn giai đoạn RBL">
            ${PHASES.map(
              (ph) => `
              <button type="button"
                role="tab"
                aria-selected="${ph.id === phase.id}"
                class="tab-btn ${ph.id === phase.id ? "is-active" : ""}"
                data-phase-tab="${esc(ph.id)}">
                <span class="t-mono t-micro">${esc(ph.num)} · ${esc(ph.code)}</span>
                <span class="t-body" style="font-weight:700;">${esc(ph.shortLabel)}</span>
                <span class="t-micro" style="opacity:0.8;">${esc(ph.deliverable)}</span>
              </button>
            `
            ).join("")}
          </div>
        </div>
      </section>

      <section class="sec" data-surface="paper">
        <div class="container">
          <div class="sec-head">
            <div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:8px;">
                <span class="tag tag--solid t-mono" style="background:#0A0A0A;color:#F3ACF0;">${esc(phase.code)}</span>
                <span class="tag t-mono">${esc(phase.deliverable)}</span>
                <span class="tag t-mono">Nỗ lực ước tính: ${esc(phase.effort)}</span>
              </div>
              <h2 class="t-h1">${esc(phase.title)}</h2>
              <p class="t-small t-muted" style="margin-top:8px;">${esc(phase.tagline)}</p>
            </div>
          </div>

          <div class="box box--strong" style="margin-bottom:var(--s5);background:#FAFAFA;">
            <div class="t-micro t-mono" style="margin-bottom:6px;">MỤC TIÊU CỐT LÕI GIAI ĐOẠN ${esc(phase.num)}</div>
            <p class="t-lead">${esc(phase.goal)}</p>
          </div>

          <figure class="diagram-frame" style="margin-bottom:var(--s5);">
            <div class="diagram-frame__canvas">${renderDiagramSvg(phase.diagramId)}</div>
            <figcaption class="diagram-frame__caption">
              <strong>Sơ đồ trọng tâm ${esc(phase.shortLabel)}:</strong> Minh họa luồng xử lý và cổng kiểm soát chính của giai đoạn này.
            </figcaption>
          </figure>

          <!-- Filter bar for steps -->
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:var(--s4);">
            <h3 class="t-h2">Các bước thực hiện (${filteredSteps.length}/${phase.steps.length})</h3>
            <div class="filter-bar">
              <button type="button" class="filter-btn ${activePillar === "all" ? "is-active" : ""}" data-pillar-filter="all">Tất cả trụ cột</button>
              ${PILLARS.map(
                (p) => `
                <button type="button" class="filter-btn ${activePillar === p.id ? "is-active" : ""}" data-pillar-filter="${esc(p.id)}">
                  <span class="swatch" style="background:${p.chipBg};"></span>${esc(p.shortLabel)}
                </button>
              `
              ).join("")}
              <button type="button" class="filter-btn ${onlyBookmarked ? "is-active" : ""}" data-bookmark-filter>
                ★ Đã đánh dấu (${state.bookmarks.size})
              </button>
            </div>
          </div>

          ${
            filteredSteps.length === 0
              ? `<div class="box"><p class="t-body">Không có bước nào khớp bộ lọc hiện tại. Hãy chọn “Tất cả trụ cột” hoặc bỏ lọc đánh dấu.</p></div>`
              : `<div class="step-grid" style="margin-bottom:var(--s6);">
                  ${filteredSteps
                    .map((st) => {
                      const pil = getPillar(st.pillar);
                      const saved = state.bookmarks.has(st.moduleId);
                      return `
                        <article class="step-card">
                          <div>
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;flex-wrap:wrap;">
                              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                <span class="tag tag--solid t-mono" style="background:${pil.chipBg};color:${pil.chipFg};">${esc(st.code)}</span>
                                <span class="tag t-mono">Phụ trách: ${esc(st.owner)}</span>
                              </div>
                              <button type="button" class="btn btn--xs btn--ghost" data-toggle-save="${esc(st.moduleId)}" aria-pressed="${saved}">
                                ${saved ? "★ Đã lưu" : "☆ Lưu chuyên đề"}
                              </button>
                            </div>
                            <h4 class="t-h3" style="margin-bottom:8px;">${esc(st.title)}</h4>
                            <p class="t-body">${esc(st.summary)}</p>
                          </div>
                          <div style="padding-top:12px;border-top:1px solid rgba(10,10,10,0.2);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                            <span class="t-micro t-mono t-muted">Đầu ra: ${esc(st.output)}</span>
                            <a href="#/modules/${esc(st.moduleId)}" class="btn btn--sm">Đọc hướng dẫn chi tiết →</a>
                          </div>
                        </article>
                      `;
                    })
                    .join("")}
                </div>`
          }

          <!-- Deliverables & Gates 2-column grid -->
          <div class="grid" style="row-gap:var(--s4);margin-bottom:var(--s5);">
            <div class="span-full lg-span-6 box box--strong">
              <div class="t-micro t-mono" style="margin-bottom:8px;">SẢN PHẨM BÀN GIAO (DELIVERABLES)</div>
              <h3 class="t-h3" style="margin-bottom:14px;">Hồ sơ bắt buộc cuối ${esc(phase.shortLabel)}</h3>
              <ul class="bullet-list">
                ${phase.deliverables
                  .map(
                    (d, i) => `
                    <li class="t-body">
                      <span class="bullet-list__mark">${String(i + 1).padStart(2, "0")}.</span>
                      <span>${esc(d)}</span>
                    </li>
                  `
                  )
                  .join("")}
              </ul>
            </div>

            <div class="span-full lg-span-6 box box--strong">
              <div class="t-micro t-mono" style="margin-bottom:8px;">CỔNG NGHIỆM THU (QUALITY GATES)</div>
              <h3 class="t-h3" style="margin-bottom:14px;">Tiêu chí để được bước sang giai đoạn kế</h3>
              <ul class="bullet-list">
                ${phase.gates
                  .map(
                    (g) => `
                    <li class="t-body">
                      <span class="bullet-list__mark" style="color:#146C43;">✔</span>
                      <span>${esc(g)}</span>
                    </li>
                  `
                  )
                  .join("")}
              </ul>
            </div>
          </div>

          <!-- AI Policy & Pitfalls -->
          <div class="grid" style="row-gap:var(--s4);">
            <div class="span-full lg-span-6 callout-box callout-box--note">
              <div class="callout-box__head">
                <span class="tag tag--solid t-mono" style="background:#2370E8;color:#FFFFFF;">CHÍNH SÁCH AI</span>
                <h3 class="t-h3">Ranh giới sử dụng AI trong ${esc(phase.shortLabel)}</h3>
              </div>
              <p class="t-body">${esc(phase.aiPolicy)}</p>
            </div>

            <div class="span-full lg-span-6 callout-box callout-box--warn">
              <div class="callout-box__head">
                <span class="tag tag--solid t-mono" style="background:#FF5A5A;color:#0A0A0A;">CẠM BẪY</span>
                <h3 class="t-h3">Lỗi thường gặp cần tránh</h3>
              </div>
              <ul class="bullet-list">
                ${phase.pitfalls
                  .map(
                    (p) => `<li class="t-small"><span class="bullet-list__mark">✘</span><span>${esc(p)}</span></li>`
                  )
                  .join("")}
              </ul>
            </div>
          </div>
        </div>
      </section>
    `;

    // Wire events
    main.querySelectorAll<HTMLButtonElement>("[data-phase-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePhaseId = btn.dataset.phaseTab || PHASES[0].id;
        render();
      });
    });

    main.querySelectorAll<HTMLButtonElement>("[data-pillar-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePillar = (btn.dataset.pillarFilter as PillarId | "all") || "all";
        render();
      });
    });

    main.querySelector<HTMLButtonElement>("[data-bookmark-filter]")?.addEventListener("click", () => {
      onlyBookmarked = !onlyBookmarked;
      render();
    });

    main.querySelectorAll<HTMLButtonElement>("[data-toggle-save]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mid = btn.dataset.toggleSave;
        if (mid) {
          toggleBookmark(mid);
          render();
        }
      });
    });
  }

  render();
}
