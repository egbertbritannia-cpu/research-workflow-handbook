import type { Pillar, Principle, Phase, Role } from "./types";

export const TOKENS = {
  sodium: "#F3ACF0",
  ink: "#0A0A0A",
  paper: "#FFFFFF",
  blue: "#2370E8",
  pink: "#D873B3",
  green: "#2BA676",
  lavender: "#A98BF7",
  coral: "#FF5A5A",
  mint: "#22C98A"
} as const;

export const TRACK_COLORS = [
  TOKENS.pink,
  TOKENS.green,
  TOKENS.lavender,
  TOKENS.blue
] as const;

export const NAV_ITEMS = [
  { label: "Lộ trình", href: "#/roadmap" },
  { label: "Vai trò", href: "#/roles" },
  { label: "Kiến thức", href: "#/modules" },
  { label: "Công cụ", href: "#/tools" },
  { label: "Checklist", href: "#/checklists" },
  { label: "Xưởng PICO", href: "#/workbench" }
];

export const HERO_CYCLE = [
  {
    desktop: "RBL/05",
    mobile: ["RBL", "/05"],
    caption: "(Nhấn vào khung chữ để đổi khung hình · Quy trình 5 giai đoạn Nghiên cứu Thực nghiệm)"
  },
  {
    desktop: "PICO",
    mobile: ["PI", "CO"],
    caption: "(Population · Intervention · Comparison · Outcome — 4 mảnh cấu tạo mọi RQ)"
  },
  {
    desktop: "PRISMA",
    mobile: ["PRI", "SMA"],
    caption: "(Phễu sàng lọc 2 vòng tách biệt khỏi nhánh Snowballing lùi & tiến)"
  },
  {
    desktop: "H0/H1",
    mobile: ["H0", "/H1"],
    caption: "(Kiểm định thống kê, p-value chính xác, Effect Size & khoảng tin cậy 95%)"
  },
  {
    desktop: "D1-D5",
    mobile: ["D1", "-D5"],
    caption: "(Từ tổng quan tài liệu SLR đến bài báo chuẩn quốc tế & gói tái lập)"
  }
];

// 7x9 bitmap font (regular + bold) for Hero Canvas, Stats, and Day/Phase numbers
export const GLYPHS: Record<string, string[]> = {
  "0": [".#####.", "#.....#", "#....##", "#...#.#", "#..#..#", "#.#...#", "##....#", "#.....#", ".#####."],
  "1": ["...#...", "..##...", ".#.#...", "...#...", "...#...", "...#...", "...#...", "...#...", ".#####."],
  "2": [".#####.", "#.....#", "......#", ".....#.", "...##..", "..#....", ".#.....", "#......", "#######"],
  "3": [".#####.", "#.....#", "......#", "......#", "..####.", "......#", "......#", "#.....#", ".#####."],
  "4": ["....##.", "...#.#.", "..#..#.", ".#...#.", "#....#.", "#######", ".....#.", ".....#.", ".....#."],
  "5": ["#######", "#......", "#......", "######.", "......#", "......#", "......#", "#.....#", ".#####."],
  "6": ["..####.", ".#.....", "#......", "#......", "######.", "#.....#", "#.....#", "#.....#", ".#####."],
  "7": ["#######", "......#", ".....#.", "....#..", "...#...", "...#...", "..#....", "..#....", "..#...."],
  "8": [".#####.", "#.....#", "#.....#", "#.....#", ".#####.", "#.....#", "#.....#", "#.....#", ".#####."],
  "9": [".#####.", "#.....#", "#.....#", "#.....#", ".######", "......#", "......#", ".....#.", ".####.."],
  "/": ["....##", "....#.", "....#.", "...#..", "...#..", "..#...", "..#...", ".#....", "##...."],
  "-": [".....", ".....", ".....", ".....", "#####", ".....", ".....", ".....", "....."],
  "+": [".....", ".....", "..#..", "..#..", "#####", "..#..", "..#..", ".....", "....."],
  ":": [".", ".", "#", ".", ".", ".", "#", ".", "."],
  ".": [".", ".", ".", ".", ".", ".", ".", ".", "#"],
  " ": ["...", "...", "...", "...", "...", "...", "...", "...", "..."],
  "A": ["..###..", ".#...#.", "#.....#", "#.....#", "#.....#", "#######", "#.....#", "#.....#", "#.....#"],
  "B": ["######.", "#.....#", "#.....#", "#.....#", "######.", "#.....#", "#.....#", "#.....#", "######."],
  "C": [".#####.", "#.....#", "#......", "#......", "#......", "#......", "#......", "#.....#", ".#####."],
  "D": ["#####..", "#....#.", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#....#.", "#####.."],
  "E": ["#######", "#......", "#......", "#......", "######.", "#......", "#......", "#......", "#######"],
  "H": ["#.....#", "#.....#", "#.....#", "#.....#", "#######", "#.....#", "#.....#", "#.....#", "#.....#"],
  "I": [".#####.", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", ".#####."],
  "L": ["#......", "#......", "#......", "#......", "#......", "#......", "#......", "#......", "#######"],
  "M": ["#.....#", "##...##", "#.#.#.#", "#..#..#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#"],
  "O": [".#####.", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", ".#####."],
  "P": ["######.", "#.....#", "#.....#", "#.....#", "######.", "#......", "#......", "#......", "#......"],
  "R": ["######.", "#.....#", "#.....#", "#.....#", "######.", "#...#..", "#....#.", "#.....#", "#.....#"],
  "S": [".#####.", "#.....#", "#......", "#......", ".#####.", "......#", "......#", "#.....#", ".#####."],
  "T": ["#######", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", "...#..."],
  "Y": ["#.....#", "#.....#", ".#...#.", "..#.#..", "...#...", "...#...", "...#...", "...#...", "...#..."]
};

export const GLYPHS_BOLD: Record<string, string[]> = {
  "0": [".#####.", "#######", "##...##", "##..###", "##.#.##", "###..##", "##...##", "#######", ".#####."],
  "1": ["...##..", "..###..", ".####..", "...##..", "...##..", "...##..", "...##..", "#######", "#######"],
  "2": [".#####.", "#######", "##...##", "....###", "..####.", ".###...", "##.....", "#######", "#######"],
  "3": [".#####.", "#######", ".....##", "..####.", "..####.", ".....##", "##...##", "#######", ".#####."],
  "4": ["....##.", "...###.", "..####.", ".##.##.", "##..##.", "#######", "#######", "....##.", "....##."],
  "5": ["#######", "#######", "##.....", "######.", "#######", ".....##", "##...##", "#######", ".#####."],
  "6": ["..####.", ".######", "##.....", "######.", "#######", "##...##", "##...##", "#######", ".#####."],
  "7": ["#######", "#######", ".....##", "....##.", "...##..", "..##...", "..##...", "..##...", "..##..."],
  "8": [".#####.", "#######", "##...##", ".#####.", ".#####.", "##...##", "##...##", "#######", ".#####."],
  "9": [".#####.", "#######", "##...##", "##...##", "#######", ".######", ".....##", "######.", ".#####."],
  "/": ["....##", "....##", "...##.", "...##.", "..##..", "..##..", ".##...", "##....", "##...."],
  "-": [".....", ".....", ".....", "#####", "#####", ".....", ".....", ".....", "....."],
  "+": [".....", ".....", "..#..", "..#..", "#####", "..#..", "..#..", ".....", "....."],
  ":": [".", ".", "#", "#", ".", ".", "#", "#", "."],
  ".": [".", ".", ".", ".", ".", ".", ".", "#", "#"],
  " ": ["...", "...", "...", "...", "...", "...", "...", "...", "..."],
  "A": ["..###..", ".#####.", "##...##", "##...##", "#######", "#######", "##...##", "##...##", "##...##"],
  "B": ["######.", "#######", "##...##", "##...##", "######.", "#######", "##...##", "#######", "######."],
  "C": [".#####.", "#######", "##...##", "##.....", "##.....", "##.....", "##...##", "#######", ".#####."],
  "D": ["#####..", "######.", "##...##", "##...##", "##...##", "##...##", "##...##", "######.", "#####.."],
  "E": ["#######", "#######", "##.....", "######.", "######.", "##.....", "##.....", "#######", "#######"],
  "H": ["##...##", "##...##", "##...##", "#######", "#######", "##...##", "##...##", "##...##", "##...##"],
  "I": [".#####.", ".#####.", "..###..", "..###..", "..###..", "..###..", "..###..", ".#####.", ".#####."],
  "L": ["##.....", "##.....", "##.....", "##.....", "##.....", "##.....", "##.....", "#######", "#######"],
  "M": ["##...##", "###.###", "#######", "##.#.##", "##...##", "##...##", "##...##", "##...##", "##...##"],
  "O": [".#####.", "#######", "##...##", "##...##", "##...##", "##...##", "##...##", "#######", ".#####."],
  "P": ["######.", "#######", "##...##", "##...##", "#######", "######.", "##.....", "##.....", "##....."],
  "R": ["######.", "#######", "##...##", "##...##", "#######", "##.##..", "##..##.", "##...##", "##...##"],
  "S": [".#####.", "#######", "##.....", ".#####.", "..#####", ".....##", "##...##", "#######", ".#####."],
  "T": ["#######", "#######", "..###..", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."],
  "Y": ["##...##", "##...##", ".##.##.", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."]
};

export const PILLARS: Pillar[] = [
  {
    id: "slr",
    label: "SLR & Bằng chứng",
    shortLabel: "SLR",
    bg: "#D873B3",
    fg: "#2370E8",
    chipBg: "#D873B3",
    chipFg: "#0A0A0A",
    motif: "open ring",
    desc: "Chia 5 CSDL, Search String 3 khối, sàng lọc 2 vòng, Snowballing, PRISMA 2 nhánh và Evidence Map PICO.",
    bitmap: [
      "000000000", "000000000", "000000000", "000000000",
      "001111100", "010000010", "100000001", "000000000",
      "000000000", "000000000", "100000001", "010000010",
      "001111100", "000000000", "000000000", "000000000", "000000000"
    ]
  },
  {
    id: "design",
    label: "Thiết kế & Thống kê",
    shortLabel: "Thiết kế",
    bg: "#2370E8",
    fg: "#2BA676",
    chipBg: "#2BA676",
    chipFg: "#0A0A0A",
    motif: "grid node",
    desc: "Kiểm chứng phản chứng RQ, 7 yếu tố thiết kế, Threshold 3 Case, Proposal 8 mục, kiểm định & Effect Size.",
    bitmap: [
      "000000000", "001111100", "010000010", "100000001",
      "001111100", "011111110", "110111011", "110111011",
      "111111111", "101111101", "110111011", "111000111",
      "011111110", "001111100", "100000001", "010000010", "001111100"
    ]
  },
  {
    id: "experiment",
    label: "Thực nghiệm & Dữ liệu",
    shortLabel: "Thực nghiệm",
    bg: "#A98BF7",
    fg: "#2370E8",
    chipBg: "#A98BF7",
    chipFg: "#0A0A0A",
    motif: "hourglass",
    desc: "Tập chính thức niêm phong, 7 Gate E1–E7, Pilot & Full, Exponential Backoff, Failure Taxonomy, Colab/Kaggle.",
    bitmap: [
      "111111111", "012222210", "012222210", "001222100",
      "001222100", "000121000", "000121000", "000010000",
      "000010000", "000010000", "000101000", "001000100",
      "001000100", "010000010", "010000010", "100000001", "111111111"
    ]
  },
  {
    id: "writing",
    label: "Bài báo & Liêm chính",
    shortLabel: "Bài báo",
    bg: "#2BA676",
    fg: "#2370E8",
    chipBg: "#2370E8",
    chipFg: "#FFFFFF",
    motif: "diamond heart",
    desc: "Overleaf & Venue, viết §1–§7 & Abstract 5 câu, Claim-Evidence-Warrant, kiểm văn phong AI RBL-5b & Slide Q&A.",
    bitmap: [
      "110000011", "001000100", "000101000", "000010000",
      "000000000", "011000110", "111101111", "111111111",
      "111111111", "111111111", "011111110", "001111100",
      "000111000", "000010000", "100000001", "010000010", "001000100"
    ]
  }
];

export const PRINCIPLES: Principle[] = [
  {
    num: "01",
    title: "Evidence-based",
    rule: "Mọi quyết định thiết kế (chọn model, dataset, metric, ngưỡng) phải trỏ thẳng vào một cột cụ thể trong Evidence Table hoặc nguồn công bố rõ ràng.",
    violation: "“Nhóm chọn GPT-4o vì mô hình này rất mạnh và phổ biến.”"
  },
  {
    num: "02",
    title: "No HARKing",
    rule: "RQ, metric, threshold và kiểm định được khóa trong Proposal trước khi mở tập chính thức. Phân tích ngoài kế hoạch phải gắn nhãn Exploratory và không dùng để đổi kết luận RQ.",
    violation: "“RQ1 không đạt ý nghĩa thống kê nên đổi sang kiểm định khác hoặc thêm RQ3.”"
  },
  {
    num: "03",
    title: "Reproducibility",
    rule: "Ghi chính xác model snapshot, ngày truy cập, đường gọi API, hyperparameter, prompt nguyên văn, số lần lặp K, seed chia mẫu và nguồn/license dataset.",
    violation: "“Dùng GPT-4 với temperature phù hợp và prompt tự thiết kế.”"
  },
  {
    num: "04",
    title: "Pilot bắt buộc",
    rule: "Luôn tách rạch ròi mục Pilot (5–10 mẫu) và Tập chính thức (niêm phong). Chỉ mở tập chính thức một lần sau khi Pilot qua đủ cổng kỹ thuật.",
    violation: "“Nhảy thẳng vào chạy toàn bộ dataset rồi chỉnh prompt theo kết quả.”"
  },
  {
    num: "05",
    title: "Empty = INVALID",
    rule: "Output rỗng, cắt cụt token hoặc lỗi API sau retry phải ghi nhận là INVALID và báo cáo tỷ lệ riêng theo từng loại thất bại — tuyệt đối không tự điền số “hợp lý” hay thay bằng 0.",
    violation: "“API lỗi 15 câu nên xóa bỏ âm thầm hoặc điền điểm 0 vào phân tích liên tục.”"
  }
];

export const PHASES: Phase[] = [
  {
    id: "p1",
    num: "01",
    code: "RBL-1",
    deliverable: "D1 · SLR + Evidence Map",
    shortLabel: "GĐ 1 · SLR",
    title: "Tìm tài liệu, Sàng lọc & Bản đồ bằng chứng",
    tagline: "Mỗi người một cơ sở dữ liệu · Screening 2 vòng · Snowballing 1 lượt · ≥ 12 paper gộp",
    goal: "Xây dựng bộ tổng quan tài liệu rút gọn có thể truy vết 100%, với ít nhất 12 paper đã sàng lọc, sơ đồ PRISMA 2 nhánh khớp CSV và bản đồ P/I/C/O cùng danh sách ứng viên phản chứng.",
    effort: "~10–12 giờ / thành viên",
    diagramId: "prisma-flow",
    steps: [
      {
        code: "A0–A1",
        title: "Chia 5 CSDL & khóa IC/EC + Review Protocol",
        owner: "PL & Cả nhóm",
        summary: "Phủ ≥ 3 cơ sở dữ liệu (IEEE Xplore, ACM DL, OpenAlex, Semantic Scholar, Google Scholar bổ sung). Commit ie_criteria.md và review-protocol.md trước lượt tìm đầu tiên.",
        output: "team-synthesis/ie_criteria.md, review-protocol.md",
        pillar: "slr",
        moduleId: "m01"
      },
      {
        code: "A2",
        title: "Chạy Search String 3 khối & chuẩn hóa 12 cột CSV",
        owner: "Từng thành viên",
        summary: "Dùng mặc định 3 khối (P) AND (I) AND (O), chỉnh cú pháp theo nguồn, lưu 01_all_records.csv đủ 12 cột chuẩn và kiểm cột trống trước khi sàng lọc.",
        output: "SLR/search-log.md, 01_all_records.csv",
        pillar: "slr",
        moduleId: "m02"
      },
      {
        code: "A2b–A3",
        title: "Screening 2 vòng, Snowballing 1 lượt & PRISMA 2 nhánh",
        owner: "Từng thành viên",
        summary: "Lọc Title/Abstract (V1) → Full-text (V2) cho phễu chính; chọn 1 Seed INCLUDE (khớp ≥ 3/4 PICO, 10–200 citations) chạy lùi + tiến 1 lượt thành nhánh PRISMA riêng.",
        output: "02_after_screening_v1.csv, 03_final_included.csv, prisma-flow.md",
        pillar: "slr",
        moduleId: "m03"
      },
      {
        code: "A4–B3",
        title: "Evidence Table, Kiểm chéo 20% & Bản đồ bằng chứng P/I/C/O",
        owner: "Cả nhóm & PL",
        summary: "Trích xuất bảng 8 cột từ Table/Figure thật, kiểm chéo vòng tròn ≥ 20% (tối thiểu 3 paper), gộp ≥ 12 paper vào bảng chung và lập rq-evidence-map.md.",
        output: "evidence-table-merged.md, prisma-team.md, rq-evidence-map.md",
        pillar: "slr",
        moduleId: "m04"
      }
    ],
    deliverables: [
      "Thư mục SLR/ cá nhân: search-log.md, 01–03 CSV, prisma-flow.md, evidence-table.md, crosscheck.md",
      "team-synthesis/ie_criteria.md & review-protocol.md (commit trước lượt search đầu)",
      "team-synthesis/evidence-table-merged.md (≥ 12 paper) & prisma-team.md",
      "team-synthesis/rq-evidence-map.md kèm danh sách ứng viên phản chứng & phân công kiểm"
    ],
    gates: [
      "Mọi con số trong sơ đồ PRISMA khớp chính xác số dòng thực tế trong các file CSV theo cột source",
      "100% paper có DOI hoặc URL hợp lệ; cột Kết quả có ≥ 50% hàng chứa con số thực nghiệm thật",
      "Bảng bằng chứng gộp đạt ≥ 12 paper; mỗi yếu tố P/I/C/O có ít nhất 1 paper làm nền hoặc ghi rõ 'chưa có'",
      "Nếu bảng gộp < 12 paper sau lượt snowballing cá nhân: báo người hướng dẫn chọn tìm bổ sung có mục tiêu, không tự lặp snowballing"
    ],
    aiPolicy: "Được dùng AI gợi ý từ khóa đồng nghĩa và hỗ trợ tóm tắt; mọi trích dẫn bắt buộc mở nguồn gốc kiểm lại. Evidence Table không có ô N/A nào là dấu hiệu đáng ngờ về việc bịa số liệu.",
    pitfalls: [
      "Chép thẳng Abstract vào Evidence Table thay vì đọc số liệu thật trong Table/Figure",
      "Số liệu PRISMA bị lệch so với số dòng thực tế trong file 01–03 CSV",
      "Đưa paper dẫn chứng ban đầu vào thẳng danh sách Included mà không chạy qua 2 vòng screening"
    ]
  },
  {
    id: "p2",
    num: "02",
    code: "RBL-2 & RBL-3",
    deliverable: "D2 · Proposal 8 mục + Slide",
    shortLabel: "GĐ 2 · Proposal",
    title: "Kiểm chứng RQ & Đề cương Nghiên cứu",
    tagline: "5 cổng P1–P5 · Phản chứng P/I/C/O · 7 yếu tố thiết kế · Khóa Hợp đồng Nghiên cứu",
    goal: "Chứng minh nền tài liệu, tính mới (New / Extension / Replication) và khả thi của RQ; chốt hoàn chỉnh Proposal 8 mục (RQ, H0/H1, Threshold, Baseline, Protocol, Thống kê, Chi phí) làm hợp đồng bất biến trước khi thực nghiệm.",
    effort: "~12–14 giờ / thành viên",
    diagramId: "threshold-tree",
    steps: [
      {
        code: "RBL-2.1–2.2",
        title: "Kiểm 5 cổng P1–P5 & Bảng phản chứng P/I/C/O",
        owner: "PL & Từng thành viên",
        summary: "Xác minh Evidence Table qua P1–P5; đối chiếu từng ứng viên theo 4 mảnh P/I/C/O và 2–3 paper mạnh nhất 12 tháng qua để gán nhãn New / Extension / Replication.",
        output: "SLR/rq-check.md",
        pillar: "design",
        moduleId: "m05"
      },
      {
        code: "RBL-2.3–2.4",
        title: "Ma trận Khả thi 7 tiêu chí, Tìm bổ sung L1–L3 & Downscope",
        owner: "Cả nhóm & PL",
        summary: "Chấm ✅/⚠️/❌ cho 7 tiêu chí (Dataset, API, Tính toán, Ground Truth, Code base, Kỹ năng, Thời gian); chốt phát biểu GAP 1–2 câu và phương án Downscope nếu có điểm ❌.",
        output: "team-synthesis/rq-validation.md",
        pillar: "design",
        moduleId: "m06"
      },
      {
        code: "RBL-3.2",
        title: "Chốt 7 yếu tố thiết kế, Threshold (Case 1–3) & Kiểm định",
        owner: "MS & Cả nhóm",
        summary: "Phân biệt rõ Baseline ≠ Threshold ≠ Metric; xác định nguồn ngưỡng theo Case 1/2/3 (chạy mini-pilot 5–10 mẫu nếu Case 3); chọn kiểm định khớp thiết kế ghép cặp/độc lập.",
        output: "Bảng 7 yếu tố & Kế hoạch thống kê",
        pillar: "design",
        moduleId: "m07"
      },
      {
        code: "RBL-3.3–3.4",
        title: "Viết Proposal 8 mục (§1–§8) & Slide bảo vệ 6–8 trang",
        owner: "PL, DG, LR, MS, RW",
        summary: "Viết đầy đủ §1–§8 (gồm đạo đức §5.7, đối chứng công bằng §5.8, metric không tự xác nhận §5.9, Failure Taxonomy §5.10, Power/TOST §6, Threats §7, Chi phí API §8) và slide 5–7 phút.",
        output: "team-synthesis/proposal.md, presentation/slides_proposal.pdf",
        pillar: "design",
        moduleId: "m08"
      }
    ],
    deliverables: [
      "SLR/rq-check.md của từng thành viên (bảng phản chứng P/I/C/O + lớp bổ sung)",
      "team-synthesis/rq-validation.md (bản chốt tính mới, khả thi & phát biểu GAP)",
      "team-synthesis/proposal.md (v1.0, đủ 8 mục §1–§8, gắn tag proposal-v1 sau khi duyệt)",
      "presentation/slides_proposal.pptx & .pdf (6–8 slide, thời lượng 5–7 phút)"
    ],
    gates: [
      "Có bảng phản chứng P/I/C/O cụ thể theo tên paper, nhãn tính mới có lý do, không còn tiêu chí khả thi ❌",
      "§2 nêu ≥ 3 paper theo tên; §4 RQ đủ P/I/C/O cụ thể; H0/H1 khớp 100% với kiểm định đã chọn (không để TBD)",
      "Threshold có nguồn theo Case 1/2/3; §5 có model snapshot, prompt nguyên văn, tách mẫu Pilot/Chính thức, kế hoạch IAA",
      "§7 mỗi Threat có Mitigation là hành động cụ thể; §8 chi phí API tính đủ cả token đầu vào và đầu ra"
    ],
    aiPolicy: "Được dùng AI hỗ trợ dàn ý slide nhưng phải đối chiếu lại từng số liệu và tên paper. Tuyệt đối không tự đặt ngưỡng Threshold 'cho hợp lý' mà không có nguồn paper hoặc mini-pilot.",
    pitfalls: [
      "Đặt ngưỡng Threshold tùy tiện không có căn cứ Case 1/2/3",
      "Viết H0 theo ngưỡng tuyệt đối nhưng lại chọn kiểm định so sánh hai điều kiện (McNemar / Wilcoxon ghép cặp)",
      "Quên quy trình gán nhãn & ngưỡng IAA ở §5.4 khiến giai đoạn thực nghiệm bị tắc tại Gate E5"
    ]
  },
  {
    id: "p3",
    num: "03",
    code: "RBL-4 (Pilot) + §1–§3",
    deliverable: "D3 · Pilot + Nháp §1–§3",
    shortLabel: "GĐ 3 · Pilot",
    title: "Thực nghiệm Pilot & Bản thảo §1–§3 Song song",
    tagline: "7 Gate E1–E7 · Tập chính thức vẫn niêm phong · Overleaf + §1 Intro, §2 Related Work, §3 Method",
    goal: "Kiểm tra toàn bộ đường ống kỹ thuật trên 5–10 mục Pilot để bắt lỗi trước khi chạy thật; đồng thời khởi tạo Overleaf chuẩn venue và viết song song 3 phần không phụ thuộc kết quả (§1–§3).",
    effort: "~10–12 giờ / thành viên",
    diagramId: "four-runs",
    steps: [
      {
        code: "E1–E7",
        title: "Kiểm đủ 7 Quality Gates bắt buộc trước Pilot",
        owner: "PL, DG, LR, MS",
        summary: "Xác nhận Proposal đã duyệt & tag proposal-v1 (E1), Dataset thật ở data/raw/ (E2), test_api.py (E3), compute_metric.py kiểm tay 3–5 case (E4), kế hoạch IAA (E5), ngân sách (E6), .gitignore (E7).",
        output: "7/7 Quality Gates đạt chuẩn",
        pillar: "experiment",
        moduleId: "m09"
      },
      {
        code: "8.1–8.4",
        title: "Chạy Pilot trên mẫu Pilot & Cây quyết định Scale",
        owner: "DG, LR, MS, PL",
        summary: "Lấy đúng danh sách mẫu Pilot đã khóa (không đụng tập chính thức), đo IAA (κ ≥ 0.7), chạy đúng cấu hình Proposal, ghi log JSONL từng call, kiểm histogram và tỷ lệ INVALID ≤ 20%.",
        output: "data/pilot_sample.csv, results/pilot_*, notes.md",
        pillar: "experiment",
        moduleId: "m10"
      },
      {
        code: "RBL-5a.1",
        title: "Dựng Overleaf, chọn Venue (CORE/CCF/Q1–Q4) & BibTeX",
        owner: "PL & Cả nhóm",
        summary: "Chọn template IEEEtran / acmart / LNCS, tra SE Deadlines & CORE/SCImago, kiểm hạn nộp giờ AoE cách ngày có kết quả ≥ 30 ngày, chuẩn hóa references.bib.",
        output: "paper/main.tex, paper/references.bib",
        pillar: "writing",
        moduleId: "m13"
      },
      {
        code: "§1–§3",
        title: "Viết song song §1 Introduction, §2 Related Work & §3 Method",
        owner: "RW, DG, LR, MS",
        summary: "Áp dụng quy trình 4 bước và bảng Claim → Evidence → Warrant (claims.md); đối chiếu ví dụ ✘/✔, trích dẫn paper thật và các lỗi Reviewer EAI FISAT.",
        output: "paper/sections/01_intro.tex – 03_method.tex, claims.md",
        pillar: "writing",
        moduleId: "m14"
      }
    ],
    deliverables: [
      "data/pilot_sample.csv (+ pilot_ground_truth.csv & chỉ số IAA nếu gán nhãn)",
      "results/pilot_llm_output.csv, pilot_api_log.txt (JSONL), pilot_analysis.ipynb",
      "notes.md ghi toàn bộ quyết định kỹ thuật và error log",
      "paper/sections/01_intro.tex, 02_related.tex, 03_method.tex + paper/claims.md"
    ],
    gates: [
      "Đạt đủ 7/7 Gate E1–E7 trước khi gọi API trên mẫu Pilot",
      "Pipeline chạy thông suốt, metric tính được, IAA đạt ngưỡng proposal và tỷ lệ INVALID ≤ 20%",
      "Nếu INVALID > 20%: dừng, điều tra, ghi notes.md, chỉ chạy xác minh kỹ thuật thêm tối đa 1 lần; mọi sửa thiết kế phải có Amendment",
      "Không tự ý sửa model snapshot hay prompt giữa chừng khi chưa được phê duyệt Amendment"
    ],
    aiPolicy: "Giữ nguyên đầu ra gốc của LLM; không dùng chính LLM đang thử nghiệm để tự chấm kết quả của nó. Bắt buộc tách người chạy thực nghiệm (LR) và người kiểm định thống kê (MS).",
    pitfalls: [
      "Chọn mẫu Pilot 'dễ' thay vì lấy đúng danh sách đã bốc ngẫu nhiên bằng seed cố định",
      "Âm thầm chỉnh prompt sau khi xem kết quả Pilot mà không lập Amendment",
      "Tự điền con số 'hợp lý' khi API trả lỗi hoặc output rỗng"
    ]
  },
  {
    id: "p4",
    num: "04",
    code: "RBL-4 (Full) + §4–§6",
    deliverable: "D4 · Full Results + Nháp §4–§6",
    shortLabel: "GĐ 4 · Full Run",
    title: "Thực nghiệm Đầy đủ, Thống kê & Bản thảo §4–§6",
    tagline: "Mở tập chính thức 1 lần · Retry Backoff · K lần lặp & Failure Taxonomy · Viết §4–§6",
    goal: "Mở niêm phong Tập chính thức đúng 1 đợt theo Proposal, xử lý lỗi bằng Exponential Backoff, phân tích thống kê suy diễn (p-value, Effect Size, 95% CI), xuất Figures ≥ 300 DPI và hoàn thiện nháp §4–§6.",
    effort: "~10–12 giờ / thành viên",
    diagramId: "api-retry",
    steps: [
      {
        code: "9.1–9.2",
        title: "Gán nhãn toàn bộ & Chạy Full Experiment có Retry + Checkpoint",
        owner: "DG & LR",
        summary: "Đảm bảo IAA toàn tập đạt ngưỡng; chạy đủ K lần lặp theo lịch xáo batch đã khóa, áp dụng Exponential Backoff cho lỗi 429, lưu run_manifest.json và commit sau mỗi batch lớn.",
        output: "full_llm_output.csv, full_api_log.txt, run_manifest.json",
        pillar: "experiment",
        moduleId: "m11"
      },
      {
        code: "9.3",
        title: "Kiểm sạch dữ liệu, Quy tắc K-lần/INVALID & Thống kê suy diễn",
        owner: "MS",
        summary: "Ghi excluded.csv kèm fail_type (api/parse/harness/timeout/method), kiểm giả định trước khi đọc p-value, báo cả phân tích chính và phụ, xuất summary.csv & codebook.md.",
        output: "results/full_analysis.ipynb, excluded.csv, summary.csv, codebook.md",
        pillar: "experiment",
        moduleId: "m11"
      },
      {
        code: "9.4 + Cloud",
        title: "Chạy trên Colab/Kaggle (khi cần) & Xuất Figures ≥ 300 DPI",
        owner: "LR & RW",
        summary: "Dùng Secrets + Drive mount + checkpoint mỗi 50 dòng khi chạy dài; thiết kế ≥ 2 biểu đồ (distribution + comparison) đủ nhãn trục, đơn vị, N và ≥ 300 DPI.",
        output: "figures/fig1_distribution.png, fig2_comparison.png",
        pillar: "experiment",
        moduleId: "m12"
      },
      {
        code: "§4–§6",
        title: "Viết §4 Results, §5 Discussion & §6 Threats to Validity",
        owner: "MS, PL, RW",
        summary: "§4 chỉ báo số liệu từ summary.csv (không giải thích); §5 phân tích 10–20 case lỗi, so prior work thận trọng; §6 đủ 4 nhánh Internal/External/Construct/Conclusion kèm Mitigation đã làm.",
        output: "paper/sections/04_results.tex – 06_threats.tex",
        pillar: "writing",
        moduleId: "m16"
      }
    ],
    deliverables: [
      "results/full_llm_output.csv, full_api_log.txt, excluded.csv, summary.csv, codebook.md",
      "results/full_analysis.ipynb (chạy Restart & Run All không lỗi)",
      "figures/ tối thiểu 2 biểu đồ sắc nét ≥ 300 DPI có title, nhãn trục, đơn vị và N",
      "paper/sections/04_results.tex, 05_discussion.tex, 06_threats.tex + references.bib đủ DOI"
    ],
    gates: [
      "Số mẫu, số lần lặp K và cấu hình đúng Proposal; mọi sai lệch đã khai báo Deviation",
      "full_analysis.ipynb vượt qua kiểm tra Restart & Run All không lỗi",
      "Báo trung thực cả kết quả âm tính (thấp hơn threshold / không bác bỏ H0); phân tích thêm gắn nhãn Exploratory",
      "Báo riêng N dự kiến, N hợp lệ và tỷ lệ INVALID theo từng fail_type; N hợp lệ < 80% phải dừng xin Amendment"
    ],
    aiPolicy: "AI chỉ hỗ trợ biên tập ngôn ngữ; nộp văn bản AI viết nguyên văn là vi phạm. Sao chép nguyên câu của paper khác dù có \\cite{} vẫn là đạo văn — phải diễn giải lại hoặc đặt trong ngoặc kép.",
    pitfalls: [
      "HARKing: đổi kiểm định, metric hoặc ngưỡng sau khi nhìn thấy số liệu thực nghiệm",
      "Chỉ báo p < 0.05 mà thiếu p-value chính xác, Effect Size và khoảng tin cậy 95%",
      "Trộn hoặc bỏ qua các lượt INVALID thay vì đếm riêng theo 5 loại fail_type"
    ]
  },
  {
    id: "p5",
    num: "05",
    code: "RBL-5a & RBL-5b",
    deliverable: "D5 · Paper cuối + Slide + Repo",
    shortLabel: "GĐ 5 · Hoàn thiện",
    title: "Hoàn thiện Bài báo, Kiểm Văn phong AI & Trình bày",
    tagline: "§7 Conclusion & Abstract 5 câu · Kiểm AI & Đạo văn 4 bước · Gói tái lập Zenodo · Slide 10–12 phút",
    goal: "Hoàn thiện toàn văn bài báo 6–8 trang biên dịch sạch, nhất quán 100% số liệu Abstract–§4–§5–Notebook, rà soát văn phong AI & đạo văn theo 5 nhóm 2A–2E, đóng gói gói tái lập và sẵn sàng bảo vệ Q&A.",
    effort: "~10 giờ / thành viên",
    diagramId: "rbl-pipeline",
    steps: [
      {
        code: "§7 + Abs",
        title: "Viết §7 Conclusion (3 đoạn) & Abstract (5 câu sau cùng)",
        owner: "RW & PL",
        summary: "§7 trả lời từng RQ kèm số, nêu ứng dụng thực tế và 2–3 hướng future work cụ thể; PL viết Abstract 150–200 từ sau cùng (Context → Gap → Method → Results → Implication, gồm cả kết quả bất lợi).",
        output: "paper/sections/07_conclusion.tex, 00_abstract.tex",
        pillar: "writing",
        moduleId: "m17"
      },
      {
        code: "RBL-5b",
        title: "Kiểm tra Văn phong AI (2A–2E) & Đạo văn 4 bước",
        owner: "PL & Cả nhóm",
        summary: "Sửa từ ý lớn (RQ→Method→Results→Claim) xuống câu chữ, loại 5 nhóm dấu hiệu AI 2A–2E, kiểm 100% DOI/citation, chạy ≥ 2 công cụ detector theo từng section và lập ai_check_log.md.",
        output: "paper/quality/ai_check_log.md + mục Khai báo AI",
        pillar: "writing",
        moduleId: "m18"
      },
      {
        code: "Camera-Ready",
        title: "Khóa gói tái lập Zenodo/figshare, Data Availability & Biên dịch PDF",
        owner: "DG, LR, MS, RW",
        summary: "Tải source Overleaf commit vào GitHub, kiểm tra không lọt API key/.env/file > 100MB, hoàn thiện Data Availability, Conflict of Interest và xác nhận authorship.md.",
        output: "paper/output/paper_final.pdf + gói tái lập có DOI",
        pillar: "writing",
        moduleId: "m13"
      },
      {
        code: "Slides + Q&A",
        title: "Thiết kế Slide 9–12 trang, Tổng duyệt & Chuẩn bị Q&A",
        owner: "Cả nhóm",
        summary: "Mở bằng vấn đề thực tế, nêu ý chính sớm, bảng ≤ 5 dòng in đậm trọng tâm, rehearse ≥ 1 lần; mọi thành viên đều trả lời được phần mình làm và tổng thể nghiên cứu.",
        output: "presentation/slides_final.pptx & .pdf",
        pillar: "writing",
        moduleId: "m17"
      }
    ],
    deliverables: [
      "paper/output/paper_final.pdf (6–8 trang không tính References) + toàn bộ mã nguồn LaTeX",
      "presentation/slides_final.pptx & .pdf (9–12 slide, trình bày 10–12 phút)",
      "paper/quality/ai_check_log.md kèm mục Khai báo sử dụng AI",
      "Kho GitHub sạch (đủ lịch sử commit RBL-1 → RBL-5, README hướng dẫn tái lập, không lộ secret)"
    ],
    gates: [
      "Mọi số liệu giữa Abstract, §4 Results, §5 Discussion và full_analysis.ipynb khớp nhau tuyệt đối",
      "Mọi đoạn bị đánh dấu bởi công cụ AI đã được đọc lại, viết lại nếu máy móc hoặc có giải trình kèm lịch sử bản nháp",
      "100% entry trong references.bib có DOI hợp lệ và là bài báo có thật đã được nhóm đọc trực tiếp",
      "Repo sạch (không có API key, .env, file > 100MB); có đủ Data Availability, Conflict of Interest và authorship.md"
    ],
    aiPolicy: "Khai báo minh bạch việc dùng AI ở cuối bài (dùng ở đâu, công cụ nào, tự kiểm chứng ra sao). Công cụ phát hiện AI chỉ để khoanh vùng đọc lại — không lấy riêng một con số % làm căn cứ kết luận.",
    pitfalls: [
      "Chỉ chạy đúng 1 công cụ AI detector rồi tin tuyệt đối vào con số %",
      "Cập nhật số liệu ở Abstract hoặc §4 nhưng quên đồng bộ phần còn lại",
      "Chỉ một thành viên hiểu toàn bài, các thành viên khác không trả lời được phản biện Q&A"
    ]
  }
];

export const ROLES: Role[] = [
  {
    id: "pl",
    code: "PL",
    name: "Project Lead",
    viName: "Điều phối & Tích hợp",
    pillar: "design",
    summary: "Chủ trì điều phối tiến độ, quản trị kho GitHub, giữ tính nhất quán xuyên suốt giữa RQ, Proposal, kết quả thực nghiệm và mạch lập luận bài báo; xử lý blocker và dẫn dắt bảo vệ.",
    paperSections: ["Abstract (viết sau cùng)", "§5 Discussion (đồng tác giả với MS)", "Review tổng thể & claims.md"],
    phaseTasks: [
      { phase: "GĐ 1 · SLR", tasks: "Khởi tạo GitHub Repo Private, thiết lập .gitignore, viết ie_criteria.md và review-protocol.md, chia nguồn, gộp evidence-table-merged.md (≥ 12 paper) và prisma-team.md." },
      { phase: "GĐ 2 · Proposal", tasks: "Tổng hợp rq-validation.md, chủ trì viết §1 & §2 Proposal, rà khớp H0/H1 với kiểm định, chốt bản đề cương và dẫn dắt bảo vệ." },
      { phase: "GĐ 3 · Pilot", tasks: "Kiểm đủ 7 Gate E1–E7, gắn tag proposal-v1, dựng Overleaf & chọn venue, ghi notes.md và chủ trì quyết định Scale sau Pilot." },
      { phase: "GĐ 4 · Full", tasks: "Đối chiếu tiến độ với §4 & §6 Proposal, đồng chấp bút §5 Discussion cùng MS, soát claims.md và review chéo bản thảo." },
      { phase: "GĐ 5 · Hoàn thiện", tasks: "Viết Abstract 5 câu sau cùng, rà nhất quán số liệu Abstract–§4–§5–Notebook, chủ trì kiểm AI & đạo văn (ai_check_log.md) và điều phối Q&A." }
    ],
    portrait: {
      pal: ["#D873B3", "#2370E8", "#0A0A0A", "#FFFFFF"],
      rows: [
        "00000000000000000000000000000000", "00000000000000000000000000000000", "00000000000000000000000000000000", "00000000000000222200000000000000",
        "00000000000022222222000000000000", "00000000002222222222220000000000", "00000000022222222222222000000000", "00000000022222222222222000000000",
        "00000000222222222222222200000000", "00000000222222222222222200000000", "00000000222222222222222200000000", "00000002222122111122122220000000",
        "00000002221222211222212220000000", "00000002222222222222222220000000", "00000002222112122111122220000000", "00000002222211211211222220000000",
        "00000022222122211222112222000000", "00000022222111122111122222000000", "00000022222111111111122222000000", "00000022222111122111122222000000",
        "00000022222211111111222222000000", "00000002222221111112222220000000", "00000002222221111112222220000000", "00000000000011111111000000000000",
        "00000000000011111111000000000000", "00000000001133111133110000000000", "00000001111111111111111110000000", "00000111111111111111111111100000",
        "00011111111111111111111111111000", "00111111111111111111111111111100", "00111111111111111111111111111100", "00000000000000000000000000000000"
      ]
    }
  },
  {
    id: "dg",
    code: "DG",
    name: "Data & Ground Truth",
    viName: "Dữ liệu & Nhãn chuẩn",
    pillar: "slr",
    summary: "Bảo vệ tính toàn vẹn của dữ liệu gốc (data/raw/ chỉ đọc), phân tách rạch ròi mẫu Pilot và Tập chính thức bằng seed cố định, tổ chức gán nhãn ground truth và kiểm định độ đồng thuận IAA.",
    paperSections: ["§2 Related Work (tổng hợp theo theme)", "§5.3–5.4 Proposal (Dataset & IAA)"],
    phaseTasks: [
      { phase: "GĐ 1 · SLR", tasks: "Phụ trách 1 CSDL chính, rà soát trùng lặp bằng Rayyan/pandas, chuẩn hóa 12 cột CSV và trích xuất Evidence Table nguồn phụ trách." },
      { phase: "GĐ 2 · Proposal", tasks: "Tải dataset thật vào data/raw/ kèm README nguồn + license, tách danh sách ID mẫu Pilot và Tập chính thức (không trùng nhau), viết hướng dẫn gán nhãn." },
      { phase: "GĐ 3 · Pilot", tasks: "Trích xuất đúng mẫu Pilot vào pilot_sample.csv, tổ chức gán nhãn pilot_ground_truth.csv, đo Cohen's κ (≥ 0.7), viết nháp §2 Related Work." },
      { phase: "GĐ 4 · Full", tasks: "Gán nhãn toàn bộ tập chính thức (nếu yêu cầu), đảm bảo IAA toàn tập đạt ngưỡng trước khi LR chạy LLM." },
      { phase: "GĐ 5 · Hoàn thiện", tasks: "Cập nhật §2, kiểm sạch thư mục data/ (không file > 100MB, đủ license & nguồn), hỗ trợ đóng gói dữ liệu tái lập." }
    ],
    portrait: {
      pal: ["#2370E8", "#2BA676", "#0A0A0A", "#FFFFFF"],
      rows: [
        "00000000000000000000000000000000", "00000000000000000000000000000000", "00000000000000000000000000000000", "00000000000222222222000000000000",
        "00000000002222222222200000000000", "00000000002222222222220000000000", "00000000022222221122222000000000", "00000000021111111112222200000000",
        "00000000021111111112222200000000", "00000000011111111112222200000000", "00000000011111111112222200000000", "00000000022212222113322200000000",
        "00000000012211221111211100000000", "00000000012211111111221100000000", "00000000011211111111221000000000", "00000000011111111112221000000000",
        "00000000011221111112212000000000", "00000000012222221122220000000000", "00000000022222122222110000000000", "00000000022221122222110000000000",
        "00000000002222222221110000000000", "00000000002222222211112000000000", "00000000000222221111111100000000", "00000000000012111111111100000000",
        "00000000000112111111111110000000", "00000000000121111111111111110000", "00000000111111111111111111111100", "00000011111211112111111111111110",
        "00001111112121122221121111111110", "00011111111111221112211111111110", "00111111111111211111111111111110", "00000000000000000000000000000000"
      ]
    }
  },
  {
    id: "lr",
    code: "LR",
    name: "LLM / Tool Runner",
    viName: "Vận hành Thực nghiệm",
    pillar: "experiment",
    summary: "Cài đặt API, xây dựng pipeline thực nghiệm tái lập (retry exponential backoff, checkpoint, xáo thứ tự batch), log đầy đủ từng lời gọi và chi phí token, tuyệt đối giữ nguyên raw output.",
    ruleNote: "QUY TẮC BẮT BUỘC: LR và MS tuyệt đối không được là cùng một người — người chạy thực nghiệm không tự kiểm tra kết quả của mình, bất kể nhóm có bao nhiêu thành viên.",
    paperSections: ["§3.1–3.2 Methodology (Dataset & Setup/Pipeline)", "§8 Proposal (Ước tính chi phí API)"],
    phaseTasks: [
      { phase: "GĐ 1 · SLR", tasks: "Phụ trách 1 CSDL chính, sàng lọc 2 vòng, chạy snowballing 1 seed và lập Evidence Table cá nhân." },
      { phase: "GĐ 2 · Proposal", tasks: "Cài đặt môi trường & chạy test_api.py (Gate E3), khóa tên model snapshot + ngày truy cập, dự toán chi phí API gồm cả token ra." },
      { phase: "GĐ 3 · Pilot", tasks: "Chạy run_experiment.py trên mẫu Pilot đúng cấu hình Proposal, ghi log JSONL từng call vào pilot_api_log.txt, viết §3.1–3.2." },
      { phase: "GĐ 4 · Full", tasks: "Chạy Full Experiment đủ K lần lặp theo lịch xáo batch, áp dụng retry 429, lưu run_manifest.json và commit sau mỗi batch lớn." },
      { phase: "GĐ 5 · Hoàn thiện", tasks: "Cập nhật §3, quét sạch API key/.env/__pycache__, viết hướng dẫn chạy lại trong README.md và kiểm thử tái lập từ môi trường trống." }
    ],
    portrait: {
      pal: ["#A98BF7", "#2370E8", "#0A0A0A", "#FFFFFF"],
      rows: [
        "00000000000000000000000000000000", "00000000000000000000000000000000", "00000000000002222220000000000000", "00000000000222222222200000000000",
        "00000000022222222222222000000000", "00000000222222222222222200000000", "00000000222222222222222200000000", "00000002222222222222222220000000",
        "00000002222222222222222220000000", "00000022222222222222222222000000", "00000022222221111112222222000000", "00000022222211111111222222000000",
        "00000022222211111111222222000000", "00000002222112111121122222000000", "00000002222111211211122220000000", "00000002222122111122122220000000",
        "00000000221111111111112200000000", "00000000221111111111112200000000", "00000000022111111111122000000000", "00000000020111222211102000000000",
        "00000000020011222211002000000000", "00000000020011111111002000000000", "00000000000001111110000000000000", "00000000000001111110000000000000",
        "00000000000001111110000000000000", "00000000000011111111000000000000", "00000000011111111111111000000000", "00000001111111111111111110000000",
        "00000111111111111111111111100000", "00000111111111111111111111100000", "00001111111111111111111111110000", "00000000000000000000000000000000"
      ]
    }
  },
  {
    id: "ms",
    code: "MS",
    name: "Metrics & Stats",
    viName: "Đo lường & Thống kê",
    pillar: "design",
    summary: "Độc lập hoàn toàn với LR để kiểm chứng dữ liệu đầu ra, cài đặt thước đo metric, lập bảng excluded.csv theo Failure Taxonomy, chạy kiểm định thống kê suy diễn, tính Effect Size và khoảng tin cậy 95%.",
    ruleNote: "QUY TẮC BẮT BUỘC: MS phải độc lập với LR. Không sửa nội dung kỹ thuật mà không ghi nhận vào notebook & summary.csv.",
    paperSections: ["§3.3–3.4 Methodology (Metrics & Statistical Analysis)", "§4 Results", "§5 Discussion (khởi thảo cùng PL)"],
    phaseTasks: [
      { phase: "GĐ 1 · SLR", tasks: "Phụ trách 1 CSDL chính, chọn 1 Seed chạy snowballing 2 hướng và trích xuất các metric/kết quả số vào Evidence Table." },
      { phase: "GĐ 2 · Proposal", tasks: "Xác định nguồn Threshold (Case 1/2/3), chọn kiểm định thống kê & Effect Size khớp thiết kế, kiểm compute_metric.py trên 3–5 case tính tay (Gate E4)." },
      { phase: "GĐ 3 · Pilot", tasks: "Phân tích pilot_analysis.ipynb (metric, histogram, kiểm giả định), xác nhận kiểm định, viết §3.3–3.4." },
      { phase: "GĐ 4 · Full", tasks: "Kiểm sạch dữ liệu, ghi excluded.csv theo fail_type, chạy full_analysis.ipynb (chính + phụ), xuất summary.csv & codebook.md, viết §4 Results & khởi thảo §5." },
      { phase: "GĐ 5 · Hoàn thiện", tasks: "Kiểm Restart & Run All toàn bộ notebook, đối chiếu 100% số p-value/Effect Size/CI với bài báo và chuẩn bị Q&A thống kê." }
    ],
    portrait: {
      pal: ["#2BA676", "#2370E8", "#0A0A0A", "#FFFFFF"],
      rows: [
        "00000000000000000000000000000000", "00000000000000000000000000000000", "00000000000000000000000000000000", "00000000000022222222000000000000",
        "00000000000222222222200000000000", "00000000002222222222220000000000", "00000000022222222222222000000000", "00000000222222111122222200000000",
        "00000000222221111112222200000000", "00000000222221111112222200000000", "00000000222221111112222200000000", "00000000222222111122222200000000",
        "00000000222222211222222200000000", "00000000022122122122122000000000", "00000000022111111111122000000000", "00000000011122211222111000000000",
        "00000000011111111111111000000000", "00000000001111122111110000000000", "00000000002111111111120000000000", "00000000000111222211100000000000",
        "00000000000111111111100000000000", "00000000000221111112200000000000", "00000000000221111112200000000000", "00000000000122222222100000000000",
        "00000000000111111111100000000000", "00000000001111111111110000000000", "00000000011111111111111000000000", "00000001111111111111111110000000",
        "00001111111111111111111111110000", "00011111111111111111111111111000", "00111111111111111111111111111100", "00000000000000000000000000000000"
      ]
    }
  },
  {
    id: "rw",
    code: "RW",
    name: "Report Writer",
    viName: "Biên tập & Trực quan hóa",
    pillar: "writing",
    summary: "Kiến trúc mạch lập luận bài báo khoa học, chấp bút các phần mở đầu/threats/kết luận, thiết kế biểu đồ chuẩn xuất bản (≥ 300 DPI), chuẩn hóa LaTeX/BibTeX và dàn dựng slide bảo vệ.",
    paperSections: ["§1 Introduction", "§6 Threats to Validity", "§7 Conclusion", "Figures ≥ 300 DPI & Slides"],
    phaseTasks: [
      { phase: "GĐ 1 · SLR", tasks: "Phụ trách nguồn bổ sung/CSDL, tổng hợp dữ liệu trích xuất và đồng chủ trì lập rq-evidence-map.md ánh xạ 4 khối P/I/C/O." },
      { phase: "GĐ 2 · Proposal", tasks: "Viết §3 Related Work & §7 Threats to Validity (4 nhánh kèm Mitigation cụ thể), thiết kế bộ slides_proposal.pptx (6–8 slide)." },
      { phase: "GĐ 3 · Pilot", tasks: "Viết §1 Introduction (cấu trúc 5 đoạn) trên Overleaf dựa trên evidence-table-merged.md và rq-validation.md." },
      { phase: "GĐ 4 · Full", tasks: "Xuất ≥ 2 biểu đồ khoa học ≥ 300 DPI vào figures/, viết §6 Threats to Validity (gồm cả hạn chế review từ PRISMA) và rà DOI trong references.bib." },
      { phase: "GĐ 5 · Hoàn thiện", tasks: "Viết §7 Conclusion (3 đoạn), rà soát dấu hiệu AI 2A–2E, biên dịch paper_final.pdf (6–8 trang) và hoàn thiện slides_final (9–12 slide)." }
    ],
    portrait: {
      pal: ["#FF5A5A", "#A98BF7", "#0A0A0A", "#FFFFFF"],
      rows: [
        "00000000000000000000000000000000", "00000000000000000000000000000000", "00000000000000222200000000000000", "00000000000002222220000000000000",
        "00000000000002222220000000000000", "00000000000002222220000000000000", "00000000000002222220000000000000", "00000000000002222220000000000000",
        "00000000000022222222000000000000", "00000000000222211222200000000000", "00000000000221111112200000000000", "00000000000211111111200000000000",
        "00000000000212111121200000000000", "00000000000212211221200000000000", "00000000001112111121110000000000", "00000000000111111111100000000000",
        "00000000000111111111100000000000", "00000000002011111111020000000000", "00000000002011122111020000000000", "00000000000201111110200000000000",
        "00000000000002111120000000000000", "00000000000001222210000000000000", "00000000000011111111000000000000", "00000000000111111111100000000000",
        "00000000111111111111111100000000", "00000111111111111111111111100000", "00001111111111222211111111110000", "00011111111111111111111111111000",
        "00011111111111111111111111111000", "00011111111111111111111111111000", "00011111111111111111111111111000", "00000000000000000000000000000000"
      ]
    }
  }
];

export const ROLE_MERGING_RULES = [
  ["5 thành viên", "Mỗi người đảm nhận trọn vẹn 1 vai trò (PL, DG, LR, MS, RW)"],
  ["4 thành viên", "PL kiêm RW (PL viết thêm §1 Intro, §6 Threats, §7 Conclusion); giữ nguyên tách biệt DG, LR, MS"],
  ["3 thành viên", "Người 1: PL + RW + DG · Người 2: LR · Người 3: MS"],
  ["Dưới 3 thành viên", "Không đủ nhân lực để tách độc lập LR và MS nhằm bảo đảm kiểm soát chất lượng — cần báo người hướng dẫn điều chỉnh phạm vi"]
];

export const DOWNSCOPE_PROTOCOL = [
  ["Proposal chưa được duyệt đúng hạn GĐ 2", "Chỉ thực hiện RQ1, bỏ RQ2", "PL + Người hướng dẫn", "Không cần Amendment"],
  ["Dataset thiếu: N thực ≥ 80% N gốc", "Giảm N, ghi nhận sai lệch (Deviation) ở §3", "DG báo PL", "Ghi Deviation"],
  ["Dataset thiếu: N thực < 80% N gốc", "Giảm N + lập văn bản Amendment", "DG báo PL", "Bắt buộc Amendment"],
  ["Pilot thất bại: metric không tính được", "Dừng ngay, báo người hướng dẫn, lập Amendment trong 24 giờ", "PL", "Bắt buộc Amendment"],
  ["Thành viên gián đoạn đóng góp > 48 giờ", "Phân bổ lại đầu việc, cập nhật authorship.md và báo người hướng dẫn", "PL", "Ghi nhận quản trị"],
  ["Chi phí API vượt ngân sách dự kiến", "Chuyển sang model nhỏ/rẻ hơn + lập Amendment", "LR báo PL", "Bắt buộc Amendment"]
];

export const AMENDMENT_RULES = [
  ["Đổi RQ, metric chính, threshold, dataset hoặc hãng model (vd. OpenAI → Gemini)", "Bắt buộc Amendment"],
  ["Giảm cỡ mẫu N xuống dưới 80% N gốc do sự cố kỹ thuật", "Bắt buộc Amendment (< 80%)"],
  ["Chỉnh sửa prompt (kể cả thay đổi cách diễn đạt nhỏ)", "Bắt buộc Amendment"],
  ["Đổi phiên bản nhỏ cùng dòng model (vd. 2024-07-18 → 2024-08-06)", "Hỏi xác nhận người hướng dẫn"],
  ["Sửa lỗi bug script không đổi thiết kế nghiên cứu; chuẩn hóa format output", "Không cần — ghi rõ vào notes.md"]
];

export const COMMIT_CONVENTIONS = [
  ["Hoàn tất một bước trong pha", "[RBL-1A] add evidence-table - nguyen-van-a  |  feat(slr): add initial search log"],
  ["Chốt sản phẩm cuối giai đoạn", "[Phase 1] merge evidence tables + evidence map  |  merge(evidence): combine 5 member tables"],
  ["Hoàn tất vòng Pilot", "[RBL-4] pilot done - N=50, kappa=0.82"],
  ["Hoàn tất Full Experiment", "[RBL-4] full experiment - N=500, p=0.003, 98.1% valid"],
  ["Sửa lỗi nhỏ / tài liệu", "[fix] correct typo in proposal §4  |  docs(ie): update EC-O criteria"]
];

export const REPO_STRUCTURE = `[ten-du-an-nghien-cuu]/                ← Root = GitHub Repo (Private)
├── [thanh-vien-A]/SLR/                ← [RBL-1] papers/, search-log.md (kèm bảng seed/snowballing),
│                                         01_all_records.csv (cột source, seed),
│                                         02_after_screening_v1.csv, 03_final_included.csv,
│                                         prisma-flow.md, evidence-table.md, crosscheck.md
│                                         [RBL-2] rq-check.md
├── [thanh-vien-B]/SLR/ ...            ← Mỗi thành viên 1 thư mục riêng (tên không dấu)
├── team-synthesis/                    ← authorship.md, ie_criteria.md, review-protocol.md,
│                                         evidence-table-merged.md, prisma-team.md,
│                                         rq-evidence-map.md [RBL-1]; rq-validation.md [RBL-2];
│                                         proposal.md [RBL-3]
├── data/                              ← raw/ (CHỈ ĐỌC, kèm README nguồn + license),
│                                         pilot_sample.csv, pilot_ground_truth.csv,
│                                         full_ground_truth.csv [RBL-4]
├── scripts/                           ← test_api.py, run_experiment.py, compute_metric.py [RBL-4]
├── results/                           ← pilot_llm_output.csv, pilot_api_log.txt, pilot_analysis.ipynb,
│                                         full_llm_output.csv, full_api_log.txt, run_manifest.json,
│                                         excluded.csv, full_analysis.ipynb, summary.csv, codebook.md
├── figures/                           ← fig1_distribution.png, fig2_comparison.png (≥ 300 DPI)
├── paper/                             ← main.tex, references.bib, claims.md, sections/00–07*.tex,
│                                         figures/, output/paper_final.pdf, quality/ai_check_log.md
├── presentation/                      ← slides_proposal.pptx/.pdf, slides_final.pptx/.pdf
└── notes.md                           ← Mọi quyết định kỹ thuật, seed chọn mẫu & error log`;

export const FINAL_DELIVERABLES_TABLE = [
  ["Source code", "scripts/*.py + các notebook phân tích (.ipynb) chạy Restart & Run All không lỗi"],
  ["Dataset gốc", "data/raw/ (chỉ đọc) + README mô tả nguồn, license, ngày tải"],
  ["Kết quả thực nghiệm", "results/full_llm_output.csv + summary.csv + excluded.csv + full_api_log.txt + run_manifest.json + codebook.md"],
  ["Bài báo khoa học", "paper/main.tex + sections/00–07*.tex + references.bib + claims.md + paper/output/paper_final.pdf"],
  ["Biểu đồ gốc (≥ 300 DPI)", "figures/*.png có đủ title, nhãn trục, đơn vị và cỡ mẫu N"],
  ["Slide thuyết trình", "presentation/slides_proposal.* và slides_final.* (đủ cả .pptx và .pdf)"],
  ["Kho GitHub & Liêm chính", "Repo Private đủ lịch sử commit RBL-1 → RBL-5, README hướng dẫn tái lập, ai_check_log.md; KHÔNG có API key, .env hay file > 100MB"]
];

export const POSTER_CHIPS = {
  tl: ["Baseline ≠ Threshold", "≠ Metric", "Chốt trong Proposal"],
  mr: ["Tập chính thức", "= Đề thi niêm phong", "Mở đúng 1 lần"],
  bl: ["Claim → Evidence", "→ Warrant", "Empty = INVALID"]
};
