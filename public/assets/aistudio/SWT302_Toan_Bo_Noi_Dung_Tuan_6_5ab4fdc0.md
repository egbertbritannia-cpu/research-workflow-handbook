# TOÀN BỘ THÔNG TIN LỘ TRÌNH 10 TUẦN & TÀI LIỆU HỌC THUẬT TUẦN 6 (SWT302)

> **Thông tin đồng bộ từ Cổng thông tin học phần SWT302:**
> - **Địa chỉ Portal:** `https://swt302.chiltq.workers.dev/fa26-se2038/`
> - **Học kỳ:** `FA26-SE2038`
> - **Giảng viên phụ trách:** Cô Lê Thị Quỳnh Chi (`L.T.Q.Chi`)
> - **Phiên bản hệ thống / Build:** `2026-10-29` (Shell: `288a7a17`)
> - **Trạng thái lớp:** Đang hoạt động (`closed: false`)

---

## MỤC LỤC TỔNG QUAN

1. [Phần 1: Cấu Trúc Khóa Học & Lộ Trình 10 Tuần Tổng Thể](#phan-1-cau-truc-khoa-hoc--lo-trinh-10-tuan-tong-the)
   - 1.1 Tổng quan 3 Giai đoạn đào tạo
   - 1.2 Bảng tra cứu chi tiết 10 Tuần học & 2 Bài thi thử PE
   - 1.3 Quy chế bài thực hành Lab 2 & Luyện thi ISTQB
2. [Phần 2: Kế Hoạch Hành Động Chi Tiết Tuần 6 (D1 - Tìm Tài Liệu Cho RQ)](#phan-2-ke-hoach-hanh-dong-chi-tiet-tuan-6-d1---tim-tai-lieu-cho-rq)
   - 2.1 Mục tiêu và các mốc thời gian cốt tử
   - 2.2 Hoạt động trong lớp (In-Class Activities)
   - 2.3 Phân công vai trò ngoài lớp chi tiết (PL, DG, LR, MS, RW)
   - 2.4 Danh mục sản phẩm giao nộp bắt buộc (Deliverables D1)
   - 2.5 Cổng kiểm soát chất lượng (Quality Gate) & Tiêu chuẩn nghiệm thu
   - 2.6 Nguyên tắc sử dụng AI & Cạm bẫy hay gặp (Common Pitfalls)
3. [Phần 3: Toàn Văn Tài Liệu RBL-0 · Tổng Quan Chương Trình & Tra Cứu Thuật Ngữ](#phan-3-toan-van-tai-lieu-rbl-0--tong-quan-chuong-trinh--tra-cuu-thuat-ngu)
4. [Phần 4: Toàn Văn Tài Liệu RBL-1 · Tìm Paper, Gộp Nhóm & Bản Đồ Bằng Chứng](#phan-4-toan-van-tai-lieu-rbl-1--tim-paper-gop-nhom--ban-do-bang-chung)
   - 4.1 Bước A0: Chia nguồn tìm kiếm (ngày 1, PL)
   - 4.2 Bước A1: Tiêu chí chọn paper dùng chung (ngày 1)
   - 4.3 Bước A2: Search trên nguồn cá nhân & Snowballing (ngày 1–4)
   - 4.4 Bước A3: Lọc qua 2 vòng screening (ngày 3–5)
   - 4.5 Bước A4: Trích xuất Evidence Table & Gộp nhóm (ngày 4–5)
5. [Phần 5: Quy Chuẩn Quản Trị Dữ Liệu SLR & Commit Message](#phan-5-quy-chuan-quan-tri-du-lieu-slr--commit-message)

---

## PHẦN 1: CẤU TRÚC KHÓA HỌC & LỘ TRÌNH 10 TUẦN TỔNG THỂ

### 1.1 Tổng quan 3 Giai đoạn đào tạo của học phần SWT302

Học phần **SWT302 (Kỹ nghệ Kiểm thử Phần mềm & Nghiên cứu Ứng dụng)** được thiết kế theo mô hình tích hợp ba trụ cột:
1. **Nền tảng kiểm thử tiêu chuẩn quốc tế (Tuần 1 – Tuần 5):** Trang bị kiến thức nền tảng kiểm thử từ cơ bản đến nâng cao theo chuẩn ISTQB Foundation Level, kỹ thuật kiểm thử hộp đen (Black-box), kiểm thử hộp trắng (White-box, MC/DC, Mutation Testing PITest) và thực hành kiểm thử có sự trợ giúp của AI.
2. **Nghiên cứu khoa học theo nhóm (RBL - Research-Based Learning, Tuần 6 – Tuần 10):** Sinh viên làm việc theo nhóm 5 người, giải quyết một bài toán kiểm thử phần mềm thực tế bằng mô hình ngôn ngữ lớn (LLM-based Software Testing) qua 5 mốc sản phẩm:
   - **Tuần 6 (D1):** Nghiên cứu tổng quan tài liệu có hệ thống (SLR) + Bản đồ bằng chứng (`rq-evidence-map.md`).
   - **Tuần 7 (D2):** Kiểm chứng câu hỏi nghiên cứu (RQ Validation) + Đề cương nghiên cứu (`proposal.md` + Slide bảo vệ).
   - **Tuần 8 (D3):** Thực nghiệm sơ bộ (Pilot Experiment) + Bản thảo 3 mục đầu bài báo khoa học (§1 Introduction, §2 Related Work, §3 Methodology).
   - **Tuần 9 (D4):** Thực nghiệm toàn diện trên toàn bộ dataset + Thống kê suy diễn + Bản thảo §4 Results, §5 Discussion, §6 Threats to Validity.
   - **Tuần 10 (D5):** Hoàn thiện toàn văn bài báo khoa học hoàn chỉnh chuẩn quốc tế IEEE/ACM + Slide thuyết trình 10–12 phút + Repository tái lập.
3. **Luyện thi thực hành Practical Exam (PE) & Chứng chỉ nghề nghiệp:** 2 bộ đề thi thử PE 85 phút mô phỏng đề thi cuối kỳ chính thức và hệ thống 8 bộ đề mock test ISTQB Foundation.

---

### 1.2 Bảng tra cứu chi tiết 10 Tuần học & 2 Bài thi thử PE

| Mã Tuần | Tên Giai Đoạn | Chủ Đề Trọng Tâm | Mô Tả & Nhiệm Vụ | Sản Phẩm Giao Nộp / Ca Học |
|---|---|---|---|---|
| **Tuần 1** (`w1`) | Giai đoạn 1: Nền tảng kiểm thử | **Nền tảng kiểm thử** | Error, defect, failure; bảy nguyên tắc; quy trình kiểm thử; kiểm chứng phản hồi AI. | S1–S6 |
| **Tuần 2** (`w2`) | Giai đoạn 1: Nền tảng kiểm thử | **SDLC, Test Levels & Test Types** | Mô hình vòng đời, năm test level, test type, impact analysis và maintenance testing. | S7–S12 |
| **Tuần 3** (`w3`) | Giai đoạn 1: Nền tảng kiểm thử | **Static Testing, Reviews & Tools** | Các kiểu review, review yêu cầu, phân tích tĩnh và đo Precision/Recall. | S13–S18 |
| **Tuần 4** (`w4`) | Giai đoạn 1: Nền tảng kiểm thử | **Black-Box Test Techniques** | EP, BVA, Decision Table, State Transition, Use Case và cách ghi test case 7 cột. | S19–S24 |
| **Tuần 5** (`w5`) | Giai đoạn 1: Nền tảng kiểm thử | **White-Box Testing** | Statement coverage, MC/DC, đồ thị luồng điều khiển và mutation testing với PITest. | S25–S30 |
| **Tuần 6** (`w6`) | Giai đoạn 2: NCKH theo nhóm (RBL) | **Tìm tài liệu cho RQ** | Mỗi người một nguồn, gộp nhóm, bản đồ bằng chứng. | D1 · SLR + rq-evidence-map.md |
| **Tuần 7** (`w7`) | Giai đoạn 2: NCKH theo nhóm (RBL) | **Kiểm chứng RQ & Proposal** | Phản chứng, khả thi, chốt threshold, duyệt đề cương. | D2 · proposal.md + slide |
| **Tuần 8** (`w8`) | Giai đoạn 2: NCKH theo nhóm (RBL) | **Pilot & viết Intro, Related Work, Method** | Chạy thử trên mục pilot, viết §1 Introduction, §2 Related Work, §3 Methodology song song. | D3 · pilot + bản thảo §1–§3 |
| **Tuần 9** (`w9`) | Giai đoạn 2: NCKH theo nhóm (RBL) | **Thực nghiệm đầy đủ & viết kết quả** | Chạy toàn bộ dữ liệu đúng proposal, kiểm định, tính effect size, viết §4 Results, §5 Discussion, §6 Threats. | D4 · kết quả + bản thảo §4–§6 |
| **Tuần 10** (`w10`) | Giai đoạn 2: NCKH theo nhóm (RBL) | **Hoàn thiện, kiểm AI & trình bày** | Kiểm văn phong AI, hoàn thiện paper chuẩn quốc tế, slide thuyết trình 10–12 phút, nộp repo đầy đủ. | D5 · paper cuối + slide + repo |
| **Thi thử PE 1** (`pe1`) | Luyện thi Thực hành PE | **Đề luyện PE cuối kỳ (85 phút)** | Đề luyện theo khung PE cuối kỳ: 3 câu, làm vào template. Có template tải về và hướng dẫn giải. | Nộp template .xlsx |
| **Thi thử PE 2** (`pe2`) | Luyện thi Thực hành PE | **Đề luyện PE cuối kỳ (85 phút)** | Đề luyện theo khung PE cuối kỳ: 3 câu, làm vào template. Có template tải về và hướng dẫn giải. | Nộp template .docx |

---

### 1.3 Quy chế bài thực hành Lab 2 & Luyện thi ISTQB

#### 🧪 Lab 2 · Coverage & Mutation (Kiểm thử hộp trắng trong giờ thực hành)
- **Hình thức làm bài:** Làm trực tiếp trên máy được giảng viên phát đề (đăng nhập đúng MSSV cá nhân; hệ thống khóa mã máy - Bound Machine, mỗi MSSV chỉ mở được trên đúng một trình duyệt cố định duy nhất).
- **Cơ cấu thang điểm:** Tổng 10.0 điểm:
  - **Phần 1 (Excel): 6.0 điểm** (Thiết kế test cases theo template chuẩn PE kỳ SU26).
  - **Phần 2 (VS Code / JUnit): 4.0 điểm** (Cài đặt unit tests, đo Statement Coverage, MC/DC và Mutation Score bằng PITest).
- **Quy chế thời gian & nộp bài:**
  - Nộp bài qua hệ thống LMS trước giờ quy định: tối đa 10.0 điểm (đúng hết = 10đ).
  - Nộp bài sau giờ quy định: Trừ 1.0 điểm (điểm cao nhất đạt 9.0đ).
  - Cổng portal tự động khóa đúng giờ, không gia hạn.

#### 📝 ISTQB Practice Hub
- Hệ thống hỗ trợ ôn tập với 8 bộ đề Mock Test trắc nghiệm theo đúng syllabus ISTQB Certified Tester Foundation Level (CTFL).
- Hỗ trợ giải thích chi tiết từng câu hỏi, phân biệt khái niệm cốt lõi: Error (Human error) $\rightarrow$ Defect (Fault/Bug trong mã nguồn) $\rightarrow$ Failure (Sự sai lệch hành vi khi thực thi).


---

## PHẦN 2: KẾ HOẠCH HÀNH ĐỘNG CHI TIẾT TUẦN 6 (D1 - TÌM TÀI LIỆU CHO RQ)

> **Tên tuần:** Tìm tài liệu cho RQ  
> **Chỉ đạo học thuật:** RBL-1 · mỗi người một nguồn · gộp nhóm · bản đồ bằng chứng  
> **Hạn nộp sản phẩm:** **D1 · SLR + rq-evidence-map.md**  
> **Mục tiêu cốt tử:** Cuối tuần 6 mỗi người có evidence table từ nguồn mình phụ trách, cả nhóm có evidence table gộp, PRISMA nhóm và bản đồ bằng chứng cho RQ đã đăng ký.

---

### 2.1 Hoạt động trong lớp (In-Class Activities)
- PL tạo repo GitHub (Private, thêm giảng viên làm collaborator), chia vai, chia nguồn tìm kiếm; PL đăng ký RQ trong tab Đăng ký RQ, thử khả thi xong chậm nhất buổi 2
- Thực hành viết tiêu chí IC/EC và search string; dùng Rayyan hoặc pandas để bỏ trùng; sau screening chính, mỗi người tự snowball một seed INCLUDE
- Họp nhóm cuối tuần: chốt evidence table sau khi screening record snowballing, gộp bảng, viết PRISMA nhóm và bản đồ bằng chứng P/I/C/O, phân công kiểm phản chứng

---

### 2.2 Phân công vai trò ngoài lớp chi tiết (Out-of-Class Work Allocation)
- Ngày 1: PL chia nguồn và viết team-synthesis/ie_criteria.md dùng chung (IC-P, IC-I lấy từ PICO của RQ); viết, commit review-protocol.md trước lượt search đầu; String A = search string trên thẻ RQ; ghi search-log.md
- Ngày 2–3: mỗi người tìm trên nguồn của mình, cả nhóm phủ ≥ 3 cơ sở dữ liệu; paper dẫn chứng trên thẻ RQ đưa vào 01_all_records.csv như record ứng viên (chưa phải included); bỏ trùng
- Ngày 3–4: screening hai vòng cho records từ các nguồn chính; chỉ paper INCLUDE ở vòng 2 mới được dùng làm seed
- Ngày 4: mỗi người chọn 1 seed theo tiêu chí (INCLUDE vòng 2, khớp ≥ 3/4 yếu tố P/I/C/O, citation khoảng 10–200, không trùng người khác; ghi lý do vào search-log.md), tự snowball cả lùi + tiến một lượt, ghi nguồn/seed vào CSV; sàng lọc title/abstract record mới theo cùng IC/EC, chỉ INCLUDE/Unsure mới đọc full-text
- Ngày 4–5: sau khi screening toàn bộ record, chốt 02_after_screening_v1.csv, 03_final_included.csv và prisma-flow.md; trích xuất evidence-table.md một lần cho paper INCLUDE. Không có quota paper included riêng từng người
- Ngày 5: người thứ hai kiểm 20% số paper đã loại ở vòng 1 và kiểm chéo ≥ 20% Evidence Table của bạn; ghi kết quả
- Cuối tuần: PL gộp → team-synthesis/evidence-table-merged.md (≥ 12 paper) + prisma-team.md; cả nhóm viết rq-evidence-map.md và liệt kê, phân công kiểm ứng viên phản chứng bằng RBL-2

#### Cơ cấu phân nhiệm 5 vai trò chuyên trách trong Tuần 6:
1. **PL (Project Lead):** Khởi tạo GitHub repo (Private, add GV); đăng ký RQ trên portal; viết `team-synthesis/ie_criteria.md`; gộp `evidence-table-merged.md` ($\ge 12$ paper); lập sơ đồ PRISMA nhóm.
2. **DG (Data Guardian):** Phụ trách cơ sở dữ liệu học thuật số 1; viết `review-protocol.md` và `search-log.md`; rà soát trùng lặp record bằng script Python/Pandas; trích xuất `01_all_records.csv`.
3. **LR (Lead Researcher):** Phụ trách cơ sở dữ liệu học thuật số 2; thực hiện screening vòng 1 (Title/Abstract) và vòng 2 (Full-text); trích xuất `02_after_screening_v1.csv`.
4. **MS (Methodologist & Statistician):** Phụ trách cơ sở dữ liệu học thuật số 3; chọn 1 paper hạt giống (Seed paper) để thực hiện Snowballing tiến và lùi (Backward & Forward); trích xuất `03_final_included.csv`.
5. **RW (Research Writer):** Tổng hợp dữ liệu từ các paper included; trích xuất bảng bằng chứng `evidence-table.md`; đồng chủ trì viết `rq-evidence-map.md` ánh xạ đủ 4 khối P/I/C/O.

---

### 2.3 Danh mục sản phẩm giao nộp bắt buộc (Deliverables D1)
- `SLR/ của từng người: search-log, 01–03 CSV, prisma-flow, evidence-table`
- `team-synthesis/ie_criteria.md, evidence-table-merged.md, prisma-team.md`
- `team-synthesis/rq-evidence-map.md (kèm ứng viên phản chứng)`

---

### 2.4 Cổng kiểm soát chất lượng (Quality Gate) & Tiêu chuẩn nghiệm thu
- Số trong PRISMA khớp số dòng thực tế trong CSV
- Mỗi paper có DOI hoặc URL; cột Kết quả ≥ 50% hàng có con số thật
- Evidence table gộp ≥ 12 paper; PRISMA nhóm khớp bảng gộp
- Mỗi yếu tố P/I/C/O có ít nhất 1 paper làm nền hoặc ghi rõ chưa có
- Cả nhóm dưới 12 paper sau lượt snowballing cá nhân: báo giảng viên để chọn cách tìm bổ sung có mục tiêu hoặc điều chỉnh RQ trước khi khoá; không tự lặp snowballing

---

### 2.5 Nguyên tắc sử dụng AI & Cạm bẫy hay gặp (Common Pitfalls)
> [!IMPORTANT]
> **Chính sách sử dụng AI (AI Policy):**  
> Được dùng AI gợi ý từ khóa và tóm tắt. Mọi trích dẫn phải mở nguồn thật kiểm lại; evidence table không có ô N/A nào là dấu hiệu bịa số liệu.

#### 3 Cạm bẫy chết người cần tránh tuyệt đối:
- ⚠️ **Chép abstract vào evidence table thay vì đọc Table/Figure**
- ⚠️ **Số PRISMA không khớp file CSV**
- ⚠️ **Chép thẳng paper dẫn chứng trên thẻ RQ vào danh sách included mà không screening**

---

## PHẦN 3: TOÀN VĂN TÀI LIỆU RBL-0 · TỔNG QUAN CHƯƠNG TRÌNH & TRA CỨU THUẬT NGỮ

### RBL-0 · Tổng quan chương trình

**11 mục** · theo trình tự
Mở tất cảThu gọn tất cả

**Đọc file này trước khi bắt đầu bất kỳ giai đoạn nào.** Chương trình RBL kéo dài **5 tuần (Tuần 6–10)**: mỗi nhóm thực hiện một nghiên cứu thực nghiệm trong kiểm thử phần mềm để trả lời **một RQ đã đăng ký** trong tab Đăng ký RQ, từ tìm tài liệu đến bài báo.

> [!NOTE]
> **Thuật ngữ hay gặp01**
>
> Bộ RBL giữ nguyên thuật ngữ tiếng Anh vì paper, công cụ và giảng viên đều dùng chúng. Gặp từ lạ thì tra bảng này; cột cuối là tài liệu dùng nhiều nhất.
> 
> 
> 
> 
> | Thuật ngữ | Nghĩa | Gặp ở |
> | --- | --- | --- |
> | **Câu hỏi nghiên cứu** |  |  |
> | **RQ** (Research Question) | Câu hỏi nghiên cứu nhóm phải trả lời bằng thực nghiệm; nhóm đăng ký một RQ trong tab Đăng ký RQ | mọi file |
> | **PICO** (P, I, C, O) | Bốn mảnh của một RQ: **P**opulation (dữ liệu, task), **I**ntervention (kỹ thuật, công cụ, model được thử), **C**omparison (so với cái gì), **O**utcome (đo bằng metric nào) | RBL-1, RBL-2 |
> | **H0 / H1** | Giả thuyết không (không có khác biệt / không đạt ngưỡng) và giả thuyết đối (có khác biệt / đạt ngưỡng). Kiểm định thống kê quyết định có bác bỏ H0 hay không | RBL-3, RBL-4 |
> | **Tìm và lọc tài liệu (Tuần 6)** |  |  |
> | **SLR** (Systematic Literature Review) | Tổng quan tài liệu có hệ thống: tìm, lọc, trích xuất theo quy trình ghi lại được để người khác làm lại ra cùng kết quả. Môn học làm bản **rút gọn** | RBL-1 |
> | **Search string** | Chuỗi truy vấn dạng `(P) AND (I) AND (O)`, dán vào cơ sở dữ liệu như IEEE Xplore, ACM DL | RBL-1 |
> | **IC / EC** (Inclusion / Exclusion Criteria) | Tiêu chí nhận / loại paper, có mã (IC-L, EC-O…) để ghi lý do cho từng quyết định | RBL-1 |
> | **Dedup** | Bỏ bản trùng (cùng DOI, hoặc cùng tên + tác giả + năm) trước khi lọc | RBL-1 |
> | **Screening** (V1, V2) | Hai vòng lọc: V1 đọc tiêu đề + abstract, V2 đọc toàn văn (full-text). Mỗi paper ghi INCLUDE / EXCLUDE / Unsure kèm mã lý do | RBL-1 |
> | **PRISMA** | Chuẩn báo cáo quá trình lọc: sơ đồ số paper qua từng bước (tìm được → bỏ trùng → loại vòng 1 → loại vòng 2 → giữ lại). Số trong sơ đồ phải khớp số dòng CSV | RBL-1 |
> | **Snowballing** (backward / forward) | Tìm paper theo đường trích dẫn từ một paper **seed**: backward = paper mà seed trích dẫn (cũ hơn), forward = paper trích dẫn seed (mới hơn) | RBL-1 A2b |
> | **Evidence table** | Bảng trích xuất, mỗi paper một dòng: tool/LLM, dataset, metric, kết quả, hạn chế, mức gần RQ | RBL-1, RBL-2 |
> | **Evidence map** | Bản đồ bằng chứng (`rq-evidence-map.md`): mỗi yếu tố P, I, C, O của RQ có paper nào làm nền, còn thiếu gì | RBL-1 B2 |
> | **Kiểm chứng RQ (Tuần 7)** |  |  |
> | **Phản chứng** | Paper đã trả lời đúng RQ của nhóm. Giống 4/4 yếu tố PICO → RQ là **replication** (tái hiện); giống 3/4 → **extension** (mở rộng, khác ở yếu tố còn lại) | RBL-2 |
> | **Gap** (khoảng trống) | Điều các paper chưa làm mà RQ lấp vào (GAP-T công cụ, GAP-M khía cạnh đo, GAP-D dữ liệu, GAP-S hạn chế chung) | RBL-2, RBL-3 |
> | **Proposal** | Đề cương nghiên cứu 8 mục; RQ, metric, threshold chốt ở đây và giảng viên duyệt trước khi chạy thực nghiệm | RBL-3 |
> | **Baseline** | Đối chứng để so (chữ C trong PICO): công cụ cũ, model khác, hoặc cách làm không có can thiệp | RBL-3 |
> | **Metric** | Thước đo cụ thể (F1, mutation score, cosine similarity…), không ghi chung chung “accuracy” | RBL-1 đến RBL-4 |
> | **Threshold** (θ) | Ngưỡng coi là “đạt”, lấy từ paper (Case 1, 2) hoặc từ mini-pilot (Case 3); chốt trước khi chạy tập chính thức | RBL-3 |
> | **Thực nghiệm (Tuần 8–9)** |  |  |
> | **Pilot** | Chạy thử cả quy trình trên 5–10 **mục pilot** để bắt lỗi kỹ thuật; kết quả pilot không đưa vào paper | RBL-4 |
> | **Tập chính thức** (full experiment) | Phần dữ liệu không trùng với mục pilot, niêm phong tới Tuần 9 và chỉ mở một lần (một đợt chạy theo đúng protocol, gồm số lần lặp mỗi mục đã chốt); ra kết quả của paper | RBL-1, RBL-4 |
> | **Ground truth** | Đáp án đúng để so output của công cụ/LLM: có sẵn trong dataset hoặc do nhóm gán nhãn | RBL-4 |
> | **IAA**, **Cohen’s κ** | Độ đồng thuận giữa hai người gán nhãn (Inter-Annotator Agreement); κ ≥ 0.8 tốt, dưới 0.7 phải làm rõ hướng dẫn rồi gán lại | RBL-0, RBL-4 |
> | **INVALID** | Output rỗng hoặc lỗi API: ghi là INVALID và đếm riêng, không tự điền số “hợp lý” | RBL-4 |
> | **p-value**, **effect size** | p-value: xác suất thu được kết quả ít nhất cực đoan như dữ liệu quan sát **nếu H0 đúng** (không phải xác suất H0 đúng; “không bác bỏ H0” không chứng minh H0 đúng); effect size: chênh lệch lớn tới mức nào (Cliff’s δ, rank-biserial r…). Luôn báo cả hai | RBL-0, RBL-4 |
> | **Quy tắc** |  |  |
> | **HARKing** | Hypothesizing After Results are Known: đổi RQ, metric hoặc ngưỡng sau khi đã thấy kết quả. Bị cấm | RBL-0, RBL-3 |
> | **Exploratory** | Phân tích thêm ngoài kế hoạch; được làm nhưng phải gắn nhãn này và không dùng để đổi kết luận của RQ | RBL-0 |
> | **Amendment** | Văn bản xin đổi thiết kế đã duyệt trong proposal (N, model, metric…), giảng viên duyệt rồi mới làm tiếp | RBL-3 |
> | **Downscope** | Thu hẹp phạm vi khi gặp rủi ro (bỏ RQ2, giảm N, đổi model nhỏ hơn) theo bảng Downscope Protocol | RBL-0 |
> | **§** | Ký hiệu “mục”: §3 = mục 3 của proposal hoặc paper | mọi file |

> [!NOTE]
> **Timeline tổng thể02**
>
> Nghiên cứu
> Viết paper
> Mốc nộp
> 
> Tuần 6
> 
> SLR rút gọn, PRISMA,
> evidence map
> 
> D1
> SLR
> + evidence map
> 
> Tuần 7
> 
> Kiểm chứng RQ,
> viết proposal
> 
> D2
> proposal
> + slide bảo vệ
> 
> Tuần 8
> 
> Pilot trên
> mục pilot
> 
> D3
> kết quả pilot
> + nháp §1–§3
> 
> Tuần 9
> 
> Full experiment trên
> tập chính thức (1 lần)
> 
> D4
> kết quả full
> + nháp §4–§6
> 
> Tuần 10
> 
> Hoàn thiện paper,
> AI writing check
> 
> D5
> paper + slide
> + repo GitHub
> 
> §1–§3
> 
> §4–§6
> 
> hoàn thiện + slide
> ▲ Khoá RQ: hết buổi 1 Tuần 7 (đổi I/C phải xong trước mốc này)
> ▲ Hạn duyệt proposal: hết Tuần 7 (trễ → Downscope)
> 
> 
> 
> | Tuần | Giai đoạn | File hướng dẫn | Output cần nộp |
> | --- | --- | --- | --- |
> | 6 | Tìm paper cho RQ đã đăng ký (mỗi người một nguồn); gộp nhóm; bản đồ bằng chứng | RBL-1 | `SLR/` của từng người + `team-synthesis/evidence-table-merged.md`, `prisma-team.md`, `rq-evidence-map.md` |
> | 7 | Kiểm chứng RQ (phản chứng + khả thi); chốt; viết proposal | RBL-2, RBL-3 | `SLR/rq-check.md`; `team-synthesis/rq-validation.md`, `proposal.md` (nộp cuối Tuần 7) |
> | 8 | Pilot + viết §1–§3 song song | RBL-4, RBL-5a | `pilot_*`, `notes.md`, `paper/sections/01–03` |
> | 9 | Thực nghiệm đầy đủ + viết §4–§6 song song | RBL-4, RBL-5a | `results/full_*`, `figures/`, `paper/sections/04–06` |
> | 10 | Hoàn thiện, kiểm văn phong AI, trình bày | RBL-5a, RBL-5b | `paper_final.pdf`, `slides_final.pdf`, repo đầy đủ |
> 
> 
> 
> 
> > [!WARNING]
> > **Hard deadline:** `proposal.md` phải được giảng viên phê duyệt **chậm nhất hết Tuần 7** (nộp `proposal.md` + slide hết ngày 4, bảo vệ và duyệt ngày 5; sửa nhỏ nộp lại trong ngày). Chưa duyệt → kích hoạt Downscope Protocol (cuối file này).
> 
> 
> 
> 
> **Ước tính khối lượng mỗi người** (để lập kế hoạch, không phải chỉ tiêu): Tuần 6 khoảng 10–12 giờ; Tuần 7 khoảng 12–14 giờ; Tuần 8 và 9 khoảng 10–12 giờ; Tuần 10 khoảng 10 giờ. Không dồn việc về cuối tuần.

> [!NOTE]
> **Luồng công việc03**
>
> ```
> [Đầu T6]  Nhóm: PL chọn RQ và đăng ký trong tab Đăng ký RQ → thử khả thi (3–5 mẫu, chậm nhất buổi 2)
>              ↓
> [Tuần 6]  Mỗi người: tìm paper trên nguồn phụ trách → screening 2 vòng → tự snowball 1 seed, một lượt lùi + tiến
>              ↓  screening record mới → chốt included → trích xuất evidence table
>              ↓
> [Cuối T6] Nhóm: gộp evidence table + PRISMA nhóm → bản đồ bằng chứng cho RQ (≥12 included)
>              ↓
> [Tuần 7]  Mỗi người: kiểm phản chứng phần của mình; nhóm rà khả thi → rq-validation.md
>              ↓           (đổi I/C nếu cần, trước khi giảng viên khoá RQ: hết buổi 1 Tuần 7)
> [Tuần 7]  Nhóm: mini-pilot nếu ngưỡng thuộc Case 3 → viết proposal → nộp
>              ↓
> [Tuần 8–9] Pilot (mục pilot) → thực nghiệm đầy đủ (tập chính thức); viết paper song song
>              ↓
> [Tuần 10] Hoàn thiện, kiểm AI, trình bày
> ```

> [!NOTE]
> **Phân công vai trò04**
>
> | Ký hiệu | Vai trò | Trách nhiệm chính |
> | --- | --- | --- |
> | PL | Project Lead | Điều phối timeline, nộp giảng viên, xử lý blocker; viết Abstract và Discussion |
> | DG | Data & Ground Truth | Tải dataset, tạo nhãn (ground truth), tính độ đồng thuận giữa người gán nhãn (IAA); viết Related Work |
> | LR | LLM Runner | Cài API, viết script chạy thực nghiệm, log chi phí; viết phần dataset và pipeline |
> | MS | Metrics & Stats | Cài metric, chạy kiểm định thống kê, tính effect size; viết Results |
> | RW | Report Writer | Viết Intro, Threats, Conclusion; làm figures và định dạng tài liệu |
> 
> 
> 
> 
> > [!WARNING]
> > **Quy tắc bắt buộc:** LR và MS không được là cùng một người: người chạy thực nghiệm không tự kiểm tra kết quả của mình. Không gộp LR và MS dù nhóm bao nhiêu người.
> 
> 
> 
> 
> | Số thành viên | Cách ghép vai |
> | --- | --- |
> | 5 người | Mỗi người một vai |
> | 4 người | PL kiêm RW (PL viết thêm §1 Intro, §6 Threats, §7 Conclusion) |
> | 3 người | Người 1: PL + RW + DG; Người 2: LR; Người 3: MS |
> | Dưới 3 người | Báo giảng viên ngay: không đủ tách vai để bảo đảm chất lượng |
> 
> 
> 
> 
> Trong Tuần 6 và nửa đầu Tuần 7 mọi thành viên đều tìm và kiểm chứng tài liệu cho RQ (mỗi người một nguồn); sang nửa sau Tuần 7 mỗi người chuyển sang vai chuyên trách.
> 
> 
> 
> 
> > [!NOTE]
> > **Thoả thuận đóng góp và đứng tên tác giả** (`team-synthesis/authorship.md`, cả nhóm ký ngay ngày 1 Tuần 6, trước khi bắt đầu làm, không đợi cuối kỳ). Ghi rõ: (1) tiêu chí được đứng tên tác giả: có đóng góp thật vào thiết kế, thực nghiệm hoặc viết, và đọc duyệt bản cuối; (2) thứ tự tên dự kiến và lý do; (3) ai chỉ được cảm ơn ở mục Acknowledgements; (4) cách xử lý khi một người không hoàn thành phần việc (PL nhắc, quá 48 giờ báo giảng viên, phân bổ lại việc và điều chỉnh thứ tự tên theo đóng góp thực tế). Trước khi nộp D5, mọi tác giả ghi tên và ngày vào file này để xác nhận đã đọc bản cuối. Lịch sử commit là bằng chứng đối chiếu khi có tranh chấp.

> [!NOTE]
> **Thiết lập GitHub repo (PL làm ngay đầu Tuần 6)05**
>
> - Tên repo: `RT-SWT302-00X-[ten-nhom]` (ví dụ `RT-SWT302-003-nhom5`). **Visibility: Private.**
> - Settings → Collaborators: thêm toàn bộ thành viên và **email của giảng viên** (đủ để giảng viên xem và chấm; repo có tên sinh viên và dữ liệu nên không cần công khai).
> - Tick *Add a README file* và *Add .gitignore* (Python).
> 
> 
> 
> 
> Thêm vào `.gitignore`:
> 
> 
> 
> ```
> # API keys & secrets: TUYỆT ĐỐI không commit
> .env
> *.env
> secrets.json
> api_key.txt
> config.py
> # Python cache
> __pycache__/
> *.pyc
> .venv/
> venv/
> .ipynb_checkpoints/
> # OS files
> .DS_Store
> desktop.ini
> Thumbs.db
> # File lớn (thêm nếu data > 100MB)
> # data/raw/
> ```
> 
> 
> 
> > [!WARNING]
> > GitHub thường quét và vô hiệu hóa API key nếu phát hiện trong commit, kể cả khi đã xóa ở commit sau. Key bị lộ phải tạo lại. Không có ngoại lệ.
> 
> 
> 
> 
> Template `README.md` ban đầu:
> 
> 
> 
> ```
> # [Tên đề tài ngắn gọn]
> **Topic:** RT-SWT302-00X
> **Môn:** {COURSE} — Research-Based Learning
> **Nhóm:** [Tên nhóm] — [Học kỳ, năm]
> **Thành viên:** Nguyễn Văn A (PL), Trần Thị B (DG), ...
> **Giảng viên hướng dẫn:** L.T.Q.Chi
> ## Tiến độ
> - [ ] RBL-1: Tìm paper (Tuần 6)
> - [ ] RBL-2 + RBL-3: Kiểm chứng RQ, Proposal (Tuần 7)
> - [ ] RBL-4: Pilot (Tuần 8), Thực nghiệm đầy đủ (Tuần 9)
> - [ ] RBL-5: Báo cáo và trình bày (Tuần 8–10)
> ```
> 
> 
> 
> ##### Quy tắc commit message (một quy ước duy nhất)
> 
> 
> 
> 
> | Khi nào | Format |
> | --- | --- |
> | Xong một bước trong RBL | `[RBL-1A] add evidence-table - nguyen-van-a` |
> | Cuối mỗi tuần | `[Week 6] merge evidence tables + evidence map` |
> | Sau pilot | `[RBL-4] pilot done - N=50, kappa=0.82` |
> | Sau full experiment | `[RBL-4] full experiment - N=500, p=0.003` |
> | Sửa lỗi nhỏ | `[fix] correct typo in proposal §4` |
> 
> 
> 
> 
> Commit thường xuyên, không đợi “xong hẳn”. Không dùng message vô nghĩa (`update`, `final`, `done`). Lịch sử commit là bằng chứng ai làm gì khi nào.

> [!NOTE]
> **Các nguyên tắc không được vi phạm06**
>
> | # | Nguyên tắc | Ví dụ vi phạm |
> | --- | --- | --- |
> | 1 | **Evidence-based:** mọi quyết định trỏ vào một cột cụ thể trong evidence table | “Tôi chọn GPT-4o vì nó tốt” |
> | 2 | **No HARKing:** RQ, metric, threshold chốt trong proposal, không đổi sau khi có dữ liệu. Phân tích thêm ngoài kế hoạch được phép nhưng phải gắn nhãn **exploratory** và không dùng để đổi kết luận của RQ đã chốt | “RQ1 fail nên thêm RQ3 vào” |
> | 3 | **Reproducibility:** ghi model version, hyperparameter, prompt nguyên văn, số lần chạy lặp, cách tải dataset | “Dùng GPT-4o, temperature phù hợp” |
> | 4 | **Pilot bắt buộc:** chạy thử trên mục pilot trước khi chạy tập chính thức | Nhảy thẳng vào full experiment |
> | 5 | **Empty response = INVALID:** không tự điền kết quả nghe hợp lý; tính riêng tỷ lệ INVALID | Điền số “hợp lý nhất” khi API lỗi |

> [!NOTE]
> **Chọn kiểm định thống kê07**
>
> Kiểm định thống kê cho biết chênh lệch quan sát được có nhiều khả năng do ngẫu nhiên hay không. Chọn theo **kiểu dữ liệu** và theo việc hai điều kiện được đo trên **cùng các mục dữ liệu (ghép cặp)** hay trên **các mục khác nhau (độc lập)**:
> 
> 
> 
> 
> | Dữ liệu | Kiểm định | Ví dụ |
> | --- | --- | --- |
> | Điểm số (BLEU, F1, cosine…), so với **một ngưỡng** | Wilcoxon signed-rank một mẫu (một phía) | Median cosine similarity ≥ 0.85? |
> | Điểm số, **hai điều kiện trên cùng các mục** | Wilcoxon signed-rank ghép cặp | GPT-4o và GPT-3.5 cùng chạy trên 200 hàm |
> | Điểm số, hai nhóm mục **khác nhau** | Mann-Whitney U | Hai tập dữ liệu khác nhau, không ghép được |
> | Đúng/sai, so với ngưỡng tỷ lệ | Binomial exact (một phía) | Tỷ lệ test biên dịch được ≥ 60%? |
> | Đúng/sai, hai điều kiện trên **cùng các mục** | McNemar | Hai model cùng làm 300 mục |
> 
> 
> 
> 
> ##### Effect size và độ đồng thuận
> 
> 
> 
> 
> | Đại lượng | Cách đọc |
> | --- | --- |
> | Cliff’s δ (hai nhóm độc lập, không cần phân phối chuẩn; đi kèm Mann-Whitney U) | \|δ\| < 0.147: không đáng kể; < 0.33: nhỏ; < 0.474: trung bình; từ 0.474 trở lên: lớn (Romano và cộng sự, 2006) |
> | Rank-biserial r ghép cặp (dữ liệu ghép cặp; đi kèm Wilcoxon signed-rank) | \|r\| ≈ 0.1: nhỏ; ≈ 0.3: trung bình; ≈ 0.5: lớn (quy ước theo Cohen, 1988) |
> | Cohen’s d (hai nhóm độc lập, dữ liệu gần chuẩn; dữ liệu ghép cặp dùng dz) | ≈ 0.2: nhỏ; ≈ 0.5: trung bình; ≈ 0.8: lớn (Cohen, 1988) |
> | Cohen’s κ (nhãn phân loại, hai người) | Quy định của môn học: κ ≥ 0.8 tốt; 0.7–0.8 chấp nhận được; < 0.7 dừng, làm rõ hướng dẫn gán nhãn rồi gán lại. Nhãn thứ bậc dùng weighted κ; điểm liên tục dùng ICC hoặc Krippendorff’s α |
> 
> 
> 
> 
> 
> 
> 
> p-value nhỏ nhưng effect size không đáng kể nghĩa là có ý nghĩa thống kê nhưng ít giá trị thực tế. Luôn báo cả hai. Nhiều kiểm định trong cùng nghiên cứu thì hiệu chỉnh mức α (ví dụ Bonferroni).

> [!NOTE]
> **Downscope Protocol08**
>
> Tình huống
> Cách xử lý
> Ai quyết định
> 
> Proposal chưa duyệt hết Tuần 7
> 
> 
> Chỉ làm RQ1, bỏ RQ2
> 
> 
> PL + GV
> 
> Dataset thiếu: N thực < N dự kiến
> 
> 
> N ≥ 80% N gốc: giảm N, ghi rõ ở §3
> 
> 
> DG báo PL
> 
> 
> N < 80% N gốc: giảm N + amendment
> 
> 
> DG báo PL
> 
> Pilot fail: metric không tính được
> 
> 
> Báo GV ngay, amendment trong 24 giờ
> 
> 
> PL
> 
> Thành viên im lặng quá 48 giờ
> 
> 
> Phân bổ lại việc, báo GV
> 
> 
> PL
> 
> Chi phí API vượt ngân sách
> 
> 
> Đổi model nhỏ hơn + amendment
> 
> 
> LR báo PL
> 
> viền cam = phải viết amendment (RBL-3) rồi mới làm tiếp; không tự đổi thiết kế đã chốt
> 
> 
> 
> | Tình huống | Cách xử lý | Ai quyết định |
> | --- | --- | --- |
> | Proposal chưa duyệt hết Tuần 7 | Chỉ làm RQ1, bỏ RQ2 | PL + giảng viên |
> | Dataset thiếu: N thực < N dự kiến | Giảm N, ghi rõ ở §3 của paper; nếu N giảm còn dưới 80% N gốc thì cần amendment | DG báo PL |
> | Pilot fail: metric không tính được | Báo giảng viên ngay, viết amendment trong 24 giờ | PL |
> | Thành viên không đóng góp trong 48 giờ | PL phân bổ lại việc và báo giảng viên | PL |
> | Chi phí API vượt ngân sách | Dùng model nhỏ hơn, làm amendment | LR báo PL |

> [!NOTE]
> **Cấu trúc thư mục chuẩn09**
>
> ```
> [ten-nhom]/                          ← Root = GitHub repo (Private)
> ├── [member-A]/SLR/                  ← [RBL-1] papers/, search-log.md (kèm bảng snowballing), 01_all_records.csv (cột source, seed),
> │                                       02_after_screening_v1.csv, 03_final_included.csv,
> │                                       prisma-flow.md, evidence-table.md
> │                                       [RBL-2] rq-check.md
> ├── [member-B]/SLR/ ... (mỗi thành viên một thư mục, tên thật không dấu)
> ├── team-synthesis/                  ← ie_criteria.md, evidence-table-merged.md, prisma-team.md,
> │                                       rq-evidence-map.md [RBL-1]; rq-validation.md [RBL-2]; proposal.md [RBL-3]
> ├── data/                            ← raw/ (KHÔNG sửa, kèm README nguồn+license), pilot_sample.csv,
> │                                       pilot_ground_truth.csv, full_ground_truth.csv [RBL-4]
> ├── scripts/                         ← test_api.py, run_experiment.py, compute_metric.py [RBL-4]
> ├── results/                         ← pilot_llm_output.csv, pilot_api_log.txt, pilot_analysis.ipynb,
> │                                       full_llm_output.csv, full_api_log.txt, full_analysis.ipynb, summary.csv
> ├── figures/                         ← fig1_distribution.png, fig2_comparison.png (≥ 300 DPI)
> ├── paper/                           ← main.tex, references.bib, sections/00–07*.tex, figures/,
> │                                       output/paper_final.pdf, quality/ai_check_log.md [RBL-5]
> ├── presentation/                    ← slides_proposal.pptx/.pdf [RBL-3], slides_final.pptx/.pdf [RBL-5]
> └── notes.md                         ← mọi quyết định kỹ thuật + error log [RBL-4]
> ```
> 
> 
> 
> ##### Yêu cầu bắt buộc khi nộp cuối kỳ
> 
> 
> 
> 
> | Hạng mục | File |
> | --- | --- |
> | Source code | `scripts/*.py` + notebooks `.ipynb` |
> | Dataset gốc | `data/raw/` + README mô tả nguồn, license, ngày tải |
> | Kết quả thực nghiệm | `results/full_llm_output.csv` + `summary.csv` + `full_api_log.txt` |
> | Paper | `paper/main.tex` + `sections/*.tex` + `references.bib` + `paper/output/paper_final.pdf` |
> | Figures gốc (≥ 300 DPI) | `figures/*.png` |
> | Slide | `presentation/slides_proposal.*` và `slides_final.*` (pptx + pdf) |
> | GitHub | Repo Private đã thêm giảng viên; commit history đủ từ RBL-1 đến RBL-5 |
> 
> 
> 
> 
> **Không nộp:** API key, file `.env`, file > 100 MB (dùng `.gitignore`), file tạm (`__pycache__`, `.DS_Store`).

> [!NOTE]
> **Tài liệu tham khảo trong bộ RBL10**
>
> | File | Mục đích |
> | --- | --- |
> | RBL-1 | Tìm paper cho RQ đã đăng ký, gộp nhóm, bản đồ bằng chứng |
> | RBL-2 | Kiểm chứng RQ: phản chứng, tính mới, khả thi |
> | RBL-3 | Viết proposal và thiết kế thực nghiệm |
> | RBL-4 | Chạy thực nghiệm (Pilot và Full) |
> | RBL-5a | Viết báo cáo và trình bày |
> | RBL-5b | Kiểm tra văn phong AI và đạo văn |

> [!NOTE]
> **Đọc thêm: một vòng nghiên cứu do AI tự làm11**
>
> [ScientistTwo](https://scientist-two.github.io/) (Google Cloud AI Research, arXiv 2609.19644) là hệ thống AI tự chạy trọn vòng nghiên cứu: sinh ý tưởng → thí nghiệm → ablation → viết paper → tự review. Trang công khai 86 paper kèm code và video, chủ yếu về LLM, robotics, neuroscience, health (không phải kiểm thử phần mềm).
> 
> 
> 
> 
> **Nên dùng để:** xem một paper thực nghiệm hoàn chỉnh trông thế nào (cấu trúc, ablation, bảng kết quả), và xem code đi kèm paper được tổ chức ra sao để người khác chạy lại được. So với luồng RBL-1 → RBL-5 của nhóm.
> 
> 
> 
> 
> > [!WARNING]
> > **Ba luật khi đọc ScientistTwo:**
> > 
> > ① **Không phải bằng chứng.** Paper do AI sinh, chưa qua peer review: KHÔNG đưa vào evidence table, KHÔNG đếm vào PRISMA, KHÔNG trích làm nguồn cho ngưỡng hay baseline. Các con số trên trang (tỉ lệ “beating SOTA”, “acceptance”) là tác giả tự báo cáo, “acceptance” do AI reviewer chấm.
> > 
> > ② **Không lấy về.** Không lấy RQ, ý tưởng, code hay câu chữ từ các paper này đưa vào bài của nhóm. Trang không ghi license cho code.
> > 
> > ③ **Có tham khảo thì ghi rõ** trong proposal (mục phương pháp): đọc paper nào, học được gì về cách trình bày hoặc tái lập.

---

## PHẦN 4: TOÀN VĂN TÀI LIỆU RBL-1 · TÌM PAPER, GỘP NHÓM & BẢN ĐỒ BẰNG CHỨNG

### RBL-1 · Tìm paper cho RQ, gộp nhóm, bản đồ bằng chứng

**2 mục** · theo trình tự
Mở tất cảThu gọn tất cả

**Tuần:** 6 · **Đầu vào:** RQ nhóm đã **đăng ký** trong tab Đăng ký RQ (câu RQ, PICO, search string, paper dẫn chứng) · **Output cá nhân:** thư mục `SLR/` cho nguồn mình phụ trách · **Output nhóm:** `team-synthesis/ie_criteria.md`, `evidence-table-merged.md`, `prisma-team.md`, `rq-evidence-map.md` · **Thời gian:** khoảng 10–12 giờ/người trong Tuần 6.

> [!NOTE]
> **Mục tiêu cuối Tuần 6:** mỗi thành viên nộp bộ tìm kiếm và evidence table có thể truy vết; cả nhóm có ít nhất 12 paper đã sàng lọc, PRISMA khớp dữ liệu và bản đồ P/I/C/O làm căn cứ kiểm chứng RQ ở Tuần 7. Đây là tổng quan tài liệu có cấu trúc rút gọn, không phải SLR đầy đủ và không phải bước tìm một đề tài mới.

**Làm theo đúng thứ tự này**

1. **Chốt đầu vào và chia việc (PL, ngày 1):** dùng RQ đã đăng ký; tạo `SLR/` cho từng thành viên và `team-synthesis/`; phân công mỗi người một nguồn; cả nhóm phải phủ ít nhất 3 cơ sở dữ liệu. Mỗi người tự snowball sau khi screening xong, không giao việc này riêng cho một thành viên.
2. **Khóa quy tắc trước khi tìm (PL, ngày 1):** thống nhất IC/EC trong `team-synthesis/ie_criteria.md` và ghi protocol, search string, nguồn, trường tìm, khoảng năm, cột cần trích xuất, cách xử lý bất đồng vào `team-synthesis/review-protocol.md`. Commit protocol trước lượt search đầu tiên.
3. **Tìm và ghi mọi record (ngày 1–3):** mỗi người chạy search string trên nguồn được giao; lưu query nguyên văn, ngày, số kết quả và file `01_all_records.csv`. Paper dẫn chứng trên thẻ RQ chỉ là record cần sàng lọc, chưa được tính là paper included.
4. **Sàng lọc lượt tìm kiếm chính (ngày 3–4):** bỏ trùng, làm vòng 1 (title/abstract), rồi vòng 2 (full-text) trên records đã tìm bằng cơ sở dữ liệu. Chỉ paper INCLUDE ở vòng 2 mới vào tập seed.
5. **Mỗi người tự snowball (sau screening chính, ngày 4):** mỗi người chọn 1 seed đã INCLUDE từ phần mình phụ trách (theo tiêu chí ở A2b: khớp ≥ 3/4 yếu tố P/I/C/O, citation khoảng 10–200, không trùng người khác; ghi lý do vào `search-log.md`), rồi tự tìm References và Citations đúng 1 lượt. Nếu chưa có seed riêng, nhận một seed INCLUDE chưa được phân công trong tập chung. Thêm record mới vào `01_all_records.csv`, rồi sàng lọc chúng theo cùng IC/EC; không include thẳng và không snowball đệ quy trong tuần 6.
6. **Chốt tập included và trích xuất (ngày 4–5):** sau khi screening cả record snowballing, chốt `02_after_screening_v1.csv`, `03_final_included.csv`, `prisma-flow.md` và trích xuất Evidence Table một lần cho toàn bộ paper INCLUDE. Mục tiêu là đạt tối thiểu 12 paper included cho cả nhóm; không có quota tối thiểu riêng cho từng người.
7. **Gộp và bàn giao (cuối tuần):** PL bỏ trùng liên nguồn, tạo `evidence-table-merged.md` và `prisma-team.md`; cả nhóm lập `rq-evidence-map.md` và giao người kiểm từng ứng viên phản chứng bằng RBL-2. Nếu bảng gộp dưới 12 paper sau lượt snowballing cá nhân, báo giảng viên; không tự mở thêm vòng snowballing.

**Chỉ hoàn tất khi:** số PRISMA khớp CSV/bảng, bảng gộp có ≥ 12 paper, mỗi P/I/C/O có paper làm nền hoặc ghi rõ chưa có, và mọi ứng viên phản chứng có người phụ trách.

> [!NOTE]
> Đây là **tổng quan tài liệu có cấu trúc, rút gọn** (theo tinh thần PRISMA) cho **RQ nhóm đã đăng ký**, không phải một systematic literature review đầy đủ và không phải để đi tìm đề tài mới. Mục đích: (1) có bằng chứng làm nền cho RQ, (2) tìm paper có thể đã trả lời đúng câu hỏi này (phản chứng, kiểm ở RBL-2), (3) lấy nguồn cho dataset, thước đo và ngưỡng. Nhóm được đổi RQ đến khi giảng viên khoá (hết buổi 1 Tuần 7), nhưng chỉ khi bằng chứng cho thấy RQ có vấn đề.

> [!WARNING]
> **Tập chính thức = đề thi niêm phong.** Nhóm chia dữ liệu thành hai phần **không trùng nhau**: **mục pilot** (5–10 mục, bài nháp: thử, sửa thoải mái) và **tập chính thức** (bài thi: ra kết quả trong paper). Chỉ chạy tập chính thức khi đã chốt xong prompt, model, ngưỡng, cách tính metric, và chỉ mở một lần ở Tuần 9: một đợt chạy theo protocol đã khóa (gồm số lần lặp mỗi mục đã chốt trong proposal), không phải một lần gọi LLM cho mỗi mục. Chạy tập chính thức sớm rồi sửa theo kết quả giống như ôn đúng đề thi: điểm cao cũng không chứng minh được gì.
> 
> | Lần chạy | Khi nào | Chạy trên mục nào | Để làm gì | Có đo không |
> | --- | --- | --- | --- | --- |
> | ① Thử khả thi | Lúc đăng ký (Tuần 6) | 1 mục bất kỳ | Biết RQ làm được: tải được dữ liệu, chạy được 1 prompt và công cụ đo. Không được thì PL huỷ đăng ký, chọn RQ khác. | Không |
> | ② Mini-pilot | Tuần 7, chỉ khi ngưỡng thuộc Case 3 | 5–10 mục pilot | Ra ngưỡng θ để ghi vào proposal | Có, chỉ để đặt θ |
> | ③ Pilot | Tuần 8, sau khi proposal được duyệt (RBL-4) | Toàn bộ mục pilot | Chạy cả quy trình đúng cấu hình proposal để bắt lỗi kỹ thuật | Có, nhưng không đưa vào kết quả paper |
> | Chạy thật | Tuần 9 | Toàn bộ tập chính thức | Kết quả chính thức, kiểm định H0/H1 | Có |
> 
> **Chọn mẫu thế nào?** Lấy các mục đúng tiêu chí ở dòng **Dữ liệu** trên thẻ RQ. Nhiều hơn số cần thì bốc ngẫu nhiên với seed cố định (vd `random.seed(42)`) để ai chạy lại cũng ra cùng danh sách. Ghi vào proposal §5: nguồn + phiên bản dữ liệu, tiêu chí lọc, seed, danh sách ID mục pilot và tập chính thức. Mục hỏng (không build được, sai định dạng) thì thay bằng mục kế tiếp theo thứ tự bốc và ghi lý do; không thay mục sau khi đã thấy kết quả.
> Đừng chạy thử hàng loạt RQ để chọn: mỗi RQ chỉ nhận tối đa 2 nhóm, đăng ký rồi bỏ đó là chặn nhóm khác.

> [!NOTE]
> **Giai đoạn A: Mỗi người tìm paper trên nguồn mình phụ trách01**
>
> ##### Bước A0: Chia nguồn tìm kiếm (ngày 1, PL)
> 
> 
> 
> 
> Cả nhóm dùng **cùng một RQ và cùng một search string**, mỗi người phụ trách một nguồn để không làm trùng việc. Sau screening chính, từng người vẫn tự snowball từ một seed của mình (xem A2b).
> 
> 
> 
> 
> | Người | Nguồn phụ trách |
> | --- | --- |
> | 1 | IEEE Xplore |
> | 2 | ACM Digital Library |
> | 3 | OpenAlex (hoặc Scopus nếu trường có quyền truy cập) |
> | 4 | Semantic Scholar |
> | 5 | Google Scholar (bổ sung thủ công; không tính là cơ sở dữ liệu chính) |
> 
> 
> 
> 
> Với nhóm 3–4 người, dùng các dòng tương ứng; với nhóm 5 người, người thứ năm phụ trách Google Scholar bổ sung. Snowballing không phải nguồn riêng của người thứ năm: **mỗi thành viên** đều tự làm từ một seed INCLUDE. Mỗi người chọn seed khác nhau nếu có đủ paper; nếu một người chưa có seed riêng, PL giao một seed INCLUDE chưa được phân công từ tập chung. Cả nhóm phải phủ **ít nhất 3 cơ sở dữ liệu**. Ghi bảng phân công vào `team-synthesis/ie_criteria.md`.
> 
> 
> 
> 
> ##### Bước A1: Tiêu chí chọn paper dùng chung (ngày 1)
> 
> 
> 
> 
> PL viết **một** file `team-synthesis/ie_criteria.md` cho cả nhóm. Mọi nguồn phải lọc theo cùng tiêu chí thì mới gộp được. **IC** (Inclusion Criteria) là điều kiện paper phải có; **EC** (Exclusion Criteria) là lý do loại. Phần cố định (không sửa):
> 
> 
> 
> 
> | Mã | Ý nghĩa |
> | --- | --- |
> | IC-L | Paper viết bằng tiếng Anh |
> | IC-T | Đăng trên conference hoặc journal (không phải blog, thesis) |
> | IC-E | Có ít nhất 1 con số kết quả trong Table hoặc Figure |
> | EC-D | Trùng với paper đã có |
> | EC-A | Không tải được full-text |
> | EC-S | Dưới 4 trang (abstract, poster) |
> | EC-N | Không có thực nghiệm (vision paper, tutorial) |
> 
> 
> 
> 
> Điền theo RQ đã đăng ký:
> 
> 
> 
> 
> | Mã | Phải điền gì | Lấy từ đâu |
> | --- | --- | --- |
> | IC-Y | Năm tối thiểu + lý do | Ví dụ: từ 2020, vì GPT-3 ra đời năm 2020 |
> | IC-P | Task và loại dữ liệu cụ thể | PICO.P trên thẻ RQ |
> | IC-I | Kỹ thuật, công cụ hoặc AI cụ thể | PICO.I trên thẻ RQ |
> | EC-O | Ít nhất 2 task hay bị nhầm với IC-P | Ví dụ: không về debugging, không về code completion |
> 
> 
> 
> 
> **PICO** = cách đặt Research Question: Population (dữ liệu), Intervention (kỹ thuật/công cụ dùng), Comparison (so sánh với gì), Outcome (đo bằng gì). Comparison **không** đưa vào search string mà dùng lúc đọc full-text.
> 
> 
> 
> 
> > [!NOTE]
> > **Viết protocol trước khi search** (`team-synthesis/review-protocol.md`, PL, ngày 1; commit trước khi ai bắt đầu search): RQ; nguồn và người phụ trách (A0); trường tìm (Title/Abstract/Keyword) và khoảng năm; search string gốc; IC/EC (`ie_criteria.md`); các cột Evidence Table (A4); cách xử lý bất đồng khi lọc và trích xuất; ngày dừng tìm. Sau đó mọi thay đổi (thêm từ khoá, đổi bộ lọc năm, thêm nguồn) ghi vào `search-log.md` kèm lý do và ngày; không sửa lặng lẽ protocol để khớp với kết quả đã thấy.
> 
> 
> 
> 
> ##### Bước A2: Search trên nguồn của mình (ngày 1–3)
> 
> 
> 
> 
> Dùng **search string trên thẻ RQ** làm String A, dạng `(P) AND (I) AND (O)`. Được thêm từ đồng nghĩa thành String B, C…, nhưng giữ đủ 3 khối. Mỗi nguồn cần chỉnh cú pháp một chút:
> 
> 
> 
> 
> | Cơ sở dữ liệu | Địa chỉ | Mạnh về | Cách chạy search string |
> | --- | --- | --- | --- |
> | IEEE Xplore | ieeexplore.ieee.org | SE conference: ICSE, TSE, ASE | Dán string vào Advanced Search → Command Search (hỗ trợ AND/OR/NOT và ngoặc). Ghi lại đúng chuỗi lệnh đã chạy. |
> | ACM DL | dl.acm.org | SE: ISSTA, FSE, ESEC | Dùng Advanced Search, dán string vào ô tìm theo Title/Abstract/Keyword. Ghi rõ trường tìm và bộ lọc năm. |
> | OpenAlex | openalex.org | Hoàn toàn mở, xuất dữ liệu số lượng lớn | Dán string (AND/OR viết hoa, cụm nhiều từ đặt trong dấu nháy kép) vào ô tìm Title & abstract; có thể xuất CSV. Ghi lại string và bộ lọc đã dùng. |
> | Semantic Scholar | semanticscholar.org | AI/ML papers, miễn phí | **Bản rút gọn.** Ô tìm trên web thiên về từ khóa tự nhiên, nên tách string thành các cụm ngắn (2-4 từ) và chạy nhiều lượt. Ghi từng cụm đã gõ, ngày search và số kết quả. |
> | Google Scholar | scholar.google.com | Phủ rộng nhất, dùng để bổ sung | **Bản rút gọn.** Giới hạn độ dài truy vấn nên chia thành nhiều string ngắn; chỉ xem tối đa 1000 kết quả đầu. |
> 
> 
> 
> 
> > [!NOTE]
> > **Cách tạo search string từ RQ** (làm trước khi chạy bất kỳ nguồn nào)
> > 
> > 
> > 1. **Tách RQ thành 3 khối khái niệm**, mỗi khối chỉ chứa **một loại**: **P** (đối tượng/bài toán), **I** (kỹ thuật/can thiệp), **O** (kết quả đo). Không trộn lĩnh vực ứng dụng với kỹ thuật trong cùng một khối (ví dụ “REST API” cùng khối với “boundary value” sẽ lọc sai).
> > 2. **Liệt kê 3–6 từ đồng nghĩa** cho mỗi khối: viết tắt, số ít/số nhiều, cách gọi khác. Cụm nhiều từ đặt trong dấu nháy kép.
> > 3. **Nối:** trong khối dùng `OR`, giữa 3 khối dùng `AND`.
> > 4. **Chạy thử một nguồn rồi chỉnh theo số kết quả:** xem bảng bên dưới.
> 
> 
> 
> 
> | Số kết quả | Việc cần làm |
> | --- | --- |
> | **Dưới khoảng 50** | Nới: thêm từ đồng nghĩa, hoặc bỏ bớt khối O. |
> | **Từ vài chục đến vài trăm** | Vừa đủ, giữ nguyên. |
> | **Trên vài nghìn** | Siết **theo thứ tự**: (a) chỉ tìm trong Title/Abstract; (b) áp bộ lọc năm IC-Y; (c) bỏ từ đồng nghĩa quá chung; (d) **chỉ khi còn quá nhiều** mới thêm khối C. |
> 
> 
> 
> 
> > [!WARNING]
> > **3 khối hay 4 khối?** Mặc định **3 khối P/I/O**. Khối **C** (so sánh/đối chứng) thường không xuất hiện trong tiêu đề hay abstract, nên thêm C dễ làm mất paper cần lấy. Chỉ thêm C khi **cả hai** điều kiện đúng: (1) C là thuật ngữ cụ thể hay có trong tiêu đề/abstract (ví dụ tên baseline “random testing”, “EvoMaster”); (2) kết quả vẫn quá lớn sau bước (a)–(c). Thêm C mà kết quả rớt dưới khoảng 50 thì **bỏ C, quay lại 3 khối**. C vẫn được kiểm ở bước sàng lọc (IC/EC và cột Gần RQ). Nếu RQ là câu hỏi so sánh X với Y: đưa cả X và Y vào khối I, nối bằng `OR`.
> 
> 
> 
> 
> > [!NOTE]
> > **Ví dụ minh họa:** RQ “LLM sinh test case kiểm thử API hộp đen”
> > 
> > 
> > | Khối | Chuỗi |
> > | --- | --- |
> > | **P** | `("API testing" OR "REST API" OR "web service")` |
> > | **I** | `("large language model" OR LLM OR ChatGPT OR GPT)` |
> > | **O** | `("test case generation" OR "test generation" OR "test cases")` |
> > | **String A** | `P AND I AND O` |
> > 
> > 
> > 
> > 
> > **IEEE, ACM, OpenAlex:** dán nguyên String A.
> > 
> > 
> > 
> > 
> > **Google Scholar và Semantic Scholar web** không chạy được chuỗi dài. Mỗi lượt chỉ lấy **một từ/cụm từ cho mỗi khối**, không dùng ngoặc, chạy 4–5 lượt rồi gộp và bỏ trùng:
> > 
> > 
> > 
> > 
> > 1. `LLM "test case generation" "REST API"`
> > 2. `ChatGPT "test generation" "API testing"`
> > 3. `"large language model" "test cases" "web service"`
> 
> 
> 
> 
> **Ghi vào `search-log.md`:** chuỗi đã chạy ở từng nguồn (mỗi nguồn có thể khác nhau, miễn ghi đúng), chạy bản 3 hay 4 khối, số kết quả, lý do mỗi lần chỉnh.
> 
> 
> 
> Lưu `SLR/search-log.md`: query nguyên văn, tên cơ sở dữ liệu, ngày search, số kết quả, và số trước/sau khi bỏ trùng.
> 
> 
> 
> 
> > [!NOTE]
> > **Metadata tối thiểu để chạy được PRISMA.** Dù xuất từ nguồn nào, `01_all_records.csv` phải có đủ các cột dưới đây. Tên cột trong file gốc của mỗi nguồn khác nhau: đổi tên về đúng tên cột chuẩn, không giữ tên gốc.
> > 
> > | Cột chuẩn | Bắt buộc? | Dùng để làm gì trong PRISMA | Nếu thiếu thì |
> > | --- | --- | --- | --- |
> > | `record_id` | Có | Mã duy nhất mỗi dòng (R001, R002…), giữ nguyên qua 01 → 02 → 03 để truy vết một paper từ đầu phễu tới cuối | Tự đánh số ngay khi gộp file, trước khi bỏ trùng |
> > | `database` | Có | Paper đến từ nguồn nào (IEEE, ACM, OpenAlex, Scholar): tính n1…n4 ở PRISMA nhóm và số record mỗi nguồn trong `search-log.md` | Thêm cột thủ công theo file đã xuất |
> > | `source` | Có | `search` / `snowball-back` / `snowball-fwd`: tách phễu chính khỏi nhánh snowballing | Mặc định `search`; dòng thêm ở A2b ghi `snowball-*` |
> > | `title` | Có | Đọc ở vòng 1; khoá bỏ trùng dự phòng | Không có tiêu đề thì không dùng được record này |
> > | `year` | Có | Áp IC-Y (khoảng năm) ở vòng 1; bỏ trùng theo tên + tác giả + năm | Mở trang gốc điền tay |
> > | `doi` | Có | Khoá bỏ trùng chính (số “bỏ bao nhiêu bản trùng” trong PRISMA phụ thuộc vào cột này); khoá truy vết seed | Bỏ trùng bằng tiêu đề đã chuẩn hoá + năm; ghi “không có DOI” vào `search-log.md` |
> > | `abstract` | Có | Căn cứ để quyết định EXCLUDE ở vòng 1 (title + abstract) | Lấy lại từ trang gốc hoặc API; không có abstract thì không được EXCLUDE chỉ vì thiếu, đánh Unsure |
> > | `authors`, `venue` | Nên có | Bỏ trùng khi thiếu DOI; áp tiêu chí loại theo nơi đăng (EC-S, preprint…); Evidence Table | Điền sau ở bước trích xuất nếu paper được INCLUDE |
> > | `url` | Nên có | Mở lại paper để đọc full-text ở vòng 2 | Tạo từ DOI: `https://doi.org/` + DOI |
> > | `query`, `retrieved_date` | Có | Chuỗi tìm và ngày lấy: bằng chứng tái lập; khớp với `search-log.md` | Ghi cho cả file ngay lúc xuất, không để sau |
> > | `seed` | Chỉ dòng snowballing | DOI của seed đã dẫn tới paper này (truy vết nhánh snowballing) | Để trống với dòng `source = search` |
> > 
> > 
> > 
> > Hai file sau thêm cột quyết định, **không sửa lại các cột trên**: `02_after_screening_v1.csv` thêm `v1_decision`, `v1_reason`; `03_final_included.csv` thêm `v2_decision`, `v2_reason`. Số PRISMA là phép đếm trên các cột này: sau bỏ trùng = số dòng 01; loại V1 = đếm `EXCLUDE` ở `v1_decision`; đọc full-text = số dòng 03; loại V2 = đếm `EXCLUDE` ở `v2_decision`; final = đếm `INCLUDE` ở `v2_decision`, chia nhánh theo `source`.
> > 
> > 
> > 
> > **Tên cột gốc từng nguồn (thường gặp, đối chiếu với file thật vì nguồn có thể đổi):**
> > 
> > 
> > 
> > | Cột chuẩn | IEEE Xplore (CSV) | OpenAlex (CSV) | ACM / Scholar (BibTeX) |
> > | --- | --- | --- | --- |
> > | `title` | Document Title | title | title |
> > | `authors` | Authors | authorships.author.display_name | author |
> > | `year` | Publication Year | publication_year | year |
> > | `venue` | Publication Title | primary_location.source.display_name | journal hoặc booktitle |
> > | `doi` | DOI | doi (có tiền tố https://doi.org/, phải bỏ) | doi |
> > | `abstract` | Abstract | abstract_inverted_index (chỉ mục đảo, có thể trống) | abstract (hay thiếu, nhất là Scholar) |
> > 
> > 
> > 
> > **Kiểm trước khi screening (1 phút):** mở file bằng Excel, đếm số ô trống ở cột `doi`, `abstract`, `year` và ghi vào `search-log.md`. Cột `abstract` trống quá nửa thì nguồn đó không đủ để lọc vòng 1: đổi sang xuất bằng API hoặc lấy abstract từ OpenAlex/Semantic Scholar theo DOI.
> 
> 
> 
> 
> **Lấy metadata về máy (không cần viết tool).** Mỗi nguồn có cách xuất riêng; dùng đúng cách của nguồn mình để có `01_all_records.csv`:
> 
> 
> 
> 
> | Nguồn | Xuất hàng loạt trên web? | Cách làm | Giới hạn cần biết |
> | --- | --- | --- | --- |
> | OpenAlex | Có (CSV, RIS) | Sau khi tìm, bấm **Export** → chọn CSV (tick “Shorten column values for Excel” nếu mở bằng Excel) | Tối đa 100.000 bản ghi mỗi lần xuất |
> | IEEE Xplore | Có (CSV) | Trang kết quả → **Export** → Search Results → CSV | 2.000 bản ghi mỗi lần; nhiều hơn thì xuất theo từng khoảng rồi ghép |
> | ACM DL | Một phần (trích dẫn) | Chọn các kết quả (tăng số kết quả mỗi trang) → **Export Citations** → BibTeX; đổi sang CSV bằng Zotero hoặc Rayyan | Chỉ xuất các mục đã chọn, theo từng trang |
> | Semantic Scholar | Không (web); có API | Web: nút **Cite** từng bài. Số lượng lớn: dùng API công khai (miễn phí, giới hạn tốc độ) | Bản rút gọn, như bảng trên |
> | Google Scholar | Không | Nút **Cite** → BibTeX từng bài, hoặc lưu vào *My library* rồi xuất | Không có API; điều khoản của Google cấm truy vấn tự động. Chỉ dùng để bổ sung và cho snowballing |
> 
> 
> 
> 
> > [!NOTE]
> > **Công cụ lấy metadata hoạt động thế nào (tuỳ chọn, cho nhóm muốn tự động hoá).** Bảng xuất trên web ở trên đã đủ cho một SLR rút gọn, nên **không bắt buộc** viết công cụ. Nhóm nào muốn tự làm (script Python hoặc extension trình duyệt) thì làm theo đúng nguyên lý dưới đây; công cụ tự viết chỉ được dùng khi đã qua bước kiểm chứng ở cuối hộp này.
> > 
> > **Hai cách lấy dữ liệu, khác nhau về bản chất.** (1) **Gọi API công khai**: nguồn cho phép máy hỏi và trả về dữ liệu có cấu trúc (JSON). OpenAlex (cần key miễn phí từ 02/2026), Semantic Scholar, IEEE Xplore (key miễn phí), arXiv, dblp, Crossref đều có API. Đây là cách nên dùng. (2) **Đọc trang đang hiển thị (DOM)**: công cụ đọc phần tử kết quả trên đúng trang bạn đang xem bằng CSS selector, nên chỉ lấy được những gì trang hiện ra và hỏng khi trang đổi giao diện. Google Scholar không có API; các dịch vụ “Scholar API” là bên thứ ba trả phí đi đọc trang hộ, và việc tự động mở hàng loạt trang Scholar vi phạm điều khoản sử dụng (còn bị chặn bằng captcha). Với Scholar chỉ đọc trang đang xem hoặc dùng nút Cite.
> > 
> > 
> > 
> > **Pipeline 5 bước** (mỗi nguồn là một “adapter” riêng, các bước sau dùng chung):
> > 
> > 
> > 
> > 1. **Đổi search string theo cú pháp từng nguồn:** IEEE nhận nguyên `(P) AND (I) AND (O)`; arXiv cần tiền tố `all:` và bỏ ngoặc; dblp và Semantic Scholar hợp với cụm từ khoá ngắn (tách thành nhiều lượt). Ghi **đúng chuỗi đã gửi đi** cho từng nguồn vào `search-log.md`.
> > 2. **Gọi API có phân trang và chịu lỗi:** lặp theo trang (page, offset hoặc cursor) tới khi đủ số bản ghi cần hoặc hết kết quả. Mỗi request có timeout (ví dụ 20 giây) để không treo; gặp HTTP 429 (quá tốc độ) thì chờ rồi thử lại **có giới hạn số lần**; lỗi khác thì dừng và báo. Không được bỏ qua lỗi im lặng: thiếu record là số PRISMA sai.
> > 3. **Chuẩn hoá về một lược đồ chung** đúng các cột chuẩn của `01_all_records.csv` (bảng “Metadata tối thiểu” ở trên): `record_id, database, source, title, authors, year, venue, doi, abstract, url, query, retrieved_date, seed`. Mỗi nguồn đặt tên trường khác nhau; DOI bỏ tiền tố `https://doi.org/` và viết thường; abstract của OpenAlex là chỉ mục đảo (`{từ: [vị trí]}`) nên phải dựng lại thành câu.
> > 4. **Bỏ trùng:** khoá chính là DOI; bản ghi không có DOI thì so tiêu đề đã chuẩn hoá (chữ thường, bỏ dấu câu, gộp khoảng trắng). Ghi số bản ghi trước và sau khi bỏ trùng vào `search-log.md` (khớp với hộp đầu phễu PRISMA).
> > 5. **Xuất CSV UTF-8** (thêm BOM nếu mở bằng Excel để không lỗi dấu tiếng Việt), lưu kèm ngày và query để người khác chạy lại được.
> > 
> > 
> > 
> > **Ví dụ tối thiểu cho OpenAlex** (Python, thư viện `requests`):
> > 
> > 
> > ```
> > import requests, time
> > 
> > def openalex(query, api_key, n=500):
> >     """Lấy tối đa n bản ghi OpenAlex, phân trang bằng cursor."""
> >     url, cursor, out, retry = "https://api.openalex.org/works", "*", [], 0
> >     while cursor and len(out) < n:
> >         r = requests.get(url, timeout=20, params={
> >             "search": query, "per-page": 200, "cursor": cursor, "api_key": api_key})
> >         if r.status_code == 429:              # quá tốc độ: chờ rồi thử lại, có giới hạn
> >             retry += 1
> >             if retry > 5: raise RuntimeError("429 quá 5 lần, dừng và ghi vào search-log")
> >             time.sleep(10); continue
> >         r.raise_for_status()                  # lỗi khác: dừng, không bỏ qua im lặng
> >         data = r.json()
> >         out += data["results"]
> >         cursor = data["meta"].get("next_cursor")
> >     return out[:n]
> > 
> > def abstract(inv):
> >     """OpenAlex trả abstract dạng {từ: [vị trí]}; dựng lại thành câu."""
> >     if not inv: return ""
> >     pos = {i: w for w, idx in inv.items() for i in idx}
> >     return " ".join(pos[i] for i in sorted(pos))
> > 
> > def row(w, query):                            # chuẩn hoá về cột của 01_all_records.csv
> >     doi = (w.get("doi") or "").replace("https://doi.org/", "").lower()
> >     src = (w.get("primary_location") or {}).get("source") or {}
> >     return {"database": "OpenAlex", "source": "search", "title": w.get("title") or "",
> >             "authors": "; ".join(a["author"]["display_name"] for a in w.get("authorships", [])),
> >             "year": w.get("publication_year"), "venue": src.get("display_name", ""),
> >             "doi": doi, "abstract": abstract(w.get("abstract_inverted_index")),
> >             "query": query}
> > ```
> > 
> > 
> > **API key:** đọc từ biến môi trường hoặc file `.env` đã có trong `.gitignore` (extension thì lưu trong storage của trình duyệt, ô nhập dạng mật khẩu). Không dán key vào repo, báo cáo, prompt gửi AI hay ảnh chụp màn hình.
> > 
> > 
> > 
> > **Kiểm chứng trước khi dùng kết quả của công cụ:** (1) số bản ghi công cụ lấy được khớp với số kết quả trang web của nguồn báo cho cùng query (lệch thì giải thích được lý do); (2) mở ngẫu nhiên 5 bản ghi, đối chiếu tiêu đề, năm, DOI với trang gốc; (3) chạy lại cùng query ra cùng số bản ghi (hoặc ghi rõ nguồn đã cập nhật). Ghi kết quả ba phép kiểm này vào `search-log.md`.
> 
> 
> 
> 
> **Paper dẫn chứng trên thẻ RQ** là record ứng viên, không phải kết quả: đưa vào `01_all_records.csv` và cho qua đủ 2 vòng screening như mọi record khác. Chỉ paper được INCLUDE ở vòng 2 mới trở thành seed. Trình tự: search trên các nguồn chính → dedup + hai vòng screening → mỗi người chọn seed INCLUDE của mình → mỗi người snowball một lượt → screening paper mới → chốt danh sách INCLUDE → trích xuất Evidence Table một lần. Không lập một bảng đầy đủ trước rồi làm lại bảng sau snowballing.
> 
> 
> 
> 
> | Mức | Mỗi người | Cả nhóm (sau gộp, bỏ trùng giữa các nguồn) |
> | --- | --- | --- |
> | Mục tiêu tối thiểu | Không có quota cố định; chia số paper INCLUDE thực tế để trích xuất và kiểm chéo | ≥ 12 paper |
> | Nếu chưa đủ | Rà lại việc áp dụng IC/EC và độ phủ P/I/C/O; sau lượt snowballing cá nhân, chọn một cách tìm bổ sung có mục tiêu. Không tự động nới IC-Y hay mở thêm vòng snowballing. |  |
> 
> 
> 
> 
> > [!WARNING]
> > Cả nhóm gộp lại vẫn < 12 paper: báo giảng viên ngay. RQ có thể quá hẹp; cần chỉnh search string hoặc đổi RQ **trước khi giảng viên khoá** (hết buổi 1 Tuần 7).
> 
> 
> 
> 
> ##### Bước A2b: Snowballing (mỗi người tự làm sau screening chính, ngày 4)
> 
> 
> 
> 
> **Snowballing** là tìm paper theo **đường trích dẫn** thay vì theo từ khóa. Nó bắt được những paper dùng thuật ngữ khác mà search string bỏ sót. Có hai hướng:
> 
> 
> 
> 
> | Hướng | Là gì | Xem ở đâu |
> | --- | --- | --- |
> | **Lùi** (backward) | Các paper mà paper seed **trích dẫn** (danh sách References của nó, cũ hơn nó) | Semantic Scholar, trang paper → tab **References**; hoặc mục References trong PDF |
> | **Tiến** (forward) | Các paper **trích dẫn** paper seed (mới hơn nó) | Semantic Scholar, trang paper → tab **Citations**; thiếu thì dùng “Cited by” trên Google Scholar |
> 
> 
> 
> 
> 
> ← LÙI (backward): paper mà seed trích dẫn
> TIẾN (forward): paper trích dẫn seed →
> ✓✓✓
> SEED
> paper đã INCLUDE
> 
> cũ hơn seednăm xuất bảnmới hơn seed
> ✓ đậm: có vẻ liên quan, thêm vào 01 · mờ: bỏ qua khi lướt tiêu đề
> Lướt tiêu đề42 lùi + 118 tiếnThêm vào CSV 0112 dòng, ghi source + seed2 vòng screeningcùng IC/EC như searchInclude3 paper
> mỗi người tự làm 1 lượt từ 1 seed; paper mới không làm seed vòng tiếp theo
> 
> 
> 
> > [!NOTE]
> > **Seed là gì?** Là paper xuất phát để lần theo danh sách tham khảo (lùi) và danh sách trích dẫn (tiến). **Mỗi người chọn 1 seed** từ các paper INCLUDE trong `03_final_included.csv` (ưu tiên phần nguồn mình phụ trách) rồi tự làm cả lùi lẫn tiến. Không snowball từ paper chưa sàng lọc hoặc đã bị loại.
> 
> 
> 
> 
> **Cách chọn seed, đi lần lượt 4 bước:**
> 
> 
> 
> 
> | Bước | Việc làm | Cách kiểm |
> | --- | --- | --- |
> | **1. Lọc điều kiện cần** | Chỉ xét paper đã **INCLUDE ở vòng 2** | Có trong `03_final_included.csv` |
> | **2. Chọn độ sát RQ** | Giữ paper có cột “Gần RQ” khớp **từ 3/4 yếu tố P/I/C/O** | Đếm ✓ ở cột Gần RQ |
> | **3. Chọn loại paper** | Ưu tiên **bài tổng quan/SLR** hoặc bài có danh mục tham khảo dài (tốt cho lùi); hoặc bài **xuất bản 3 năm gần đây** (tốt cho tiến) | Xem năm và số reference ở trang paper |
> | **4. Chọn số trích dẫn** | Citation khoảng **10–200**. Quá ít: hướng tiến gần như rỗng. Quá nhiều: không lướt hết được | Số “Citations” trên Semantic Scholar/Google Scholar |
> 
> 
> 
> 
> **Nếu hai người cùng chọn một seed:** người có độ sát RQ cao hơn (bước 2) giữ seed, người kia lấy paper xếp hạng kế tiếp. **Nếu chưa có paper INCLUDE riêng:** nhận một seed INCLUDE chưa ai được phân công. Ghi **lý do chọn seed** (đáp ứng bước nào) vào `search-log.md`.
> 
> 
> 
> 
> > [!NOTE]
> > **Ví dụ minh họa** (tên paper và số liệu là giả định): RQ “LLM sinh test case kiểm thử API hộp đen”. Nhóm có 4 paper INCLUDE, người A cần chọn seed.
> > 
> > 
> > | Paper INCLUDE | Gần RQ | Loại / năm | Citation | Kết luận |
> > | --- | --- | --- | --- | --- |
> > | P1: Khảo sát LLM trong kiểm thử phần mềm | 2/4 (P, I) | Survey, 2024 | 180 | Loại: sát RQ chưa đủ (bước 2) |
> > | P2: LLM sinh test case cho REST API | 4/4 | Bài báo, 2025 | 35 | **Chọn**: đủ cả 4 bước, năm mới nên hướng tiến có dữ liệu |
> > | P3: Kiểm thử REST API bằng fuzzing | 3/4 | Bài báo, 2019 | 1.200 | Dự phòng: citation quá nhiều (bước 4) |
> > | P4: ChatGPT sinh unit test | 2/4 | Bài báo, 2023 | 6 | Loại: sát RQ chưa đủ, citation quá ít |
> > 
> > 
> > 
> > 
> > **Người A chọn P2**, ghi vào `search-log.md`: “Seed = P2 vì gần RQ 4/4, xuất bản 2025, 35 citation”. Người B nếu cũng muốn P2 thì lấy P3 (hoặc paper INCLUDE xếp hạng kế tiếp).
> 
> 
> 
> 
> **Với mỗi seed, làm theo thứ tự:**
> 
> 
> 
> 
> 1. Mở tab References rồi tab Citations. **Lướt tiêu đề**, bỏ qua ngay các paper rõ ràng ngoài chủ đề (không cần ghi từng cái, chỉ đếm tổng số đã xem). Tab Citations: lọc năm ≥ IC-Y. Seed có hơn 200 citation: chỉ xét paper có tiêu đề chứa một từ của khối P hoặc khối I, và ghi rõ bộ lọc đã dùng.
> 2. Paper có vẻ liên quan → thêm một dòng vào `01_all_records.csv`, ghi thêm hai cột: `source` = `snowball-back` hoặc `snowball-fwd`, và `seed` = DOI của paper seed. Trùng với dòng đã có thì bỏ (EC-D).
> 3. Các dòng mới đi qua **đúng 2 vòng screening** (Bước A3) với **cùng IC/EC** như paper tìm bằng search string.
> 
> 
> 
> 
> **Phạm vi và điểm dừng:** mỗi người làm đúng **1 lượt** backward và forward cho 1 seed; không lặp snowballing từ paper mới INCLUDE trong Tuần 6, kể cả khi bảng gộp chưa đủ 12. Lướt tiêu đề để loại nhanh record rõ ràng ngoài phạm vi; chỉ record còn phù hợp/không chắc chắn mới cần đọc abstract, và chỉ INCLUDE/Unsure sau vòng 1 mới cần lấy full-text ở vòng 2. Ghi số đã lướt, số thêm vào CSV và lý do lọc. Nếu cuối cùng vẫn dưới 12 paper, báo PL/giảng viên để chọn một cách tìm bổ sung có mục tiêu, không tự mở rộng không giới hạn.
> 
> 
> 
> 
> **Ghi vào `SLR/search-log.md`** một bảng cho snowballing:
> 
> 
> 
> 
> | Seed (DOI) | Vòng | Hướng | Số đã lướt | Số thêm vào 01 | Số include cuối |
> | --- | --- | --- | --- | --- | --- |
> | 10.1145/... | 1 | lùi | 42 | 5 | 2 |
> | 10.1145/... | 1 | tiến | 118 | 7 | 1 |
> 
> 
> 
> 
> Trong `SLR/prisma-flow.md`, snowballing là **một nhánh riêng**, không trộn vào phễu chính. Phễu chính (nguồn → bỏ trùng → vòng 1 → vòng 2) chốt xong trước, các số của nó **không đổi** sau đó. Nhánh snowballing chạy sau, từ seed INCLUDE: `[Snowballing (N = tổng “Số thêm vào 01”)] → loại V1 → [Full-text] → loại V2 → [Included từ snowballing (N = KK)]`, với KK = tổng cột “Số include cuối” của bảng seed. **Final included = Final phễu chính + KK** = số dòng Include trong `03`. Trong `01` và `03`, đếm theo cột `source`: `search` thuộc phễu chính, `snowball-back`/`snowball-fwd` thuộc nhánh snowballing. Ở PRISMA nhóm, `n5` = tổng KK của các thành viên; trùng giữa các thành viên được loại ở dòng bỏ trùng nhóm.
> 
> 
> 
> 
> **Checklist snowballing (sinh viên tự rà trước khi nộp):**
> 
> 
> 
> - ☐ Mỗi thành viên tự snowball đúng 1 seed đã qua vòng 2 (INCLUDE); không có paper bị loại làm seed
> - ☐ Seed chọn theo tiêu chí A2b (khớp ≥ 3/4 yếu tố P/I/C/O, citation khoảng 10–200, không trùng seed của người khác) và lý do chọn đã ghi trong `search-log.md`
> - ☐ Mỗi seed đã làm **cả hai hướng**: References (lùi) và Citations (tiến); tab Citations đã lọc năm ≥ IC-Y
> - ☐ Bảng seed trong `search-log.md` đủ 6 cột: DOI seed, vòng, hướng, số đã lướt, số thêm vào 01, số include cuối
> - ☐ Mọi dòng trong `01_all_records.csv` có cột `source` (`search`/`snowball-back`/`snowball-fwd`); dòng snowballing có thêm `seed` (DOI)
> - ☐ Các dòng snowballing đã qua đủ 2 vòng screening với cùng IC/EC, không được include thẳng
> - ☐ Seed có hơn 200 citation: đã ghi rõ bộ lọc từ khóa khối P/I đã dùng
> - ☐ Mỗi người chỉ làm một lượt backward + forward; paper mới INCLUDE không được dùng làm seed vòng tiếp theo
> - ☐ Paper mới nhất ở hướng tiến đã được rà theo title/abstract để tìm dấu hiệu trả lời đúng RQ; chỉ INCLUDE/Unsure mới cần full-text ở vòng 2. Đánh dấu cột Gần RQ; ≥ 3 yếu tố thì đưa vào danh sách ứng viên phản chứng
> - ☐ `prisma-flow.md` vẽ snowballing thành nhánh riêng: SS = tổng “Số thêm vào 01”, KK = tổng “Số include cuối”; Final tổng = Final phễu chính + KK, và các số phễu chính không bị sửa lại
> 
> 
> 
> **Checklist giảng viên rà soát** (sinh viên đọc để biết giảng viên sẽ kiểm gì):
> 
> 
> 
> - ☐ Seed của từng người khác nhau, đã INCLUDE ở vòng 2, và có lý do chọn hợp lý (gần RQ, citation vừa phải) trong `search-log.md`
> - ☐ Chọn ngẫu nhiên 1 seed, mở tab Citations: 2–3 paper mới nhất có tiêu đề sát RQ đều có mặt trong 01 (hoặc có lý do bỏ qua)
> - ☐ Chọn ngẫu nhiên 2 dòng snowballing trong 01: DOI ở cột `seed` đúng là paper trích dẫn / được trích dẫn
> - ☐ Số “đã lướt” hợp lý so với số References/Citations thật của seed (không ghi 0 hay số tròn đáng ngờ)
> - ☐ Hướng tiến có paper từ 12 tháng gần nhất; không có thì nhóm đã ghi “không có paper mới trích dẫn seed”
> - ☐ Ứng viên phản chứng từ snowballing (nếu có) đã chuyển sang RBL-2 và có người phụ trách kiểm
> - ☐ `n5` ở PRISMA nhóm bằng tổng “Số include cuối” (KK) của mọi người trước khi gộp; `n1`–`n4` là Final của phễu chính; record trùng được loại ở bước dedup nhóm
> 
> 
> 
> > [!NOTE]
> > Snowballing là bước **kiểm tính mới** quan trọng nhất: search string chỉ bắt được paper dùng đúng từ khóa của nhóm, còn hướng **tiến** cho thấy ai đã xây tiếp trên chính paper nền của RQ gần đây. Một RQ “chưa ai làm” mà chưa rà hướng tiến thì chưa đủ căn cứ để khẳng định.
> 
> 
> 
> 
> > [!WARNING]
> > **Lỗi hay gặp:** coi paper seed hoặc paper tìm được là included luôn, không qua screening; snowball từ paper đã bị loại; không ghi cột `seed` nên không truy vết lại được; lấy gợi ý từ Connected Papers/ResearchRabbit mà không ghi vào log (các công cụ này chỉ dùng để gợi ý, không thay cho bảng trên vì không tái lập được).
> 
> 
> 
> 
> ##### Bước A3: Lọc qua 2 vòng screening (ngày 3–5; sàng lọc chính trước, rồi sàng lọc record snowballing)
> 
> 
> 
> 
> **Bỏ trùng trước khi screening:** gộp các lượt search trên nguồn của mình vào một file; paper trùng là cùng DOI hoặc cùng tên + tác giả + năm. Giữ bản đầy đủ thông tin hơn.
> 
> 
> 
> 
> | Cách | Khi nào dùng |
> | --- | --- |
> | Rayyan (rayyan.ai): import CSV, tự phát hiện trùng | Khuyên dùng (miễn phí, nhanh) |
> | Sắp xếp theo DOI trong Excel/Google Sheets rồi xóa trùng | N < 100 |
> | `pandas.drop_duplicates(subset=['doi'])` | N > 200 |
> 
> 
> 
> 
> **Trình tự:** trước tiên screening records từ search string và paper dẫn chứng trên thẻ RQ để xác định seed. Sau lượt snowballing của từng người, thêm record mới vào cùng `01_all_records.csv`, không tạo bộ kết quả rời; screening các record mới bằng cùng hai vòng và cập nhật hai file bên dưới để phản ánh toàn bộ record. Giữ mỗi record một dòng và lưu nguyên nhân quyết định cho từng vòng. Vòng 2 full-text chỉ áp dụng cho record INCLUDE/Unsure ở vòng 1, không phải đọc full-text mọi kết quả đã lướt.
> 
> 
> 
> 
> - **Vòng 1 (title + abstract):** `01_all_records.csv` (sau bỏ trùng) → `02_after_screening_v1.csv` thêm cột `v1_decision` (INCLUDE / EXCLUDE / Unsure) và `v1_reason` (mã IC/EC).
> - **Vòng 2 (full-text):** chỉ lấy INCLUDE + Unsure → `03_final_included.csv` thêm cột `v2_decision` và `v2_reason`.
> - **Kiểm chéo (ngày 5):** một thành viên khác đọc lại 20% số paper bạn đã **loại** ở vòng 1, ghi số trường hợp bất đồng vào `search-log.md`. Bất đồng nhiều thì PL làm rõ lại IC/EC cho cả nhóm.
> 
> 
> 
> 
> **Quy tắc số liệu PRISMA:** số trong sơ đồ phải khớp số dòng thực tế, đếm theo cột `source`: phễu chính = dòng `search` (N sau dedup = số dòng `search` trong `01_all_records`); nhánh snowballing = dòng `snowball-*`; số dòng Include trong `03` = Final phễu chính + Included từ snowballing. Viết/cập nhật `SLR/prisma-flow.md` cho nguồn của mình:
> 
> 
> 
> 
> 
> 
> 
> Paper từ IEEE Xplore: N = 214
> search-log.md: số kết quả, chưa bỏ trùng
> 
> Sau bỏ trùng: N = 187
> = số dòng 01_all_records.csv
> 
> Đọc full-text: N = 29
> = INCLUDE + Unsure ở 02 = số dòng 03
> 
> Final phễu chính: N = 8
> = dòng Include, source = search
> 
> bỏ 27 bản trùng
> 
> Vòng 1 · title + abstract
> 
> 
> Loại ở vòng 1: N = 158
> EXCLUDE trong 02 (v1_reason: EC-O, EC-S…)
> 
> Vòng 2 · full-text
> 
> 
> Loại ở vòng 2: N = 21
> EXCLUDE trong 03 (v2_reason: EC-A, IC-E…)
> Nhánh snowballing riêng (làm sau vòng 2, từ seed INCLUDE; cùng IC/EC, cùng 2 vòng)Snowballing: N = 12thêm vào 01 (đã bỏ trùng EC-D)V1 loại 8Đọc full-text: N = 4chỉ dòng snowballV2 loại 2Included snowball: 2source = snowball-*Final included tổng: 8 + 2 = 10= số dòng Include trong 03 (cả hai nhánh)Kiểm: 214 − 27 = 187 · 187 − 158 = 29 · 29 − 21 = 8 | 12 − 8 = 4 · 4 − 2 = 2 | 8 + 2 = 10 ✓
> 
> 
> ```
> PHỄU CHÍNH (chốt trước, số không đổi)
> [Paper từ [tên nguồn] (N = XX)]
>         ↓
> [Sau dedup (N = YY)]  ← = số dòng trong 01_all_records.csv
>         ↓
> [Loại V1 (N = ZZ): EC-O=a, EC-S=b, ...]
>         ↓
> [Full-text đọc (N = WW)]
>         ↓
> [Loại V2 (N = VV): EC-A=x, IC-E=y, ...]
>         ↓
> [Final phễu chính (N = UU)]  ← = dòng Include, source = search
> 
> NHÁNH SNOWBALLING (làm sau V2, từ seed INCLUDE)
> [Snowballing (N = SS)]  ← = tổng “Số thêm vào 01”
>         ↓
> [Loại V1 (N = S1)] → [Full-text đọc (N = S2)] → [Loại V2 (N = S3)]
>         ↓
> [Included từ snowballing (N = KK)]  ← = dòng Include, source = snowball-*
> 
> TỔNG: Final included = UU + KK  ← = số dòng Include trong 03
> ```
> 
> 
> 
> 
> 
> 
> ##### Bước A4: Trích xuất vào Evidence Table (ngày 4–5)
> 
> 
> 
> 
> Viết `SLR/evidence-table.md`, mỗi paper một dòng. Đây là nguyên liệu để kiểm chứng RQ ở RBL-2.
> 
> 
> 
> 
> | Cột | Cần ghi | Lưu ý |
> | --- | --- | --- |
> | Paper | Tên + năm + venue + DOI | Phải có link để kiểm |
> | Tool/LLM | Tên cụ thể (EvoSuite 1.2, GPT-4o, LLaMA-3-70B) | Không ghi “AI model” hay “công cụ” chung chung |
> | Dataset | Tên + số lượng + domain | Dataset thực nghiệm, không phải dữ liệu huấn luyện |
> | Metric | Tên cụ thể (mutation score, F1, cosine similarity) | Không ghi “accuracy” chung chung |
> | Kết quả | Con số từ Table/Figure của paper | Không có thì ghi N/A |
> | Code | GitHub URL nếu có | Tìm trên paperswithcode.com |
> | Hạn chế | Trích từ Threats to Validity của paper | Không nêu thì ghi N/A |
> | Gần RQ | Paper giống RQ ở những yếu tố nào: P / I / C / O | Paper giống ≥ 3 yếu tố là ứng viên phản chứng, đánh dấu để kiểm ở RBL-2 |
> 
> 
> 
> 
> Có ô N/A là bình thường khi làm thật; một bảng không có ô N/A nào là dấu hiệu đáng ngờ về việc bịa số liệu.
> 
> 
> 
> 
> > [!NOTE]
> > **Kiểm chéo trích xuất (bắt buộc, ngày 5).** PL phân công vòng tròn: mỗi người nhận Evidence Table của một người khác và đối chiếu lại với full-text **tối thiểu 20% số paper** (làm tròn lên, ít nhất 3 paper), ưu tiên các paper “Gần RQ” ≥ 3 yếu tố. Ghi vào `SLR/crosscheck.md`: paper, ô lệch, giá trị hai người ghi, cách thống nhất (không tự thống nhất được thì hỏi PL). Quá 10% số ô được kiểm bị lệch thì người trích xuất rà lại toàn bộ bảng của mình. Kiểm chéo ở vòng screening không thay cho bước này.
> 
> 
> 
> 
> ##### Checklist cá nhân trước khi nộp
> 
> 
> 
> - ☐ `search-log.md` có query nguyên văn + cơ sở dữ liệu + ngày + số kết quả
> - ☐ Số trong PRISMA khớp số dòng trong CSV
> - ☐ Evidence table có đủ paper INCLUDE được phân công, mỗi paper có DOI hoặc URL; cả nhóm đạt mục tiêu ≥ 12 sau gộp
> - ☐ Cột Kết quả có ít nhất 50% hàng có con số thực
> - ☐ Cột Gần RQ đã điền cho mọi paper
> - ☐ Đã tự snowball một lượt từ một seed, có bảng seed trong `search-log.md`
> - ☐ Đã có người kiểm chéo 20% paper bị loại
> - ☐ Đã kiểm chéo ≥ 20% Evidence Table của người được phân công và ghi `SLR/crosscheck.md`
> 
> 
> ```
> [ten-nhom]/[ten-ban]/SLR/
> ├── papers/  (PDF: Author_Year_Keyword.pdf)   ├── search-log.md (kèm bảng seed + snowballing)
> ├── 01_all_records.csv  02_after_screening_v1.csv  03_final_included.csv
> └── prisma-flow.md   evidence-table.md
> ```

> [!NOTE]
> **Giai đoạn B: Nhóm gộp paper và lập bản đồ bằng chứng cho RQ (cuối Tuần 6)02**
>
> ##### Bước B1: Merged evidence table + PRISMA nhóm
> 
> 
> 
> 
> PL tổng hợp `03_final_included.csv` của mọi thành viên, bỏ trùng giữa các nguồn (giữ bản đầy đủ nhất), lưu `team-synthesis/evidence-table-merged.md` và ghi **N = [tổng số paper sau dedup]**. Overlap 30–60% giữa các nguồn là bình thường. Viết `team-synthesis/prisma-team.md`:
> 
> 
> 
> ```
> [IEEE Xplore n1] [ACM DL n2] [OpenAlex n3] [Scholar n4] [Included từ snowballing n5]
>         ↓  cộng lại (N = n1 + ... + n5; n1–n4 = Final phễu chính của mỗi nguồn, n5 = included từ nhánh snowballing)
> [Bỏ trùng giữa các nguồn (N = YY)]
>         ↓
> [Final included của nhóm (N = UU)]  ← = số dòng trong evidence-table-merged.md
> ```
> 
> 
> 
> 
> 
> 
> ##### Bước B2: Bản đồ bằng chứng cho RQ
> 
> 
> 
> 
> Cả nhóm đọc bảng gộp và viết `team-synthesis/rq-evidence-map.md`: mỗi yếu tố của RQ có paper nào làm nền, còn thiếu gì.
> 
> 
> 
> 
> | Yếu tố | Giá trị trong RQ | Paper làm nền (từ bảng gộp) | Còn thiếu / cần kiểm |
> | --- | --- | --- | --- |
> | P · dataset | [tên dataset + tập con] | [paper nào dùng dataset này, cỡ mẫu bao nhiêu] |  |
> | I · can thiệp | [công cụ/kỹ thuật/prompt] | [paper nào dùng cùng hoặc gần] |  |
> | C · đối chứng | [baseline] | [paper nào so với baseline này] |  |
> | O · thước đo | [metric] | [paper nào báo metric này, con số bao nhiêu] | Nguồn ngưỡng dự kiến: Case 1 / 2 / 3 |
> 
> 
> 
> 
> P
> dataset
> I
> can thiệp
> C
> đối chứng
> O
> thước đo
> Số yếu tố
> 
> Paper A (2023)
> 
> ✓
> 
> ✓
> 
> 
> ✓
> 3/4
> ứng viên
> phản chứng
> Paper B (2022)
> 
> ✓
> 
> 
> 
> ✓
> 2/4
> Paper C (2024)
> 
> 
> ✓
> 
> 
> ✓
> 2/4
> Paper D (2021)
> 
> ✓
> 
> 
> 
> 1/4
> Paper E (2024)
> 
> 
> ✓
> 
> 
> ✓
> 2/4
> 
> Paper F (2025)
> 
> ✓
> 
> ✓
> 
> ✓
> 
> 3/4
> ứng viên
> phản chứng
> 
> Paper làm nền
> 4 paper
> 4 paper
> 1 paper
> 4 paper
> ▲ nền mỏng
> Hàng có ≥ 3 ô = ứng viên phản chứng → kiểm ở RBL-2.
> Cột gần trống = yếu tố RQ còn ít nền: ghi “cần kiểm” hoặc “chưa có” trong rq-evidence-map.md.
> Ô trống chỉ nghĩa là paper khác RQ ở yếu tố đó; nếu paper giống 3/4 thì khác biệt này là đóng góp của nhóm.
> 
> 
> 
> Cuối file liệt kê **ứng viên phản chứng**: mọi paper có cột Gần RQ ≥ 3 yếu tố, ghi rõ ai tìm ra (nguồn nào).
> 
> 
> 
> 
> > [!WARNING]
> > Bản đồ bằng chứng trả lời câu “RQ này đứng trên nền paper nào”, không phải danh sách đề tài mới. Nếu thấy một khoảng trống hay hơn RQ đang giữ, báo giảng viên trước hết buổi 1 Tuần 7; không tự đổi hướng.
> 
> 
> 
> 
> ##### Bước B3: Phân công kiểm chứng Tuần 7
> 
> 
> 
> 
> Mỗi người kiểm phản chứng cho các ứng viên **tìm ra từ nguồn của mình**, cộng một lớp tìm kiếm bổ sung (L1, L2 hoặc L3 trong RBL-2). Ghi phân công cuối `rq-evidence-map.md`.
> 
> 
> 
> ```
> ## Xác nhận trước khi sang Tuần 7
> - [ ] prisma-team.md khớp số dòng evidence-table-merged.md (≥ 12 paper)
> - [ ] Mỗi yếu tố P, I, C, O có ít nhất 1 paper làm nền, hoặc ghi rõ "chưa có"
> - [ ] Mọi ứng viên phản chứng đã có người phụ trách kiểm
> ```
> 
> 
> 
> **Bước tiếp theo:** mỗi người kiểm chứng RQ trên phần việc của mình → xem RBL-2.

---

## PHẦN 5: QUY CHUẨN QUẢN TRỊ DỮ LIỆU SLR & COMMIT MESSAGE

### 5.1 Quy Ước Đặt Tên Commit Message Chuẩn Mực
Để đảm bảo lịch sử Git phản ánh trung thực quá trình làm việc nhóm, toàn bộ commit message phải tuân thủ nghiêm ngặt định dạng:
`loại(phạm_vi): mô_tả_ngắn_gọn`
- `feat(slr): add initial search log for ieee xplore`
- `docs(ie): update exclusion criteria EC-2 for empirical scope`
- `filter(screening): complete title-abstract screening round 1`
- `snowball(backward): add 8 candidates from seed paper doi:10.1109/...`
- `merge(evidence): combine 5 member evidence tables into merged matrix`

### 5.2 Checklist Kiểm Tra Bảng Bằng Chứng (Evidence Table Quality Gate)
1. **Con số thực nghiệm:** Tối thiểu 50% số hàng có con số thực nghiệm cụ thể (độ chính xác, thời gian, số lượng mẫu, metric đo lường), không ghi chung chung "tốt hơn", "cải thiện".
2. **Định danh DOI:** 100% paper trong danh mục Included bắt buộc phải có mã định danh DOI hoặc URL hợp lệ dẫn trực tiếp tới bài báo khoa học.
3. **Quy tắc bỏ trùng:** Loại bỏ toàn bộ trùng lặp trước khi thực hiện vòng sàng lọc chuyên sâu (dựa trên DOI chuẩn hóa hoặc chuỗi Title viết thường).
