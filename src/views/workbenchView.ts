import { PILLARS, TOKENS } from "../data/coreData";
import type { PillarId } from "../data/types";
import {
  clearPicoSprite,
  copyText,
  esc,
  getPillar,
  registerCleanup,
  resetPicoSprite,
  savePico,
  state
} from "../state";

const PALETTE = [
  TOKENS.ink,
  TOKENS.blue,
  TOKENS.pink,
  TOKENS.green,
  TOKENS.lavender,
  TOKENS.coral,
  TOKENS.mint,
  TOKENS.sodium
];

function wrapSvgLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return ["—"];
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length <= maxChars) {
      cur = (cur + " " + w).trim();
    } else {
      if (cur) lines.push(cur);
      cur = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  return lines;
}

export function renderWorkbenchView(main: HTMLElement): void {
  let activeColor: string = TOKENS.blue;
  let eraseMode = false;
  let mirrorX = true;
  let isPointerDown = false;

  function buildSearchString(): string {
    const p = state.pico.p.trim() || "population";
    const i = state.pico.i.trim() || "intervention";
    const o = state.pico.o.trim() || "outcome";
    return `(${p}) AND (${i}) AND (${o})`;
  }

  function buildRqScaffold(): { rq: string; h0: string; h1: string } {
    const p = state.pico.p.split(" OR ")[0]?.trim() || "[Population]";
    const i = state.pico.i.split(" OR ")[0]?.trim() || "[Intervention]";
    const c = state.pico.c.split(" OR ")[0]?.trim() || "[Baseline]";
    const o = state.pico.o.split(" OR ")[0]?.trim() || "[Metric]";
    return {
      rq: `Trên tập tác vụ ${p}, mức độ ${o} của ${i} có khác biệt có ý nghĩa thống kê so với đối chứng ${c} không?`,
      h0: `Không có sự khác biệt có ý nghĩa thống kê về ${o} giữa ${i} và ${c} trên cùng tập ${p}.`,
      h1: `${o} của ${i} khác biệt có ý nghĩa thống kê so với ${c} trên cùng tập ${p} (kèm Effect Size và 95% CI).`
    };
  }

  function buildCardSvg(): string {
    const pil = getPillar(state.pico.theme);
    const titleLines = wrapSvgLines(state.pico.title || "Đề tài Nghiên cứu Thực nghiệm", 26, 2);
    const pLine = wrapSvgLines(state.pico.p || "—", 36, 1)[0];
    const iLine = wrapSvgLines(state.pico.i || "—", 36, 1)[0];
    const cLine = wrapSvgLines(state.pico.c || "—", 36, 1)[0];
    const oLine = wrapSvgLines(state.pico.o || "—", 36, 1)[0];

    const spriteRects: string[] = [];
    for (let r = 0; r < 16; r++) {
      for (let c = 0; c < 16; c++) {
        const col = state.pico.pixels[r * 16 + c];
        if (col) {
          spriteRects.push(
            `<rect x="${120 + c * 10}" y="${92 + r * 10}" width="10" height="10" fill="${col}"/>`
          );
        }
      }
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600">
      <rect width="400" height="600" fill="${TOKENS.paper}"/>
      <rect x="0" y="0" width="400" height="64" fill="${TOKENS.ink}"/>
      <text x="20" y="38" font-family="IBM Plex Mono, monospace" font-size="16" font-weight="700" fill="${TOKENS.sodium}">RBL/05 · PICO CARD</text>
      <rect x="278" y="18" width="102" height="28" fill="${pil.chipBg}"/>
      <text x="288" y="37" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="${pil.chipFg}">${esc(pil.shortLabel.toUpperCase())}</text>

      <!-- Emblem box -->
      <rect x="20" y="80" width="360" height="184" fill="${TOKENS.sodium}" stroke="${TOKENS.ink}" stroke-width="2"/>
      <rect x="116" y="88" width="168" height="168" fill="${TOKENS.paper}" stroke="${TOKENS.ink}" stroke-width="2"/>
      ${spriteRects.join("")}

      <!-- Title -->
      <text x="20" y="298" font-family="Inter Tight, Helvetica, sans-serif" font-size="22" font-weight="700" fill="${TOKENS.ink}">${esc(titleLines[0] || "")}</text>
      ${titleLines[1] ? `<text x="20" y="324" font-family="Inter Tight, Helvetica, sans-serif" font-size="22" font-weight="700" fill="${TOKENS.ink}">${esc(titleLines[1])}</text>` : ""}
      <line x1="20" y1="340" x2="380" y2="340" stroke="${TOKENS.ink}" stroke-width="2"/>

      <!-- PICO rows -->
      ${[
        { k: "P · POPULATION", v: pLine, y: 368 },
        { k: "I · INTERVENTION", v: iLine, y: 416 },
        { k: "C · COMPARISON", v: cLine, y: 464 },
        { k: "O · OUTCOME", v: oLine, y: 512 }
      ]
        .map(
          (row) => `
          <text x="20" y="${row.y}" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="${TOKENS.blue}">${row.k}</text>
          <text x="20" y="${row.y + 18}" font-family="Inter Tight, Helvetica, sans-serif" font-size="13.5" font-weight="600" fill="${TOKENS.ink}">${esc(row.v)}</text>
        `
        )
        .join("")}

      <!-- Footer strip -->
      <rect x="0" y="556" width="400" height="44" fill="${TOKENS.ink}"/>
      <text x="20" y="583" font-family="IBM Plex Mono, monospace" font-size="11" fill="${TOKENS.sodium}">EVIDENCE-BASED · NO HARKING · EMPTY = INVALID</text>
    </svg>`;
  }

  function downloadCardPng(): void {
    const svgStr = buildCardSvg();
    const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas");
      cv.width = 800;
      cv.height = 1200;
      const ctx = cv.getContext("2d");
      if (ctx) {
        ctx.fillStyle = TOKENS.paper;
        ctx.fillRect(0, 0, 800, 1200);
        ctx.drawImage(img, 0, 0, 800, 1200);
        const a = document.createElement("a");
        a.href = cv.toDataURL("image/png");
        a.download = "rbl05-pico-card.png";
        a.click();
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  function updateDynamicOutputs(): void {
    const ssEl = main.querySelector<HTMLElement>("#wb-search-string");
    const rqEl = main.querySelector<HTMLElement>("#wb-rq");
    const h0El = main.querySelector<HTMLElement>("#wb-h0");
    const h1El = main.querySelector<HTMLElement>("#wb-h1");
    const cardHost = main.querySelector<HTMLElement>("#wb-card-svg");

    const sc = buildRqScaffold();
    if (ssEl) ssEl.textContent = buildSearchString();
    if (rqEl) rqEl.textContent = sc.rq;
    if (h0El) h0El.textContent = sc.h0;
    if (h1El) h1El.textContent = sc.h1;
    if (cardHost) cardHost.innerHTML = buildCardSvg();
  }

  function paintCell(index: number): void {
    const r = Math.floor(index / 16);
    const c = index % 16;
    const next = [...state.pico.pixels];
    const val = eraseMode ? "" : activeColor;
    next[r * 16 + c] = val;
    if (mirrorX) {
      next[r * 16 + (15 - c)] = val;
    }
    savePico({ pixels: next });
    refreshSpriteGrid();
    updateDynamicOutputs();
  }

  function refreshSpriteGrid(): void {
    main.querySelectorAll<HTMLElement>("[data-px]").forEach((cell) => {
      const idx = Number(cell.dataset.px);
      cell.style.backgroundColor = state.pico.pixels[idx] || "#FFFFFF";
    });
  }

  function render(): void {
    const sc = buildRqScaffold();

    main.innerHTML = `
      <section class="sec sec--tight" data-surface="sodium">
        <div class="container">
          <div class="t-micro t-mono" style="margin-bottom:8px;">XƯỞNG THIẾT KẾ PICO &amp; THẺ NGHIÊN CỨU</div>
          <h1 class="t-h1" style="margin-bottom:14px;">Khởi tạo Search String, Giả thuyết H0/H1 &amp; Thẻ PICO</h1>
          <p class="t-lead measure">
            Nhập 4 mảnh P/I/C/O của đề tài để tự động sinh chuỗi tìm kiếm 3 khối <code class="t-mono">(P) AND (I) AND (O)</code>, khung giả thuyết H0/H1 và xuất thẻ nghiên cứu PNG kèm biểu tượng pixel 16×16 riêng cho kho GitHub.
          </p>
        </div>
      </section>

      <section class="sec" data-surface="paper">
        <div class="container">
          <div class="workbench-layout">
            <!-- Left: Form + Outputs + Pixel Editor -->
            <div style="display:flex;flex-direction:column;gap:var(--s5);">
              <div class="box box--strong" style="display:flex;flex-direction:column;gap:14px;">
                <h2 class="t-h3">1. Khai báo 4 mảnh PICO của Đề tài</h2>
                <div>
                  <label class="field-label" for="wb-title">Tên đề tài ngắn gọn</label>
                  <input id="wb-title" type="text" class="field-input" value="${esc(state.pico.title)}" />
                </div>
                <div>
                  <label class="field-label" for="wb-p">P — Population (Dữ liệu / Task — cách nhau bằng OR)</label>
                  <input id="wb-p" type="text" class="field-input t-mono" value="${esc(state.pico.p)}" />
                </div>
                <div>
                  <label class="field-label" for="wb-i">I — Intervention (Công cụ / LLM / Kỹ thuật — cách nhau bằng OR)</label>
                  <input id="wb-i" type="text" class="field-input t-mono" value="${esc(state.pico.i)}" />
                </div>
                <div>
                  <label class="field-label" for="wb-c">C — Comparison (Đối chứng Baseline — không đưa vào search string mặc định)</label>
                  <input id="wb-c" type="text" class="field-input t-mono" value="${esc(state.pico.c)}" />
                </div>
                <div>
                  <label class="field-label" for="wb-o">O — Outcome (Thước đo Metric — cách nhau bằng OR)</label>
                  <input id="wb-o" type="text" class="field-input t-mono" value="${esc(state.pico.o)}" />
                </div>

                <div>
                  <span class="field-label">Nhãn Trụ cột trên Thẻ Nghiên cứu</span>
                  <div class="filter-bar">
                    ${PILLARS.map(
                      (p) => `
                      <button type="button" class="filter-btn ${state.pico.theme === p.id ? "is-active" : ""}" data-wb-theme="${esc(p.id)}">
                        <span class="swatch" style="background:${p.chipBg};"></span>${esc(p.label)}
                      </button>
                    `
                    ).join("")}
                  </div>
                </div>
              </div>

              <!-- Generated Search String & H0/H1 -->
              <div class="code-block">
                <div class="code-block__head">
                  <span class="t-micro t-mono">SEARCH STRING 3 KHỐI CHUẨN SLR (P AND I AND O)</span>
                  <button type="button" class="code-copy-btn" id="copy-ss-btn">Sao chép chuỗi</button>
                </div>
                <pre><code id="wb-search-string">${esc(buildSearchString())}</code></pre>
              </div>

              <div class="box box--strong" style="display:flex;flex-direction:column;gap:12px;background:#FAFAFA;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                  <h3 class="t-h3">2. Khung RQ &amp; Giả thuyết H0/H1 gợi ý</h3>
                  <button type="button" class="btn btn--xs btn--ghost" id="copy-md-pico-btn">Sao chép tóm tắt Markdown</button>
                </div>
                <div>
                  <div class="t-micro t-mono t-muted">RQ ĐỀ XUẤT</div>
                  <p class="t-body" style="font-weight:600;" id="wb-rq">${esc(sc.rq)}</p>
                </div>
                <div>
                  <div class="t-micro t-mono" style="color:#B42318;">H0 (GIẢ THUYẾT KHÔNG)</div>
                  <p class="t-small" id="wb-h0">${esc(sc.h0)}</p>
                </div>
                <div>
                  <div class="t-micro t-mono" style="color:#146C43;">H1 (GIẢ THUYẾT ĐỐI)</div>
                  <p class="t-small" id="wb-h1">${esc(sc.h1)}</p>
                </div>
              </div>

              <!-- 16x16 Pixel Emblem Editor -->
              <div class="box box--strong" style="display:flex;flex-direction:column;gap:14px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                  <h3 class="t-h3">3. Biểu tượng Pixel 16×16 cho Thẻ Nghiên cứu</h3>
                  <div class="filter-bar">
                    <button type="button" class="filter-btn ${!eraseMode ? "is-active" : ""}" id="tool-draw">Bút vẽ</button>
                    <button type="button" class="filter-btn ${eraseMode ? "is-active" : ""}" id="tool-erase">Tẩy</button>
                    <button type="button" class="filter-btn ${mirrorX ? "is-active" : ""}" id="tool-mirror">Đối xứng ngang</button>
                    <button type="button" class="filter-btn" id="tool-reset">Mẫu mặc định</button>
                    <button type="button" class="filter-btn" id="tool-clear">Xóa trống</button>
                  </div>
                </div>

                <div style="display:flex;flex-wrap:wrap;gap:20px;align-items:flex-start;">
                  <div class="sprite-grid" id="sprite-grid" role="application" aria-label="Bảng vẽ pixel 16x16">
                    ${state.pico.pixels
                      .map(
                        (col, idx) =>
                          `<div class="sprite-cell" data-px="${idx}" style="background:${col || "#FFFFFF"};"></div>`
                      )
                      .join("")}
                  </div>
                  <div style="display:flex;flex-direction:column;gap:12px;">
                    <div class="t-micro t-mono">BẢNG MÀU RASTER</div>
                    <div class="palette-row">
                      ${PALETTE.map(
                        (hex) => `
                        <button type="button"
                          class="palette-swatch ${activeColor === hex && !eraseMode ? "is-active" : ""}"
                          style="background:${hex};"
                          data-pal="${hex}"
                          aria-label="Chọn màu ${hex}"></button>
                      `
                      ).join("")}
                    </div>
                    <p class="t-micro t-muted" style="max-width:24ch;">
                      Nhấn hoặc kéo chuột trên lưới 16×16 để vẽ biểu tượng riêng cho nhóm nghiên cứu. Biểu tượng tự động cập nhật sang thẻ bên phải.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Live 2:3 Swiss Card Preview -->
            <div style="position:sticky;top:84px;display:flex;flex-direction:column;gap:14px;">
              <div class="card-preview-frame">
                <div id="wb-card-svg">${buildCardSvg()}</div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:10px;">
                <button type="button" class="btn" style="flex:1;" id="download-png-btn">Tải Thẻ Nghiên cứu (PNG)</button>
                <a href="#/tools" class="btn btn--ghost">Chọn Kiểm định →</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    const bindInput = (id: string, key: "title" | "p" | "i" | "c" | "o") => {
      const el = main.querySelector<HTMLInputElement>(`#${id}`);
      el?.addEventListener("input", () => {
        savePico({ [key]: el.value });
        updateDynamicOutputs();
      });
    };
    bindInput("wb-title", "title");
    bindInput("wb-p", "p");
    bindInput("wb-i", "i");
    bindInput("wb-c", "c");
    bindInput("wb-o", "o");

    main.querySelectorAll<HTMLButtonElement>("[data-wb-theme]").forEach((btn) => {
      btn.addEventListener("click", () => {
        savePico({ theme: (btn.dataset.wbTheme as PillarId) || "design" });
        render();
      });
    });

    main.querySelector<HTMLButtonElement>("#copy-ss-btn")?.addEventListener("click", (e) => {
      void copyText(buildSearchString(), e.currentTarget as HTMLElement);
    });

    main.querySelector<HTMLButtonElement>("#copy-md-pico-btn")?.addEventListener("click", (e) => {
      const cur = buildRqScaffold();
      const md = [
        `# ${state.pico.title}`,
        `- **P (Population):** ${state.pico.p}`,
        `- **I (Intervention):** ${state.pico.i}`,
        `- **C (Comparison):** ${state.pico.c}`,
        `- **O (Outcome):** ${state.pico.o}`,
        `- **Search String (3 khối):** \`${buildSearchString()}\``,
        `- **RQ:** ${cur.rq}`,
        `- **H0:** ${cur.h0}`,
        `- **H1:** ${cur.h1}`
      ].join("\n");
      void copyText(md, e.currentTarget as HTMLElement);
    });

    main.querySelector<HTMLButtonElement>("#download-png-btn")?.addEventListener("click", downloadCardPng);

    // Pixel editor handlers
    const grid = main.querySelector<HTMLElement>("#sprite-grid");
    if (grid) {
      grid.addEventListener("pointerdown", (e) => {
        const target = (e.target as HTMLElement).closest<HTMLElement>("[data-px]");
        if (!target) return;
        isPointerDown = true;
        paintCell(Number(target.dataset.px));
      });
      grid.addEventListener("pointermove", (e) => {
        if (!isPointerDown) return;
        const target = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-px]");
        if (target) paintCell(Number(target.dataset.px));
      });
    }

    main.querySelectorAll<HTMLButtonElement>("[data-pal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeColor = btn.dataset.pal || TOKENS.blue;
        eraseMode = false;
        render();
      });
    });

    main.querySelector<HTMLButtonElement>("#tool-draw")?.addEventListener("click", () => {
      eraseMode = false;
      render();
    });
    main.querySelector<HTMLButtonElement>("#tool-erase")?.addEventListener("click", () => {
      eraseMode = true;
      render();
    });
    main.querySelector<HTMLButtonElement>("#tool-mirror")?.addEventListener("click", () => {
      mirrorX = !mirrorX;
      render();
    });
    main.querySelector<HTMLButtonElement>("#tool-reset")?.addEventListener("click", () => {
      resetPicoSprite();
      render();
    });
    main.querySelector<HTMLButtonElement>("#tool-clear")?.addEventListener("click", () => {
      clearPicoSprite();
      render();
    });
  }

  const onPointerUp = () => {
    isPointerDown = false;
  };
  window.addEventListener("pointerup", onPointerUp);
  registerCleanup(() => window.removeEventListener("pointerup", onPointerUp));

  render();
}
