import { GLYPHS, GLYPHS_BOLD, HERO_CYCLE, POSTER_CHIPS, TOKENS, TRACK_COLORS } from "./data/coreData";
import { CHECKLIST_GROUPS } from "./data/toolsData";
import type { DiagramId, Pillar, Role } from "./data/types";
import { esc, getPillar, hideTip, registerCleanup, showTip, state, toggleChecklistItem } from "./state";

export function renderBitmapSvg(text: string, bold = true, fill = "currentColor"): string {
  const map = bold ? GLYPHS_BOLD : GLYPHS;
  const chars = text.toUpperCase().split("");
  const gap = 1;
  let totalW = 0;
  const glyphs = chars.map((ch) => {
    const g = map[ch] || map[" "];
    const w = g[0].length;
    const startX = totalW;
    totalW += w + gap;
    return { g, startX };
  });
  totalW = Math.max(1, totalW - gap);
  const rects: string[] = [];
  for (const item of glyphs) {
    item.g.forEach((row, r) => {
      for (let c = 0; c < row.length; c++) {
        if (row[c] === "#") {
          rects.push(`<rect x="${item.startX + c}" y="${r}" width="1" height="1" fill="${fill}"/>`);
        }
      }
    });
  }
  return `<svg viewBox="0 0 ${totalW} 9" shape-rendering="crispEdges" aria-hidden="true">${rects.join("")}</svg>`;
}

export function renderLogoSvg(): string {
  return renderBitmapSvg("RBL/05", true, "currentColor");
}

export function renderPillarPatternSvg(pillar: Pillar): string {
  const rows = pillar.bitmap;
  const h = rows.length;
  const w = rows[0].length;
  const rects: string[] = [];
  for (let r = 0; r < h; r++) {
    for (let c = 0; c < w; c++) {
      const ch = rows[r][c];
      if (ch === "1") {
        rects.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="${pillar.fg}"/>`);
      } else if (ch === "2") {
        rects.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="${TOKENS.ink}"/>`);
      }
    }
  }
  return `<svg viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${rects.join("")}</svg>`;
}

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
}

export function initHeroCanvas(canvas: HTMLCanvasElement, captionEl: HTMLElement | null): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let cycleIdx = 0;
  let rafId = 0;
  let timerId = 0;
  let particles: Particle[] = [];
  let cellSize = 10;
  const pointer = { x: -9999, y: -9999, active: false };

  function buildTargets(wordIdx: number): { x: number; y: number }[] {
    const entry = HERO_CYCLE[wordIdx];
    const isMobile = canvas.clientWidth < 640;
    const lines = isMobile ? entry.mobile : [entry.desktop];
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const gap = 1;
    const lineWidths = lines.map((line) =>
      line
        .toUpperCase()
        .split("")
        .reduce((acc, ch) => acc + (GLYPHS_BOLD[ch] || GLYPHS_BOLD[" "])[0].length + gap, -gap)
    );
    const maxCols = Math.max(...lineWidths);
    const totalRows = lines.length * 9 + (lines.length - 1) * 2;
    const padX = Math.max(16, w * 0.05);
    const padY = Math.max(16, h * 0.12);
    cellSize = Math.max(4, Math.floor(Math.min((w - padX * 2) / maxCols, (h - padY * 2) / totalRows)));

    const points: { x: number; y: number }[] = [];
    const blockH = totalRows * cellSize;
    const startY = Math.floor((h - blockH) / 2);

    lines.forEach((line, li) => {
      const cols = lineWidths[li];
      let curX = Math.floor((w - cols * cellSize) / 2);
      const baseY = startY + li * 11 * cellSize;
      for (const ch of line.toUpperCase()) {
        const g = GLYPHS_BOLD[ch] || GLYPHS_BOLD[" "];
        for (let r = 0; r < g.length; r++) {
          for (let c = 0; c < g[r].length; c++) {
            if (g[r][c] === "#") {
              points.push({ x: curX + c * cellSize, y: baseY + r * cellSize });
            }
          }
        }
        curX += (g[0].length + gap) * cellSize;
      }
    });
    return points;
  }

  function applyTargets(instant: boolean): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targets = buildTargets(cycleIdx);
    if (captionEl) captionEl.textContent = HERO_CYCLE[cycleIdx].caption;

    if (instant || !state.motionOn || particles.length === 0) {
      particles = targets.map((t) => ({ x: t.x, y: t.y, tx: t.x, ty: t.y, vx: 0, vy: 0 }));
      draw();
      return;
    }

    const next: Particle[] = [];
    for (let i = 0; i < targets.length; i++) {
      const prev = particles[i % particles.length];
      next.push({
        x: prev.x,
        y: prev.y,
        tx: targets[i].x,
        ty: targets[i].y,
        vx: (Math.random() - 0.5) * 4,
        vy: (Math.random() - 0.5) * 4
      });
    }
    particles = next;
  }

  function draw(): void {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    ctx!.fillStyle = TOKENS.sodium;
    ctx!.fillRect(0, 0, w, h);

    // Subtle Swiss guide ticks along bottom edge
    ctx!.fillStyle = "rgba(10,10,10,0.12)";
    const cols = w < 640 ? 4 : w < 1024 ? 8 : 12;
    for (let i = 1; i < cols; i++) {
      const gx = Math.round((w / cols) * i);
      ctx!.fillRect(gx, 0, 1, h);
    }

    ctx!.fillStyle = TOKENS.ink;
    const s = Math.max(2, cellSize - 1);
    for (const p of particles) {
      ctx!.fillRect(Math.round(p.x), Math.round(p.y), s, s);
    }
  }

  function tick(): void {
    if (!state.motionOn) {
      rafId = 0;
      return;
    }
    const radius = 84;
    for (const p of particles) {
      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < radius && dist > 0.1) {
          const force = ((radius - dist) / radius) * 3.8;
          p.vx += (dx / dist) * force;
          p.vy += (dy / dist) * force;
        }
      }
      p.vx += (p.tx - p.x) * 0.12;
      p.vy += (p.ty - p.y) * 0.12;
      p.vx *= 0.74;
      p.vy *= 0.74;
      p.x += p.vx;
      p.y += p.vy;
    }
    draw();
    rafId = window.requestAnimationFrame(tick);
  }

  function advance(): void {
    cycleIdx = (cycleIdx + 1) % HERO_CYCLE.length;
    applyTargets(false);
  }

  const onMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  };
  const onLeave = () => {
    pointer.active = false;
  };
  const onClick = () => {
    advance();
  };
  const onResize = () => applyTargets(true);

  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("click", onClick);
  window.addEventListener("resize", onResize);

  applyTargets(true);
  if (state.motionOn) {
    rafId = window.requestAnimationFrame(tick);
    timerId = window.setInterval(advance, 4200);
  }

  registerCleanup(() => {
    if (rafId) window.cancelAnimationFrame(rafId);
    if (timerId) window.clearInterval(timerId);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerleave", onLeave);
    canvas.removeEventListener("click", onClick);
    window.removeEventListener("resize", onResize);
  });
}

export function initPortraitCanvas(
  canvas: HTMLCanvasElement,
  role: Role,
  opts: { scale?: number } = {}
): { setScale: (n: number) => void } {
  const ctx = canvas.getContext("2d");
  const size = 256;
  canvas.width = size;
  canvas.height = size;
  let pixelScale = opts.scale || 1; // 1 = 32x32, 2 = 16x16, 4 = 8x8
  let hovered = false;

  function draw(): void {
    if (!ctx) return;
    const rows = role.portrait.rows;
    const pal = hovered
      ? [role.portrait.pal[1], role.portrait.pal[0], role.portrait.pal[2], role.portrait.pal[3]]
      : role.portrait.pal;
    const step = pixelScale;
    const cellPx = size / 32;
    ctx.clearRect(0, 0, size, size);
    for (let r = 0; r < 32; r += step) {
      for (let c = 0; c < 32; c += step) {
        const ch = rows[r]?.[c] || "0";
        const idx = Number(ch);
        ctx.fillStyle = pal[idx] || pal[0];
        ctx.fillRect(c * cellPx, r * cellPx, cellPx * step, cellPx * step);
      }
    }
  }

  const onEnter = () => {
    hovered = true;
    draw();
  };
  const onLeave = () => {
    hovered = false;
    draw();
  };
  canvas.addEventListener("pointerenter", onEnter);
  canvas.addEventListener("pointerleave", onLeave);
  draw();

  registerCleanup(() => {
    canvas.removeEventListener("pointerenter", onEnter);
    canvas.removeEventListener("pointerleave", onLeave);
  });

  return {
    setScale(n: number) {
      pixelScale = n;
      draw();
    }
  };
}

export function initPosterWall(container: HTMLElement): void {
  container.innerHTML = `
    <canvas class="poster-canvas" aria-label="Bảng mẫu raster tương tác — nhấn để tạo quy tắc mới"></canvas>
    <div class="poster-overlay">
      <div class="poster-overlay__row">
        <div class="poster-chip">
          ${POSTER_CHIPS.tl.map((line) => `<div>${esc(line)}</div>`).join("")}
        </div>
        <div class="poster-chip poster-chip--dark">
          ${POSTER_CHIPS.mr.map((line) => `<div>${esc(line)}</div>`).join("")}
        </div>
      </div>
      <div class="poster-overlay__row" style="align-items:flex-end;">
        <div class="poster-chip">
          ${POSTER_CHIPS.bl.map((line) => `<div>${esc(line)}</div>`).join("")}
        </div>
        <div class="poster-chip poster-chip--dark t-mono t-micro" data-rule-readout>
          RULE #01 · NHẤN ĐỂ TÁI TẠO LƯỚI
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector("canvas") as HTMLCanvasElement;
  const readout = container.querySelector("[data-rule-readout]") as HTMLElement;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let seed = 1;
  const palette = [TOKENS.ink, TOKENS.sodium, TOKENS.blue, TOKENS.green, TOKENS.lavender, TOKENS.pink];

  function drawWall(): void {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = w;
    canvas.height = h;
    const tile = w < 640 ? 22 : 30;
    const cols = Math.ceil(w / tile);
    const rows = Math.ceil(h / tile);

    ctx!.fillStyle = TOKENS.ink;
    ctx!.fillRect(0, 0, w, h);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const v = ((c * 17 + r * 31 + seed * 13) ^ ((c + seed) * (r + 3))) & 7;
        const x = c * tile;
        const y = r * tile;
        if (v === 0 || v === 3) {
          ctx!.fillStyle = palette[(v + seed) % palette.length];
          ctx!.fillRect(x, y, tile - 1, tile - 1);
        } else if (v === 1 || v === 5) {
          ctx!.fillStyle = palette[(r + seed) % palette.length];
          ctx!.fillRect(x + 4, y + 4, tile - 9, tile - 9);
        } else if (v === 2) {
          ctx!.fillStyle = TOKENS.paper;
          ctx!.fillRect(x, y, Math.floor(tile / 2), Math.floor(tile / 2));
          ctx!.fillRect(x + Math.floor(tile / 2), y + Math.floor(tile / 2), Math.floor(tile / 2), Math.floor(tile / 2));
        }
      }
    }
    readout.textContent = `RULE #${String(seed).padStart(2, "0")} · NHẤN ĐỂ ĐỔI MẪU`;
  }

  const onClick = () => {
    seed = (seed % 12) + 1;
    drawWall();
  };
  const onResize = () => drawWall();

  canvas.addEventListener("click", onClick);
  window.addEventListener("resize", onResize);
  drawWall();

  registerCleanup(() => {
    canvas.removeEventListener("click", onClick);
    window.removeEventListener("resize", onResize);
  });
}

export function buildGateMatrixGrid(container: HTMLElement): void {
  const flatItems = CHECKLIST_GROUPS.flatMap((group) =>
    group.items.map((item, idx) => ({
      groupCode: group.code,
      groupTitle: group.title,
      pillar: group.pillar,
      indexLabel: `${group.code.split(" ")[0].slice(0, 2)}${idx + 1}`,
      id: item.id,
      text: item.text
    }))
  );

  let activeIdx = 0;

  function render(): void {
    const doneCount = flatItems.filter((it) => state.checklists.has(it.id)).length;
    const active = flatItems[activeIdx] || flatItems[0];
    const pillar = getPillar(active.pillar);

    container.innerHTML = `
      <div class="gate-matrix-wrap">
        <div>
          <div class="gate-grid" role="grid" aria-label="Ma trận 42 tiêu chí Quality Gate và Checklist">
            ${flatItems
              .map((it, idx) => {
                const checked = state.checklists.has(it.id);
                const p = getPillar(it.pillar);
                const borderStyle = checked ? "" : `border-bottom: 4px solid ${p.chipBg};`;
                return `<button type="button"
                  class="gate-cell ${checked ? "is-checked" : ""}"
                  style="${borderStyle}"
                  data-gate-idx="${idx}"
                  data-gate-id="${esc(it.id)}"
                  aria-pressed="${checked}"
                  aria-label="${esc(it.groupCode)}: ${esc(it.text)}">
                  ${checked ? "✓" : String(idx + 1).padStart(2, "0")}
                </button>`;
              })
              .join("")}
          </div>
          <p class="t-micro t-muted" style="margin-top:12px;">
            Nhấn vào từng ô vuông để đánh dấu trực tiếp (lưu trên trình duyệt) hoặc di chuột xem chi tiết cổng kiểm soát.
          </p>
        </div>

        <div class="gate-readout">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span class="tag tag--solid" style="background:${pillar.chipBg};color:${pillar.chipFg};">
              ${esc(active.groupCode)}
            </span>
            <span class="t-mono t-small" style="font-weight:700;">
              ${doneCount} / ${flatItems.length} ĐÃ ĐẠT
            </span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${Math.round((doneCount / flatItems.length) * 100)}%;"></div>
          </div>
          <div>
            <div class="t-micro t-muted" style="margin-bottom:4px;">${esc(active.groupTitle)}</div>
            <p class="t-body" style="font-weight:500;">${esc(active.text)}</p>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;padding-top:8px;border-top:1px solid var(--ink);">
            <button type="button" class="btn btn--sm" data-toggle-active="${esc(active.id)}">
              ${state.checklists.has(active.id) ? "Bỏ đánh dấu ô này" : "Đánh dấu đã đạt ✓"}
            </button>
            <a href="#/checklists" class="btn btn--sm btn--ghost">Mở toàn bộ 6 Checklist →</a>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll<HTMLButtonElement>("[data-gate-idx]").forEach((btn) => {
      const idx = Number(btn.dataset.gateIdx);
      const item = flatItems[idx];
      btn.addEventListener("pointerenter", (e) => {
        activeIdx = idx;
        showTip(`${item.groupCode}: ${item.text}`, e.clientX, e.clientY);
      });
      btn.addEventListener("pointermove", (e) => {
        showTip(`${item.groupCode}: ${item.text}`, e.clientX, e.clientY);
      });
      btn.addEventListener("pointerleave", () => hideTip());
      btn.addEventListener("focus", () => {
        activeIdx = idx;
      });
      btn.addEventListener("click", () => {
        activeIdx = idx;
        toggleChecklistItem(item.id);
        hideTip();
        render();
      });
    });

    const toggleActive = container.querySelector<HTMLButtonElement>("[data-toggle-active]");
    toggleActive?.addEventListener("click", () => {
      toggleChecklistItem(active.id);
      render();
    });
  }

  render();
}

export function renderDiagramSvg(id: DiagramId): string {
  switch (id) {
    case "rbl-pipeline":
      return `<svg viewBox="0 0 920 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ 5 giai đoạn RBL từ SLR đến Bài báo hoàn chỉnh">
        <rect width="920" height="200" fill="#FFFFFF"/>
        ${[
          { x: 14, bg: "#D873B3", fg: "#0A0A0A", code: "GĐ 1 · RBL-1", title: "SLR & PRISMA", sub: "≥12 paper · Evidence Map", out: "D1" },
          { x: 194, bg: "#2370E8", fg: "#FFFFFF", code: "GĐ 2 · RBL-2/3", title: "RQ & Proposal", sub: "Phản chứng · 8 mục · H0/H1", out: "D2" },
          { x: 374, bg: "#A98BF7", fg: "#0A0A0A", code: "GĐ 3 · RBL-4", title: "Pilot + §1–§3", sub: "7 Gate E1–E7 · 5–10 mẫu", out: "D3" },
          { x: 554, bg: "#2BA676", fg: "#0A0A0A", code: "GĐ 4 · RBL-4", title: "Full + §4–§6", sub: "Mở tập chính 1 lần · Thống kê", out: "D4" },
          { x: 734, bg: "#0A0A0A", fg: "#F3ACF0", code: "GĐ 5 · RBL-5", title: "Paper & RBL-5b", sub: "AI Check 2A–2E · Zenodo · Q&A", out: "D5" }
        ]
          .map(
            (n, i) => `
            <rect x="${n.x}" y="22" width="162" height="118" fill="${n.bg}" stroke="#0A0A0A" stroke-width="2"/>
            <text x="${n.x + 12}" y="46" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="${n.fg}">${n.code}</text>
            <text x="${n.x + 12}" y="76" font-family="Inter Tight, sans-serif" font-size="17" font-weight="700" fill="${n.fg}">${n.title}</text>
            <text x="${n.x + 12}" y="100" font-family="Inter Tight, sans-serif" font-size="11.5" fill="${n.fg}">${n.sub}</text>
            <rect x="${n.x}" y="140" width="162" height="32" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="2"/>
            <text x="${n.x + 12}" y="161" font-family="IBM Plex Mono, monospace" font-size="11.5" font-weight="700" fill="#0A0A0A">Sản phẩm: ${n.out}</text>
            ${
              i < 4
                ? `<line x1="${n.x + 162}" y1="80" x2="${n.x + 180}" y2="80" stroke="#0A0A0A" stroke-width="2.5"/>
                   <polygon points="${n.x + 178},74 ${n.x + 190},80 ${n.x + 178},86" fill="#0A0A0A"/>`
                : ""
            }
          `
          )
          .join("")}
      </svg>`;

    case "prisma-flow":
      return `<svg viewBox="0 0 920 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ PRISMA 2 nhánh tách biệt: Phễu tìm CSDL chính và Nhánh Snowballing">
        <rect width="920" height="300" fill="#FFFFFF"/>
        <rect x="16" y="14" width="440" height="32" fill="#0A0A0A"/>
        <text x="28" y="35" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#F3ACF0">NHÁNH 1: TÌM KIẾM TRÊN 5 CSDL CHÍNH (source=database)</text>
        <rect x="484" y="14" width="420" height="32" fill="#2370E8"/>
        <text x="496" y="35" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#FFFFFF">NHÁNH 2: SNOWBALLING 1 SEED (source=snowball)</text>

        <!-- Branch 1 -->
        <rect x="16" y="62" width="230" height="44" fill="#F3ACF0" stroke="#0A0A0A" stroke-width="2"/>
        <text x="28" y="88" font-family="Inter Tight, sans-serif" font-size="13" font-weight="600" fill="#0A0A0A">01_all_records.csv (Tổng tìm thấy)</text>
        <line x1="131" y1="106" x2="131" y2="128" stroke="#0A0A0A" stroke-width="2"/>

        <rect x="16" y="128" width="230" height="44" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="2"/>
        <text x="28" y="154" font-family="Inter Tight, sans-serif" font-size="13" font-weight="600" fill="#0A0A0A">Sau Dedup → Sàng lọc V1 (T/A)</text>
        <line x1="246" y1="150" x2="294" y2="150" stroke="#0A0A0A" stroke-width="2"/>
        <rect x="294" y="128" width="162" height="44" fill="#FFF6F6" stroke="#0A0A0A" stroke-width="1.5"/>
        <text x="304" y="148" font-family="Inter Tight, sans-serif" font-size="11.5" font-weight="600" fill="#B42318">Loại V1 (EC-D/O/N)</text>
        <text x="304" y="164" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#0A0A0A">Kiểm chéo 20%</text>

        <line x1="131" y1="172" x2="131" y2="194" stroke="#0A0A0A" stroke-width="2"/>
        <rect x="16" y="194" width="230" height="44" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="2"/>
        <text x="28" y="220" font-family="Inter Tight, sans-serif" font-size="13" font-weight="600" fill="#0A0A0A">Sàng lọc V2 (Full-text)</text>
        <line x1="246" y1="216" x2="294" y2="216" stroke="#0A0A0A" stroke-width="2"/>
        <rect x="294" y="194" width="162" height="44" fill="#FFF6F6" stroke="#0A0A0A" stroke-width="1.5"/>
        <text x="304" y="214" font-family="Inter Tight, sans-serif" font-size="11.5" font-weight="600" fill="#B42318">Loại V2 (EC-A/S/E)</text>
        <text x="304" y="230" font-family="IBM Plex Mono, monospace" font-size="10.5" fill="#0A0A0A">Ghi mã lý do từng bài</text>

        <!-- Branch 2 -->
        <rect x="484" y="62" width="420" height="44" fill="#A98BF7" stroke="#0A0A0A" stroke-width="2"/>
        <text x="496" y="88" font-family="Inter Tight, sans-serif" font-size="13" font-weight="600" fill="#0A0A0A">Chọn 1 Seed INCLUDE (≥3/4 PICO · 10–200 citations)</text>
        <line x1="694" y1="106" x2="694" y2="128" stroke="#0A0A0A" stroke-width="2"/>

        <rect x="484" y="128" width="202" height="44" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="2"/>
        <text x="496" y="154" font-family="Inter Tight, sans-serif" font-size="12.5" font-weight="600" fill="#0A0A0A">Backward (References cũ hơn)</text>
        <rect x="702" y="128" width="202" height="44" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="2"/>
        <text x="714" y="154" font-family="Inter Tight, sans-serif" font-size="12.5" font-weight="600" fill="#0A0A0A">Forward (Cited by mới hơn)</text>

        <line x1="694" y1="172" x2="694" y2="194" stroke="#0A0A0A" stroke-width="2"/>
        <rect x="484" y="194" width="420" height="44" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="2"/>
        <text x="496" y="220" font-family="Inter Tight, sans-serif" font-size="13" font-weight="600" fill="#0A0A0A">Bỏ bài đã có trong CSDL → Áp cùng bộ IC/EC (V1 + V2)</text>

        <!-- Merge -->
        <line x1="131" y1="238" x2="131" y2="270" stroke="#0A0A0A" stroke-width="2"/>
        <line x1="694" y1="238" x2="694" y2="270" stroke="#0A0A0A" stroke-width="2"/>
        <line x1="131" y1="270" x2="694" y2="270" stroke="#0A0A0A" stroke-width="2"/>
        <rect x="260" y="250" width="380" height="40" fill="#2BA676" stroke="#0A0A0A" stroke-width="2"/>
        <text x="278" y="275" font-family="Inter Tight, sans-serif" font-size="13.5" font-weight="700" fill="#0A0A0A">03_final_included.csv → Gộp nhóm ≥ 12 paper (khớp 100% CSV)</text>
      </svg>`;

    case "pico-map":
      return `<svg viewBox="0 0 920 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bản đồ bằng chứng PICO ánh xạ 4 mảnh vào Evidence Table">
        <rect width="920" height="220" fill="#FFFFFF"/>
        <rect x="16" y="16" width="888" height="42" fill="#0A0A0A"/>
        <text x="32" y="42" font-family="Inter Tight, sans-serif" font-size="15" font-weight="700" fill="#F3ACF0">CÂU HỎI NGHIÊN CỨU (RQ) → TÁCH 4 MẢNH P / I / C / O → ĐỐI CHIẾU EVIDENCE TABLE</text>
        ${[
          { x: 16, c: "#D873B3", code: "P · Population", desc: "Dataset, ngôn ngữ, loại task", check: "Cột Dataset trong SLR" },
          { x: 242, c: "#2370E8", fg: "#FFFFFF", code: "I · Intervention", desc: "LLM, prompt, công cụ đánh giá", check: "Cột Tool/LLM trong SLR" },
          { x: 468, c: "#A98BF7", code: "C · Comparison", desc: "Baseline (tool cũ / model / người)", check: "Đối chứng công bằng §5.8" },
          { x: 694, c: "#2BA676", code: "O · Outcome", desc: "Metric định lượng + Threshold", check: "Cột Metric & Kết quả số" }
        ]
          .map(
            (b) => `
            <line x1="${b.x + 105}" y1="58" x2="${b.x + 105}" y2="78" stroke="#0A0A0A" stroke-width="2"/>
            <rect x="${b.x}" y="78" width="210" height="72" fill="${b.c}" stroke="#0A0A0A" stroke-width="2"/>
            <text x="${b.x + 12}" y="106" font-family="IBM Plex Mono, monospace" font-size="13" font-weight="700" fill="${b.fg || "#0A0A0A"}">${b.code}</text>
            <text x="${b.x + 12}" y="132" font-family="Inter Tight, sans-serif" font-size="12.5" fill="${b.fg || "#0A0A0A"}">${b.desc}</text>
            <rect x="${b.x}" y="150" width="210" height="46" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="2"/>
            <text x="${b.x + 12}" y="178" font-family="Inter Tight, sans-serif" font-size="12" font-weight="600" fill="#0A0A0A">→ ${b.check}</text>
          `
          )
          .join("")}
      </svg>`;

    case "threshold-tree":
      return `<svg viewBox="0 0 920 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cây quyết định 3 Case xác định ngưỡng Threshold">
        <rect width="920" height="260" fill="#FFFFFF"/>
        <rect x="260" y="14" width="400" height="44" fill="#0A0A0A"/>
        <text x="282" y="41" font-family="Inter Tight, sans-serif" font-size="14" font-weight="700" fill="#F3ACF0">NGUỒN NGƯỠNG THRESHOLD (θ) LẤY TỪ ĐÂU?</text>
        <line x1="460" y1="58" x2="460" y2="82" stroke="#0A0A0A" stroke-width="2"/>
        <line x1="156" y1="82" x2="764" y2="82" stroke="#0A0A0A" stroke-width="2"/>
        <line x1="156" y1="82" x2="156" y2="104" stroke="#0A0A0A" stroke-width="2"/>
        <line x1="460" y1="82" x2="460" y2="104" stroke="#0A0A0A" stroke-width="2"/>
        <line x1="764" y1="82" x2="764" y2="104" stroke="#0A0A0A" stroke-width="2"/>

        <rect x="16" y="104" width="280" height="136" fill="#F4FBF8" stroke="#0A0A0A" stroke-width="2"/>
        <rect x="16" y="104" width="280" height="32" fill="#2BA676" stroke="#0A0A0A" stroke-width="2"/>
        <text x="28" y="125" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0A0A0A">CASE 1 · CHUẨN PAPER</text>
        <text x="28" y="160" font-family="Inter Tight, sans-serif" font-size="13" font-weight="600" fill="#0A0A0A">Paper/chuẩn có sẵn ngưỡng θ</text>
        <text x="28" y="182" font-family="Inter Tight, sans-serif" font-size="12" fill="#0A0A0A">→ Dùng trực tiếp &amp; trích dẫn tên paper</text>
        <text x="28" y="204" font-family="Inter Tight, sans-serif" font-size="12" fill="#0A0A0A">→ Không cần tự ước lượng lại</text>
        <text x="28" y="226" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#146C43">Độ tin cậy: Mạnh nhất</text>

        <rect x="320" y="104" width="280" height="136" fill="#F5F9FF" stroke="#0A0A0A" stroke-width="2"/>
        <rect x="320" y="104" width="280" height="32" fill="#2370E8" stroke="#0A0A0A" stroke-width="2"/>
        <text x="332" y="125" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#FFFFFF">CASE 2 · TRUNG VỊ SLR</text>
        <text x="332" y="160" font-family="Inter Tight, sans-serif" font-size="13" font-weight="600" fill="#0A0A0A">Paper có số Baseline cùng metric</text>
        <text x="332" y="182" font-family="Inter Tight, sans-serif" font-size="12" fill="#0A0A0A">→ Lấy trung vị các paper trong SLR</text>
        <text x="332" y="204" font-family="Inter Tight, sans-serif" font-size="12" fill="#0A0A0A">→ Ghi rõ danh sách paper tính trung vị</text>
        <text x="332" y="226" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2370E8">Bắt buộc: Độ nhạy θ ± 0.05 ở §6</text>

        <rect x="624" y="104" width="280" height="136" fill="#FFF7E6" stroke="#0A0A0A" stroke-width="2"/>
        <rect x="624" y="104" width="280" height="32" fill="#F3ACF0" stroke="#0A0A0A" stroke-width="2"/>
        <text x="636" y="125" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0A0A0A">CASE 3 · MINI-PILOT</text>
        <text x="636" y="160" font-family="Inter Tight, sans-serif" font-size="13" font-weight="600" fill="#0A0A0A">Chưa có paper nào cùng metric</text>
        <text x="636" y="182" font-family="Inter Tight, sans-serif" font-size="12" fill="#0A0A0A">→ Chạy Baseline trên 5–10 mục Pilot</text>
        <text x="636" y="204" font-family="Inter Tight, sans-serif" font-size="12" fill="#0A0A0A">→ Khóa trước ở Proposal · Cấm dùng tập chính</text>
        <text x="636" y="226" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#B42318">Bắt buộc: Độ nhạy θ ± 0.05 + §6 Threats</text>
      </svg>`;

    case "four-runs":
      return `<svg viewBox="0 0 920 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="4 lần chạy tách biệt giữa Mục Pilot và Tập chính thức niêm phong">
        <rect width="920" height="220" fill="#FFFFFF"/>
        <rect x="16" y="16" width="600" height="186" fill="#F8F8F8" stroke="#0A0A0A" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="30" y="40" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#0A0A0A">VÙNG BÀI NHÁP (MỤC PILOT 5–10 MẪU · KHÔNG ĐƯA VÀO BÀI BÁO)</text>

        <rect x="30" y="56" width="176" height="128" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="2"/>
        <text x="42" y="80" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2370E8">LẦN 1 · GĐ 2</text>
        <text x="42" y="104" font-family="Inter Tight, sans-serif" font-size="14" font-weight="700" fill="#0A0A0A">Thử khả thi</text>
        <text x="42" y="128" font-family="Inter Tight, sans-serif" font-size="11.5" fill="#0A0A0A">2–3 mục pilot</text>
        <text x="42" y="148" font-family="Inter Tight, sans-serif" font-size="11.5" fill="#0A0A0A">Kiểm API &amp; dataset</text>

        <rect x="224" y="56" width="176" height="128" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="2"/>
        <text x="236" y="80" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#2370E8">LẦN 2 · GĐ 2</text>
        <text x="236" y="104" font-family="Inter Tight, sans-serif" font-size="14" font-weight="700" fill="#0A0A0A">Mini-pilot (Case 3)</text>
        <text x="236" y="128" font-family="Inter Tight, sans-serif" font-size="11.5" fill="#0A0A0A">5–10 mục pilot</text>
        <text x="236" y="148" font-family="Inter Tight, sans-serif" font-size="11.5" fill="#0A0A0A">Tìm ngưỡng θ khi cần</text>

        <rect x="418" y="56" width="182" height="128" fill="#F3ACF0" stroke="#0A0A0A" stroke-width="2"/>
        <text x="430" y="80" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#0A0A0A">LẦN 3 · GĐ 3</text>
        <text x="430" y="104" font-family="Inter Tight, sans-serif" font-size="14" font-weight="700" fill="#0A0A0A">Pilot chính thức</text>
        <text x="430" y="128" font-family="Inter Tight, sans-serif" font-size="11.5" fill="#0A0A0A">Sau 7 Gate E1–E7</text>
        <text x="430" y="148" font-family="Inter Tight, sans-serif" font-size="11.5" fill="#0A0A0A">IAA ≥ 0.7 · INVALID ≤ 20%</text>

        <line x1="616" y1="114" x2="652" y2="114" stroke="#0A0A0A" stroke-width="3"/>
        <polygon points="648,107 662,114 648,121" fill="#0A0A0A"/>

        <rect x="664" y="16" width="240" height="186" fill="#0A0A0A" stroke="#0A0A0A" stroke-width="2"/>
        <text x="680" y="44" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#F3ACF0">LẦN 4 · GĐ 4 (NIÊM PHONG)</text>
        <text x="680" y="80" font-family="Inter Tight, sans-serif" font-size="19" font-weight="700" fill="#FFFFFF">Chạy Full Experiment</text>
        <text x="680" y="110" font-family="Inter Tight, sans-serif" font-size="12.5" fill="#F3ACF0">• Mở Tập chính thức ĐÚNG 1 đợt</text>
        <text x="680" y="134" font-family="Inter Tight, sans-serif" font-size="12.5" fill="#F3ACF0">• Chạy đủ K lần lặp &amp; xáo batch</text>
        <text x="680" y="158" font-family="Inter Tight, sans-serif" font-size="12.5" fill="#F3ACF0">• Dữ liệu duy nhất vào §4 Results</text>
        <text x="680" y="182" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#22C98A">KHÔNG TÁI CHẠY ĐỂ SĂN P-VALUE</text>
      </svg>`;

    case "api-retry":
      return `<svg viewBox="0 0 920 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Luồng xử lý gọi API với Exponential Backoff và Failure Taxonomy">
        <rect width="920" height="220" fill="#FFFFFF"/>
        <rect x="16" y="72" width="150" height="68" fill="#F3ACF0" stroke="#0A0A0A" stroke-width="2"/>
        <text x="28" y="100" font-family="Inter Tight, sans-serif" font-size="13.5" font-weight="700" fill="#0A0A0A">Gọi API (item, K)</text>
        <text x="28" y="122" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">Log prompt_sha256</text>

        <line x1="166" y1="106" x2="214" y2="106" stroke="#0A0A0A" stroke-width="2"/>
        <rect x="214" y="64" width="168" height="84" fill="#FFFFFF" stroke="#0A0A0A" stroke-width="2"/>
        <text x="228" y="94" font-family="Inter Tight, sans-serif" font-size="13.5" font-weight="700" fill="#0A0A0A">Kiểm mã phản hồi</text>
        <text x="228" y="116" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">200 OK / 429 / 5xx</text>
        <text x="228" y="134" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">finish_reason?</text>

        <!-- Retry loop -->
        <line x1="298" y1="64" x2="298" y2="24" stroke="#2370E8" stroke-width="2"/>
        <line x1="298" y1="24" x2="91" y2="24" stroke="#2370E8" stroke-width="2"/>
        <line x1="91" y1="24" x2="91" y2="72" stroke="#2370E8" stroke-width="2"/>
        <rect x="120" y="10" width="218" height="28" fill="#2370E8"/>
        <text x="130" y="29" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700" fill="#FFFFFF">429/5xx: Backoff 2s→4s→8s (≤5 lần)</text>

        <!-- Success -->
        <line x1="382" y1="84" x2="452" y2="84" stroke="#146C43" stroke-width="2"/>
        <rect x="452" y="48" width="208" height="62" fill="#F4FBF8" stroke="#0A0A0A" stroke-width="2"/>
        <text x="466" y="74" font-family="Inter Tight, sans-serif" font-size="13" font-weight="700" fill="#146C43">Hợp lệ (finish=stop)</text>
        <text x="466" y="96" font-family="Inter Tight, sans-serif" font-size="11.5" fill="#0A0A0A">Lưu CSV + JSONL · Checkpoint 50</text>

        <!-- Failure -->
        <line x1="382" y1="128" x2="452" y2="156" stroke="#B42318" stroke-width="2"/>
        <rect x="452" y="128" width="452" height="76" fill="#FFF6F6" stroke="#0A0A0A" stroke-width="2"/>
        <text x="466" y="152" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#B42318">HẾT RETRY / RỖNG / LENGTH → GHI INVALID VÀO excluded.csv</text>
        <text x="466" y="174" font-family="IBM Plex Mono, monospace" font-size="11" fill="#0A0A0A">fail_type: [api] · [parse] · [harness] · [timeout/length] · [method]</text>
        <text x="466" y="194" font-family="Inter Tight, sans-serif" font-size="11.5" fill="#0A0A0A">Cấm điền 0 vào phân tích chính · N hợp lệ &lt; 80% → Dừng xin Amendment</text>

        <!-- Checkpoint to Manifest -->
        <line x1="660" y1="79" x2="704" y2="79" stroke="#0A0A0A" stroke-width="2"/>
        <rect x="704" y="48" width="200" height="62" fill="#0A0A0A"/>
        <text x="718" y="74" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" fill="#F3ACF0">run_manifest.json</text>
        <text x="718" y="96" font-family="Inter Tight, sans-serif" font-size="11.5" fill="#FFFFFF">Commit từng batch lớn</text>
      </svg>`;
  }
}

export function playWipe(onMidpoint: () => void): void {
  const layer = document.getElementById("wipe-layer");
  if (!layer || !state.motionOn) {
    onMidpoint();
    return;
  }
  layer.innerHTML = "";
  layer.classList.add("is-active");
  const cols = 8;
  const rows = 5;
  layer.style.display = "grid";
  layer.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  layer.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

  const cells: HTMLDivElement[] = [];
  for (let i = 0; i < cols * rows; i++) {
    const d = document.createElement("div");
    d.style.background = TRACK_COLORS[i % TRACK_COLORS.length];
    d.style.opacity = "0";
    layer.appendChild(d);
    cells.push(d);
  }

  cells.forEach((c, i) => {
    window.setTimeout(() => {
      c.style.opacity = "1";
    }, (i % cols) * 14);
  });

  window.setTimeout(() => {
    onMidpoint();
    cells.forEach((c, i) => {
      window.setTimeout(() => {
        c.style.opacity = "0";
      }, (i % cols) * 14);
    });
    window.setTimeout(() => {
      layer.classList.remove("is-active");
      layer.style.display = "none";
      layer.innerHTML = "";
    }, 180);
  }, 150);
}

export function initCursorTrail(): void {
  const layer = document.getElementById("trail-layer");
  if (!layer) return;
  let last = 0;
  let idx = 0;

  window.addEventListener("pointermove", (e) => {
    if (!state.motionOn || e.pointerType !== "mouse") return;
    const now = performance.now();
    if (now - last < 45) return;
    last = now;

    const px = document.createElement("div");
    px.className = "trail-px";
    px.style.left = `${e.clientX - 4}px`;
    px.style.top = `${e.clientY - 4}px`;
    px.style.background = TRACK_COLORS[idx % TRACK_COLORS.length];
    px.style.opacity = "0.7";
    idx++;
    layer.appendChild(px);

    window.setTimeout(() => {
      px.style.transition = "opacity 220ms steps(3)";
      px.style.opacity = "0";
    }, 30);
    window.setTimeout(() => px.remove(), 270);
  });
}
