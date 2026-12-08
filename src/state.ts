import { PILLARS, ROLES, TOKENS } from "./data/coreData";
import { MODULES_PART_1 } from "./data/modulesData1";
import { MODULES_PART_2 } from "./data/modulesData2";
import { CHECKLIST_GROUPS } from "./data/toolsData";
import type { KnowledgeModule, Pillar, PillarId, Role } from "./data/types";

export const ALL_MODULES: KnowledgeModule[] = [...MODULES_PART_1, ...MODULES_PART_2];

export interface PicoState {
  title: string;
  p: string;
  i: string;
  c: string;
  o: string;
  theme: PillarId;
  pixels: string[]; // 256 hex colors or ""
}

const DEFAULT_SPRITE: string[] = (() => {
  const arr = new Array<string>(256).fill("");
  const pattern = [
    "................",
    "....########....",
    "...#........#...",
    "..#..##..##..#..",
    "..#..##..##..#..",
    "..#..........#..",
    "..#..######..#..",
    "..#..#....#..#..",
    "...#........#...",
    "....########....",
    "......####......",
    "....##....##....",
    "...#........#...",
    "...##########...",
    "................",
    "................"
  ];
  for (let r = 0; r < 16; r++) {
    for (let c = 0; c < 16; c++) {
      if (pattern[r][c] === "#") {
        arr[r * 16 + c] = r < 10 ? TOKENS.blue : TOKENS.pink;
      }
    }
  }
  return arr;
})();

const DEFAULT_PICO: PicoState = {
  title: "Đánh giá sinh kiểm thử đơn vị bằng LLM",
  p: "unit test generation OR Java methods OR Python functions",
  i: "large language model OR GPT-4o mini OR DeepSeek",
  c: "EvoSuite OR human-written test suite",
  o: "mutation score OR branch coverage OR compilation rate",
  theme: "design",
  pixels: DEFAULT_SPRITE
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in sandboxed iframes
  }
}

const prefersReduced =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const state = {
  motionOn: readJson<boolean>("rbl05.motion", !prefersReduced),
  bookmarks: new Set<string>(readJson<string[]>("rbl05.bookmarks", [])),
  checklists: new Set<string>(readJson<string[]>("rbl05.checklists", [])),
  pico: readJson<PicoState>("rbl05.pico", DEFAULT_PICO),
  cleanups: [] as (() => void)[]
};

export function saveMotion(on: boolean): void {
  state.motionOn = on;
  writeJson("rbl05.motion", on);
  document.documentElement.classList.toggle("motion-on", on);
}

export function toggleBookmark(moduleId: string): boolean {
  if (state.bookmarks.has(moduleId)) {
    state.bookmarks.delete(moduleId);
  } else {
    state.bookmarks.add(moduleId);
  }
  writeJson("rbl05.bookmarks", Array.from(state.bookmarks));
  return state.bookmarks.has(moduleId);
}

export function toggleChecklistItem(itemId: string): boolean {
  if (state.checklists.has(itemId)) {
    state.checklists.delete(itemId);
  } else {
    state.checklists.add(itemId);
  }
  writeJson("rbl05.checklists", Array.from(state.checklists));
  return state.checklists.has(itemId);
}

export function resetChecklists(): void {
  state.checklists.clear();
  writeJson("rbl05.checklists", []);
}

export function savePico(next: Partial<PicoState>): void {
  state.pico = { ...state.pico, ...next };
  writeJson("rbl05.pico", state.pico);
}

export function resetPicoSprite(): void {
  savePico({ pixels: [...DEFAULT_SPRITE] });
}

export function clearPicoSprite(): void {
  savePico({ pixels: new Array<string>(256).fill("") });
}

export function getChecklistProgress(): { done: number; total: number; pct: number } {
  let total = 0;
  let done = 0;
  for (const g of CHECKLIST_GROUPS) {
    for (const item of g.items) {
      total++;
      if (state.checklists.has(item.id)) done++;
    }
  }
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

export function getPillar(id: PillarId): Pillar {
  return PILLARS.find((p) => p.id === id) || PILLARS[0];
}

export function getRole(id: string): Role | undefined {
  return ROLES.find((r) => r.id === id);
}

export function getModule(id: string): KnowledgeModule | undefined {
  return ALL_MODULES.find((m) => m.id === id);
}

export function registerCleanup(fn: () => void): void {
  state.cleanups.push(fn);
}

export function runCleanups(): void {
  while (state.cleanups.length) {
    const fn = state.cleanups.pop();
    try {
      fn?.();
    } catch {
      // ignore cleanup errors
    }
  }
}

export function esc(input: string): string {
  return String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function highlightText(text: string, query: string): string {
  const safe = esc(text);
  const q = query.trim();
  if (!q) return safe;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`(${escaped})`, "gi");
  return safe.replace(re, `<mark class="hl">$1</mark>`);
}

export async function copyText(text: string, btn?: HTMLElement | null): Promise<boolean> {
  let ok = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch {
    ok = false;
  }
  if (!ok) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand("copy");
      ta.remove();
    } catch {
      ok = false;
    }
  }
  if (btn) {
    const orig = btn.dataset.origLabel || btn.textContent || "Sao chép";
    btn.dataset.origLabel = orig;
    btn.textContent = ok ? "Đã sao chép ✓" : "Không thể sao chép";
    btn.classList.add("is-copied");
    window.setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove("is-copied");
    }, 1800);
  }
  return ok;
}

// Tooltip singleton
export function showTip(text: string, x: number, y: number): void {
  const el = document.getElementById("tip");
  if (!el) return;
  el.textContent = text;
  const maxX = window.innerWidth - 316;
  const maxY = window.innerHeight - 96;
  el.style.left = `${Math.max(12, Math.min(x + 14, maxX))}px`;
  el.style.top = `${Math.max(12, Math.min(y + 14, maxY))}px`;
  el.classList.add("is-on");
}

export function hideTip(): void {
  const el = document.getElementById("tip");
  if (!el) return;
  el.classList.remove("is-on");
}
