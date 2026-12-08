import "./styles.css";
import { NAV_ITEMS } from "./data/coreData";
import { initCursorTrail, playWipe, renderLogoSvg } from "./graphics";
import { esc, hideTip, registerCleanup, runCleanups, saveMotion, state } from "./state";
import { renderChecklistsView } from "./views/checklistsView";
import { renderHomeView } from "./views/homeView";
import { renderModulesView } from "./views/modulesView";
import { renderRoadmapView } from "./views/roadmapView";
import { renderRolesView } from "./views/rolesView";
import { renderToolsView } from "./views/toolsView";
import { renderWorkbenchView } from "./views/workbenchView";

const header = document.getElementById("site-header") as HTMLElement;
const mobileMenu = document.getElementById("mobile-menu") as HTMLElement;
const main = document.getElementById("app-main") as HTMLElement;
const footer = document.getElementById("site-footer") as HTMLElement;
const topBtn = document.getElementById("top-btn") as HTMLButtonElement;

let menuOpen = false;
let currentRouteKey = "";

function parseHash(): { path: string; segments: string[]; query: URLSearchParams } {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [pathPart, queryPart = ""] = raw.split("?");
  const normalized = pathPart.startsWith("/") ? pathPart : `/${pathPart}`;
  const segments = normalized.split("/").filter(Boolean);
  return {
    path: normalized,
    segments,
    query: new URLSearchParams(queryPart)
  };
}

function setMenuOpen(open: boolean): void {
  menuOpen = open;
  mobileMenu.classList.toggle("is-open", open);
  document.documentElement.classList.toggle("menu-open", open);
  const toggleBtn = header.querySelector<HTMLButtonElement>("#menu-toggle");
  if (toggleBtn) {
    toggleBtn.setAttribute("aria-expanded", String(open));
    toggleBtn.textContent = open ? "Đóng ✕" : "Menu ☰";
  }
}

function renderChrome(): void {
  const { segments } = parseHash();
  const rootSeg = segments[0] ? `#/${segments[0]}` : "#/";

  header.innerHTML = `
    <div class="container site-header__inner">
      <a href="#/" class="brand-link" aria-label="RBL/05 — Trang chủ Cẩm nang Nghiên cứu Thực nghiệm">
        ${renderLogoSvg()}
        <span class="brand-sub t-mono">Cẩm nang NCKH Thực nghiệm</span>
      </a>

      <nav class="site-nav" aria-label="Điều hướng chính">
        ${NAV_ITEMS.map(
          (item) => `
          <a href="${item.href}" class="site-nav__link ${rootSeg === item.href ? "is-active" : ""}">
            ${esc(item.label)}
          </a>
        `
        ).join("")}
      </nav>

      <div class="header-actions">
        <button type="button" class="motion-btn t-mono" id="motion-toggle" aria-pressed="${state.motionOn}">
          Chuyển động: ${state.motionOn ? "bật" : "tắt"}
        </button>
        <a href="#/checklists" class="btn btn--sm header-cta">Checklist 42 cổng</a>
        <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="${menuOpen}" aria-controls="mobile-menu">
          ${menuOpen ? "Đóng ✕" : "Menu ☰"}
        </button>
      </div>
    </div>
  `;

  mobileMenu.innerHTML = `
    <nav class="mobile-menu__links" aria-label="Điều hướng di động">
      <a href="#/" class="mobile-menu__link ${rootSeg === "#/" ? "is-active" : ""}">
        <span>Trang chủ</span>
        <span class="t-mono t-small">00</span>
      </a>
      ${NAV_ITEMS.map(
        (item, idx) => `
        <a href="${item.href}" class="mobile-menu__link ${rootSeg === item.href ? "is-active" : ""}">
          <span>${esc(item.label)}</span>
          <span class="t-mono t-small">${String(idx + 1).padStart(2, "0")}</span>
        </a>
      `
      ).join("")}
    </nav>
    <div class="mobile-menu__foot">
      <button type="button" class="btn btn--sm" id="mobile-motion-toggle">
        Chuyển động: ${state.motionOn ? "bật" : "tắt"}
      </button>
      <span class="t-micro t-mono">RBL/05 · EVIDENCE-BASED · NO HARKING</span>
    </div>
  `;

  footer.innerHTML = `
    <div class="container">
      <div class="footer-wordmark">${renderLogoSvg()}</div>

      <div class="footer-grid">
        <div>
          <div class="t-micro t-mono" style="margin-bottom:8px;">CẨM NANG QUY TRÌNH NGHIÊN CỨU THỰC NGHIỆM</div>
          <p class="t-body" style="color:#FFFFFF;max-width:44ch;">
            Tài liệu tham khảo chuẩn hóa 5 giai đoạn từ Tổng quan tài liệu hệ thống (SLR), kiểm chứng phản chứng RQ, Proposal 8 mục, thực nghiệm Pilot/Full đến bài báo khoa học §1–§7 và kiểm soát văn phong AI.
          </p>
        </div>

        <div>
          <div class="t-micro t-mono">ĐIỀU HƯỚNG</div>
          <ul class="footer-links t-small">
            <li><a href="#/">Tổng quan</a></li>
            <li><a href="#/roadmap">Lộ trình 5 Giai đoạn</a></li>
            <li><a href="#/roles">5 Vai trò &amp; Repo</a></li>
            <li><a href="#/modules">18 Chuyên đề Kiến thức</a></li>
          </ul>
        </div>

        <div>
          <div class="t-micro t-mono">CÔNG CỤ THỰC HÀNH</div>
          <ul class="footer-links t-small">
            <li><a href="#/tools?tab=stats">Chọn Kiểm định &amp; Effect Size</a></li>
            <li><a href="#/tools?tab=calc">Dự toán Chi phí API</a></li>
            <li><a href="#/tools?tab=glossary">Từ điển 30 Thuật ngữ</a></li>
            <li><a href="#/tools?tab=templates">17 Mẫu File &amp; Code</a></li>
            <li><a href="#/checklists">6 Bộ Checklist (42 mục)</a></li>
            <li><a href="#/workbench">Xưởng PICO &amp; Thẻ PNG</a></li>
          </ul>
        </div>

        <div>
          <div class="t-micro t-mono">5 NGUYÊN TẮC BẤT DI BẤT DỊCH</div>
          <ul class="footer-links t-small t-mono" style="color:#FFFFFF;">
            <li>01 · Evidence-based</li>
            <li>02 · No HARKing</li>
            <li>03 · Reproducibility</li>
            <li>04 · Pilot bắt buộc</li>
            <li>05 · Empty = INVALID</li>
          </ul>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding-top:var(--s4);">
        <span class="t-micro t-mono">RBL/05 · CẨM NANG NCKH THỰC NGHIỆM TỔNG QUÁT</span>
        <span class="t-micro t-mono">LR ≠ MS · TẬP CHÍNH THỨC NIÊM PHONG · CLAIM → EVIDENCE → WARRANT</span>
      </div>

      <div class="footer-stairs" aria-hidden="true">
        ${Array.from({ length: 16 }, (_, i) => `<span style="height:${Math.round(((i + 1) / 16) * 28)}px;"></span>`).join("")}
      </div>
    </div>
  `;

  header.querySelector<HTMLButtonElement>("#menu-toggle")?.addEventListener("click", () => {
    setMenuOpen(!menuOpen);
  });

  const bindMotionBtn = (el: HTMLButtonElement | null) => {
    el?.addEventListener("click", () => {
      saveMotion(!state.motionOn);
      renderChrome();
      route(false);
    });
  };
  bindMotionBtn(header.querySelector<HTMLButtonElement>("#motion-toggle"));
  bindMotionBtn(mobileMenu.querySelector<HTMLButtonElement>("#mobile-motion-toggle"));

  mobileMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setMenuOpen(false));
  });
}

function setupObservers(): void {
  // Surface sync for fixed header
  const sections = Array.from(main.querySelectorAll<HTMLElement>("[data-surface]"));
  if (sections.length) {
    const firstSurface = sections[0].dataset.surface || "sodium";
    header.dataset.surface = firstSurface;

    const surfObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const s = (entry.target as HTMLElement).dataset.surface;
            if (s) header.dataset.surface = s;
          }
        }
      },
      { rootMargin: "-64px 0px -85% 0px", threshold: 0 }
    );
    sections.forEach((sec) => surfObs.observe(sec));
    registerCleanup(() => surfObs.disconnect());
  }

  // Stepped reveal
  const reveals = Array.from(main.querySelectorAll<HTMLElement>(".reveal"));
  if (reveals.length) {
    if (!state.motionOn) {
      reveals.forEach((r) => r.classList.add("is-shown"));
    } else {
      const revObs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-shown");
              revObs.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.08 }
      );
      reveals.forEach((r) => revObs.observe(r));
      registerCleanup(() => revObs.disconnect());
    }
  }
}

function mountCurrentRoute(): void {
  runCleanups();
  hideTip();
  setMenuOpen(false);

  const { segments, query } = parseHash();
  const [first, second] = segments;

  if (!first) {
    renderHomeView(main);
  } else if (first === "roadmap") {
    renderRoadmapView(main, query);
  } else if (first === "roles") {
    renderRolesView(main, second);
  } else if (first === "modules") {
    renderModulesView(main, query, second);
  } else if (first === "tools") {
    renderToolsView(main, query);
  } else if (first === "checklists") {
    renderChecklistsView(main);
  } else if (first === "workbench") {
    renderWorkbenchView(main);
  } else {
    main.innerHTML = `
      <section class="sec" data-surface="sodium">
        <div class="container">
          <div class="t-micro t-mono" style="margin-bottom:8px;">404 · KHÔNG TÌM THẤY TRANG</div>
          <h1 class="t-h1" style="margin-bottom:16px;">Đường dẫn này không tồn tại trong cẩm nang</h1>
          <a href="#/" class="btn">← Về trang chủ RBL/05</a>
        </div>
      </section>
    `;
  }

  renderChrome();
  setupObservers();
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
}

function route(withWipe = true): void {
  const { path } = parseHash();
  const changed = path !== currentRouteKey;
  currentRouteKey = path;
  if (withWipe && changed) {
    playWipe(mountCurrentRoute);
  } else {
    mountCurrentRoute();
  }
}

// Bootstrap
saveMotion(state.motionOn);
initCursorTrail();

window.addEventListener("hashchange", () => route(true));
window.addEventListener("scroll", () => {
  topBtn.classList.toggle("is-visible", window.scrollY > 360);
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuOpen) setMenuOpen(false);
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: state.motionOn ? "smooth" : "auto" });
});

route(false);
