import { PILLARS } from "../data/coreData";
import { GLOSSARY, STAT_OPTIONS, TEMPLATES } from "../data/toolsData";
import type { GlossaryItem, PillarId, StatOption } from "../data/types";
import { copyText, esc, getPillar, highlightText } from "../state";

type ToolTab = "stats" | "calc" | "glossary" | "templates";

const DATA_TYPES: { id: StatOption["dataType"]; label: string; desc: string }[] = [
  { id: "continuous", label: "Điểm số liên tục", desc: "F1, mutation score, cosine, BLEU, latency..." },
  { id: "binary", label: "Đúng / Sai (Nhị phân)", desc: "Biên dịch thành công, test pass, phát hiện bug..." },
  { id: "correlation", label: "So sánh Tương quan (ρ)", desc: "Đo chênh lệch tương quan Spearman/Pearson Δρ" }
];

const DESIGNS: { id: StatOption["design"]; label: string; desc: string }[] = [
  { id: "threshold", label: "So với ngưỡng θ", desc: "1 điều kiện so ngưỡng tuyệt đối Case 1/2/3" },
  { id: "paired2", label: "2 điều kiện ghép cặp", desc: "Cùng 1 tập mẫu chạy trên cả I và C (phổ biến nhất)" },
  { id: "indep2", label: "2 nhóm độc lập", desc: "Hai tập dự án / hai nhóm người hoàn toàn khác nhau" },
  { id: "multi3", label: "≥ 3 điều kiện ghép cặp", desc: "So từ 3 công cụ/model trở lên trên cùng tập mẫu" }
];

const MODEL_PRESETS = [
  { name: "GPT-4o mini", inPrice: 0.15, outPrice: 0.6 },
  { name: "Gemini 2.5 Flash", inPrice: 0.15, outPrice: 0.6 },
  { name: "DeepSeek V3", inPrice: 0.27, outPrice: 1.1 },
  { name: "GPT-4o", inPrice: 2.5, outPrice: 10.0 },
  { name: "Claude 3.5 Sonnet", inPrice: 3.0, outPrice: 15.0 }
];

const GLOSSARY_GROUPS: GlossaryItem["group"][] = [
  "Câu hỏi nghiên cứu",
  "Tìm & lọc tài liệu",
  "Kiểm chứng & Thiết kế",
  "Thực nghiệm & Thống kê",
  "Quy tắc liêm chính"
];

export function renderToolsView(main: HTMLElement, query: URLSearchParams): void {
  let activeTab: ToolTab = (query.get("tab") as ToolTab) || "stats";
  if (!["stats", "calc", "glossary", "templates"].includes(activeTab)) activeTab = "stats";

  // Stat selector state
  let dataType: StatOption["dataType"] = "continuous";
  let design: StatOption["design"] = "paired2";

  // API calculator state
  const calc = {
    nFull: 200,
    kRuns: 3,
    nConditions: 2,
    nPilot: 10,
    inTokens: 900,
    outTokens: 350,
    inPrice: 0.15,
    outPrice: 0.6
  };

  // Glossary state
  let glossQuery = "";
  let glossGroup: GlossaryItem["group"] | "all" = "all";

  // Templates state
  let tplPillar: PillarId | "all" = "all";

  function render(): void {
    main.innerHTML = `
      <section class="sec sec--tight" data-surface="sodium">
        <div class="container">
          <div class="t-micro t-mono" style="margin-bottom:8px;">BỘ CÔNG CỤ THỰC HÀNH · TƯƠNG TÁC TRỰC TIẾP</div>
          <h1 class="t-h1" style="margin-bottom:14px;">Thống kê, Dự toán API, Từ điển &amp; ${TEMPLATES.length} Mẫu File</h1>
          <p class="t-lead measure">
            Chọn đúng phép kiểm định và Effect Size cho Proposal §6, ước tính chi phí API kèm ngưỡng INVALID 20%, tra cứu ${GLOSSARY.length} thuật ngữ RBL-0 và sao chép nhanh ${TEMPLATES.length} mẫu file chuẩn.
          </p>

          <div class="tab-strip" style="margin-top:var(--s5);" role="tablist" aria-label="Chọn công cụ RBL">
            ${[
              { id: "stats", code: "01 · THỐNG KÊ", label: "Chọn Kiểm định & Effect Size" },
              { id: "calc", code: "02 · DỰ TOÁN", label: "Chi phí API & Ngưỡng INVALID" },
              { id: "glossary", code: "03 · RBL-0", label: `Từ điển ${GLOSSARY.length} Thuật ngữ` },
              { id: "templates", code: "04 · MẪU FILE", label: `${TEMPLATES.length} Template & Code mẫu` }
            ]
              .map(
                (t) => `
                <button type="button"
                  role="tab"
                  aria-selected="${activeTab === t.id}"
                  class="tab-btn ${activeTab === t.id ? "is-active" : ""}"
                  data-tool-tab="${t.id}">
                  <span class="t-mono t-micro">${t.code}</span>
                  <span class="t-body" style="font-weight:700;">${t.label}</span>
                </button>
              `
              )
              .join("")}
          </div>
        </div>
      </section>

      <section class="sec" data-surface="paper">
        <div class="container" id="tool-panel"></div>
      </section>
    `;

    main.querySelectorAll<HTMLButtonElement>("[data-tool-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = (btn.dataset.toolTab as ToolTab) || "stats";
        render();
      });
    });

    const panel = main.querySelector<HTMLElement>("#tool-panel");
    if (!panel) return;
    if (activeTab === "stats") renderStatsPanel(panel);
    else if (activeTab === "calc") renderCalcPanel(panel);
    else if (activeTab === "glossary") renderGlossaryPanel(panel);
    else renderTemplatesPanel(panel);
  }

  function renderStatsPanel(panel: HTMLElement): void {
    const match =
      STAT_OPTIONS.find((s) => s.dataType === dataType && s.design === design) ||
      STAT_OPTIONS.find((s) => s.dataType === dataType);

    panel.innerHTML = `
      <div class="tool-grid" style="margin-bottom:var(--s6);">
        <div class="box box--strong" style="display:flex;flex-direction:column;gap:var(--s4);background:#FAFAFA;">
          <div>
            <div class="t-micro t-mono" style="margin-bottom:8px;">BƯỚC 1 · LOẠI DỮ LIỆU ĐẦU RA (METRIC)</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${DATA_TYPES.map(
                (dt) => `
                <button type="button" class="filter-btn ${dataType === dt.id ? "is-active" : ""}" style="justify-content:space-between;min-height:46px;padding:10px 14px;text-align:left;white-space:normal;" data-dt="${dt.id}">
                  <span><strong>${esc(dt.label)}</strong><br><span class="t-micro" style="opacity:0.8;">${esc(dt.desc)}</span></span>
                </button>
              `
              ).join("")}
            </div>
          </div>

          <div>
            <div class="t-micro t-mono" style="margin-bottom:8px;">BƯỚC 2 · THIẾT KẾ SO SÁNH</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${DESIGNS.map((ds) => {
                const disabled = dataType === "correlation" && ds.id !== "paired2";
                return `
                  <button type="button"
                    class="filter-btn ${design === ds.id ? "is-active" : ""}"
                    style="justify-content:space-between;min-height:46px;padding:10px 14px;text-align:left;white-space:normal;${disabled ? "opacity:0.4;" : ""}"
                    ${disabled ? "disabled" : ""}
                    data-ds="${ds.id}">
                    <span><strong>${esc(ds.label)}</strong><br><span class="t-micro" style="opacity:0.8;">${esc(ds.desc)}</span></span>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        </div>

        <div>
          ${
            match
              ? `<div class="box box--strong" style="display:flex;flex-direction:column;gap:16px;">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-bottom:12px;border-bottom:var(--rule-strong);">
                    <span class="tag tag--solid t-mono" style="background:#2370E8;color:#FFFFFF;">KHUYẾN NGHỊ KIỂM ĐỊNH</span>
                    <button type="button" class="btn btn--xs btn--ghost" id="copy-stat-btn">Sao chép cho Proposal §6</button>
                  </div>
                  <h2 class="t-h2">${esc(match.testName)}</h2>

                  <div class="grid" style="row-gap:12px;">
                    <div class="span-full md-span-4 box" style="background:#FFF6F6;">
                      <div class="t-micro t-mono" style="color:#B42318;margin-bottom:4px;">GIẢ THUYẾT KHÔNG (H0)</div>
                      <p class="t-small" style="font-weight:600;">${esc(match.h0)}</p>
                    </div>
                    <div class="span-full md-span-4 box" style="background:#F4FBF8;">
                      <div class="t-micro t-mono" style="color:#146C43;margin-bottom:4px;">GIẢ THUYẾT ĐỐI (H1)</div>
                      <p class="t-small" style="font-weight:600;">${esc(match.h1)}</p>
                    </div>
                  </div>

                  <div class="box" style="background:#F5F9FF;">
                    <div class="t-micro t-mono" style="margin-bottom:4px;">EFFECT SIZE &amp; THANG DIỄN GIẢI</div>
                    <p class="t-body" style="font-weight:600;">${esc(match.effectSize)}</p>
                    <p class="t-small t-muted" style="margin-top:4px;">${esc(match.effectScale)}</p>
                  </div>

                  <div>
                    <div class="t-micro t-mono t-muted" style="margin-bottom:4px;">VÍ DỤ ÁP DỤNG THỰC TẾ</div>
                    <p class="t-body">${esc(match.example)}</p>
                  </div>

                  <aside class="callout-box callout-box--warn">
                    <div class="t-micro t-mono" style="font-weight:700;">LƯU Ý GIẢ ĐỊNH &amp; CẠM BẪY</div>
                    <p class="t-small">${esc(match.caution)}</p>
                  </aside>
                </div>`
              : ""
          }
        </div>
      </div>

      <h3 class="t-h2" style="margin-bottom:14px;">Bảng tra nhanh Effect Size &amp; Độ đồng thuận IAA (Cohen's κ)</h3>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th scope="col">Chỉ số</th>
              <th scope="col">Dùng khi nào</th>
              <th scope="col">Thang diễn giải chuẩn</th>
              <th scope="col">Nguồn tham chiếu</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td class="t-mono" style="font-weight:700;">Rank-biserial r</td>
              <td>Wilcoxon signed-rank (1 mẫu hoặc ghép cặp)</td>
              <td>|r| ≈ 0.10 nhỏ · ≈ 0.30 trung bình · ≥ 0.50 lớn</td>
              <td>Cohen (1988)</td>
            </tr>
            <tr>
              <td class="t-mono" style="font-weight:700;">Cliff's δ</td>
              <td>Mann-Whitney U (2 nhóm độc lập, phi tham số)</td>
              <td>|δ| &lt; 0.147 không đáng kể · &lt; 0.33 nhỏ · &lt; 0.474 trung bình · ≥ 0.474 lớn</td>
              <td>Romano et al. (2006)</td>
            </tr>
            <tr>
              <td class="t-mono" style="font-weight:700;">Cohen's d / dz</td>
              <td>Dữ liệu gần chuẩn (t-test độc lập / ghép cặp)</td>
              <td>|d| ≈ 0.20 nhỏ · ≈ 0.50 trung bình · ≥ 0.80 lớn</td>
              <td>Cohen (1988)</td>
            </tr>
            <tr>
              <td class="t-mono" style="font-weight:700;">Cohen's κ (IAA)</td>
              <td>Độ đồng thuận giữa 2 người gán nhãn Ground Truth</td>
              <td>≥ 0.80 tốt · 0.70–0.80 chấp nhận · &lt; 0.70 dừng sửa guideline và gán lại</td>
              <td>Landis &amp; Koch (1977)</td>
            </tr>
            <tr>
              <td class="t-mono" style="font-weight:700;">TOST (lề δ)</td>
              <td>Muốn khẳng định hai điều kiện “tương đương”</td>
              <td>Chốt trước lề tương đương δ trong Proposal §6; p &gt; 0.05 ở kiểm định thường KHÔNG chứng minh tương đương</td>
              <td>Lakens (2017)</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    panel.querySelectorAll<HTMLButtonElement>("[data-dt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dataType = btn.dataset.dt as StatOption["dataType"];
        if (dataType === "correlation") design = "paired2";
        renderStatsPanel(panel);
      });
    });

    panel.querySelectorAll<HTMLButtonElement>("[data-ds]").forEach((btn) => {
      btn.addEventListener("click", () => {
        design = btn.dataset.ds as StatOption["design"];
        renderStatsPanel(panel);
      });
    });

    panel.querySelector<HTMLButtonElement>("#copy-stat-btn")?.addEventListener("click", (e) => {
      if (!match) return;
      const summary = [
        `Kiểm định: ${match.testName}`,
        `H0: ${match.h0}`,
        `H1: ${match.h1}`,
        `Effect Size: ${match.effectSize} (${match.effectScale})`,
        `Lưu ý: ${match.caution}`
      ].join("\n");
      void copyText(summary, e.currentTarget as HTMLElement);
    });
  }

  function renderCalcPanel(panel: HTMLElement): void {
    const pilotCalls = calc.nPilot * calc.kRuns * calc.nConditions;
    const fullCalls = calc.nFull * calc.kRuns * calc.nConditions;
    const totalCalls = pilotCalls + fullCalls;

    const costPerCall = (calc.inTokens / 1_000_000) * calc.inPrice + (calc.outTokens / 1_000_000) * calc.outPrice;
    const pilotCost = pilotCalls * costPerCall;
    const fullCost = fullCalls * costPerCall;
    const subTotal = pilotCost + fullCost;
    const bufferTotal = subTotal * 1.2;

    const maxInvalidPilot = Math.floor(calc.nPilot * 0.2);
    const minValidFull = Math.ceil(calc.nFull * 0.8);
    const maxInvalidFull = calc.nFull - minValidFull;

    panel.innerHTML = `
      <div style="margin-bottom:var(--s4);">
        <div class="t-micro t-mono" style="margin-bottom:8px;">MẪU ĐƠN GIÁ PHỔ BIẾN (USD / 1 TRIỆU TOKEN)</div>
        <div class="filter-bar">
          ${MODEL_PRESETS.map(
            (mp, idx) => `
            <button type="button" class="filter-btn" data-preset="${idx}">
              ${esc(mp.name)} ($${mp.inPrice} in / $${mp.outPrice} out)
            </button>
          `
          ).join("")}
        </div>
      </div>

      <div class="tool-grid">
        <div class="box box--strong" style="background:#FAFAFA;">
          <h2 class="t-h3" style="margin-bottom:14px;">Thông số Thực nghiệm (§8 Proposal)</h2>
          <div class="calc-inputs">
            <div>
              <label class="field-label" for="c-nfull">Số mẫu Tập chính thức (N)</label>
              <input id="c-nfull" type="number" min="1" max="100000" class="field-input t-mono" value="${calc.nFull}" />
            </div>
            <div>
              <label class="field-label" for="c-kruns">Số lần lặp mỗi mẫu (K)</label>
              <input id="c-kruns" type="number" min="1" max="50" class="field-input t-mono" value="${calc.kRuns}" />
            </div>
            <div>
              <label class="field-label" for="c-cond">Số điều kiện gọi API (I, C...)</label>
              <input id="c-cond" type="number" min="1" max="10" class="field-input t-mono" value="${calc.nConditions}" />
            </div>
            <div>
              <label class="field-label" for="c-npilot">Số mẫu Pilot (N_pilot)</label>
              <input id="c-npilot" type="number" min="1" max="500" class="field-input t-mono" value="${calc.nPilot}" />
            </div>
            <div>
              <label class="field-label" for="c-intok">Token đầu vào TB / call</label>
              <input id="c-intok" type="number" min="10" max="200000" class="field-input t-mono" value="${calc.inTokens}" />
            </div>
            <div>
              <label class="field-label" for="c-outtok">Token đầu ra TB / call</label>
              <input id="c-outtok" type="number" min="10" max="64000" class="field-input t-mono" value="${calc.outTokens}" />
            </div>
            <div>
              <label class="field-label" for="c-inprice">Giá Input ($ / 1M token)</label>
              <input id="c-inprice" type="number" step="0.01" min="0" max="100" class="field-input t-mono" value="${calc.inPrice}" />
            </div>
            <div>
              <label class="field-label" for="c-outprice">Giá Output ($ / 1M token)</label>
              <input id="c-outprice" type="number" step="0.01" min="0" max="200" class="field-input t-mono" value="${calc.outPrice}" />
            </div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:var(--s4);">
          <div class="metric-strip">
            <div class="metric-tile">
              <span class="t-micro t-mono t-muted">TỔNG LƯỢT GỌI API (PILOT + FULL)</span>
              <span class="t-h1 t-mono">${totalCalls.toLocaleString("en-US")}</span>
              <span class="t-micro t-mono">Pilot: ${pilotCalls} · Full: ${fullCalls}</span>
            </div>
            <div class="metric-tile" style="background:#F3ACF0;">
              <span class="t-micro t-mono">DỰ TOÁN TỔNG (+20% BUFFER)</span>
              <span class="t-h1 t-mono">$${bufferTotal.toFixed(2)}</span>
              <span class="t-micro t-mono">Chưa buffer: $${subTotal.toFixed(2)} (Pilot $${pilotCost.toFixed(2)} · Full $${fullCost.toFixed(2)})</span>
            </div>
            <div class="metric-tile">
              <span class="t-micro t-mono t-muted">NGƯỠNG INVALID PILOT (≤ 20%)</span>
              <span class="t-h2 t-mono">Tối đa ${maxInvalidPilot} / ${calc.nPilot} mẫu</span>
              <span class="t-micro">Vượt quá phải dừng điều tra &amp; ghi notes.md</span>
            </div>
            <div class="metric-tile">
              <span class="t-micro t-mono t-muted">MẪU HỢP LỆ TỐI THIỂU FULL (≥ 80%)</span>
              <span class="t-h2 t-mono">≥ ${minValidFull} / ${calc.nFull} mẫu</span>
              <span class="t-micro">Tối đa ${maxInvalidFull} mẫu thiếu · Dưới ${minValidFull} bắt buộc Amendment</span>
            </div>
          </div>

          <aside class="callout-box callout-box--note">
            <div class="callout-box__head">
              <span class="tag tag--solid t-mono" style="background:#2370E8;color:#FFFFFF;">BẮT BUỘC Ở §8 PROPOSAL</span>
              <h3 class="t-h3">Chi phí Token đầu ra thường đắt gấp 3–5 lần đầu vào</h3>
            </div>
            <p class="t-small">
              Luôn tính riêng token input và token output rồi cộng thêm 20% dự phòng cho lượt retry lỗi 429/timeout. Trong quá trình chạy, ghi chi phí thực tế từng call vào <code class="t-mono">pilot_api_log.txt</code> và <code class="t-mono">full_api_log.txt</code>.
            </p>
            <div>
              <button type="button" class="btn btn--sm" id="copy-calc-btn">Sao chép bảng dự toán §8 (Markdown)</button>
            </div>
          </aside>
        </div>
      </div>
    `;

    const bindNum = (id: string, key: keyof typeof calc, minVal: number, isFloat = false) => {
      const el = panel.querySelector<HTMLInputElement>(`#${id}`);
      el?.addEventListener("change", () => {
        const raw = isFloat ? parseFloat(el.value) : parseInt(el.value, 10);
        calc[key] = Number.isFinite(raw) ? Math.max(minVal, raw) : minVal;
        renderCalcPanel(panel);
      });
    };
    bindNum("c-nfull", "nFull", 1);
    bindNum("c-kruns", "kRuns", 1);
    bindNum("c-cond", "nConditions", 1);
    bindNum("c-npilot", "nPilot", 1);
    bindNum("c-intok", "inTokens", 1);
    bindNum("c-outtok", "outTokens", 1);
    bindNum("c-inprice", "inPrice", 0, true);
    bindNum("c-outprice", "outPrice", 0, true);

    panel.querySelectorAll<HTMLButtonElement>("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = MODEL_PRESETS[Number(btn.dataset.preset)];
        if (!p) return;
        calc.inPrice = p.inPrice;
        calc.outPrice = p.outPrice;
        renderCalcPanel(panel);
      });
    });

    panel.querySelector<HTMLButtonElement>("#copy-calc-btn")?.addEventListener("click", (e) => {
      const md = [
        `| Hạng mục | Số lượng / Giá trị |`,
        `|---|---|`,
        `| Tập chính thức (N × K × điều kiện) | ${calc.nFull} × ${calc.kRuns} × ${calc.nConditions} = ${fullCalls} calls |`,
        `| Pilot (N_pilot × K × điều kiện) | ${calc.nPilot} × ${calc.kRuns} × ${calc.nConditions} = ${pilotCalls} calls |`,
        `| Token trung bình (Input / Output) | ${calc.inTokens} / ${calc.outTokens} tokens/call |`,
        `| Đơn giá (Input / Output per 1M) | $${calc.inPrice} / $${calc.outPrice} |`,
        `| Chi phí dự kiến (+20% buffer) | $${bufferTotal.toFixed(2)} USD |`,
        `| Ngưỡng N hợp lệ tối thiểu (80%) | ≥ ${minValidFull}/${calc.nFull} mẫu (tối đa ${maxInvalidFull} mẫu thiếu) |`
      ].join("\n");
      void copyText(md, e.currentTarget as HTMLElement);
    });
  }

  function renderGlossaryPanel(panel: HTMLElement): void {
    const q = glossQuery.trim().toLowerCase();
    const list = GLOSSARY.filter((g) => {
      if (glossGroup !== "all" && g.group !== glossGroup) return false;
      if (!q) return true;
      return `${g.term} ${g.meaning} ${g.where} ${g.group}`.toLowerCase().includes(q);
    });

    panel.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:var(--s4);">
        <div style="max-width:560px;">
          <label for="gloss-search" class="field-label t-mono">TRA CỨU 30 THUẬT NGỮ RBL-0</label>
          <input id="gloss-search" type="search" class="field-input" value="${esc(glossQuery)}" placeholder="Gõ thuật ngữ: PICO, PRISMA, HARKing, TOST, IAA, INVALID..." />
        </div>
        <div class="filter-bar">
          <button type="button" class="filter-btn ${glossGroup === "all" ? "is-active" : ""}" data-gg="all">Tất cả (${GLOSSARY.length})</button>
          ${GLOSSARY_GROUPS.map(
            (gr) => `
            <button type="button" class="filter-btn ${glossGroup === gr ? "is-active" : ""}" data-gg="${esc(gr)}">${esc(gr)}</button>
          `
          ).join("")}
        </div>
      </div>

      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th scope="col" style="width:220px;">Thuật ngữ</th>
              <th scope="col" style="width:170px;">Nhóm</th>
              <th scope="col">Nghĩa thực hành trong nghiên cứu</th>
              <th scope="col" style="width:130px;">Dùng ở đâu</th>
            </tr>
          </thead>
          <tbody>
            ${
              list.length === 0
                ? `<tr><td colspan="4">Không tìm thấy thuật ngữ nào khớp từ khóa hiện tại.</td></tr>`
                : list
                    .map(
                      (g) => `
                      <tr>
                        <td style="font-weight:700;">${highlightText(g.term, glossQuery)}</td>
                        <td class="t-micro t-mono">${esc(g.group)}</td>
                        <td>${highlightText(g.meaning, glossQuery)}</td>
                        <td class="t-mono t-micro">${esc(g.where)}</td>
                      </tr>
                    `
                    )
                    .join("")
            }
          </tbody>
        </table>
      </div>
    `;

    const input = panel.querySelector<HTMLInputElement>("#gloss-search");
    if (input) {
      input.addEventListener("input", () => {
        const pos = input.selectionStart || input.value.length;
        glossQuery = input.value;
        renderGlossaryPanel(panel);
        const nextInput = panel.querySelector<HTMLInputElement>("#gloss-search");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    panel.querySelectorAll<HTMLButtonElement>("[data-gg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        glossGroup = (btn.dataset.gg as GlossaryItem["group"] | "all") || "all";
        renderGlossaryPanel(panel);
      });
    });
  }

  function renderTemplatesPanel(panel: HTMLElement): void {
    const list = TEMPLATES.filter((t) => tplPillar === "all" || t.pillar === tplPillar);

    panel.innerHTML = `
      <div class="filter-bar" style="margin-bottom:var(--s5);">
        <button type="button" class="filter-btn ${tplPillar === "all" ? "is-active" : ""}" data-tp="all">Tất cả ${TEMPLATES.length} mẫu</button>
        ${PILLARS.map(
          (p) => `
          <button type="button" class="filter-btn ${tplPillar === p.id ? "is-active" : ""}" data-tp="${esc(p.id)}">
            <span class="swatch" style="background:${p.chipBg};"></span>${esc(p.label)}
          </button>
        `
        ).join("")}
      </div>

      <div class="blocks-stack">
        ${list
          .map((t) => {
            const pil = getPillar(t.pillar);
            return `
              <article class="box box--strong" style="display:flex;flex-direction:column;gap:12px;">
                <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">
                  <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;">
                    <span class="tag tag--solid t-mono" style="background:${pil.chipBg};color:${pil.chipFg};">${esc(pil.shortLabel)}</span>
                    <span class="tag t-mono">${esc(t.filename)}</span>
                  </div>
                  <button type="button" class="btn btn--sm" data-copy-tpl="${esc(t.id)}">Sao chép mẫu file</button>
                </div>
                <div>
                  <h3 class="t-h3">${esc(t.title)}</h3>
                  <p class="t-small t-muted" style="margin-top:4px;">${esc(t.desc)}</p>
                </div>
                <div class="code-block">
                  <div class="code-block__head">
                    <span class="t-micro t-mono">${esc(t.lang.toUpperCase())} · ${esc(t.filename)}</span>
                    <button type="button" class="code-copy-btn" data-copy-tpl="${esc(t.id)}">Sao chép</button>
                  </div>
                  <pre><code>${esc(t.content)}</code></pre>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;

    panel.querySelectorAll<HTMLButtonElement>("[data-tp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        tplPillar = (btn.dataset.tp as PillarId | "all") || "all";
        renderTemplatesPanel(panel);
      });
    });

    panel.querySelectorAll<HTMLButtonElement>("[data-copy-tpl]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tpl = TEMPLATES.find((x) => x.id === btn.dataset.copyTpl);
        if (tpl) void copyText(tpl.content, btn);
      });
    });
  }

  render();
}
