export type PillarId = "slr" | "design" | "experiment" | "writing";

export type ModuleCategory =
  | "Quy trình SLR"
  | "Thiết kế & Proposal"
  | "Thực nghiệm & Dữ liệu"
  | "Viết bài báo §1–§7"
  | "Văn phong AI & Đạo văn"
  | "Hạ tầng & Đọc thêm";

export type DiagramId =
  | "rbl-pipeline"
  | "prisma-flow"
  | "pico-map"
  | "threshold-tree"
  | "four-runs"
  | "api-retry";

export interface Pillar {
  id: PillarId;
  label: string;
  shortLabel: string;
  bg: string;
  fg: string;
  chipBg: string;
  chipFg: string;
  motif: string;
  desc: string;
  bitmap: string[];
}

export interface Principle {
  num: string;
  title: string;
  rule: string;
  violation: string;
}

export interface PhaseStep {
  code: string;
  title: string;
  owner: string;
  summary: string;
  output: string;
  pillar: PillarId;
  moduleId: string;
}

export interface Phase {
  id: string;
  num: string;
  code: string;
  deliverable: string;
  shortLabel: string;
  title: string;
  tagline: string;
  goal: string;
  effort: string;
  diagramId: DiagramId;
  steps: PhaseStep[];
  deliverables: string[];
  gates: string[];
  aiPolicy: string;
  pitfalls: string[];
}

export interface Role {
  id: string;
  code: string;
  name: string;
  viName: string;
  pillar: PillarId;
  summary: string;
  ruleNote?: string;
  paperSections: string[];
  phaseTasks: { phase: string; tasks: string }[];
  portrait: {
    pal: [string, string, string, string];
    rows: string[];
  };
}

export type ContentBlock =
  | { type: "prose"; heading?: string; paragraphs: string[] }
  | { type: "list"; heading?: string; ordered?: boolean; items: string[] }
  | { type: "table"; heading?: string; caption?: string; headers: string[]; rows: string[][] }
  | {
      type: "compare";
      heading?: string;
      badLabel?: string;
      bad: string;
      goodLabel?: string;
      good: string;
      note?: string;
    }
  | {
      type: "quote";
      heading: string;
      intro?: string;
      items: { role: string; text: string; source: string }[];
      sourcesNote?: string;
    }
  | { type: "callout"; kind: "note" | "warn" | "reviewer"; title: string; body: string; items?: string[] }
  | { type: "code"; heading?: string; lang: string; code: string; caption?: string }
  | { type: "diagram"; id: DiagramId; caption: string };

export interface KnowledgeModule {
  id: string;
  code: string;
  phase: string;
  pillar: PillarId;
  category: ModuleCategory;
  roles: string[];
  title: string;
  subtitle: string;
  hasReviewerUpdate?: boolean;
  summary: string;
  blocks: ContentBlock[];
}

export interface GlossaryItem {
  term: string;
  group: "Câu hỏi nghiên cứu" | "Tìm & lọc tài liệu" | "Kiểm chứng & Thiết kế" | "Thực nghiệm & Thống kê" | "Quy tắc liêm chính";
  meaning: string;
  where: string;
}

export interface StatOption {
  id: string;
  dataType: "continuous" | "binary" | "correlation";
  design: "threshold" | "paired2" | "indep2" | "multi3";
  testName: string;
  h0: string;
  h1: string;
  effectSize: string;
  effectScale: string;
  example: string;
  caution: string;
}

export interface TemplateItem {
  id: string;
  title: string;
  filename: string;
  pillar: PillarId;
  lang: string;
  desc: string;
  content: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  tag?: string;
}

export interface ChecklistGroup {
  id: string;
  code: string;
  title: string;
  pillar: PillarId;
  desc: string;
  items: ChecklistItem[];
}
