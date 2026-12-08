import type { GlossaryItem, StatOption, TemplateItem, ChecklistGroup } from "./types";

export const GLOSSARY: GlossaryItem[] = [
  // Câu hỏi nghiên cứu
  { term: "RQ (Research Question)", group: "Câu hỏi nghiên cứu", meaning: "Câu hỏi nghiên cứu trọng tâm mà nhóm phải trả lời bằng dữ liệu thực nghiệm.", where: "Mọi giai đoạn" },
  { term: "PICO (P, I, C, O)", group: "Câu hỏi nghiên cứu", meaning: "4 mảnh của một RQ: Population (dữ liệu/task), Intervention (kỹ thuật/công cụ/LLM), Comparison (đối chứng), Outcome (thước đo metric).", where: "RBL-1, RBL-2" },
  { term: "H0 / H1", group: "Câu hỏi nghiên cứu", meaning: "Giả thuyết không (không có khác biệt / không đạt ngưỡng) và giả thuyết đối (có khác biệt / đạt ngưỡng). Kiểm định thống kê quyết định có bác bỏ H0 hay không.", where: "RBL-3, RBL-4" },
  { term: "§ (Ký hiệu mục)", group: "Câu hỏi nghiên cứu", meaning: "Ký hiệu chỉ mục/chương trong tài liệu học thuật (vd. §3 = Mục 3 của Proposal hoặc bài báo).", where: "Mọi tài liệu" },
  // Tìm & lọc tài liệu
  { term: "SLR (Systematic Literature Review)", group: "Tìm & lọc tài liệu", meaning: "Tổng quan tài liệu có hệ thống: tìm, lọc và trích xuất theo quy trình ghi lại được để người khác lặp lại ra cùng kết quả (bản rút gọn trong RBL).", where: "RBL-1" },
  { term: "Search String", group: "Tìm & lọc tài liệu", meaning: "Chuỗi truy vấn logic dạng (P) AND (I) AND (O) dùng trên các CSDL như IEEE Xplore, ACM DL, OpenAlex.", where: "RBL-1" },
  { term: "IC / EC", group: "Tìm & lọc tài liệu", meaning: "Inclusion / Exclusion Criteria — Bộ tiêu chí nhận và loại paper có mã chuẩn (IC-L, IC-E, EC-O…) để ghi lý do mọi quyết định.", where: "RBL-1" },
  { term: "Dedup (Deduplication)", group: "Tìm & lọc tài liệu", meaning: "Loại bỏ bản ghi trùng lặp (cùng DOI hoặc cùng tiêu đề + tác giả + năm) trước khi sàng lọc.", where: "RBL-1" },
  { term: "Screening (V1, V2)", group: "Tìm & lọc tài liệu", meaning: "Hai vòng lọc: V1 đọc Title + Abstract, V2 đọc toàn văn (Full-text). Ghi INCLUDE / EXCLUDE / Unsure kèm mã lý do.", where: "RBL-1" },
  { term: "PRISMA", group: "Tìm & lọc tài liệu", meaning: "Chuẩn báo cáo luồng sàng lọc (tìm được → bỏ trùng → loại V1 → loại V2 → giữ lại). Mọi con số phải khớp số dòng CSV.", where: "RBL-1" },
  { term: "Snowballing (Backward / Forward)", group: "Tìm & lọc tài liệu", meaning: "Tìm paper theo đường trích dẫn từ 1 paper Seed INCLUDE: lùi = danh sách References (cũ hơn); tiến = bài trích dẫn Seed (mới hơn).", where: "RBL-1 A2b" },
  { term: "Evidence Table", group: "Tìm & lọc tài liệu", meaning: "Bảng trích xuất 8 cột (mỗi paper 1 dòng): Tool/LLM, Dataset, Metric, Kết quả số, Code, Hạn chế, Gần RQ.", where: "RBL-1, RBL-2" },
  { term: "Evidence Map", group: "Tìm & lọc tài liệu", meaning: "Bản đồ bằng chứng (rq-evidence-map.md) ánh xạ từng yếu tố P/I/C/O của RQ đang đứng trên nền paper nào và còn thiếu gì.", where: "RBL-1 B2" },
  // Kiểm chứng & Thiết kế
  { term: "Phản chứng", group: "Kiểm chứng & Thiết kế", meaning: "Paper trước đó đã trả lời trùng RQ: khớp 4/4 PICO → Replication (tái hiện); khớp 3/4 → Extension (mở rộng, yếu tố thứ 4 là đóng góp).", where: "RBL-2" },
  { term: "GAP (Khoảng trống)", group: "Kiểm chứng & Thiết kế", meaning: "Điều các nghiên cứu trước chưa làm mà RQ lấp vào: GAP-T (công cụ), GAP-M (thước đo), GAP-D (dữ liệu/domain), GAP-S (hạn chế chung).", where: "RBL-2, RBL-3" },
  { term: "Proposal", group: "Kiểm chứng & Thiết kế", meaning: "Đề cương nghiên cứu 8 mục đóng vai trò hợp đồng bất biến: khóa RQ, H0/H1, metric, threshold, protocol và kiểm định trước khi chạy.", where: "RBL-3" },
  { term: "Baseline", group: "Kiểm chứng & Thiết kế", meaning: "Đối tượng đối chứng để so sánh (chữ C trong PICO): công cụ cũ, model khác, chuyên gia hoặc prompt gốc — không phải một con số.", where: "RBL-3" },
  { term: "Metric", group: "Kiểm chứng & Thiết kế", meaning: "Thước đo định lượng cụ thể (F1, mutation score, cosine similarity…) — không ghi chung chung 'accuracy'.", where: "RBL-1 → RBL-4" },
  { term: "Threshold (θ)", group: "Kiểm chứng & Thiết kế", meaning: "Con số ngưỡng coi là 'đạt', bắt buộc có căn cứ theo Case 1 (paper đề xuất), Case 2 (trung vị SLR) hoặc Case 3 (mini-pilot).", where: "RBL-3" },
  // Thực nghiệm & Thống kê
  { term: "Pilot", group: "Thực nghiệm & Thống kê", meaning: "Chạy thử toàn bộ pipeline trên 5–10 mục pilot để bắt lỗi kỹ thuật & kiểm giả định; kết quả pilot KHÔNG đưa vào bài báo.", where: "RBL-4" },
  { term: "Tập chính thức", group: "Thực nghiệm & Thống kê", meaning: "Phần dữ liệu tách biệt hoàn toàn với mục pilot, được niêm phong và chỉ mở đúng 1 đợt (đủ K lần lặp) để tạo kết quả chính thức.", where: "RBL-1, RBL-4" },
  { term: "Ground Truth", group: "Thực nghiệm & Thống kê", meaning: "Đáp án chuẩn để so sánh đầu ra của công cụ/LLM (có sẵn trong benchmark hoặc do nhóm gán nhãn có kiểm IAA).", where: "RBL-4" },
  { term: "IAA & Cohen's κ", group: "Thực nghiệm & Thống kê", meaning: "Inter-Annotator Agreement — độ đồng thuận giữa 2 người gán nhãn: κ ≥ 0.8 tốt; 0.7–0.8 chấp nhận; < 0.7 dừng sửa guideline rồi gán lại.", where: "RBL-0, RBL-4" },
  { term: "INVALID", group: "Thực nghiệm & Thống kê", meaning: "Lượt chạy có output rỗng, cắt cụt hoặc lỗi sau retry: bắt buộc ghi INVALID và đếm riêng theo fail_type, không điền số giả.", where: "RBL-4" },
  { term: "p-value & Effect Size", group: "Thực nghiệm & Thống kê", meaning: "p-value là xác suất thấy kết quả cực đoan ít nhất như quan sát nếu H0 đúng (không phải xác suất H0 đúng). Effect size đo độ lớn chênh lệch thực tế — luôn báo cả hai.", where: "RBL-0, RBL-4" },
  { term: "TOST (Equivalence Test)", group: "Thực nghiệm & Thống kê", meaning: "Kiểm định tương đương hai phía với lề δ chốt trước — bắt buộc nếu muốn kết luận hai phương pháp 'tương đương' thay vì chỉ 'chưa thấy khác biệt'.", where: "RBL-3 §6, §5" },
  // Quy tắc liêm chính
  { term: "HARKing", group: "Quy tắc liêm chính", meaning: "Hypothesizing After Results are Known: đổi RQ, metric, kiểm định hoặc ngưỡng sau khi đã thấy dữ liệu. Bị cấm tuyệt đối.", where: "RBL-0, RBL-3" },
  { term: "Exploratory", group: "Quy tắc liêm chính", meaning: "Phân tích mở rộng ngoài kế hoạch Proposal: được phép thực hiện nhưng bắt buộc gắn nhãn riêng và không dùng để đổi kết luận RQ đã chốt.", where: "RBL-0, RBL-4" },
  { term: "Amendment", group: "Quy tắc liêm chính", meaning: "Văn bản đề nghị điều chỉnh thiết kế Proposal đã duyệt (RQ, N < 80%, model, prompt, metric) — phải được duyệt trước khi thực hiện.", where: "RBL-3" },
  { term: "Downscope", group: "Quy tắc liêm chính", meaning: "Thu hẹp phạm vi có kỷ luật khi gặp rủi ro (bỏ RQ2, giảm N theo seed, dùng model nhỏ hơn) theo Downscope Protocol.", where: "RBL-0, RBL-2" }
];

export const STAT_OPTIONS: StatOption[] = [
  {
    id: "cont-threshold",
    dataType: "continuous",
    design: "threshold",
    testName: "Wilcoxon signed-rank một mẫu (một phía)",
    h0: "Trung vị [metric] của [I] < θ (không đạt ngưỡng)",
    h1: "Trung vị [metric] của [I] ≥ θ (đạt ngưỡng)",
    effectSize: "Rank-biserial r một mẫu + Khoảng tin cậy 95% của trung vị",
    effectScale: "|r| ≈ 0.1 nhỏ · ≈ 0.3 trung bình · ≈ 0.5 lớn (Cohen, 1988)",
    example: "Kiểm tra median cosine similarity của test case do LLM sinh có đạt ≥ 0.85 trên N = 200 user story không.",
    caution: "Ngưỡng θ lấy từ Case 2/3 bắt buộc chạy thêm phân tích độ nhạy (θ ± 0.05) và ghi rõ nếu kết luận đổi chiều."
  },
  {
    id: "cont-paired2",
    dataType: "continuous",
    design: "paired2",
    testName: "Wilcoxon signed-rank ghép cặp (mặc định hai phía)",
    h0: "Trung vị hiệu [metric] giữa [I] và [C] trên cùng các mục bằng 0",
    h1: "[Metric] của [I] khác [C] trên cùng các mục",
    effectSize: "Rank-biserial r ghép cặp (phi tham số) hoặc Cohen's dz (nếu gần chuẩn)",
    effectScale: "|r| ≈ 0.1 nhỏ · 0.3 trung bình · 0.5 lớn · |dz| ≈ 0.2 / 0.5 / 0.8",
    example: "GPT-4o mini và EvoSuite cùng chạy trên chính xác 200 hàm Java đo mutation score (dữ liệu ghép cặp, KHÔNG dùng Mann-Whitney U).",
    caution: "Kiểm histogram hiệu từng cặp trước khi đọc p-value (cần xấp xỉ đối xứng); ghi số cặp có hiệu bằng 0; loại listwise các mục incomplete ở bất kỳ điều kiện nào."
  },
  {
    id: "cont-indep2",
    dataType: "continuous",
    design: "indep2",
    testName: "Mann-Whitney U (Wilcoxon rank-sum, hai nhóm độc lập)",
    h0: "Phân phối [metric] của hai nhóm mục độc lập [I] và [C] không khác nhau",
    h1: "Phân phối [metric] của hai nhóm độc lập [I] và [C] khác nhau",
    effectSize: "Cliff's δ (phi tham số) hoặc Vargha-Delaney Â12 / Cohen's d",
    effectScale: "|δ| < 0.147 không đáng kể · < 0.33 nhỏ · < 0.474 trung bình · ≥ 0.474 lớn (Romano et al., 2006)",
    example: "So sánh mutation score giữa hai tập dự án hoàn toàn khác nhau không thể ghép cặp từng hàm.",
    caution: "Nếu dữ liệu được đo trên cùng một tập hàm/mục cho cả 2 công cụ thì phải dùng Wilcoxon ghép cặp, không dùng Mann-Whitney U."
  },
  {
    id: "cont-multi3",
    dataType: "continuous",
    design: "multi3",
    testName: "Friedman test (≥ 3 điều kiện ghép cặp) + hậu kiểm từng cặp hiệu chỉnh Holm",
    h0: "[Metric] không có sự khác biệt giữa tất cả các điều kiện",
    h1: "Ít nhất một cặp điều kiện có [metric] khác nhau",
    effectSize: "Kendall's W (tổng thể) + Rank-biserial r ghép cặp cho từng cặp hậu kiểm",
    effectScale: "Hiệu chỉnh mức α (Holm / Bonferroni) cho mọi so sánh từng cặp sau Friedman",
    example: "So sánh đồng thời 3 điều kiện: GPT-4o mini, DeepSeek V3 và EvoSuite trên cùng 150 class Java.",
    caution: "Không chạy nhiều phép Wilcoxon riêng lẻ mà bỏ qua hiệu chỉnh đa kiểm định (dễ tăng dương tính giả)."
  },
  {
    id: "bin-threshold",
    dataType: "binary",
    design: "threshold",
    testName: "Binomial exact test (một phía)",
    h0: "Tỷ lệ đạt của [I] < θ",
    h1: "Tỷ lệ đạt của [I] ≥ θ",
    effectSize: "Chênh lệch tỷ lệ (p̂ − θ) + Khoảng tin cậy 95% Wilson cho tỷ lệ",
    effectScale: "Báo tỷ lệ phần trăm kèm tử số/mẫu số tuyệt đối (vd. 142/200 = 71.0%)",
    example: "Kiểm tra tỷ lệ test case biên dịch thành công của LLM có đạt ≥ 60% trên 200 mục không.",
    caution: "N là số mục độc lập (sau khi gộp K lần lặp theo quy tắc đa số), không dùng N × K làm cỡ mẫu kiểm định."
  },
  {
    id: "bin-paired2",
    dataType: "binary",
    design: "paired2",
    testName: "McNemar test (đúng/sai ghép cặp trên cùng các mục)",
    h0: "Tỷ lệ đạt của [I] và [C] trên cùng các mục không khác nhau",
    h1: "Tỷ lệ đạt của [I] và [C] khác nhau",
    effectSize: "Chênh lệch tỷ lệ ghép cặp (Δp) hoặc Odds Ratio kèm 95% CI",
    effectScale: "Trình bày kèm bảng 2×2 các cặp bất đồng (b: I đúng/C sai vs c: I sai/C đúng)",
    example: "So sánh tỷ lệ test chạy pass không lỗi giữa GPT-4o mini và Claude trên cùng 300 bài toán.",
    caution: "Khi tổng số cặp bất đồng (b + c) nhỏ (< 25), dùng bản McNemar exact (nhị thức) thay vì xấp xỉ chi-square."
  },
  {
    id: "bin-indep2",
    dataType: "binary",
    design: "indep2",
    testName: "Fisher's exact test (hai nhóm độc lập)",
    h0: "Tỷ lệ đạt giữa hai nhóm độc lập [I] và [C] là như nhau",
    h1: "Tỷ lệ đạt giữa hai nhóm độc lập khác nhau",
    effectSize: "Odds Ratio / Risk Difference kèm khoảng tin cậy 95%",
    effectScale: "Báo rõ bảng tần số 2×2 và cỡ mẫu từng nhóm",
    example: "So sánh tỷ lệ phát hiện bug giữa hai nhóm người tham gia độc lập (nhóm dùng AI vs nhóm làm thủ công).",
    caution: "Nếu cùng một nhóm người làm cả hai điều kiện thì phải chuyển sang thiết kế ghép cặp (McNemar)."
  },
  {
    id: "bin-multi3",
    dataType: "binary",
    design: "multi3",
    testName: "Cochran's Q test + hậu kiểm McNemar hiệu chỉnh Holm",
    h0: "Tỷ lệ đạt không khác nhau giữa ≥ 3 điều kiện trên cùng các mục",
    h1: "Ít nhất một cặp điều kiện có tỷ lệ đạt khác nhau",
    effectSize: "Chênh lệch tỷ lệ từng cặp (Δp) kèm 95% CI đã hiệu chỉnh",
    effectScale: "Luôn báo cả tỷ lệ từng điều kiện và các cặp khác biệt sau hiệu chỉnh Holm",
    example: "So sánh tỷ lệ biên dịch đúng của 2 LLM và 1 công cụ truyền thống trên cùng 200 lớp mã nguồn.",
    caution: "Đảm bảo loại nhất quán mọi mục bị incomplete ở bất kỳ điều kiện nào trong phân tích chính."
  },
  {
    id: "corr-paired2",
    dataType: "correlation",
    design: "paired2",
    testName: "Bootstrap ghép cặp hoặc Kiểm định hoán vị (Permutation Test) cho Δρ",
    h0: "ρ(I) = ρ(C), tức hiệu hệ số tương quan Δρ = 0",
    h1: "Δρ ≠ 0 (mức độ tương quan thay đổi giữa hai điều kiện)",
    effectSize: "Δρ (Spearman hoặc Pearson) kèm khoảng tin cậy 95% Bootstrap (≥ 10.000 lần lặp)",
    effectScale: "Báo cả ρ(I), ρ(C) riêng lẻ và Δρ với seed cố định để tái lập bootstrap",
    example: "So sánh mức tương quan giữa độ phức tạp mã nguồn và độ phủ kiểm thử dưới hai chiến lược prompt khác nhau.",
    caution: "Khóa random seed trước khi chạy bootstrap/permutation và ghi số lần lấy mẫu lặp vào §3.4."
  }
];

export const TEMPLATES: TemplateItem[] = [
  {
    id: "tpl-gitignore",
    title: ".gitignore chuẩn bảo vệ API Key",
    filename: ".gitignore",
    pillar: "experiment",
    lang: "text",
    desc: "Chặn tuyệt đối lộ API key, file .env, cache Python và dataset quá 100MB lên GitHub.",
    content: `# API keys & secrets: TUYỆT ĐỐI không commit
.env
*.env
secrets.json
api_key.txt
config.py

# Python cache & môi trường ảo
__pycache__/
*.pyc
.venv/
venv/
.ipynb_checkpoints/

# OS files
.DS_Store
desktop.ini
Thumbs.db

# File lớn (bỏ comment nếu data > 100MB)
# data/raw/`
  },
  {
    id: "tpl-ie",
    title: "Tiêu chí IC/EC & Phân công nguồn",
    filename: "team-synthesis/ie_criteria.md",
    pillar: "slr",
    lang: "markdown",
    desc: "Khóa tiêu chí nhận/loại dùng chung cho toàn nhóm trước khi chạy lượt tìm kiếm đầu tiên.",
    content: `# Tiêu chí IC/EC & Phân công CSDL
**RQ:** [Ghi nguyên văn câu hỏi nghiên cứu]

## 1. Phân công cơ sở dữ liệu (phủ ≥ 3 CSDL chính)
| Thành viên | Nguồn phụ trách |
|---|---|
| Thành viên 1 | IEEE Xplore |
| Thành viên 2 | ACM Digital Library |
| Thành viên 3 | OpenAlex |
| Thành viên 4 | Semantic Scholar |
| Thành viên 5 | Google Scholar (bổ sung) |

## 2. Inclusion Criteria (IC)
- **IC-L:** Bài báo viết bằng tiếng Anh.
- **IC-T:** Đăng trên hội nghị hoặc tạp chí khoa học (không phải blog, luận văn).
- **IC-E:** Có ít nhất 1 con số kết quả thực nghiệm trong Table hoặc Figure.
- **IC-Y:** Xuất bản từ năm [2020] trở đi (lý do: [mốc công nghệ]).
- **IC-P:** Đánh giá trên task/dữ liệu: [PICO.P].
- **IC-I:** Áp dụng kỹ thuật/công cụ/LLM: [PICO.I].

## 3. Exclusion Criteria (EC)
- **EC-D:** Trùng lặp (cùng DOI hoặc cùng tiêu đề + tác giả + năm).
- **EC-A:** Không truy cập được toàn văn (full-text).
- **EC-S:** Bài ngắn dưới 4 trang (poster, extended abstract).
- **EC-N:** Không có thực nghiệm (vision paper, tutorial).
- **EC-O:** Ngoài phạm vi task — loại rõ: [task dễ nhầm 1], [task dễ nhầm 2].`
  },
  {
    id: "tpl-readme",
    title: "Mẫu README.md ban đầu cho Kho GitHub",
    filename: "README.md",
    pillar: "design",
    lang: "markdown",
    desc: "Khung README chuẩn tại thư mục gốc của repo Private theo dõi tiến độ 5 giai đoạn và hướng dẫn tái lập.",
    content: `# [Tên đề tài nghiên cứu ngắn gọn]
**Nhóm:** [Tên nhóm]
**Thành viên:** [Họ tên 1] (PL), [Họ tên 2] (DG), [Họ tên 3] (LR), [Họ tên 4] (MS), [Họ tên 5] (RW)

## Tiến độ 5 giai đoạn
- [ ] GĐ 1 (RBL-1): Tìm paper, PRISMA 2 nhánh & Evidence Map
- [ ] GĐ 2 (RBL-2 + RBL-3): Kiểm chứng RQ & Đề cương Proposal 8 mục
- [ ] GĐ 3 (RBL-4 Pilot + §1–§3): 7 Gate E1–E7, Pilot & Nháp §1–§3
- [ ] GĐ 4 (RBL-4 Full + §4–§6): Thực nghiệm đầy đủ, Thống kê & Nháp §4–§6
- [ ] GĐ 5 (RBL-5a + RBL-5b): Hoàn thiện bài báo, Kiểm AI/Đạo văn & Slide

## Hướng dẫn tái lập (Reproducibility)
1. Cài đặt môi trường: \`pip install -r requirements.txt\`
2. Khai báo API key trong file \`.env\` (không commit lên repo).
3. Chạy kiểm tra: \`python scripts/test_api.py\` và \`python scripts/compute_metric.py\`.
4. Tái lập phân tích thống kê: mở \`results/full_analysis.ipynb\` và chọn *Restart & Run All*.`
  },
  {
    id: "tpl-protocol",
    title: "Giao thức Tổng quan Tài liệu (Review Protocol)",
    filename: "team-synthesis/review-protocol.md",
    pillar: "slr",
    lang: "markdown",
    desc: "Khóa search string, danh sách nguồn, mốc thời gian tìm kiếm và quy trình kiểm chéo trước khi chạy lượt tìm đầu tiên.",
    content: `# Review Protocol (Khóa trước lượt tìm đầu tiên)
- **RQ nguyên văn:** [...]
- **Ngày khóa protocol:** YYYY-MM-DD
- **Search String 3 khối gốc:** \`(P) AND (I) AND (O)\`
- **Cơ sở dữ liệu (≥ 3 nguồn chính):** IEEE Xplore, ACM DL, OpenAlex, Semantic Scholar, Google Scholar (bổ sung)
- **Tiêu chí IC/EC:** Xem \`team-synthesis/ie_criteria.md\`
- **Quy trình Screening:** 2 vòng (V1 Title/Abstract → V2 Full-text); kiểm chéo 20% V1 loại và ≥ 20% Evidence Table
- **Quy trình Snowballing:** Mỗi thành viên chọn 1 Seed INCLUDE (≥ 3/4 PICO, 10–200 citations), chạy 1 lượt Backward + Forward tách thành nhánh PRISMA riêng`
  },
  {
    id: "tpl-searchlog",
    title: "Nhật ký Tìm kiếm & Bảng Seed Snowballing",
    filename: "SLR/search-log.md",
    pillar: "slr",
    lang: "markdown",
    desc: "Ghi chính xác chuỗi truy vấn, bộ lọc, số kết quả thô và thông tin Seed dùng để chạy snowballing 2 hướng.",
    content: `# Search Log — [Họ tên]
- **CSDL phụ trách:** [IEEE Xplore | ACM DL | OpenAlex | Semantic Scholar | Google Scholar]
- **Ngày chạy truy vấn:** YYYY-MM-DD
- **Search String nguyên văn đã dán:** \`(...)\`
- **Bộ lọc áp dụng:** Năm >= 2020 · Tiếng Anh · Conference/Journal
- **Số kết quả thô (01_all_records.csv):** [N]

## Bảng Seed & Snowballing (1 lượt lùi + tiến)
| Seed Paper (Author, Year) | Khớp PICO | Citations | Backward (References) | Forward (Cited by) | Sau bỏ trùng & lọc IC/EC |
|---|---|---|---|---|---|
| [Tên bài Seed INCLUDE] | 4/4 | [số] | [số] | [số] | [số INCLUDE mới] |`
  },
  {
    id: "tpl-prisma",
    title: "Báo cáo Luồng PRISMA 2 Nhánh",
    filename: "SLR/prisma-flow.md",
    pillar: "slr",
    lang: "markdown",
    desc: "Khớp 100% số dòng giữa các file 01–03 CSV theo cột source (database vs snowball).",
    content: `# PRISMA Flow — [Họ tên / Nhóm]
## Nhánh 1: Cơ sở dữ liệu chính (\`source=database\`)
- Bản ghi thu được (\`01_all_records.csv\`): [N0]
- Sau loại trùng lặp (Dedup): [N1] (loại EC-D: [d])
- Sàng lọc V1 (Title/Abstract): giữ [N2] · loại [e1] (nêu mã lý do EC-O, EC-N...)
- Sàng lọc V2 (Full-text): giữ [N3] · loại [e2] (nêu mã lý do EC-A, EC-S, EC-E...)

## Nhánh 2: Snowballing 1 lượt (\`source=snowball\`)
- Ứng viên từ Backward + Forward (1 Seed): [S0]
- Sau bỏ bài đã có trong CSDL chính: [S1]
- Sau lọc cùng bộ IC/EC (V1 + V2): giữ [S2]

## Tổng Included cuối cùng (\`03_final_included.csv\`)
- **Tổng = N3 + S2 = [Tổng]** (khớp chính xác số dòng file \`03_final_included.csv\`).`
  },
  {
    id: "tpl-crosscheck",
    title: "Biên bản Kiểm chéo Vòng tròn 20%",
    filename: "SLR/crosscheck.md",
    pillar: "slr",
    lang: "markdown",
    desc: "Ghi lại kết quả kiểm chéo ≥ 20% bài loại V1 và ≥ 20% Evidence Table (tối thiểu 3 paper) giữa các thành viên.",
    content: `# Biên bản Kiểm chéo — Người kiểm: [Họ tên] · Kiểm phần của: [Thành viên X]
**Ngày kiểm:** YYYY-MM-DD

## 1. Kiểm chéo 20% bài loại V1 (từ 02_after_screening_v1.csv)
| Paper ID / Title | Quyết định gốc | Quyết định kiểm chéo | Đồng thuận? | Cách giải quyết nếu lệch |
|---|---|---|---|---|
| [Bài 1] | EXCLUDE (EC-O) | EXCLUDE (EC-O) | Đồng ý | — |

## 2. Kiểm chéo ≥ 20% Evidence Table (tối thiểu 3 paper)
| Paper | Cột kiểm tra (Tool, Dataset, Metric, Kết quả số, Hạn chế) | Sai lệch phát hiện | Đã sửa? |
|---|---|---|---|
| [Paper 1] | Đối chiếu Table/Figure gốc | Không có / [Mô tả cụ thể] | [x] |`
  },
  {
    id: "tpl-evmap",
    title: "Bản đồ Bằng chứng P/I/C/O (Evidence Map)",
    filename: "team-synthesis/rq-evidence-map.md",
    pillar: "slr",
    lang: "markdown",
    desc: "Ánh xạ từng yếu tố P/I/C/O của RQ lên các paper đã giữ lại và liệt kê ứng viên phản chứng để kiểm ở GĐ 2.",
    content: `# Bản đồ Bằng chứng P/I/C/O — [Mã đề tài]
**Tổng paper gộp (\`evidence-table-merged.md\`):** [≥ 12]

| Yếu tố RQ | Nội dung cụ thể của nhóm | Các paper làm nền trong SLR | Ghi chú khoảng trống / Chưa có |
|---|---|---|---|
| **P** (Population) | [...] | [Paper A, B, C] | [...] |
| **I** (Intervention) | [...] | [Paper D, E] | [...] |
| **C** (Comparison) | [...] | [Paper A, F] | [...] |
| **O** (Outcome) | [...] | [Paper B, C, G] | [...] |

## Danh sách ứng viên Phản chứng (khớp ≥ 3/4 PICO) & Phân công kiểm ở GĐ 2
| Paper ứng viên | Nguồn | Khớp dự kiến | Thành viên kiểm chi tiết |
|---|---|---|---|
| [Author Year] | IEEE Xplore | 3/4 (P, C, O) | [Họ tên] |`
  },
  {
    id: "tpl-rq-check",
    title: "Phiếu kiểm chứng phản chứng cá nhân",
    filename: "SLR/rq-check.md",
    pillar: "design",
    lang: "markdown",
    desc: "Bảng đối chiếu P/I/C/O cho các ứng viên phản chứng từ nguồn cá nhân và lớp tìm bổ sung L1–L3.",
    content: `# Kiểm chứng RQ — phần của [Họ tên]
**Nguồn phụ trách:** [IEEE Xplore | ACM DL | OpenAlex | ...]
**Lớp bổ sung:** [L1 | L2 | L3 | không]   **Ngày:** YYYY-MM-DD

## 1. Bảng phản chứng (ứng viên khớp ≥ 3/4 P/I/C/O từ nguồn của tôi)
| Paper | P giống? | I giống? | C giống? | O giống? | Chi tiết khác biệt |
|---|---|---|---|---|---|
| Chen 2023 | Có | Không | Có | Có | Dùng GPT-3.5; RQ dùng GPT-4o mini |
| Liu 2024 | Có | Có | Không | Không | Đo BLEU; RQ đo mutation score |

**Kết luận phần của tôi:** Không có / Có phản chứng ([tên paper], giống [3/4 hoặc 4/4] yếu tố).

## 2. Lớp tìm kiếm bổ sung (nếu được phân công)
- Query nguyên văn: [...]
- Số kết quả: [...] · Có phản chứng mới không: [Có/Không]

## 3. Ghi chú khả thi từ các paper đã đọc
- Code công khai / GitHub: [...]
- Cỡ mẫu phổ biến, chi phí, khó khăn kỹ thuật các bài trước báo cáo: [...]`
  },
  {
    id: "tpl-rq-val",
    title: "Hồ sơ Kiểm chứng RQ cấp nhóm",
    filename: "team-synthesis/rq-validation.md",
    pillar: "design",
    lang: "markdown",
    desc: "Tổng hợp phản chứng, nhãn tính mới, ma trận khả thi 7 tiêu chí và phát biểu GAP 1–2 câu dùng thẳng cho Proposal §2.",
    content: `# Hồ sơ Kiểm chứng RQ — [Mã đề tài]
## 1. RQ nguyên văn & PICO
- **RQ:** [...]
- **P:** [...] · **I:** [...] · **C:** [...] · **O:** [...]

## 2. Bằng chứng làm nền (tóm tắt rq-evidence-map.md, N = [số] paper)
- Nền cho P / I / C / O: [...]

## 3. Phản chứng tổng hợp mọi nguồn & 2–3 paper mạnh nhất 12 tháng qua
- Nhãn tính mới của nhóm: **New / Extension / Replication** — Lý do: [...]

## 4. Rà soát khả thi 7 tiêu chí
- Kết quả: [0] ❌ / [số] ⚠️ → **An toàn / Rủi ro cao (+ kế hoạch) / Downscope**

## 5. Phát biểu khoảng trống GAP (1–2 câu, dùng thẳng trong Proposal §2)
- Loại: **GAP-T / GAP-M / GAP-D / GAP-S**
- Phát biểu: "Trong các paper nhóm đã xem xét, chưa có nghiên cứu nào đánh giá [I] cho [P] bằng [O] so với [C]."

## 6. Thiết kế sơ bộ
- Dataset + tập con: [...] · Metric: [...] · Nguồn Threshold: Case 1 / 2 / 3 · Baseline: [...]

## 7. Quyết định cuối cùng
- Giữ nguyên RQ / Đổi I hoặc C (ngày chốt: YYYY-MM-DD)`
  },
  {
    id: "tpl-proposal",
    title: "Khung đầu đề Proposal & Xung đột lợi ích",
    filename: "team-synthesis/proposal.md",
    pillar: "design",
    lang: "markdown",
    desc: "Phần mở đầu chuẩn của Research Proposal kèm khai báo Xung đột lợi ích (§1) và cấu trúc 8 mục.",
    content: `# Research Proposal: [Tên đề tài ngắn gọn]
**Nhóm:** [Tên nhóm]   **Thành viên:** [Họ tên (Vai trò: PL/DG/LR/MS/RW), ...]
**Ngày nộp:** YYYY-MM-DD   **Version:** 1.0
**Xung đột lợi ích và hỗ trợ:** Không có / [API credit, tài trợ, quan hệ với nhà cung cấp tool/dataset]

## §2 Problem Statement (~1 trang, gọi tên ≥ 3 paper)
## §3 Related Work (tổng hợp theo pattern, trỏ vào GAP)
## §4 Research Questions, H0/H1 & Threshold (nguồn Case 1/2/3)
## §5 Experiment Protocol (§5.1–§5.6 + §5.7 Đạo đức, §5.8 Đối chứng công bằng, §5.9 Metric, §5.10 Failure Taxonomy)
## §6 Evaluation Plan (Power, TOST, Độ nhạy ngưỡng, Dữ liệu cụm, Nhiều miền)
## §7 Threats to Validity (Internal, External, Construct, Conclusion + Mitigation cụ thể)
## §8 Timeline, Phân công, Chi phí API (token vào + ra + buffer 20%) & Dự phòng`
  },
  {
    id: "tpl-amendment",
    title: "Văn bản Xin điều chỉnh Đề cương (Amendment)",
    filename: "team-synthesis/amendment-v1.md",
    pillar: "design",
    lang: "markdown",
    desc: "Bắt buộc lập và chờ phê duyệt trước khi thực hiện bất kỳ thay đổi lớn nào sau khi Proposal đã khóa.",
    content: `# Proposal Amendment — v[1]
**Nhóm:** [...]   **Ngày yêu cầu:** YYYY-MM-DD
**Proposal gốc:** v1.0 đã duyệt ngày YYYY-MM-DD

## 1. Thay đổi đề xuất
| Mục | Nội dung cũ (v1.0) | Nội dung mới đề xuất | Lý do kỹ thuật bắt buộc phải đổi |
|---|---|---|---|
| [§5.1 / §4...] | [...] | [...] | [...] |

## 2. Trạng thái dữ liệu tại thời điểm xin Amendment
- [ ] Chưa chạy thực nghiệm nào
- [ ] Đã chạy Pilot (cách xử lý dữ liệu Pilot: [...])
- [ ] Đã chạy Full (chỉ áp dụng trường hợp bất khả kháng)

## 3. Cam kết liêm chính
Nhóm cam kết giữ nguyên cấu hình cũ và chưa thực thi thay đổi cho đến khi nhận được xác nhận phê duyệt.
- **PL xác nhận:** [Họ tên, ngày]
- **Người hướng dẫn phê duyệt:** __________________ ngày __________`
  },
  {
    id: "tpl-jsonl",
    title: "Nhật ký gọi API chuẩn JSONL",
    filename: "results/pilot_api_log.txt",
    pillar: "experiment",
    lang: "json",
    desc: "Mỗi lượt gọi API lưu thành 1 dòng JSON Lines ghi đủ model snapshot, token, chi phí, finish_reason và failure_type.",
    content: `{
  "call_id": "pilot_001",
  "item_id": "func_042",
  "condition": "llm_fewshot",
  "run_index": 1,
  "exec_order": 3,
  "timestamp": "2026-11-02T14:30:00Z",
  "model_requested": "gpt-4o-mini-2024-07-18",
  "model_response": "gpt-4o-mini-2024-07-18",
  "prompt_sha256": "a94f2c...",
  "temperature": 0.0,
  "top_p": 1.0,
  "max_tokens": 1024,
  "prompt_tokens": 850,
  "completion_tokens": 320,
  "total_tokens": 1170,
  "cost_usd": 0.00032,
  "latency_ms": 1420,
  "finish_reason": "stop",
  "failure_type": null
}`
  },
  {
    id: "tpl-claims",
    title: "Bảng Claim → Evidence → Warrant",
    filename: "paper/claims.md",
    pillar: "writing",
    lang: "markdown",
    desc: "Kiểm soát mọi khẳng định chính ở Abstract, §1, §5 và §7 không vượt quá bằng chứng dữ liệu.",
    content: `# Bảng kiểm soát lập luận — paper/claims.md

| Vị trí | Claim (Khẳng định gì) | Evidence (Số liệu / Bảng / Cite) | Warrant (Vì sao đủ kết luận) | Giới hạn phạm vi (ghi riêng) |
|---|---|---|---|---|
| §4 / §5 | Kỹ thuật Few-shot tăng mutation score so với Zero-shot | Bảng 3: median tăng từ 42.1% lên 58.4% (N = 200, paired Wilcoxon p < 0.001, r = 0.45, 95% CI 11.2–20.8%) | Mutation score đo năng lực diệt lỗi nhân tạo; kiểm định ghép cặp & effect size trung bình chứng minh chênh lệch không do ngẫu nhiên | Chỉ áp dụng cho các lớp Java trong benchmark SWE-Mutation; không suy rộng sang ngôn ngữ khác |

## 4 câu hỏi của người Review độc lập
1. Claim có vượt quá Evidence không?
2. Có Warrant ngầm nào chưa được nói rõ không?
3. Có cách giải thích thay thế nào cho kết quả mà bài chưa thừa nhận không?
4. Đoạn này trả lời trực tiếp RQ nào?`
  },
  {
    id: "tpl-maintex",
    title: "Khung main.tex chuẩn IEEEtran (Overleaf)",
    filename: "paper/main.tex",
    pillar: "writing",
    lang: "latex",
    desc: "Cấu trúc mô-đun chia 8 file .tex độc lập cho nhóm 5 người viết song song không xung đột.",
    content: `\\documentclass[conference]{IEEEtran}
\\usepackage[utf8]{inputenc}
\\usepackage{graphicx}
\\usepackage{booktabs}
\\usepackage{hyperref}

\\begin{document}
\\title{Your Concise Empirical Research Title}
\\author{\\IEEEauthorblockN{Author 1, Author 2, Author 3, Author 4, Author 5}
\\IEEEauthorblockA{Research Affiliation}}
\\maketitle

\\begin{abstract}
\\input{sections/00_abstract}
\\end{abstract}

\\begin{IEEEkeywords}
large language models, unit test generation, mutation score, empirical software engineering
\\end{IEEEkeywords}

\\input{sections/01_intro}
\\input{sections/02_related}
\\input{sections/03_method}
\\input{sections/04_results}
\\input{sections/05_discussion}
\\input{sections/06_threats}
\\input{sections/07_conclusion}

\\section*{Data Availability}
Replication package (code, prompts, raw outputs) is archived at Zenodo (DOI: 10.5281/zenodo.XXXXXXX).

\\section*{Conflict of Interest}
The authors declare no conflict of interest.

\\bibliographystyle{IEEEtran}
\\bibliography{references}
\\end{document}`
  },
  {
    id: "tpl-bibtex",
    title: "Mẫu Entry BibTeX chuẩn có DOI",
    filename: "paper/references.bib",
    pillar: "writing",
    lang: "bibtex",
    desc: "Key chuẩn authorYEARkeyword, luôn ưu tiên bản đã xuất bản chính thức thay vì preprint arXiv.",
    content: `@article{tang2024chatgpt,
  author  = {Tang, Yutian and Liu, Zhijie and Zhou, Zhichao and Luo, Xiapu},
  title   = {ChatGPT vs SBST: A Comparative Assessment of Unit Test Suite Generation},
  journal = {IEEE Transactions on Software Engineering},
  year    = {2024},
  doi     = {10.1109/TSE.2024.3382365}
}

@inproceedings{siddiq2024junit,
  author    = {Siddiq, Mohammed Latif and Santos, Joanna C. S. and Tanvir, Ridwanul Hasan and Ulfat, Noshin and Al Rifat, Fahmid and Carvalho Lopes, Vin{\\'i}cius},
  title     = {Using Large Language Models to Generate JUnit Tests: An Empirical Study},
  booktitle = {Proceedings of EASE 2024},
  year      = {2024},
  doi       = {10.1145/3661167.3661216}
}`
  },
  {
    id: "tpl-aicheck",
    title: "Nhật ký Kiểm tra Văn phong AI & Khai báo",
    filename: "paper/quality/ai_check_log.md",
    pillar: "writing",
    lang: "markdown",
    desc: "Ghi kết quả kiểm tra từng section qua ≥ 2 công cụ detector, giải trình bản nháp và khai báo dùng AI.",
    content: `# AI Writing Check Log
**Paper:** [Tên bài báo]   **Ngày kiểm cuối:** YYYY-MM-DD
**Công cụ (≥ 2):** [vd. SciSpace (ngày ...), Copyleaks (ngày ...)]

| Section | Công cụ 1 % | Công cụ 2 % | Đoạn cần đọc lại / viết lại | Đã sửa |
|---|---|---|---|---|
| Abstract | | | | [ ] |
| §1 Introduction | | | | [ ] |
| §2 Related Work | | | | [ ] |
| §3 Methodology | | | | [ ] |
| §4 Results | | | | [ ] |
| §5 Discussion | | | | [ ] |
| §6 Threats | | | | [ ] |
| §7 Conclusion | | | | [ ] |

**Giải trình (nếu đoạn bị đánh dấu do nhóm tự viết):** [Đính kèm lịch sử bản nháp Overleaf / commit Git]

**Khai báo sử dụng AI:** AI được dùng để [gợi ý từ khóa / soát lỗi ngữ pháp]; công cụ [tên]; phần đã tự kiểm chứng [100% số liệu, DOI, mã nguồn]; AI KHÔNG được dùng để [tạo dữ liệu thực nghiệm hay viết nguyên văn phân tích kết quả].

**Kết luận:** [Đã đạt / Cần rà thêm]`
  }
];

export const CHECKLIST_GROUPS: ChecklistGroup[] = [
  {
    id: "chk-p15",
    code: "GATE P1–P5 & SLR",
    title: "Cổng Evidence Table (P1–P5) & Snowballing (GĐ 1)",
    pillar: "slr",
    desc: "Bắt buộc đạt trước khi bước sang kiểm chứng phản chứng RQ ở Giai đoạn 2.",
    items: [
      { id: "c1-1", text: "P1: Bảng gộp evidence-table-merged.md đạt ≥ 12 paper included (phủ ≥ 3 CSDL chính)." },
      { id: "c1-2", text: "P2: Cột Tool/LLM có ≥ 90% hàng ghi rõ tên mô hình/công cụ cụ thể (không ghi 'AI model')." },
      { id: "c1-3", text: "P3: Cột Kết quả có ≥ 50% hàng chứa con số định lượng trích từ Table/Figure thật." },
      { id: "c1-4", text: "P4: Cột Hạn chế có ≥ 50% hàng trích từ Threats to Validity / Future Work." },
      { id: "c1-5", text: "P5: Cột Metric ghi tên cụ thể (mutation score, F1, cosine…), không ghi 'accuracy' chung chung." },
      { id: "c1-6", text: "Mỗi thành viên tự snowball đúng 1 Seed INCLUDE (khớp ≥ 3/4 PICO, 10–200 citations) cả 2 hướng lùi + tiến, vẽ thành nhánh PRISMA riêng." },
      { id: "c1-7", text: "Số liệu PRISMA khớp 100% số dòng thực tế trong 01–03 CSV theo cột source; đã kiểm chéo 20% V1 loại và ≥ 20% Evidence Table (crosscheck.md)." }
    ]
  },
  {
    id: "chk-rbl23",
    code: "D2 · PROPOSAL",
    title: "Kiểm chứng RQ (RBL-2) & Đề cương Proposal 8 mục (RBL-3)",
    pillar: "design",
    desc: "Khóa hợp đồng nghiên cứu bất biến trước khi chạm vào dữ liệu thực nghiệm.",
    items: [
      { id: "c2-1", text: "Mỗi thành viên có bảng phản chứng P/I/C/O cụ thể; đã so với 2–3 paper mạnh nhất 12 tháng gần đây (đóng góp không chỉ là 'model mới hơn')." },
      { id: "c2-2", text: "Ma trận khả thi 7 tiêu chí không còn mục ❌ (hoặc đã có kế hoạch Downscope rõ ràng)." },
      { id: "c2-3", text: "§2 nêu ≥ 3 paper cụ thể theo tên; §4 RQ đủ P/I/C/O cụ thể; H0/H1 khớp 100% kiểm định đã chọn (không để TBD)." },
      { id: "c2-4", text: "Ngưỡng Threshold có căn cứ Case 1 / 2 / 3 (nếu Case 2/3 đã chốt phân tích độ nhạy ở §6)." },
      { id: "c2-5", text: "§5 có model snapshot + ngày truy cập + đường gọi API, prompt nguyên văn, tách ID Pilot vs Chính thức, kế hoạch IAA (§5.4) và số lần lặp K (§5.5)." },
      { id: "c2-6", text: "Đã kiểm đủ §5.7 (đạo đức nếu có người), §5.8 (đối chứng công bằng), §5.9 (metric không tự xác nhận), §5.10 (5 nhãn fail_type)." },
      { id: "c2-7", text: "§7 mỗi Threat có Mitigation là hành động cụ thể; §8 chi phí API tính cả token vào + ra + buffer 20%; §1 có dòng Xung đột lợi ích." },
      { id: "c2-8", text: "Slide bảo vệ đề cương (6–8 slide) khớp số liệu Proposal và đã tổng duyệt ≥ 1 lần." }
    ]
  },
  {
    id: "chk-e17",
    code: "GATE E1–E7",
    title: "7 Quality Gates bắt buộc trước Pilot (GĐ 3)",
    pillar: "experiment",
    desc: "Đủ 7/7 Gate mới được phép gọi API trên tập mẫu Pilot.",
    items: [
      { id: "c3-1", text: "E1: Proposal đã được duyệt chính thức (kèm §5.7 nếu có người); PL đã gắn tag Git proposal-v1." },
      { id: "c3-2", text: "E2: Dataset gốc có mặt trong data/raw/ đúng định dạng kèm README nguồn + license (chế độ chỉ đọc)." },
      { id: "c3-3", text: "E3: Script test_api.py chạy thành công và thu được output mẫu hợp lệ." },
      { id: "c3-4", text: "E4: Script compute_metric.py chạy sạch và khớp 100% với 3–5 test case tự tính tay (hoàn hảo, rỗng, case thường)." },
      { id: "c3-5", text: "E5: Kế hoạch gán nhãn & ngưỡng IAA (κ ≥ 0.7) đã chốt rõ trong Proposal §5.4 (hoặc ghi không cần gán nhãn)." },
      { id: "c3-6", text: "E6: Dự toán chi phí API (gồm token ra & buffer 20%) nằm trong ngân sách sẵn có." },
      { id: "c3-7", text: "E7: Repo GitHub Private sẵn sàng; chạy git status xác nhận không lộ .env, api_key.txt hay __pycache__/." }
    ]
  },
  {
    id: "chk-rbl4",
    code: "D4 · FULL RUN",
    title: "Thực nghiệm Đầy đủ, Thống kê & Commit GitHub (GĐ 4)",
    pillar: "experiment",
    desc: "Kiểm soát toàn vẹn dữ liệu thực nghiệm, tránh HARKing và đảm bảo tái lập 100%.",
    items: [
      { id: "c4-1", text: "Pilot đạt INVALID ≤ 20% và IAA đạt ngưỡng mới mở Tập chính thức (chỉ chạy xác minh lại Pilot tối đa 1 lần nếu sửa kỹ thuật)." },
      { id: "c4-2", text: "Chạy đủ K lần lặp mỗi mục theo lịch xáo batch đã khóa; lưu run_manifest.json và commit sau mỗi batch lớn." },
      { id: "c4-3", text: "Mọi mục incomplete ghi vào excluded.csv kèm nhãn fail_type (api/parse/harness/timeout/method); N hợp lệ ≥ 80% N gốc (dưới 80% đã xin Amendment)." },
      { id: "c4-4", text: "full_analysis.ipynb chạy lại từ đầu không lỗi (Restart & Run All); đã xuất summary.csv và codebook.md." },
      { id: "c4-5", text: "Chạy đủ phân tích chính + phân tích phụ (coi method failure là không đạt); báo trung thực cả kết quả âm tính; phân tích ngoài kế hoạch gắn nhãn Exploratory." },
      { id: "c4-6", text: "Thư mục figures/ có ≥ 2 biểu đồ sắc nét ≥ 300 DPI đầy đủ title, nhãn trục, đơn vị và N." }
    ]
  },
  {
    id: "chk-rbl5a",
    code: "D5 · CAMERA-READY",
    title: "Nghiệm thu Bài báo Cuối cùng, Gói Tái lập & Slide (GĐ 5)",
    pillar: "writing",
    desc: "Rà soát cuối cùng trước khi biên dịch PDF nộp và bảo vệ Q&A.",
    items: [
      { id: "c5-1", text: "Độ dài 6–8 trang (chưa tính References), đúng template venue, biên dịch sạch paper_final.pdf và đã commit toàn bộ source LaTeX." },
      { id: "c5-2", text: "Đã đối chiếu lại CFP chính thức: deadline giờ AoE, yêu cầu double-blind, số trang và định dạng trích dẫn." },
      { id: "c5-3", text: "§3 ghi đủ model snapshot, ngày truy cập, prompt nguyên văn, số lần lặp K; mọi sai lệch có câu khai báo Deviation." },
      { id: "c5-4", text: "§4 báo đủ metric, p-value chính xác, Effect Size, 95% CI, N mục hợp lệ và tỷ lệ INVALID; khớp 100% với Abstract, §5 và notebook." },
      { id: "c5-5", text: "Abstract (150–200 từ, 5 câu) có số liệu, gồm cả kết quả bất lợi/trái chiều, không có trích dẫn; không viết 'tương đương' nếu chưa chạy TOST." },
      { id: "c5-6", text: "100% entry trong references.bib có DOI thật đã kiểm trang đích; có trích dẫn bài gốc cho mọi model, tool, metric và dataset." },
      { id: "c5-7", text: "paper/claims.md hoàn chỉnh cho mọi khẳng định chính ở Abstract, §1, §5, §7; có mục Data Availability (Zenodo/figshare DOI), Conflict of Interest và xác nhận authorship.md." },
      { id: "c5-8", text: "Slide trình bày (9–12 slide, 10–12 phút) đã rehearse ≥ 1 lần; mọi thành viên trả lời được Q&A toàn bài." }
    ]
  },
  {
    id: "chk-rbl5b",
    code: "RBL-5b · AI & ĐẠO VĂN",
    title: "Kiểm tra Văn phong AI (2A–2E) & Đạo văn",
    pillar: "writing",
    desc: "Hoàn thành trước hạn nộp ít nhất 48 giờ để đủ thời gian sửa cấu trúc và viết lại.",
    items: [
      { id: "c6-1", text: "Đã rà soát từ ý lớn xuống (mạch RQ → Method → Results → Claim) trước khi dùng bất kỳ công cụ detector nào." },
      { id: "c6-2", text: "Đã loại bỏ dấu hiệu 2A–2B (mở đầu sáo, từ thổi phồng, Firstly/Secondly, bị động dày đặc, câu ước lượng thiếu số)." },
      { id: "c6-3", text: "Đã loại bỏ dấu hiệu 2C–2D (claim không cite, gạch ngang '—' dày, sót Markdown ** / ##, emoji, ký tự Unicode lỗi LaTeX, câu chatbot)." },
      { id: "c6-4", text: "Đã loại bỏ dấu hiệu 2E (không có DOI sai bài, nguồn không nói điều được dẫn, không còn tham số utm_source / turn0search)." },
      { id: "c6-5", text: "Đã chạy ≥ 2 công cụ AI detector cho TỪNG section và ghi đầy đủ vào paper/quality/ai_check_log.md kèm giải trình/lịch sử bản nháp nếu cần." },
      { id: "c6-6", text: "Đã chạy kiểm tra đạo văn (không copy nguyên câu kể cả có \\cite{}) và đặt mục Khai báo sử dụng AI minh bạch ở cuối bài." }
    ]
  }
];
