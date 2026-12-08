import {
  AMENDMENT_RULES,
  COMMIT_CONVENTIONS,
  DOWNSCOPE_PROTOCOL,
  FINAL_DELIVERABLES_TABLE,
  REPO_STRUCTURE,
  ROLE_MERGING_RULES,
  ROLES
} from "../data/coreData";
import { initPortraitCanvas } from "../graphics";
import { copyText, esc, getPillar, getRole } from "../state";

export function renderRolesView(main: HTMLElement, roleId?: string): void {
  if (roleId) {
    renderRoleDetail(main, roleId);
    return;
  }

  main.innerHTML = `
    <section class="sec sec--tight" data-surface="sodium">
      <div class="container">
        <div class="t-micro t-mono" style="margin-bottom:8px;">RBL-0 · TỔ CHỨC NHÓM &amp; QUẢN TRỊ KHO MÃ</div>
        <h1 class="t-h1" style="margin-bottom:14px;">5 Vai trò, Quy tắc Gộp &amp; Quản trị Dự án</h1>
        <p class="t-lead measure">
          Mỗi thành viên chịu trách nhiệm một mảng công việc và phần bài báo cụ thể, kết hợp kiểm soát chéo độc lập giữa người chạy thực nghiệm (LR) và người phân tích thống kê (MS).
        </p>
      </div>
    </section>

    <section class="sec" data-surface="paper">
      <div class="container">
        <aside class="callout-box callout-box--warn" style="margin-bottom:var(--s5);">
          <div class="callout-box__head">
            <span class="tag tag--solid t-mono" style="background:#FF5A5A;color:#0A0A0A;">NGUYÊN TẮC TÁCH BIỆT</span>
            <h2 class="t-h3">LR (Vận hành Thực nghiệm) và MS (Đo lường &amp; Thống kê) tuyệt đối không cùng một người</h2>
          </div>
          <p class="t-body">
            Người viết script gọi API/công cụ không tự chấm và tự chạy kiểm định trên đầu ra của mình. Khi phát sinh tranh chấp về dữ liệu lỗi hay ngưỡng đánh giá, PL điều phối giải quyết dựa trên Proposal đã khóa và ghi lại toàn bộ vào notes.md.
          </p>
        </aside>

        <div class="roles-grid" style="margin-bottom:var(--s7);">
          ${ROLES.map((r) => {
            const pil = getPillar(r.pillar);
            return `
              <a href="#/roles/${esc(r.id)}" class="role-card">
                <div class="role-card__canvas-wrap">
                  <canvas class="role-card__canvas" data-portrait="${esc(r.id)}" aria-label="Chân dung pixel vai trò ${esc(r.code)}"></canvas>
                </div>
                <div class="role-card__body">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                    <span class="tag tag--solid t-mono" style="background:${pil.chipBg};color:${pil.chipFg};">${esc(r.code)}</span>
                    <span class="t-micro t-mono">Chi tiết →</span>
                  </div>
                  <h3 class="t-h3 role-card__title">${esc(r.viName)}</h3>
                  <div class="t-micro t-mono t-muted">${esc(r.name)}</div>
                  <p class="t-small" style="margin-top:4px;">${esc(r.summary)}</p>
                  <div style="margin-top:auto;padding-top:10px;border-top:1px solid rgba(10,10,10,0.18);">
                    <div class="t-micro t-mono t-muted">Phần bài báo phụ trách:</div>
                    <div class="t-small" style="font-weight:600;margin-top:2px;">${esc(r.paperSections.join(" · "))}</div>
                  </div>
                </div>
              </a>
            `;
          }).join("")}
        </div>

        <!-- Role merging & Authorship -->
        <div class="grid" style="row-gap:var(--s5);margin-bottom:var(--s6);">
          <div class="span-full lg-span-7">
            <h2 class="t-h2" style="margin-bottom:14px;">Quy tắc gộp vai trò theo quy mô nhóm</h2>
            <div class="table-scroll">
              <table class="data-table">
                <thead>
                  <tr>
                    <th scope="col">Quy mô nhóm</th>
                    <th scope="col">Phân bổ vai trò (giữ vững LR ≠ MS)</th>
                  </tr>
                </thead>
                <tbody>
                  ${ROLE_MERGING_RULES.map(
                    ([size, rule]) => `<tr><td style="font-weight:600;white-space:nowrap;">${esc(size)}</td><td>${esc(rule)}</td></tr>`
                  ).join("")}
                </tbody>
              </table>
            </div>
          </div>

          <div class="span-full lg-span-5 box box--strong" style="background:#FAFAFA;">
            <div class="t-micro t-mono" style="margin-bottom:8px;">QUYỀN TÁC GIẢ · authorship.md</div>
            <h3 class="t-h3" style="margin-bottom:10px;">Thỏa thuận đóng góp trước khi viết bài</h3>
            <p class="t-body" style="margin-bottom:12px;">
              Nhóm tạo file <code class="t-mono">team-synthesis/authorship.md</code> từ đầu dự án, thống nhất thứ tự tác giả dựa trên đóng góp thực tế (khởi xướng thiết kế, chạy thực nghiệm, phân tích thống kê, viết bản thảo), và xác nhận lại trước khi nộp bài báo cuối cùng.
            </p>
            <p class="t-small t-muted">
              Mọi thành viên đứng tên tác giả đều phải đọc toàn văn bản nộp cuối và đủ khả năng trả lời Q&amp;A tổng thể khi bảo vệ.
            </p>
          </div>
        </div>

        <!-- Downscope & Amendment -->
        <div style="margin-bottom:var(--s6);">
          <h2 class="t-h2" style="margin-bottom:14px;">Downscope Protocol (Thu hẹp phạm vi có kỷ luật)</h2>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th scope="col">Tình huống rủi ro</th>
                  <th scope="col">Phương án thu hẹp chuẩn</th>
                  <th scope="col">Người thực hiện</th>
                  <th scope="col">Thủ tục ghi nhận</th>
                </tr>
              </thead>
              <tbody>
                ${DOWNSCOPE_PROTOCOL.map(
                  (row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`
                ).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div style="margin-bottom:var(--s6);">
          <h2 class="t-h2" style="margin-bottom:14px;">Quy tắc Xin điều chỉnh Đề cương (Amendment)</h2>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th scope="col">Loại thay đổi sau khi Proposal đã khóa</th>
                  <th scope="col">Yêu cầu thủ tục</th>
                </tr>
              </thead>
              <tbody>
                ${AMENDMENT_RULES.map(
                  ([chg, req]) => `<tr><td>${esc(chg)}</td><td style="font-weight:600;">${esc(req)}</td></tr>`
                ).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Repo structure & Commit conventions -->
        <div class="grid" style="row-gap:var(--s5);">
          <div class="span-full lg-span-7">
            <h2 class="t-h2" style="margin-bottom:14px;">Cấu trúc Kho GitHub Chuẩn</h2>
            <div class="code-block">
              <div class="code-block__head">
                <span class="t-micro t-mono">GITHUB REPOSITORY TREE</span>
                <button type="button" class="code-copy-btn" id="copy-repo-btn">Sao chép cây thư mục</button>
              </div>
              <pre><code id="repo-tree-code">${esc(REPO_STRUCTURE)}</code></pre>
            </div>
          </div>

          <div class="span-full lg-span-5">
            <h2 class="t-h2" style="margin-bottom:14px;">Quy ước Commit Message</h2>
            <div class="table-scroll">
              <table class="data-table">
                <thead>
                  <tr>
                    <th scope="col">Mốc công việc</th>
                    <th scope="col">Mẫu thông điệp Commit</th>
                  </tr>
                </thead>
                <tbody>
                  ${COMMIT_CONVENTIONS.map(
                    ([step, msg]) => `<tr><td style="font-weight:600;">${esc(step)}</td><td class="t-mono t-micro">${esc(msg)}</td></tr>`
                  ).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div style="margin-top:var(--s6);">
          <h2 class="t-h2" style="margin-bottom:14px;">7 Hạng mục Bắt buộc trong Gói Bàn giao Cuối cùng</h2>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th scope="col" style="width:220px;">Hạng mục</th>
                  <th scope="col">Tệp tin &amp; Yêu cầu bắt buộc</th>
                </tr>
              </thead>
              <tbody>
                ${FINAL_DELIVERABLES_TABLE.map(
                  ([item, files]) => `<tr><td style="font-weight:600;">${esc(item)}</td><td>${esc(files)}</td></tr>`
                ).join("")}
              </tbody>
            </table>
          </div>
          <p class="t-small t-muted" style="margin-top:10px;">
            <strong>Tuyệt đối không nộp lên repo:</strong> API key, file <code class="t-mono">.env</code>, file lớn hơn 100 MB (khai báo trong <code class="t-mono">.gitignore</code>), file cache (<code class="t-mono">__pycache__/</code>, <code class="t-mono">.DS_Store</code>).
          </p>
        </div>
      </div>
    </section>
  `;

  main.querySelectorAll<HTMLCanvasElement>("[data-portrait]").forEach((cv) => {
    const r = getRole(cv.dataset.portrait || "");
    if (r) initPortraitCanvas(cv, r);
  });

  const copyBtn = main.querySelector<HTMLButtonElement>("#copy-repo-btn");
  copyBtn?.addEventListener("click", () => {
    void copyText(REPO_STRUCTURE, copyBtn);
  });
}

function renderRoleDetail(main: HTMLElement, roleId: string): void {
  const role = getRole(roleId);
  if (!role) {
    main.innerHTML = `
      <section class="sec" data-surface="paper">
        <div class="container">
          <h1 class="t-h1" style="margin-bottom:12px;">Không tìm thấy vai trò</h1>
          <a href="#/roles" class="btn">← Quay lại danh sách 5 Vai trò</a>
        </div>
      </section>
    `;
    return;
  }

  const idx = ROLES.findIndex((r) => r.id === role.id);
  const prevRole = ROLES[(idx - 1 + ROLES.length) % ROLES.length];
  const nextRole = ROLES[(idx + 1) % ROLES.length];
  const pil = getPillar(role.pillar);

  main.innerHTML = `
    <section class="sec sec--tight" data-surface="sodium">
      <div class="container">
        <div style="margin-bottom:14px;">
          <a href="#/roles" class="btn btn--xs btn--ghost">← Tất cả 5 Vai trò</a>
        </div>
        <div class="grid" style="row-gap:var(--s5);align-items:center;">
          <div class="span-full md-span-3 lg-span-4">
            <div class="box box--strong" style="padding:12px;background:#0A0A0A;">
              <canvas id="role-detail-canvas" class="role-card__canvas" style="aspect-ratio:1/1;" aria-label="Chân dung pixel vai trò ${esc(role.code)}"></canvas>
            </div>
            <div class="filter-bar" style="margin-top:12px;" role="group" aria-label="Độ phân giải lưới pixel">
              <span class="t-micro t-mono">Độ mịn lưới:</span>
              <button type="button" class="filter-btn is-active" data-res="1">32×32 (1×)</button>
              <button type="button" class="filter-btn" data-res="2">16×16 (2×)</button>
              <button type="button" class="filter-btn" data-res="4">8×8 (4×)</button>
            </div>
          </div>

          <div class="span-full md-span-5 lg-span-8">
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <span class="tag tag--solid t-mono" style="background:${pil.chipBg};color:${pil.chipFg};">${esc(role.code)}</span>
              <span class="tag t-mono">Trụ cột chính: ${esc(pil.label)}</span>
            </div>
            <h1 class="t-display" style="margin-bottom:8px;">${esc(role.viName)}</h1>
            <div class="t-h3 t-mono t-muted" style="margin-bottom:16px;">${esc(role.name)}</div>
            <p class="t-lead measure">${esc(role.summary)}</p>

            ${
              role.ruleNote
                ? `<aside class="callout-box callout-box--warn" style="margin-top:var(--s4);">
                    <p class="t-body" style="font-weight:600;">${esc(role.ruleNote)}</p>
                  </aside>`
                : ""
            }
          </div>
        </div>
      </div>
    </section>

    <section class="sec" data-surface="paper">
      <div class="container">
        <div class="grid" style="row-gap:var(--s5);">
          <div class="span-full lg-span-4">
            <div class="box box--strong" style="background:#FAFAFA;">
              <div class="t-micro t-mono" style="margin-bottom:8px;">TRÁCH NHIỆM BÀI BÁO</div>
              <h2 class="t-h3" style="margin-bottom:14px;">Các mục chính phụ trách</h2>
              <ul class="bullet-list">
                ${role.paperSections
                  .map((s) => `<li class="t-body"><span class="bullet-list__mark">▪</span><span>${esc(s)}</span></li>`)
                  .join("")}
              </ul>
            </div>
          </div>

          <div class="span-full lg-span-8">
            <h2 class="t-h2" style="margin-bottom:16px;">Lộ trình đầu việc xuyên suốt 5 Giai đoạn</h2>
            <div class="table-scroll">
              <table class="data-table">
                <thead>
                  <tr>
                    <th scope="col" style="width:160px;">Giai đoạn</th>
                    <th scope="col">Đầu việc trọng tâm của ${esc(role.code)}</th>
                  </tr>
                </thead>
                <tbody>
                  ${role.phaseTasks
                    .map(
                      (pt) => `<tr><td class="t-mono" style="font-weight:700;">${esc(pt.phase)}</td><td>${esc(pt.tasks)}</td></tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:var(--s6);padding-top:var(--s4);border-top:var(--rule-strong);">
          <a href="#/roles/${esc(prevRole.id)}" class="btn btn--ghost">← ${esc(prevRole.code)} · ${esc(prevRole.viName)}</a>
          <a href="#/roles/${esc(nextRole.id)}" class="btn">${esc(nextRole.code)} · ${esc(nextRole.viName)} →</a>
        </div>
      </div>
    </section>
  `;

  const cv = main.querySelector<HTMLCanvasElement>("#role-detail-canvas");
  if (cv) {
    const ctrl = initPortraitCanvas(cv, role, { scale: 1 });
    main.querySelectorAll<HTMLButtonElement>("[data-res]").forEach((btn) => {
      btn.addEventListener("click", () => {
        main.querySelectorAll("[data-res]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        ctrl.setScale(Number(btn.dataset.res) || 1);
      });
    });
  }
}
