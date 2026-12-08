import { PILLARS } from "../data/coreData";
import type { KnowledgeModule, ModuleCategory, PillarId } from "../data/types";
import { renderContentBlocks, wireCopyButtons } from "../renderBlocks";
import { ALL_MODULES, esc, getModule, getPillar, getRole, highlightText, state, toggleBookmark } from "../state";

const CATEGORIES: ModuleCategory[] = [
  "Quy trình SLR",
  "Thiết kế & Proposal",
  "Thực nghiệm & Dữ liệu",
  "Viết bài báo §1–§7",
  "Văn phong AI & Đạo văn",
  "Hạ tầng & Đọc thêm"
];

function moduleMatchesSearch(m: KnowledgeModule, q: string): boolean {
  if (!q) return true;
  const hay = [
    m.code,
    m.phase,
    m.category,
    m.title,
    m.subtitle,
    m.summary,
    ...m.blocks.map((b) => {
      if (b.type === "prose") return `${b.heading || ""} ${b.paragraphs.join(" ")}`;
      if (b.type === "list") return `${b.heading || ""} ${b.items.join(" ")}`;
      if (b.type === "table") return `${b.heading || ""} ${b.headers.join(" ")} ${b.rows.flat().join(" ")}`;
      if (b.type === "compare") return `${b.heading || ""} ${b.bad} ${b.good} ${b.note || ""}`;
      if (b.type === "callout") return `${b.title} ${b.body} ${(b.items || []).join(" ")}`;
      if (b.type === "quote") return `${b.heading} ${b.items.map((i) => `${i.role} ${i.text} ${i.source}`).join(" ")}`;
      if (b.type === "code") return `${b.heading || ""} ${b.caption || ""}`;
      return b.caption;
    })
  ]
    .join(" ")
    .toLowerCase();
  return hay.includes(q.toLowerCase());
}

export function renderModulesView(main: HTMLElement, query: URLSearchParams, moduleId?: string): void {
  if (moduleId) {
    renderModuleDetail(main, moduleId);
    return;
  }

  let searchTerm = query.get("q") || "";
  let activePillar: PillarId | "all" = (query.get("pillar") as PillarId) || "all";
  if (activePillar !== "all" && !PILLARS.some((p) => p.id === activePillar)) activePillar = "all";
  let activeCategory: ModuleCategory | "all" = "all";
  let onlyReviewer = false;
  let onlySaved = false;
  const expanded = new Set<string>();

  function render(): void {
    const filtered = ALL_MODULES.filter((m) => {
      if (activePillar !== "all" && m.pillar !== activePillar) return false;
      if (activeCategory !== "all" && m.category !== activeCategory) return false;
      if (onlyReviewer && !m.hasReviewerUpdate) return false;
      if (onlySaved && !state.bookmarks.has(m.id)) return false;
      return moduleMatchesSearch(m, searchTerm.trim());
    });

    main.innerHTML = `
      <section class="sec sec--tight" data-surface="sodium">
        <div class="container">
          <div class="t-micro t-mono" style="margin-bottom:8px;">THƯ VIỆN CHUYÊN ĐỀ · ${ALL_MODULES.length} BÀI HỌC CHUYÊN SÂU</div>
          <h1 class="t-h1" style="margin-bottom:14px;">Kiến thức Cốt lõi Nghiên cứu Thực nghiệm</h1>
          <p class="t-lead measure">
            Tra cứu toàn văn các phương pháp từ SLR, PRISMA, phản chứng RQ, Proposal 8 mục, Pilot/Full Experiment đến viết bài báo §1–§7, trích dẫn paper thật, lỗi Reviewer thực tế và kiểm tra văn phong AI.
          </p>

          <div style="margin-top:var(--s5);display:grid;grid-template-columns:1fr;gap:14px;">
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
              <div style="flex:1;min-width:260px;">
                <label for="mod-search" class="field-label t-mono">TÌM KIẾM TOÀN VĂN (TỪ KHÓA, MÃ CỔNG, CÔNG CỤ, KIỂM ĐỊNH...)</label>
                <input id="mod-search" type="search" class="field-input" value="${esc(searchTerm)}" placeholder="Ví dụ: PRISMA, TOST, Wilcoxon, Snowballing, Failure Taxonomy, 2A–2E, ScientistTwo..." />
              </div>
            </div>

            <div class="filter-bar">
              <button type="button" class="filter-btn ${activePillar === "all" ? "is-active" : ""}" data-p="all">Tất cả trụ cột</button>
              ${PILLARS.map(
                (p) => `
                <button type="button" class="filter-btn ${activePillar === p.id ? "is-active" : ""}" data-p="${esc(p.id)}">
                  <span class="swatch" style="background:${p.chipBg};"></span>${esc(p.label)}
                </button>
              `
              ).join("")}
              <button type="button" class="filter-btn ${onlyReviewer ? "is-active" : ""}" data-rev>
                Có cảnh báo Reviewer thực tế
              </button>
              <button type="button" class="filter-btn ${onlySaved ? "is-active" : ""}" data-saved>
                ★ Đã lưu (${state.bookmarks.size})
              </button>
            </div>

            <div class="filter-bar">
              <button type="button" class="filter-btn ${activeCategory === "all" ? "is-active" : ""}" data-cat="all">Mọi chuyên mục</button>
              ${CATEGORIES.map(
                (cat) => `
                <button type="button" class="filter-btn ${activeCategory === cat ? "is-active" : ""}" data-cat="${esc(cat)}">${esc(cat)}</button>
              `
              ).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="sec" data-surface="paper">
        <div class="container">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-bottom:14px;border-bottom:var(--rule-strong);">
            <span class="t-mono t-small" style="font-weight:700;">HIỂN THỊ ${filtered.length} / ${ALL_MODULES.length} CHUYÊN ĐỀ</span>
            ${
              searchTerm || activePillar !== "all" || activeCategory !== "all" || onlyReviewer || onlySaved
                ? `<button type="button" class="btn btn--xs btn--ghost" id="reset-mod-filters">Xóa tất cả bộ lọc</button>`
                : ""
            }
          </div>

          ${
            filtered.length === 0
              ? `<div class="box" style="margin-top:var(--s4);"><p class="t-body">Không tìm thấy chuyên đề nào khớp điều kiện lọc. Hãy thử từ khóa ngắn hơn hoặc đặt lại bộ lọc.</p></div>`
              : `<div style="border-left:var(--rule);border-right:var(--rule);">
                  ${filtered
                    .map((m) => {
                      const pil = getPillar(m.pillar);
                      const isOpen = expanded.has(m.id);
                      const isSaved = state.bookmarks.has(m.id);
                      return `
                        <article class="module-row ${isOpen ? "is-open" : ""}">
                          <div class="module-row__head">
                            <div>
                              <span class="tag tag--solid t-mono" style="background:${pil.chipBg};color:${pil.chipFg};">${esc(m.code)}</span>
                            </div>
                            <div class="t-micro t-mono t-muted">${esc(m.category)}</div>
                            <div>
                              <a href="#/modules/${esc(m.id)}" class="t-h3" style="display:inline-block;">
                                ${highlightText(m.title, searchTerm)}
                              </a>
                              <div class="t-small t-muted" style="margin-top:4px;">${highlightText(m.subtitle, searchTerm)}</div>
                              ${
                                m.hasReviewerUpdate
                                  ? `<div style="margin-top:6px;"><span class="tag t-mono" style="background:#F3F0FF;">Gồm bài học Reviewer thực tế</span></div>`
                                  : ""
                              }
                            </div>
                            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                              <button type="button" class="btn btn--xs btn--ghost" data-preview="${esc(m.id)}" aria-expanded="${isOpen}">
                                ${isOpen ? "Thu gọn" : "Xem nhanh"}
                              </button>
                              <button type="button" class="btn btn--xs btn--ghost" data-save="${esc(m.id)}" aria-pressed="${isSaved}" aria-label="Lưu chuyên đề">
                                ${isSaved ? "★" : "☆"}
                              </button>
                              <a href="#/modules/${esc(m.id)}" class="btn btn--xs">Đọc toàn văn →</a>
                            </div>
                          </div>
                          <div class="module-row__preview">
                            <p class="t-body" style="margin-bottom:12px;">${highlightText(m.summary, searchTerm)}</p>
                            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;">
                              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                                <span class="t-micro t-mono t-muted">Vai trò liên quan:</span>
                                ${m.roles
                                  .map((rid) => `<a href="#/roles/${esc(rid)}" class="tag t-mono">${esc(rid.toUpperCase())}</a>`)
                                  .join("")}
                              </div>
                              <a href="#/modules/${esc(m.id)}" class="btn btn--sm">Mở toàn bộ ${m.blocks.length} mục nội dung →</a>
                            </div>
                          </div>
                        </article>
                      `;
                    })
                    .join("")}
                </div>`
          }
        </div>
      </section>
    `;

    const input = main.querySelector<HTMLInputElement>("#mod-search");
    if (input) {
      input.addEventListener("input", () => {
        const pos = input.selectionStart || input.value.length;
        searchTerm = input.value;
        render();
        const nextInput = main.querySelector<HTMLInputElement>("#mod-search");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    main.querySelectorAll<HTMLButtonElement>("[data-p]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePillar = (btn.dataset.p as PillarId | "all") || "all";
        render();
      });
    });

    main.querySelectorAll<HTMLButtonElement>("[data-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = (btn.dataset.cat as ModuleCategory | "all") || "all";
        render();
      });
    });

    main.querySelector<HTMLButtonElement>("[data-rev]")?.addEventListener("click", () => {
      onlyReviewer = !onlyReviewer;
      render();
    });

    main.querySelector<HTMLButtonElement>("[data-saved]")?.addEventListener("click", () => {
      onlySaved = !onlySaved;
      render();
    });

    main.querySelector<HTMLButtonElement>("#reset-mod-filters")?.addEventListener("click", () => {
      searchTerm = "";
      activePillar = "all";
      activeCategory = "all";
      onlyReviewer = false;
      onlySaved = false;
      render();
    });

    main.querySelectorAll<HTMLButtonElement>("[data-preview]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.preview;
        if (!id) return;
        if (expanded.has(id)) expanded.delete(id);
        else expanded.add(id);
        render();
      });
    });

    main.querySelectorAll<HTMLButtonElement>("[data-save]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.save;
        if (!id) return;
        toggleBookmark(id);
        render();
      });
    });
  }

  render();
}

function renderModuleDetail(main: HTMLElement, moduleId: string): void {
  const mod = getModule(moduleId);
  if (!mod) {
    main.innerHTML = `
      <section class="sec" data-surface="paper">
        <div class="container">
          <h1 class="t-h1" style="margin-bottom:12px;">Không tìm thấy chuyên đề</h1>
          <a href="#/modules" class="btn">← Quay lại Thư viện 18 Chuyên đề</a>
        </div>
      </section>
    `;
    return;
  }

  const idx = ALL_MODULES.findIndex((m) => m.id === mod.id);
  const prev = idx > 0 ? ALL_MODULES[idx - 1] : null;
  const next = idx < ALL_MODULES.length - 1 ? ALL_MODULES[idx + 1] : null;
  const pil = getPillar(mod.pillar);

  function render(): void {
    const saved = state.bookmarks.has(mod!.id);
    main.innerHTML = `
      <section class="sec sec--tight" data-surface="sodium">
        <div class="container">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px;">
            <a href="#/modules" class="btn btn--xs btn--ghost">← Thư viện 18 Chuyên đề</a>
            <button type="button" class="btn btn--sm ${saved ? "" : "btn--ghost"}" id="detail-save-btn">
              ${saved ? "★ Đã lưu vào mục đánh dấu" : "☆ Đánh dấu chuyên đề này"}
            </button>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
            <span class="tag tag--solid t-mono" style="background:${pil.chipBg};color:${pil.chipFg};">${esc(mod!.code)}</span>
            <span class="tag t-mono">${esc(mod!.phase)}</span>
            <span class="tag t-mono">${esc(mod!.category)}</span>
            ${
              mod!.hasReviewerUpdate
                ? `<span class="tag tag--solid t-mono" style="background:#0A0A0A;color:#F3ACF0;">CÓ CẢNH BÁO REVIEWER</span>`
                : ""
            }
          </div>

          <h1 class="t-h1" style="margin-bottom:10px;">${esc(mod!.title)}</h1>
          <p class="t-lead measure" style="margin-bottom:18px;">${esc(mod!.subtitle)}</p>

          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <span class="t-micro t-mono">Vai trò chính:</span>
            ${mod!.roles
              .map((rid) => {
                const r = getRole(rid);
                return `<a href="#/roles/${esc(rid)}" class="tag" style="background:#FFFFFF;">${esc(rid.toUpperCase())}${r ? ` · ${esc(r.viName)}` : ""}</a>`;
              })
              .join("")}
          </div>
        </div>
      </section>

      <section class="sec" data-surface="paper">
        <div class="container">
          <div class="box box--strong" style="margin-bottom:var(--s6);background:#FAFAFA;">
            <div class="t-micro t-mono" style="margin-bottom:6px;">TÓM TẮT NHANH</div>
            <p class="t-body" style="font-weight:500;">${esc(mod!.summary)}</p>
          </div>

          ${renderContentBlocks(mod!.blocks)}

          <nav aria-label="Điều hướng chuyên đề" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:var(--s7);padding-top:var(--s4);border-top:var(--rule-strong);">
            ${
              prev
                ? `<a href="#/modules/${esc(prev.id)}" class="btn btn--ghost">← ${esc(prev.code)}: ${esc(prev.title.slice(0, 36))}…</a>`
                : `<span></span>`
            }
            ${
              next
                ? `<a href="#/modules/${esc(next.id)}" class="btn">${esc(next.code)}: ${esc(next.title.slice(0, 36))}… →</a>`
                : `<a href="#/checklists" class="btn">Chuyển sang Checklist Nghiệm thu →</a>`
            }
          </nav>
        </div>
      </section>
    `;

    wireCopyButtons(main);

    main.querySelector<HTMLButtonElement>("#detail-save-btn")?.addEventListener("click", () => {
      toggleBookmark(mod!.id);
      render();
    });
  }

  render();
}
