import { PHASES, PILLARS, PRINCIPLES, ROLES } from "../data/coreData";
import {
  buildGateMatrixGrid,
  initHeroCanvas,
  initPortraitCanvas,
  initPosterWall,
  renderBitmapSvg,
  renderDiagramSvg,
  renderPillarPatternSvg
} from "../graphics";
import { ALL_MODULES, esc, getChecklistProgress, getPillar } from "../state";

export function renderHomeView(main: HTMLElement): void {
  const progress = getChecklistProgress();

  main.innerHTML = `
    <!-- 1. HERO (sodium) -->
    <section class="hero" data-surface="sodium">
      <div class="container">
        <div class="hero-canvas-wrap">
          <canvas class="hero-canvas" id="hero-canvas" aria-label="Bảng chữ pixel tương tác RBL/05 — nhấn để đổi khung hình"></canvas>
        </div>
        <div class="hero-caption-bar">
          <span class="t-micro t-mono" id="hero-caption">(Nhấn vào khung chữ để đổi khung hình · Quy trình 5 giai đoạn Nghiên cứu Thực nghiệm)</span>
          <span class="t-micro t-mono">18 CHUYÊN ĐỀ · 30 THUẬT NGỮ · 42 TIÊU CHÍ GATE</span>
        </div>

        <div class="hero-meta-grid">
          <div class="hero-meta-cell">
            <div class="t-micro t-mono t-muted" style="margin-bottom:4px;">PHẠM VI CẨM NANG</div>
            <div class="t-body" style="font-weight:600;">Nghiên cứu Thực nghiệm (RBL-0 → RBL-5b)</div>
          </div>
          <div class="hero-meta-cell">
            <div class="t-micro t-mono t-muted" style="margin-bottom:4px;">TIẾN ĐỘ CHECKLIST CỦA BẠN</div>
            <div class="t-body t-num" style="font-weight:600;">${progress.done} / ${progress.total} tiêu chí (${progress.pct}%)</div>
          </div>
          <div class="hero-meta-cell">
            <div class="t-micro t-mono t-muted" style="margin-bottom:4px;">ĐẦU RA CHUẨN QUỐC TẾ</div>
            <div class="t-body" style="font-weight:600;">SLR + Proposal + Thực nghiệm + Paper §1–§7</div>
          </div>
        </div>

        <div class="hero-split">
          <div>
            <h1 class="t-display">Cẩm nang Quy trình Nghiên cứu Thực nghiệm.</h1>
          </div>
          <div>
            <p class="t-lead">
              Hệ thống hóa trọn vẹn quy trình 5 giai đoạn từ tìm tài liệu SLR, kiểm chứng phản chứng RQ, khóa Proposal 8 mục, thực nghiệm Pilot &amp; Full đến viết bài báo §1–§7 và rà soát văn phong AI.
            </p>
            <div class="hero-cta-row">
              <a href="#/roadmap" class="btn">Khám phá Lộ trình 5 Giai đoạn →</a>
              <a href="#/modules" class="btn btn--ghost">Tra cứu 18 Chuyên đề</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. 5 NGUYÊN TẮC BẤT DI BẤT DỊCH (sodium) -->
    <section class="sec sec--rule-top" data-surface="sodium">
      <div class="container">
        <div class="sec-head">
          <div>
            <div class="t-micro t-mono" style="margin-bottom:6px;">RBL-0 · NỀN TẢNG LIÊM CHÍNH</div>
            <h2 class="t-h1">5 Nguyên tắc Bất di Bất dịch</h2>
          </div>
          <p class="t-small measure">
            Mọi giai đoạn từ sàng lọc tài liệu đến phân tích thống kê và nộp bài báo đều phải tuân thủ tuyệt đối 5 nguyên tắc này.
          </p>
        </div>

        <div class="principles-grid reveal">
          ${PRINCIPLES.map(
            (pr) => `
            <article class="principle-card">
              <div>
                <div class="t-mono t-h3" style="margin-bottom:8px;">${esc(pr.num)}</div>
                <h3 class="t-h3" style="margin-bottom:10px;">${esc(pr.title)}</h3>
                <p class="t-small">${esc(pr.rule)}</p>
              </div>
              <div class="principle-card__viol">
                <strong style="color:#B42318;">Vi phạm điển hình:</strong> ${esc(pr.violation)}
              </div>
            </article>
          `
          ).join("")}
        </div>
      </div>
    </section>

    <!-- 3. THÔNG SỐ BITMAP & SƠ ĐỒ PIPELINE (ink) -->
    <section class="sec" data-surface="ink">
      <div class="container">
        <div class="sec-head">
          <div>
            <div class="t-micro t-mono" style="margin-bottom:6px;">KIẾN TRÚC TỔNG THỂ</div>
            <h2 class="t-h1">Từ Câu hỏi đến Bài báo Tái lập</h2>
          </div>
          <a href="#/tools" class="btn btn--sm">Mở Bộ công cụ Thống kê &amp; Mẫu →</a>
        </div>

        <div class="stats-grid reveal">
          ${[
            { num: "05", label: "Giai đoạn nối tiếp", sub: "D1 SLR → D5 Camera-ready & Q&A" },
            { num: "05", label: "Vai trò chuyên biệt", sub: "PL · DG · LR · MS · RW (LR ≠ MS)" },
            { num: "12+", label: "Paper SLR tối thiểu", sub: "Phủ ≥ 3 CSDL + PRISMA 2 nhánh" },
            { num: "07", label: "Quality Gates E1–E7", sub: "Bắt buộc đạt 7/7 trước khi chạy Pilot" },
            { num: "18", label: "Chuyên đề chuyên sâu", sub: "Kèm ví dụ ✘/✔, trích dẫn & code mẫu" }
          ]
            .map(
              (s) => `
              <div class="stat-cell">
                ${renderBitmapSvg(s.num, true, "#F3ACF0")}
                <div>
                  <div class="t-body" style="font-weight:600;color:#FFFFFF;">${esc(s.label)}</div>
                  <div class="t-micro t-muted" style="margin-top:4px;color:#F3ACF0;">${esc(s.sub)}</div>
                </div>
              </div>
            `
            )
            .join("")}
        </div>

        <div style="margin-top:var(--s5);" class="reveal">
          <figure class="diagram-frame">
            <div class="diagram-frame__canvas">${renderDiagramSvg("rbl-pipeline")}</div>
            <figcaption class="diagram-frame__caption">
              <strong>Chuỗi 5 giai đoạn RBL:</strong> Mỗi giai đoạn bàn giao 1 mốc sản phẩm (D1–D5) và chỉ được bước tiếp khi vượt qua Quality Gate tương ứng.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- 4. 4 TRỤ CỘT KIẾN THỨC (ink) -->
    <section class="sec sec--rule-top" data-surface="ink">
      <div class="container">
        <div class="sec-head">
          <div>
            <div class="t-micro t-mono" style="margin-bottom:6px;">PHÂN NHÁNH THEO CHUYÊN MÔN</div>
            <h2 class="t-h1">4 Trụ cột Tri thức RBL</h2>
          </div>
          <a href="#/modules" class="btn btn--sm btn--ghost">Xem tất cả ${ALL_MODULES.length} chuyên đề →</a>
        </div>

        <div class="pillar-grid reveal">
          ${PILLARS.map((p) => {
            const count = ALL_MODULES.filter((m) => m.pillar === p.id).length;
            return `
              <a href="#/modules?pillar=${esc(p.id)}" class="pillar-card">
                <div class="pillar-card__art" style="background:${p.bg};">
                  ${renderPillarPatternSvg(p)}
                </div>
                <div class="pillar-card__body">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                    <span class="tag tag--solid t-mono" style="background:${p.chipBg};color:${p.chipFg};">${esc(p.shortLabel)}</span>
                    <span class="t-micro t-mono" style="color:#F3ACF0;">${count} chuyên đề</span>
                  </div>
                  <h3 class="t-h3" style="color:#FFFFFF;">${esc(p.label)}</h3>
                  <p class="t-small" style="color:rgba(255,255,255,0.82);">${esc(p.desc)}</p>
                </div>
              </a>
            `;
          }).join("")}
        </div>
      </div>
    </section>

    <!-- 5. LỘ TRÌNH 5 GIAI ĐOẠN (paper) -->
    <section class="sec" data-surface="paper">
      <div class="container">
        <div class="sec-head">
          <div>
            <div class="t-micro t-mono" style="margin-bottom:6px;">LỘ TRÌNH THỰC THI</div>
            <h2 class="t-h1">5 Giai đoạn &amp; Đầu ra Bắt buộc</h2>
          </div>
          <a href="#/roadmap" class="btn btn--sm">Xem chi tiết từng bước →</a>
        </div>

        <div class="phase-preview-list reveal">
          ${PHASES.map(
            (ph) => `
            <div class="phase-preview-row">
              <div class="t-mono t-h3">${esc(ph.num)} · ${esc(ph.code)}</div>
              <div>
                <span class="tag t-mono">${esc(ph.deliverable)}</span>
              </div>
              <div>
                <h3 class="t-h3" style="margin-bottom:6px;">${esc(ph.title)}</h3>
                <p class="t-small t-muted">${esc(ph.goal)}</p>
                <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;">
                  ${ph.steps
                    .map((st) => {
                      const pil = getPillar(st.pillar);
                      return `<a href="#/modules/${esc(st.moduleId)}" class="tag" style="border-color:${pil.chipBg};">
                        <span class="swatch" style="background:${pil.chipBg};"></span>${esc(st.code)}: ${esc(st.title)}
                      </a>`;
                    })
                    .join("")}
                </div>
              </div>
              <div>
                <a href="#/roadmap?phase=${esc(ph.id)}" class="btn btn--sm btn--ghost">Mở GĐ ${esc(ph.num)} →</a>
              </div>
            </div>
          `
          ).join("")}
        </div>
      </div>
    </section>

    <!-- 6. 5 VAI TRÒ & QUY TẮC LR ≠ MS (sodium) -->
    <section class="sec sec--rule-top" data-surface="sodium">
      <div class="container">
        <div class="sec-head">
          <div>
            <div class="t-micro t-mono" style="margin-bottom:6px;">PHÂN CÔNG &amp; KIỂM SOÁT CHẤT LƯỢNG</div>
            <h2 class="t-h1">5 Vai trò Nghiên cứu</h2>
          </div>
          <a href="#/roles" class="btn btn--sm">Xem Quy tắc gộp vai &amp; Repo →</a>
        </div>

        <aside class="callout-box callout-box--warn" style="margin-bottom:var(--s5);">
          <div class="callout-box__head">
            <span class="tag tag--solid t-mono" style="background:#FF5A5A;color:#0A0A0A;">QUY TẮC BẮT BUỘC</span>
            <h3 class="t-h3">LR (Người chạy thực nghiệm) ≠ MS (Người kiểm định thống kê)</h3>
          </div>
          <p class="t-body">
            Bất kể nhóm có 3, 4 hay 5 thành viên, người trực tiếp chạy công cụ/LLM (LR) tuyệt đối không được đồng thời tự kiểm sạch dữ liệu và chạy kiểm định thống kê (MS). Tách độc lập hai vai trò này giúp phát hiện lỗi parse, lỗi mất dòng và sai lệch tính toán trước khi viết bài báo.
          </p>
        </aside>

        <div class="roles-grid reveal">
          ${ROLES.map(
            (r) => `
            <a href="#/roles/${esc(r.id)}" class="role-card">
              <div class="role-card__canvas-wrap">
                <canvas class="role-card__canvas" data-portrait="${esc(r.id)}" aria-label="Chân dung pixel vai trò ${esc(r.code)}"></canvas>
              </div>
              <div class="role-card__body">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                  <span class="tag t-mono">${esc(r.code)}</span>
                  <span class="t-micro t-muted">${esc(r.paperSections.length)} phần bài</span>
                </div>
                <h3 class="t-h3 role-card__title">${esc(r.viName)}</h3>
                <div class="t-micro t-mono t-muted">${esc(r.name)}</div>
                <p class="t-small" style="margin-top:4px;">${esc(r.summary.slice(0, 105))}…</p>
              </div>
            </a>
          `
          ).join("")}
        </div>
      </div>
    </section>

    <!-- 7. BẢNG MẪU RASTER TƯƠNG TÁC (paper) -->
    <section class="sec sec--rule-top" data-surface="paper">
      <div class="container">
        <div class="sec-head">
          <div>
            <div class="t-micro t-mono" style="margin-bottom:6px;">3 KHÁI NIỆM DỄ NHẦM LẪN NHẤT</div>
            <h2 class="t-h2">Ghi nhớ Nhanh trước khi Thực nghiệm</h2>
          </div>
          <a href="#/workbench" class="btn btn--sm">Mở Xưởng PICO &amp; Thẻ Nghiên cứu →</a>
        </div>
        <div class="poster-wall reveal" id="poster-wall"></div>
      </div>
    </section>

    <!-- 8. MA TRẬN 42 TIÊU CHÍ QUALITY GATE (sodium) -->
    <section class="sec sec--rule-top" data-surface="sodium">
      <div class="container">
        <div class="sec-head">
          <div>
            <div class="t-micro t-mono" style="margin-bottom:6px;">BẢNG THEO DÕI NGHIỆM THU TRỰC TIẾP</div>
            <h2 class="t-h1">Ma trận 42 Tiêu chí Quality Gates</h2>
          </div>
          <a href="#/checklists" class="btn btn--sm">Mở trang Checklist đầy đủ →</a>
        </div>
        <div id="gate-matrix-host" class="reveal"></div>
      </div>
    </section>
  `;

  // Mount interactive visuals
  const heroCanvas = main.querySelector<HTMLCanvasElement>("#hero-canvas");
  const heroCaption = main.querySelector<HTMLElement>("#hero-caption");
  if (heroCanvas) initHeroCanvas(heroCanvas, heroCaption);

  main.querySelectorAll<HTMLCanvasElement>("[data-portrait]").forEach((cv) => {
    const role = ROLES.find((r) => r.id === cv.dataset.portrait);
    if (role) initPortraitCanvas(cv, role);
  });

  const posterWall = main.querySelector<HTMLElement>("#poster-wall");
  if (posterWall) initPosterWall(posterWall);

  const gateHost = main.querySelector<HTMLElement>("#gate-matrix-host");
  if (gateHost) buildGateMatrixGrid(gateHost);
}
