# TOÀN BỘ THÔNG TIN LỘ TRÌNH 10 TUẦN & TÀI LIỆU HỌC THUẬT TUẦN 7 (SWT302)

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
2. [Phần 2: Kế Hoạch Hành Động Chi Tiết Tuần 7 (D2 - Kiểm Chứng RQ & Đề Cương Proposal)](#phan-2-ke-hoach-hanh-dong-chi-tiet-tuan-7-d2---kiem-chung-rq--de-cuong-proposal)
   - 2.1 Mục tiêu và các mốc thời gian cốt tử
   - 2.2 Hoạt động trong lớp (In-Class Activities)
   - 2.3 Phân công vai trò ngoài lớp chi tiết (PL, DG, LR, MS, RW)
   - 2.4 Danh mục sản phẩm giao nộp bắt buộc (Deliverables D2)
   - 2.5 Cổng kiểm soát chất lượng (Quality Gate) & Tiêu chuẩn nghiệm thu
   - 2.6 Nguyên tắc sử dụng AI & Cạm bẫy hay gặp (Common Pitfalls)
3. [Phần 3: Toàn Văn Tài Liệu RBL-2 · Kiểm Chứng Câu Hỏi Nghiên Cứu (RQ Validation)](#phan-3-toan-van-tai-lieu-rbl-2--kiem-chung-cau-hoi-nghien-cuu-rq-validation)
   - 3.1 Năm cổng dữ liệu cốt tử (5 Data Gates)
   - 3.2 Bảng đối chiếu phản chứng P/I/C/O
   - 3.3 Rà soát khả thi lần cuối theo ma trận 7 tiêu chí định lượng
   - 3.4 Quy tắc xác định ngưỡng Threshold (Case 1, Case 2, Case 3)
   - 3.5 Bốn chiến lược Downscope khi gặp điểm nghẽn
4. [Phần 4: Toàn Văn Tài Liệu RBL-3 · Đề Cương Nghiên Cứu (Research Proposal)](#phan-4-toan-van-tai-lieu-rbl-3--de-cuong-nghien-cuu-research-proposal)
   - 4.1 Cấu trúc 8 mục chuẩn của Research Proposal
   - 4.2 Thiết kế câu hỏi nghiên cứu chuẩn PICOS & Cặp giả thuyết $H_0/H_1$
   - 4.3 Khóa phương pháp luận: Baseline vs Threshold vs Metric
   - 4.4 Ma trận lựa chọn kiểm định thống kê & Effect Size (Ghép cặp vs Độc lập)
   - 4.5 Bốn nhánh Threats to Validity kèm Mitigation hành động cụ thể
   - 4.6 Quy chuẩn thiết kế slide bảo vệ 6–8 slide (5–7 phút)
5. [Phần 5: Tiêu Chuẩn Nghiệm Thu & Quy Trình Amendment Đề Cương](#phan-5-tieu-chuan-nghiem-thu--quy-trinh-amendment-de-cuong)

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

## PHẦN 2: KẾ HOẠCH HÀNH ĐỘNG CHI TIẾT TUẦN 7 (D2 - KIỂM CHỨNG RQ & ĐỀ CƯƠNG PROPOSAL)

> **Tên tuần:** Kiểm chứng RQ & Proposal  
> **Chỉ đạo học thuật:** RBL-2 · RBL-3 · rq-validation · proposal · duyệt  
> **Hạn nộp sản phẩm:** **D2 · proposal.md + slide**  
> **Mục tiêu cốt tử:** Nộp proposal (“hợp đồng nghiên cứu”) hết ngày 4 tuần 7, bảo vệ ngày 5 và được giảng viên duyệt chậm nhất hết tuần 7: RQ, H0/H1, threshold, baseline, protocol, kế hoạch thống kê.

---

### 2.1 Hoạt động trong lớp (In-Class Activities)
- Ngày 1: mỗi người trình bày rq-check (phản chứng trên nguồn của mình); cả nhóm chốt nhãn tính mới và khả thi; đổi I/C nếu cần trước khi giảng viên khoá (hết buổi 1)
- Chốt 7 yếu tố thiết kế: dataset, LLM/tool, metric, threshold, baseline, pipeline, kiểm định
- Chọn kiểm định theo kiểu dữ liệu và theo việc có ghép cặp hay không (xem tab Mẫu tài liệu)

---

### 2.2 Phân công vai trò ngoài lớp chi tiết (Out-of-Class Work Allocation)
- Ngày 1 (cá nhân): SLR/rq-check.md: bảng phản chứng P/I/C/O cho ứng viên từ nguồn của mình + lớp tìm kiếm bổ sung được phân công
- Ngày 2: PL tổng hợp rq-validation.md (5 cổng dữ liệu, phản chứng, nhãn tính mới, khả thi 7 tiêu chí, phát biểu khoảng trống RQ lấp); ngưỡng Case 3 thì chạy mini-pilot 5–10 mẫu
- Ngày 3–4: viết proposal.md đủ 8 mục; §5 có model version, prompt nguyên văn, dataset đã tải thử, danh sách mục pilot và tập chính thức (không trùng nhau), quy trình gán nhãn và ngưỡng IAA, số lần chạy lặp
- DG tải dataset vào data/raw/ và kiểm format; LR chạy test_api.py; MS chạy compute_metric.py trên dữ liệu giả (gate E2–E4)
- Ngày 4: làm slide bảo vệ đề cương 6–8 slide, 5–7 phút (slides_proposal.pptx + pdf); nộp proposal.md + slide cho giảng viên hết ngày 4
- Ngày 5: bảo vệ đề cương; giảng viên duyệt hoặc yêu cầu sửa ngay buổi đó; sửa nhỏ nộp lại trong ngày (duyệt chậm nhất hết tuần 7)

#### Cơ cấu phân nhiệm 5 vai trò chuyên trách trong Tuần 7:
1. **PL (Project Lead):** Tổng hợp hồ sơ `team-synthesis/rq-validation.md`; chủ trì viết §1 Tiêu đề và §2 Problem Statement; kiểm soát tính nhất quán giữa giả thuyết $H_0/H_1$ với kiểm định thống kê; dẫn dắt bảo vệ đề cương trước GVHD.
2. **DG (Data Guardian):** Tải và xác minh định dạng tập dữ liệu tại `data/raw/`; phân tách rạch ròi danh sách mẫu pilot ($N=10$) và tập mẫu chính thức (tuyệt đối không trùng nhau); chấp bút §5 Dataset trong proposal.
3. **LR (Lead Researcher):** Cài đặt môi trường thực thi, kiểm tra kết nối API qua script `test_api.py`; khóa mã phiên bản mô hình (model snapshot) kèm ngày truy cập; dự toán chi phí API (tính cả token vào và token ra) trong §8.
4. **MS (Methodologist & Statistician):** Xác định ngưỡng Threshold theo 1 trong 3 Case chuẩn mực; lựa chọn kiểm định thống kê phù hợp với dữ liệu ghép cặp (Paired) hay độc lập (Independent); chạy thử nghiệm `compute_metric.py` trên dữ liệu giả lập; chấp bút §6 Methodology.
5. **RW (Research Writer):** Chấp bút §3 Related Work (bảng tổng hợp $\ge 3$ paper nền tảng); xây dựng 4 nhánh Threats to Validity (Construct, Internal, External, Conclusion) kèm hành động giảm thiểu cụ thể trong §7; thiết kế bộ slide bảo vệ đề cương `slides_proposal.pptx` (6–8 slide).

---

### 2.3 Danh mục sản phẩm giao nộp bắt buộc (Deliverables D2)
- `SLR/rq-check.md của từng người`
- `team-synthesis/rq-validation.md + proposal.md (version 1.0)`
- `presentation/slides_proposal.pdf`

---

### 2.4 Cổng kiểm soát chất lượng (Quality Gate) & Tiêu chuẩn nghiệm thu
- Có bảng phản chứng P/I/C/O với từng paper cụ thể và nhãn tính mới có lý do; không có mục khả thi ❌ (hoặc đã có kế hoạch downscope)
- §2 nêu ≥ 3 paper theo tên; §4 RQ đủ P/I/C/O có giá trị cụ thể; H0/H1 khớp với kiểm định đã chọn
- Threshold có nguồn theo Case 1/2/3; kiểm định đã chọn (không để TBD) và đúng với dữ liệu ghép cặp hay độc lập
- §7 mỗi threat có mitigation là hành động cụ thể; §8 chi phí API tính cả token đầu ra
- Giảng viên duyệt proposal chậm nhất hết tuần 7; nếu chưa duyệt thì chỉnh/downscope proposal và nộp lại. Chưa có xác nhận duyệt → không chạy pilot hoặc thu dữ liệu

---

### 2.5 Nguyên tắc sử dụng AI & Cạm bẫy hay gặp (Common Pitfalls)
> [!IMPORTANT]
> **Chính sách sử dụng AI (AI Policy):**  
> Được dùng AI soạn slide; kiểm lại từng số liệu và tên paper. Threshold không được tự đặt “cho hợp lý” khi chưa có nguồn hoặc mini-pilot.

#### 3 Cạm bẫy chết người cần tránh tuyệt đối:
- ⚠️ **Threshold không có nguồn**
- ⚠️ **H0 viết theo ngưỡng tuyệt đối trong khi kiểm định lại so sánh hai điều kiện (McNemar/Wilcoxon) - H0 và kiểm định lệch nhau**
- ⚠️ **Proposal thiếu phần gán nhãn/IAA nên kẹt ở gate E5**

---

## PHẦN 3: TOÀN VĂN TÀI LIỆU RBL-2 · KIỂM CHỨNG CÂU HỎI NGHIÊN CỨU (RQ VALIDATION)

### RBL-2 · Kiểm chứng RQ

**5 mục** · theo trình tự
Mở tất cảThu gọn tất cả

🆕 **Bổ sung 10/2026** theo nhận xét của reviewer hội nghị (EAI FISAT 2026) trên bài của sinh viên: các đoạn **tô nền xanh** là lỗi reviewer đã bắt, đọc kỹ trước khi làm.

**Tuần:** 7 (ngày 1–2) · **Đầu vào:** thẻ RQ đã đăng ký + `team-synthesis/rq-evidence-map.md` + `evidence-table-merged.md` · **Output cá nhân:** `SLR/rq-check.md` · **Output nhóm:** `team-synthesis/rq-validation.md` · **Thời gian:** khoảng 5–6 giờ/người.

> [!NOTE]
> **Kiểm chứng RQ trả lời 3 câu:**
> 
> 
> 1. **Nền tài liệu** (Bước 1): mỗi yếu tố P/I/C/O của RQ đã có paper trước đó làm nền chưa? Yếu tố nào chưa có paper nào thì phải ghi rõ là “chưa có nền”.
> 2. **Tính mới** (Bước 2): đã có paper nào trả lời đúng câu hỏi này chưa?
> 3. **Khả thi** (Bước 3): nhóm có làm được trong thời gian còn lại không?
> 
> 
> 
> 
> **Sau khi trả lời 3 câu, chọn đúng 1 trong 4 kết luận** (tuỳ có bao nhiêu trong 4 yếu tố P/I/C/O đã có paper làm đúng như nhóm):
> 
> 
> 
> 
> - **RQ đứng vững:** không paper nào giống đủ 4 yếu tố. Giữ nguyên RQ.
> - **Extension (mở rộng):** có paper giống 3/4 yếu tố. Giữ RQ; chỗ khác chính là đóng góp của nhóm.
> - **Replication (tái hiện):** có paper giống đủ 4/4. Vẫn được giữ, nhưng phải ghi rõ trong bài là tái hiện.
> - **Cần đổi I hoặc C:** có paper giống 4/4 mà nhóm không muốn làm tái hiện. Đổi kỹ thuật (I) hoặc đối chứng (C) để RQ khác với paper đó.
> 
> 
> [📖 3 câu hỏi và 4 kết luận](#ly-kiem-chung)
> 
> **Hạn chót:** mọi thay đổi RQ phải xong **trước khi giảng viên khoá (hết buổi 1 Tuần 7)**.

**Cách đọc:** làm lần lượt 4 bước bên dưới (bấm vào từng bước để mở). Gặp từ hay lý do chưa rõ thì bấm **📖** để xem ở RBL-0, xem xong bấm **↩ Quay lại**. Mục **▸** (mẫu, bảng tra) chỉ mở khi cần.

| # | Việc | Khi nào | Ai | Nộp / cập nhật |
| --- | --- | --- | --- | --- |
| 1 | Kiểm tra evidence table (5 cổng) | ngày 1, 30 phút | PL | không có file riêng; qua đủ 5 cổng mới làm tiếp |
| 2 | Kiểm tra phản chứng | ngày 1 | mỗi người | `SLR/rq-check.md` (mục 1, 2) |
| 3 | Rà khả thi lần cuối | ngày 1–2 | cả nhóm | `rq-check.md` (mục 3), `rq-validation.md` (mục 4) |
| 4 | Ghi kết quả, phát biểu khoảng trống | ngày 1 (cá nhân), ngày 2 (nhóm) | mỗi người, PL tổng hợp | `rq-check.md`, `team-synthesis/rq-validation.md` |

**Chỉ hoàn tất khi:** mỗi người có bảng phản chứng, nhóm có nhãn tính mới kèm lý do, khả thi không còn ❌ (hoặc đã có kế hoạch downscope), và mọi thay đổi RQ đã báo giảng viên trước khi khoá. Checklist đầy đủ ở cuối tài liệu.

> [!NOTE]
> **Bước 1 · Kiểm tra evidence table (PL, ngày 1, 30 phút)01**
>
> 1. Mở `team-synthesis/evidence-table-merged.md`.
> 2. Đối chiếu 5 cổng P1–P5 trong bảng dưới.
> 3. Cổng nào Fail thì làm theo cột “Fail → làm gì”. Chỉ sang Bước 2 khi qua đủ 5 cổng.
> 
> 
> 
> 
> | Cổng | Pass khi | Fail → làm gì |
> | --- | --- | --- |
> | P1 | ≥ 12 paper included (mức tối thiểu của bảng gộp, RBL-1) | Quay lại tìm thêm |
> | P2 | Cột Tool/LLM: ≥ 90% hàng có dữ liệu | Đọc lại Section 3 của paper |
> | P3 | Cột Kết quả: ≥ 50% hàng có con số | Đọc lại Table/Figure của paper |
> | P4 | Cột Hạn chế: ≥ 50% hàng có dữ liệu | Đọc Threats to Validity / Future Work |
> | P5 | Cột Metric: tên cụ thể (không phải “accuracy” chung chung) | Đọc lại Evaluation Metrics |

> [!NOTE]
> **Bước 2 · Kiểm tra phản chứng (BẮT BUỘC, mỗi người phần của mình, ngày 1)02**
>
> 1. So từng ứng viên với RQ theo 4 yếu tố P/I/C/O, ghi vào bảng (mẫu ở mục ▸ dưới). [📖 Phản chứng là gì](#t-phan-chung)
> 2. Đọc kết quả theo bảng “Kết quả / Nghĩa là / Làm gì” rồi ghi kết luận phần của mình.
> 3. Đối chiếu nhãn tính mới trên thẻ RQ (new / extension / replication, do máy so với kho paper). Nhãn của nhóm khác nhãn trên thẻ thì ghi lý do.
> 4. **Rà nghiên cứu mạnh nhất gần đây:** tìm thêm 2–3 paper mạnh nhất trong 12 tháng gần nhất cùng chủ đề (venue lớn, benchmark lớn, nhiều model). Nêu rõ RQ đo được điều gì mà các paper đó chưa đo (dataset khác bản chất, metric khác, điều kiện thực tế khác). [📖 Vì sao “model mới hơn” là chưa đủ](#ly-dong-gop)
> 
> 
> 
> 
> | Kết quả | Nghĩa là | Làm gì |
> | --- | --- | --- |
> | Không paper nào giống đủ 4 yếu tố | RQ đứng vững trong phạm vi đã tìm | Giữ RQ; ghi “xác nhận trong phạm vi tài liệu đã tìm”, không khẳng định tuyệt đối |
> | Có paper giống 3/4 yếu tố | RQ là **mở rộng** (extension) | Giữ RQ; ghi rõ khác ở yếu tố nào. Đó chính là đóng góp của nhóm |
> | Có paper giống đủ 4/4 | RQ đã có lời giải: **tái hiện** (replication) | Báo PL và giảng viên ngay. Hoặc giữ và ghi rõ là tái hiện (được phép), hoặc đổi I hoặc C theo luật của tab Đăng ký RQ, trước khi giảng viên khoá |
> 
> 
> 
> 
> > [!NOTE]
> > **Mẫu bảng phản chứng và công cụ P/I/C/O**
> >
> > > [!NOTE]
> > > ```
> > > RQ: [câu RQ nguyên văn trên thẻ]
> > > | Paper       | P giống? | I giống? | C giống? | O giống? | Chi tiết                                  |
> > > | Chen 2023   | Có       | Không    | Có       | Có       | Dùng GPT-3.5, RQ dùng GPT-4o mini         |
> > > | Liu 2024    | Có       | Có       | Không    | Không    | Đo BLEU, RQ đo mutation score             |
> > > | Dakhel 2024 | Có       | Có       | Có       | Có       | Cùng dataset, công cụ, baseline, metric   |
> > > → Kết luận phần của tôi: không có / có phản chứng (paper X)
> > > (Bảng trên là ví dụ minh họa cách ghi.)
> > > ```
> 
> 
> 
> 
> > [!NOTE]
> > **Nếu N_included < 12 (chưa đạt cổng P1): tìm bổ sung theo lớp L1–L3**
> >
> > > [!NOTE]
> > > 1. Kiểm tra lỗi dedup/screening và xem yếu tố P/I/C/O nào còn thiếu.
> > > 2. PL phân công **một cách tìm bổ sung có mục tiêu** từ các lớp L1–L3 (bảng dưới).
> > > 3. Snowballing lùi + tiến mà từng thành viên đã làm ở Tuần 6 không cần lặp lại; chỉ dùng L2 nếu lượt đó bị bỏ sót hoặc cần kiểm tra cập nhật tính mới.
> > > 4. Cập nhật CSV, evidence table và PRISMA cho mọi record mới.
> > > 5. Vẫn dưới 12: báo PL và giảng viên để quyết định downscope hoặc điều chỉnh RQ trước khi khoá. Không đánh dấu P1 là đạt.
> > > 
> > > 
> > > 
> > > 
> > > | Lớp | Hành động | Ghi gì |
> > > | --- | --- | --- |
> > > | L1 | Search thẳng vào RQ: `"[can thiệp I]" AND "[task P]" AND "[metric O]"` trên Scholar + IEEE | Số kết quả + có phản chứng không |
> > > | L2 | Chỉ khi cần bổ sung/kiểm tra cập nhật: vào Semantic Scholar, lấy paper mới nhất trong tập included, xem 10–15 paper đã cite nó (không lặp nếu đã làm ở Tuần 6) | Có paper nào trả lời RQ không |
> > > | L3 | Tìm 1 bài survey/SLR về chủ đề (`"systematic review" AND [topic]`, từ 2023) | Survey có nhắc tới đúng cách tiếp cận của RQ không |

> [!NOTE]
> **Bước 3 · Rà khả thi lần cuối (cả nhóm, ngày 1–2)03**
>
> Lúc đăng ký, nhóm đã xác nhận tải được dataset và chạy được 1 prompt trên vài mẫu. Bước này rà phần còn lại cho **toàn bộ thực nghiệm**: cỡ mẫu, ground truth, chi phí, thời gian. [📖 Vì sao ưu tiên ground truth có sẵn](#ly-kha-thi)
> 
> 
> 
> 
> 1. Chấm từng tiêu chí trong bảng dưới: ✅ an toàn, ⚠️ cần xử lý, ❌ không làm được.
> 2. Đếm số ❌ và ⚠️ rồi quyết định theo quy tắc bên dưới.
> 
> 
> 
> 
> | Tiêu chí | ✅ An toàn | ⚠️ Cần xử lý | ❌ Không làm được |
> | --- | --- | --- | --- |
> | Dataset | Public, tải được ngay (GitHub/Zenodo) | Cần crawl < 1 tuần | Phải thu thập > 1 tháng |
> | API/Tool | Có free tier đủ cho N mẫu | Cần trả ≤ $5 tổng | Cần license đặc biệt |
> | Tính toán | CPU laptop hoặc Colab T4 | GPU: dùng Kaggle/Colab free (hạn mức thay đổi, không đảm bảo) | Cần cluster riêng |
> | Ground truth | Có sẵn hoặc không cần | Gán nhãn tay ≤ 5 giờ cả nhóm | Cần domain expert hoặc > 20 giờ |
> | Code base | Paper liên quan có GitHub, adapt được | Có nhưng framework cũ | Không có, phải code từ đầu |
> | Kỹ năng | Thư viện sẵn có | Cần học thêm < 1 tuần | Cần kiến thức research-level |
> | Thời gian | Xong với ≥ 3 ngày dự phòng | Xong nhưng tight | Không đủ thời gian |
> 
> 
> 
> 
> **Quyết định:**
> 
> 
> 
> 
> - **Có bất kỳ ❌:** downscope ngay (bảng ▸ dưới) hoặc báo giảng viên để đổi RQ trước khi khoá.
> - **Có ≥ 3 ⚠️:** rủi ro cao, viết kế hoạch xử lý trước khi viết proposal.
> - **≤ 2 ⚠️ và không có ❌:** an toàn.
> 
> 
> 
> 
> > [!NOTE]
> > **Bảng downscope: thu hẹp thế nào khi gặp vấn đề**
> >
> > > [!NOTE]
> > > | Vấn đề | Cách downscope |
> > > | --- | --- |
> > > | Dataset quá lớn | Lấy tập con nhỏ hơn, ghi rõ cách lấy và là limitation |
> > > | API quá đắt | Dùng model nhỏ hơn (GPT-4o mini thay GPT-4o) |
> > > | Cần annotation nhiều | Giảm N mẫu hoặc dùng proxy tự động |
> > > | Pipeline quá phức tạp | Bỏ RQ2, chỉ làm RQ1 |

> [!NOTE]
> **Bước 4 · Ghi kết quả (mỗi người ngày 1, PL tổng hợp ngày 2)04**
>
> 1. **Cá nhân** (ngày 1): điền `SLR/rq-check.md` theo mẫu.
> 2. **Nhóm** (PL tổng hợp, ngày 2): điền `team-synthesis/rq-validation.md` theo mẫu.
> 3. Mục 5 của `rq-validation.md` là phát biểu khoảng trống 1–2 câu, dùng thẳng trong proposal §2. [📖 Khoảng trống tốt là gì](#ly-khoang-trong) [📖 Gap](#t-gap)
> 
> 
> 
> 
> Ví dụ mục 5: “Trong các paper nhóm đã xem xét, chưa có nghiên cứu nào đánh giá GPT-4o mini (I) cho việc sinh unit test (P) bằng mutation score (O).” *(Ví dụ minh họa.)*
> 
> 
> 
> 
> > [!NOTE]
> > **Mẫu SLR/rq-check.md (cá nhân)**
> >
> > > [!NOTE]
> > > ```
> > > # Kiểm chứng RQ — phần của [Họ tên]
> > > **Nguồn phụ trách:** [IEEE Xplore | ACM DL | ...]   **Lớp bổ sung:** [L1 | L2 | L3 | không]   **Ngày:** YYYY-MM-DD
> > > ## 1. Bảng phản chứng (ứng viên từ nguồn của tôi)
> > > | Paper | P | I | C | O | Chi tiết |
> > > Kết luận phần của tôi: không có / có phản chứng [paper, giống mấy yếu tố]
> > > ## 2. Lớp tìm kiếm bổ sung (nếu được phân công)
> > > [query nguyên văn, số kết quả, có phản chứng không]
> > > ## 3. Ghi chú khả thi từ các paper tôi đọc
> > > [code có sẵn, cỡ mẫu họ dùng, chi phí, khó khăn họ báo]
> > > ```
> 
> 
> 
> 
> > [!NOTE]
> > **Mẫu team-synthesis/rq-validation.md (nhóm)**
> >
> > > [!NOTE]
> > > ```
> > > # Kiểm chứng RQ — [mã RQ, ví dụ FA26-W4-03]
> > > ## 1. RQ (nguyên văn trên thẻ) + PICO
> > > ## 2. Bằng chứng làm nền (tóm tắt rq-evidence-map.md, N = [số] paper)
> > > ## 3. Phản chứng tổng hợp mọi nguồn
> > > Nhãn tính mới của nhóm: new / extension / replication (nhãn trên thẻ: ...), lý do
> > > ## 4. Khả thi: [số] ❌ / [số] ⚠️ → An toàn / Rủi ro cao (+ kế hoạch) / Downscope
> > > ## 5. Phát biểu khoảng trống mà RQ lấp (1–2 câu, dùng thẳng trong proposal §2)
> > > Loại: GAP-T (công cụ/kỹ thuật chưa được thử) / GAP-M (khía cạnh chưa được đo) /
> > >       GAP-D (domain hoặc quy mô dữ liệu còn thiếu) / GAP-S (hạn chế nhiều paper cùng thừa nhận)
> > > ## 6. Thiết kế sơ bộ
> > > Dataset + tập con: [...]   Metric: [...]   Nguồn ngưỡng: Case 1 / 2 / 3 (Case 3 → mini-pilot 5–10 mẫu Tuần 7)   Baseline: [...]
> > > ## 7. Quyết định: giữ RQ / đổi I hoặc C (đã báo giảng viên ngày ...)
> > > ```

> [!NOTE]
> **Checklist trước khi nộp05**
>
> - ☐ Mỗi người có bảng phản chứng P/I/C/O với từng paper cụ thể từ nguồn của mình
> - ☐ Nếu N < 10: đủ 3 lớp L1, L2, L3
> - ☐ Nhãn tính mới của nhóm có lý do, đã so với nhãn trên thẻ RQ
> - ☐ Đã so với 2–3 paper mạnh nhất 12 tháng gần đây; đóng góp không chỉ là “model mới hơn”
> - ☐ Khả thi đã điền; không có ❌, hoặc đã có kế hoạch downscope
> - ☐ Phát biểu khoảng trống 1–2 câu dùng được trong proposal
> - ☐ Mọi thay đổi RQ đã báo giảng viên trước khi khoá
> 
> 
> 
> **Bước tiếp theo:** cả nhóm họp chốt kết quả kiểm chứng, viết proposal → xem RBL-3.

---

## PHẦN 4: TOÀN VĂN TÀI LIỆU RBL-3 · ĐỀ CƯƠNG NGHIÊN CỨU (RESEARCH PROPOSAL)

### RBL-3 · Research Proposal

**6 mục** · theo trình tự
Mở tất cảThu gọn tất cả

🆕 **Bổ sung 10/2026** theo nhận xét của reviewer hội nghị (EAI FISAT 2026) trên bài của sinh viên: các đoạn **tô nền xanh** là lỗi reviewer đã bắt, đọc kỹ trước khi làm.

**Tuần:** 7 · **Đầu vào:** `rq-check.md` của từng người + `team-synthesis/rq-validation.md`, `evidence-table-merged.md` · **Output nhóm:** `team-synthesis/rq-validation.md` (bản chốt), `team-synthesis/proposal.md` (giảng viên phê duyệt), `presentation/slides_proposal.pdf` · **Thời gian:** khoảng 6–8 giờ viết + 2 giờ làm slide.

> [!WARNING]
> **Proposal là “hợp đồng nghiên cứu”.** Sau khi giảng viên duyệt, RQ, metric và threshold không được thay đổi trừ khi có amendment được duyệt. Nộp `proposal.md` + slide hết ngày 4 Tuần 7, bảo vệ ngày 5; cần được duyệt chậm nhất hết Tuần 7.

> [!NOTE]
> **Proposal là bản thiết kế đủ để người khác chạy lại.** Làm 4 bước; ba thứ chốt ở đây không được đổi sau khi duyệt là **RQ, metric và threshold**. [📖 Baseline, threshold, metric khác nhau thế nào](#ly-7-yeu-to)

**Cách đọc:** làm lần lượt 4 bước bên dưới. Gặp từ hay lý do chưa rõ thì bấm **📖** để xem ở RBL-0, xem xong bấm **↩ Quay lại**. Mục **▸** (mẫu, bảng tra) chỉ mở khi cần.

| # | Việc | Thời gian | Ai | Nộp / cập nhật |
| --- | --- | --- | --- | --- |
| 1 | Họp nhóm chốt kết quả kiểm chứng RQ | 1 giờ | cả nhóm | `team-synthesis/rq-validation.md` (bản chốt) |
| 2 | Chốt 7 yếu tố thiết kế từ evidence table | trong 6–8 giờ viết | cả nhóm | bảng 7 yếu tố, dùng ở §4–§5 |
| 3 | Viết proposal 8 mục | 6–8 giờ | cả nhóm, PL nộp | `team-synthesis/proposal.md` |
| 4 | Làm slide bảo vệ đề cương | 2 giờ | RW làm; mỗi slide có người phụ trách | `presentation/slides_proposal.pdf` (+ `.pptx`) |

**Chỉ hoàn tất khi:** proposal và slide nộp hết ngày 4 Tuần 7, giảng viên duyệt chậm nhất hết Tuần 7, và checklist cuối tài liệu đạt. Sau khi duyệt, mọi thay đổi đi qua mục Amendment.

> [!NOTE]
> **Bước 1 · Họp nhóm chốt kết quả kiểm chứng RQ (cả nhóm, 1 giờ)01**
>
> Mỗi người trình bày `rq-check.md`. Cả nhóm kiểm tra:
> 
> 
> 
> 
> 1. Phản chứng đã gộp đủ mọi nguồn chưa? Có paper nào hai người đánh giá khác nhau (giống 3/4 hay 4/4 yếu tố) không? → Đọc lại full-text, thống nhất. [📖 3 câu hỏi và 4 kết luận](#ly-kiem-chung)
> 2. Nhãn tính mới (new / extension / replication) và phát biểu khoảng trống có trả lời được “vì sao khoảng trống này đáng lấp” không? [📖 Khoảng trống tốt là gì](#ly-khoang-trong)
> 3. Có cần RQ2 không? RQ1 là RQ đã đăng ký; RQ2 (tối đa 1 câu phụ) chỉ thêm khi dùng cùng dataset và pipeline và vẫn khả thi.
> 
> 
> 
> 
> Ghi bản chốt vào `team-synthesis/rq-validation.md` (mục 7: quyết định; thêm RQ2 nếu có). Sau khi giảng viên khoá RQ (hết buổi 1 Tuần 7), không đổi RQ nữa; mọi thay đổi sau đó phải qua amendment.

> [!NOTE]
> **Bước 2 · Chốt 7 yếu tố thiết kế từ evidence table (cả nhóm)02**
>
> 1. Điền bảng 7 yếu tố; mỗi yếu tố lấy từ thẻ RQ hoặc evidence table.
> 2. Phân biệt Baseline, Threshold, Metric trên hình. [📖 Ba thứ khác nhau](#ly-7-yeu-to)
> 3. Xác định threshold theo Case 1/2/3. [📖 Vì sao cần nguồn, vì sao trung vị](#ly-threshold)
> 4. Chọn kiểm định thống kê theo kiểu dữ liệu và việc có ghép cặp không. [📖 Bảng chọn kiểm định + effect size](#ly-kiem-dinh)
> 
> 
> 
> 
> | # | Yếu tố | Là gì | Lấy từ đâu |
> | --- | --- | --- | --- |
> | 1 | Dataset | Dữ liệu dùng cho thực nghiệm | Thẻ RQ (P) + cột Dataset |
> | 2 | LLM/Tool | Công cụ, kỹ thuật hoặc AI sẽ dùng | Thẻ RQ (I) + cột Tool/LLM |
> | 3 | Metric | Cách đo kết quả | Thẻ RQ (O) + cột Metric |
> | 4 | Threshold | Ngưỡng pass/fail | Cột Kết quả → Case 1/2/3 |
> | 5 | Baseline | So sánh với gì | Thẻ RQ (C); loại RQ (absolute / comparative / human-level) |
> | 6 | Pipeline | Chuỗi bước từ input đến output | Paper gần nhất cùng paradigm |
> | 7 | Statistical test | Cách kiểm định ý nghĩa | Loại dữ liệu và việc có ghép cặp không |
> 
> 
> 
> 
> 
> Từ thẻ RQ (P / I / O / C)
> Từ evidence table
> 1 DatasetP + cột Dataset
> 2 LLM/ToolI + cột Tool/LLM
> 3 MetricO + cột Metric
> 5 BaselineC + loại RQ
> 4 Thresholdcột Kết quả→ Case 1/2/3
> 6 Pipelinepaper gần nhấtcùng paradigm
> 7 Statistical testkiểu dữ liệu+ ghép cặp?
> Baseline ≠ Threshold ≠ Metric
> Cùng một trục đo, ba thứ khác nhau:
> 
> 0
> 1
> 
> 
> 
> 
> 
> 
> 
> 
> 
> METRIC = cách đo, cũng là cái trục (vd cosine similarity, thang 0–1)
> 
> THRESHOLD ≥ 0.85
> 
> 
> C / BASELINE
> I
> 
> Metric
> cách đo: đổi metric là đổi cả trục → phải amendment
> 
> Threshold
> con số cần đạt, có nguồn (Case 1/2/3), chốt trong proposal trước khi chạy
> 
> Baseline
> đối tượng so sánh (C): GPT-3.5, chuyên gia, công cụ khác; không phải một con số
> 
> 
> 
> **Baseline ≠ Threshold ≠ Metric.** Baseline là đối tượng so sánh (GPT-3.5, chuyên gia). Threshold là con số cần đạt (≥ 0.85). Metric là cách đo (cosine similarity).
> 
> 
> 
> 
> ##### Xác định threshold: 3 trường hợp
> 
> 
> 
> 
> | Case | Khi nào | Cách làm |
> | --- | --- | --- |
> | 1 | Paper trong SLR đề xuất ngưỡng cụ thể | Dùng ngưỡng đó, trích dẫn paper |
> | 2 | Có kết quả số nhưng không có ngưỡng | Dùng **trung vị** các kết quả trong bảng. Nếu dùng giá trị thấp nhất (floor) thì phải nêu lý do và ghi vào Threats: ngưỡng thấp dễ đạt, và các paper khác dataset, metric nên không so trực tiếp. Chỉ lấy kết quả của paper **cùng metric** và tác vụ tương đương; ngưỡng Case 2/3 là ước lượng nên bắt buộc chạy **phân tích độ nhạy** (§6). |
> | 3 | Không có kết quả số | Chạy mini-pilot thủ công 5–10 mẫu trước khi nộp proposal, ghi kết quả làm căn cứ |
> 
> 
> 
> 
> 
> Evidence tableđọc cột Kết quả của các paper
> 
> 
> Có paper đề xuất
> ngưỡng cụ thể?
> 
> Có
> CASE 1dùng ngưỡng đó,trích dẫn paper
> 
> Không
> 
> Có kết quả số
> (không có ngưỡng)?
> 
> Có
> CASE 2dùng TRUNG VỊ các kết quả;dùng floor (thấp nhất) phải nêu lý do+ ghi vào Threats
> 
> Không
> CASE 3mini-pilot thủ công 5–10 mẫu trước khinộp proposal, ghi kết quả làm căn cứ
> 
> ✘ Không được
> tự đặt “0.85 vì có vẻ
> hợp lý” mà không có nguồn
> (và không đặt sau khi thấy kết quả)
> Ngưỡng chốt trong proposal §4,
> không đổi nếu không có amendment.
> 
> 
> 
> > [!WARNING]
> > Không được tự đặt “0.85 vì có vẻ hợp lý” mà không có nguồn.
> 
> 
> 
> 
> ##### Chọn kiểm định thống kê
> 
> 
> 
> 
> Chọn theo **kiểu dữ liệu** và theo việc hai điều kiện đo trên **cùng các mục** (ghép cặp) hay **các mục khác nhau** (độc lập). Dùng công cụ bên dưới hoặc bảng rút gọn (bảng đầy đủ + effect size ở RBL-0).
> 
> 
> 
> 
> 
> 
> 
> > [!NOTE]
> > **Bảng chọn kiểm định (rút gọn)**
> >
> > > [!NOTE]
> > > | Dữ liệu | Kiểm định |
> > > | --- | --- |
> > > | Điểm số, so với một ngưỡng cố định | Wilcoxon signed-rank một mẫu (một phía) |
> > > | Điểm số, hai điều kiện trên **cùng các mục** (ghép cặp) | Wilcoxon signed-rank ghép cặp |
> > > | Điểm số, hai nhóm mục **khác nhau** (độc lập) | Mann-Whitney U |
> > > | Đúng/sai, so với ngưỡng tỷ lệ | Binomial exact (một phía) |
> > > | Đúng/sai, hai điều kiện trên cùng các mục | McNemar |
> 
> 
> 
> 
> Ví dụ: GPT-4o và GPT-3.5 cùng chạy trên bộ 200 hàm là dữ liệu **ghép cặp** → Wilcoxon ghép cặp, không phải Mann-Whitney. Effect size phải khớp thiết kế: dữ liệu ghép cặp dùng rank-biserial r ghép cặp (đi kèm Wilcoxon) hoặc Cohen’s dz; Cliff’s δ và Cohen’s d dành cho hai nhóm độc lập (Mann-Whitney). Thang đọc xem RBL-0.

> [!NOTE]
> **Bước 3 · Viết proposal 8 mục (cả nhóm, PL nộp)03**
>
> File: `team-synthesis/proposal.md`. Viết lần lượt §1 đến §8; mỗi mục bên dưới ghi phải có gì.
> 
> 
> 
> 
> ##### §1 Tiêu đề và thông tin
> 
> 
> 
> 
> > [!NOTE]
> > **Mẫu §1**
> >
> > > [!NOTE]
> > > ```
> > > # Research Proposal: [Tên ngắn gọn]
> > > **Nhóm:** ...  **Thành viên:** [Họ tên (MSSV), ...]  **Topic code:** RT-SWT302-00X
> > > **Ngày nộp:** YYYY-MM-DD   **Version:** 1.0
> > > **Xung đột lợi ích và hỗ trợ:** Không có / [API credit, tài trợ, quan hệ với nhà cung cấp tool hoặc dataset, lợi ích cá nhân]
> > > ```
> 
> 
> 
> 
> ##### §2 Problem Statement (1 trang)
> 
> 
> 
> 
> Bối cảnh thực tế → hiện tại nghiên cứu đã làm gì → GAP còn lại → vì sao GAP này quan trọng. Phải nêu tên ≥ 3 paper cụ thể; không viết “nhiều nghiên cứu cho thấy…”.
> 
> 
> 
> 
> ##### §3 Related Work (bảng tóm tắt)
> 
> 
> 
> 
> Không mô tả từng paper. Tổng hợp theo pattern: nhóm paper dùng cùng LLM/tool, cùng metric, cùng dataset; pattern nào thiếu thì trỏ thẳng vào GAP.
> 
> 
> 
> 
> ##### §4 Research Questions (chốt tại đây)
> 
> 
> 
> ```
> “Với [P: dataset cụ thể], [I: kỹ thuật / công cụ / LLM + version + strategy]
>  khác [C: đối chứng - người, công cụ khác, prompt khác, kỹ thuật không dùng AI] thế nào về [O: một metric]?”
>  (Không có đối chứng: “... có đạt [O: metric + ngưỡng] không?”)
> ```
> 
> 
> 
> Ví dụ: “Với 55 user story Connextra, Gherkin test case do GPT-4o mini zero-shot (temperature = 0) sinh ra khác bản viết tay của chuyên gia thế nào về cosine similarity?” *(Ví dụ minh họa.)*
> 
> 
> 
> 
> H0/H1 phải khớp với **kiểm định** sẽ chạy; mặc định dùng kiểm định **hai phía** (H1: “khác”). [📖 Hai phía và ngưỡng thực hành](#ly-hai-phia)
> 
> 
> 
> 
> > [!NOTE]
> > **Bảng H0/H1 và kiểm định gợi ý theo loại RQ**
> >
> > | Loại RQ | H0 | H1 | Kiểm định gợi ý |
> > | --- | --- | --- | --- |
> > | So sánh 2 điều kiện (có C) | [metric] của [I] KHÔNG khác [C] | [metric] của [I] khác [C] | Cùng các mục: McNemar (đúng/sai), Wilcoxon ghép cặp (liên tục). Hai nhóm người khác nhau: Fisher exact, Mann-Whitney U |
> > | So sánh ≥ 3 điều kiện (vd. 2 công cụ AI + người) | [metric] KHÔNG khác nhau giữa các điều kiện | Ít nhất một cặp khác nhau | Cochran's Q (đúng/sai) hoặc Friedman (liên tục), rồi so từng cặp có hiệu chỉnh Holm |
> > | Tương quan thay đổi theo điều kiện | ρ(I) = ρ(C), tức Δρ = 0 | Δρ ≠ 0 | Bootstrap ghép cặp hoặc kiểm định hoán vị cho Δρ |
> > | Ngưỡng tuyệt đối (KHÔNG có C) | [I] KHÔNG đạt [metric] ≥ [threshold] | [I] ĐẠT [metric] ≥ [threshold] | Binomial exact một phía (tỷ lệ), Wilcoxon một mẫu (liên tục) |
> 
> 
> 
> 
> **Ngưỡng vẫn bắt buộc.** Nguồn ngưỡng theo Case 1/2/3. Nêu rõ đại lượng được kiểm định (tỷ lệ, trung vị hay ρ) và ghi kiểm định đã chọn ở đây (không để “TBD”). [📖 Ngưỡng khi có đối chứng](#ly-hai-phia)
> 
> 
> 
> 
> ##### §5 Experiment Protocol (đủ để người khác chạy lại)
> 
> 
> 
> 
> - **5.1 LLM/tool:** tên + version chính xác (ví dụ `gpt-4o-mini-2024-07-18`), temperature, top_p, max_tokens; **ngày truy cập** và đường gọi (API endpoint). Mọi điều kiện gọi cùng một đường: không trộn bản chạy trên giao diện web với bản gọi API. Log `finish_reason` để đếm output bị cắt cụt vì max_tokens.
> - **5.2 Prompt:** copy nguyên văn vào proposal, không ghi “xem file X”.
> - **5.3 Dataset và pipeline:** tên, kích thước, cách tải, license; các bước từ input đến output; metric + thư viện + version.
> - **5.4 Gán nhãn và độ đồng thuận (nếu cần ground truth):** ai gán nhãn, hướng dẫn gán nhãn, số người gán, độ đồng thuận đo bằng gì và **ngưỡng IAA** (quy định môn học: Cohen’s κ ≥ 0.7; Cohen’s κ cho độ đồng thuận: Wohlin et al. 2024, mục 4.3, tr. 55; thang đọc κ là nguồn ngoài giáo trình, trong bài ghi nguồn, vd. Landis & Koch 1977 hoặc McHugh 2012). Nếu ground truth có sẵn hoặc metric tự động, ghi “không cần gán nhãn” và nêu nguồn. [📖 IAA, Cohen’s κ](#t-iaa)
> - **5.5 Tính không tất định và số lần chạy:** chốt trong proposal số lần chạy lặp K cho mỗi mục **trên tập chính thức** (khuyến nghị K ≥ 3) và quy tắc gộp K lần thành một giá trị mỗi mục (median cho điểm số, đa số cho nhãn đúng/sai). Lưu toàn bộ output gốc. [📖 Vì sao N vẫn tính theo mục](#ly-khong-tat-dinh)
> - **5.6 Thứ tự chạy:** chia thành các batch; trong mỗi batch chạy đủ các điều kiện với thứ tự xáo ngẫu nhiên theo seed; lưu lịch chạy (`item_id`, điều kiện, lần lặp, thứ tự, thời điểm). [📖 Vì sao không chạy hết A rồi tới B](#ly-thu-tu-chay)
> 
> 
> 
> 
> > [!NOTE]
> > **5.7-5.10: đạo đức (khi có người), đối chứng công bằng, metric không tự xác nhận, phân loại thất bại**
> >
> > - **5.7 Đạo đức (chỉ khi có người tham gia):** nếu dùng người làm baseline, người gán nhãn ngoài nhóm, khảo sát/phỏng vấn, hoặc dữ liệu của người dùng thật thì ghi mục đích, phiếu đồng ý ngắn, cách ẩn danh (mã P01, P02…), nơi lưu, ai được xem. Giảng viên duyệt mục này cùng proposal; **chưa duyệt thì chưa thu dữ liệu từ người**. Benchmark công khai chạy hoàn toàn tự động: ghi “Không có người tham gia”. [📖 Phiếu đồng ý, ẩn danh](#ly-dao-duc)
> > - **5.8 Đối chứng công bằng:**
> >   
> >   1. Baseline chạy với cấu hình mặc định hoặc khuyến nghị của chính công cụ đó (không tắt assertion, không bỏ tính năng có sẵn).
> >   2. Mọi điều kiện có cùng ngân sách: số lượt gọi, token, thời gian, số mẫu sinh ra.
> >   3. Điều kiện được đề xuất chọn tốt nhất trong N lần (Best-of-N) thì đối chứng cũng được N lần, hoặc báo thêm kết quả 1 lần (pass@1).
> >   4. Làm được thì thêm model thứ hai hoặc biến thể prompt thứ hai.
> >   
> >   [📖 Vì sao](#ly-doi-chung)
> > - **5.9 Metric không tự xác nhận:**
> >   
> >   1. Metric đo đúng điều muốn kết luận, không đo việc tuân lệnh prompt.
> >   2. Metric dạng đếm (số lỗi, số assertion, số mutant) chuẩn hoá theo kích thước (trên 100 LOC hoặc trên 1.000 token) khi các mục dài ngắn khác nhau.
> >   3. Cosine/SBERT dùng kèm oracle chạy được hoặc mẫu chấm tay.
> >   4. Benchmark nhóm tự dựng không để lộ đáp án trong input (tên test, comment, giá trị mong đợi).
> >   5. Metric tự động mới hoặc không chuẩn: chấm tay ngẫu nhiên ít nhất 30 mục bởi 2 người, báo κ.
> >   
> >   [📖 Vì sao](#ly-metric-ngoai)
> > - **5.10 Phân loại thất bại:** mỗi lần thất bại ghi một nhãn `fail_type`: `api`, `parse`, `harness`, `timeout`, `method` (phương pháp cho kết quả sai, vd. code không biên dịch). Lỗi do hạ tầng của nhóm (harness, script chấm) thì sửa và chạy lại **toàn bộ** các điều kiện kèm amendment, không chạy bù riêng lẻ. Không tính thất bại bằng 0 trong phân tích điểm liên tục. Nêu trước hai phân tích: chính trên các mục hợp lệ ở mọi điều kiện (RBL-4 mục 9.3), phụ coi thất bại `method` là “không đạt” của điều kiện đó. [📖 Vì sao](#ly-fail-type)
> 
> 
> 
> 
> ##### §6 Evaluation Plan
> 
> 
> 
> 
> 1. Ghi chuỗi: RQ1 → metric → kiểm định → điều kiện reject H0 → tiêu chí chấp nhận (ngưỡng).
> 2. Ghi cách diễn giải khi kết quả âm tính (H0 không bị reject): vẫn là kết quả hợp lệ.
> 3. Định nghĩa nhóm con (sub-group) **trước** khi chạy. Phân tích ngoài kế hoạch được phép nhưng phải gắn nhãn **exploratory**.
> 4. Nêu cỡ mẫu và lý do: **chênh lệch nhỏ nhất đáng quan tâm** (thường chính là tiêu chí chấp nhận thực tiễn), α = 0.05, power mục tiêu 0.8, và N đó có đủ để phát hiện chênh lệch ấy không (tính bằng G*Power hoặc `statsmodels`). Không tính được thì ghi đây là nghiên cứu thăm dò. [📖 Power, “≥ 30 mục” và “chưa thấy khác biệt”](#ly-power)
> 
> 
> 
> 
> > [!NOTE]
> > **Bốn điều phải chốt ở §6 nếu áp dụng: tương đương, độ nhạy ngưỡng, dữ liệu cụm, nhiều miền**
> >
> > **Bốn điều phải chốt ở đây nếu áp dụng:**
> > 
> > 
> > 
> > 
> > - **Không bác bỏ H0 ≠ hai cách như nhau:** kết quả không có ý nghĩa thống kê chỉ được viết “chưa thấy khác biệt”. Muốn kết luận “tương đương” hoặc “không kém” thì chốt trước lề δ có nguồn (Case 1/2/3) và dùng TOST hoặc non-inferiority một phía. [📖 Vì sao](#ly-power)
> > - **Độ nhạy của ngưỡng:** ngưỡng, lề δ, θ hoặc ngưỡng κ lấy từ Case 2/3 thì báo lại kết luận với ít nhất hai giá trị lân cận (vd. θ ± 0.05); kết luận đổi chiều thì ghi rõ. [📖 Vì sao](#ly-do-nhay)
> > - **Dữ liệu cụm:** nhiều mục lấy từ cùng repo/dự án thì không độc lập: so ghép cặp trong từng repo hoặc gộp điểm theo repo trước khi kiểm định. [📖 Vì sao](#ly-cum-mien)
> > - **Nhiều miền** (ngôn ngữ, dự án, loại tác vụ): báo kết quả và kiểm ngưỡng từng miền, không chỉ số gộp; các miền phải được định nghĩa trước khi chạy. [📖 Vì sao](#ly-cum-mien)
> 
> 
> 
> 
> ##### §7 Threats to Validity
> 
> 
> 
> 
> | Loại | Ý nghĩa | Ví dụ |
> | --- | --- | --- |
> | Internal | Yếu tố bên trong experiment | Prompt không đồng nhất giữa các lần chạy; tính không tất định của LLM |
> | External | Tính tổng quát ra ngoài | Chỉ test trên 1 ngôn ngữ lập trình; model bị ngừng hỗ trợ |
> | Construct | Metric có đo đúng thứ cần đo không | BLEU không bắt được ngữ nghĩa; cosine/SBERT không phân biệt phủ định và con số; metric đo đúng điều prompt đã yêu cầu; dữ liệu benchmark có thể đã nằm trong dữ liệu huấn luyện của model (data contamination) |
> | Conclusion | Kiểm định có phù hợp và đủ mạnh không | N nhỏ; nhiều kiểm định làm tăng nguy cơ dương tính giả |
> 
> 
> 
> 
> Mỗi threat viết kèm mitigation là **hành động cụ thể**, không phải ý định. [📖 Mỗi loại threat ứng với mục nào ở §5–§6](#ly-validity)
> 
> 
> 
> 
> ##### §8 Timeline, phân công và chi phí
> 
> 
> 
> 
> **Cách đọc:** §1–§7 trong bảng này là các **section của bài báo** (§1 Introduction, §2 Related Work, §3 Methodology gồm §3.1–3.2 dataset và pipeline, §3.3–3.4 metric và thống kê, §4 Results, §5 Discussion, §6 Threats to Validity, §7 Conclusion), không phải các mục của proposal.
> 
> 
> 
> 
> > [!NOTE]
> > **Bảng timeline Tuần 7-10 theo vai (PL, DG, LR, MS, RW)**
> >
> > | Tuần | PL | DG | LR | MS | RW | Mốc |
> > | --- | --- | --- | --- | --- | --- | --- |
> > | 7 | Nộp proposal, theo dõi duyệt | Tải dataset vào `data/raw/`, soạn hướng dẫn gán nhãn | Cài API key, chạy `test_api.py` | Viết `compute_metric.py`, chạy trên dữ liệu giả | Làm slide đề cương | ★ Proposal nộp cuối T7 |
> > | 8 | Ghi `notes.md`, xử lý blocker | Pilot ground truth (mục pilot trong proposal), tính IAA; viết §2 | Chạy pilot; viết §3.1–3.2 | Phân tích pilot; viết §3.3–3.4 | Viết §1 | ★ Pilot xong, quyết định scale |
> > | 9 | Viết §5 (cùng MS); kiểm §4 và §6 nhất quán | Ground truth đầy đủ, IAA ≥ ngưỡng | Chạy full experiment + log chi phí | Phân tích thống kê; viết §4; cùng PL viết §5 | Figures; viết §6 | ★ Full results, draft §1–§6 |
> > | 10 | Review tổng, viết Abstract | Cập nhật §2 | Cập nhật §3 | Cập nhật §4–§5 | Viết §7, format, slide | ★ Nộp paper và trình bày |
> 
> 
> 
> 
> > [!NOTE]
> > **Ước tính chi phí API: công thức, ví dụ và máy tính**
> >
> > **Ước tính chi phí API** (tính cả token đầu vào **và đầu ra**; kiểm tra bảng giá hiện hành của nhà cung cấp):
> > 
> > 
> > 
> > 
> > | Hạng mục | Tính toán |
> > | --- | --- |
> > | Experiment | [N] × (token vào × giá vào + token ra × giá ra) |
> > | Pilot (mục pilot) | [N_pilot] × cùng công thức |
> > | Buffer chạy lại 20% | × 1.2 |
> > 
> > 
> > 
> > 
> > Ví dụ với giá tham khảo của GPT-4o mini ($0.00015/1K token vào, $0.0006/1K token ra), 2.619 mẫu, trung bình 500 token vào và 300 token ra mỗi mẫu: đầu vào ≈ $0.196; đầu ra ≈ $0.471; cộng ≈ $0.668; buffer 20% ≈ **$0.80** *(số minh họa, kiểm tra lại giá thực tế)*.
> 
> 
> 
> 
> > [!NOTE]
> > **Phương án dự phòng thường gặp (Nếu… thì…)**
> >
> > > [!NOTE]
> > > | Nếu… | Thì… | Ai quyết định |
> > > | --- | --- | --- |
> > > | Dataset không tải được đúng format | DG dùng dataset dự phòng [tên] | DG báo PL trong 24 giờ |
> > > | API cost vượt ngân sách | LR chuyển sang model rẻ hơn (kèm amendment) | LR báo PL |
> > > | Pilot fail: metric không tính được | PL báo giảng viên ngay, viết amendment trong 24 giờ | PL + giảng viên |
> > > | Thành viên không đóng góp 48 giờ | PL phân bổ lại việc, báo giảng viên | PL |

> [!NOTE]
> **Bước 4 · Làm slide bảo vệ đề cương (RW làm, 2 giờ)04**
>
> Output: `presentation/slides_proposal.pptx` + `.pdf`. Thời gian 5–7 phút, **6–8 slide**.
> 
> 
> 
> 
> | # | Slide | Nội dung chính | Phụ trách |
> | --- | --- | --- | --- |
> | 1 | Tiêu đề | Tên đề tài, nhóm, ngày | PL |
> | 2 | Vấn đề thực tế | Mở đầu bằng pain point thực tế, không bằng “AI ngày càng…” | RW |
> | 3 | GAP | 1–2 câu GAP + bảng evidence nhỏ (3–4 dòng) | RW |
> | 4 | Research Question | RQ nguyên văn + H0/H1 | PL |
> | 5 | Design | Dataset, LLM + version, metric, threshold, baseline, kiểm định | MS |
> | 6 | Timeline và rủi ro | Tuần 8–10, phân công, phương án dự phòng | PL |
> 
> 
> 
> 
> Slide GAP và slide Design là quan trọng nhất; giảng viên hỏi nhiều nhất từ hai slide này. Quy tắc: 1 slide = 1 ý, không quá 5 gạch đầu dòng, font ≥ 24pt cho nội dung, không animation phức tạp, rehearse ít nhất 1 lần.
> 
> 
> 
> 
> > [!NOTE]
> > **Nếu dùng AI tạo slide**
> >
> > > [!NOTE]
> > > **Nếu dùng AI tạo slide**, ví dụ lời nhắc: “Tạo 6–8 slide bảo vệ đề cương nghiên cứu, phong cách học thuật tối giản, với: tên đề tài [...]; GAP [...]; RQ [...]; H0/H1 [...]; Design: dataset [...], LLM [...], metric [...], threshold [...]; timeline Tuần 8 pilot, Tuần 9 full, Tuần 10 paper.” Luôn kiểm lại từng số liệu và tên paper: AI có thể tạo số liệu không có trong evidence table.

> [!NOTE]
> **Amendment: khi cần thay đổi sau khi proposal được duyệt05**
>
> Amendment là văn bản xin điều chỉnh proposal đã duyệt và **phải được giảng viên duyệt trước khi thực hiện thay đổi**.
> 
>  [📖 Amendment](#t-amendment) [📖 HARKing](#t-harking)
> 
> 
> | Thay đổi | Cần amendment |
> | --- | --- |
> | Đổi RQ, metric chính, threshold, dataset, hãng model (OpenAI → Gemini) | ✅ Cần |
> | Giảm N còn dưới 80% N gốc do kỹ thuật (từ 80% trở lên: ghi deviation và báo giảng viên) | ✅ Cần khi < 80% |
> | Đổi prompt (kể cả chỉnh cách diễn đạt nhỏ) | ✅ Cần |
> | Đổi version model nhỏ (ví dụ 2024-07-18 → 2024-08-06) | Hỏi giảng viên |
> | Sửa lỗi script không đổi thiết kế; sửa format output | Không cần: ghi vào `notes.md` |
> 
> 
> 
> 
> 
> 
> 
> > [!NOTE]
> > **Mẫu văn bản amendment**
> >
> > > [!NOTE]
> > > ```
> > > # Proposal Amendment — v[X]
> > > **Nhóm:** [...]  **Ngày yêu cầu:** YYYY-MM-DD  **Proposal gốc:** v1.0 được duyệt ngày YYYY-MM-DD
> > > ## Thay đổi đề xuất
> > > | Mục | Nội dung cũ | Nội dung mới | Lý do bắt buộc phải đổi |
> > > ## Trạng thái dữ liệu khi xin amendment
> > > - [ ] Chưa chạy experiment nào   - [ ] Đã chạy pilot: xử lý dữ liệu pilot thế nào   - [ ] Đã chạy full: chỉ trường hợp đặc biệt
> > > ## Cam kết: nhóm không thay đổi cho đến khi nhận xác nhận của giảng viên.
> > > **PL xác nhận:** [Họ tên, ngày]     **Giảng viên phê duyệt:** ______ ngày ______
> > > ```
> 
> 
> 
> 
> > [!WARNING]
> > Thay đổi trước rồi báo giảng viên sau là vi phạm liêm chính học thuật, tương đương HARKing.

> [!NOTE]
> **Checklist trước khi nộp06**
>
> - ☐ §2 có ≥ 3 paper cụ thể theo tên
> - ☐ §4 RQ có đủ P/I/C/O với giá trị cụ thể; H0/H1 khớp với kiểm định đã chọn (đúng với dữ liệu ghép cặp hoặc độc lập); ngưỡng chấp nhận có nguồn
> - ☐ §5 có model version, prompt nguyên văn, dataset đã tải thử (không phải “sẽ tìm”), quy trình gán nhãn và ngưỡng IAA (5.4), số lần chạy lặp (5.5)
> - ☐ §6 có cỡ mẫu tối thiểu và lý do; §7 mỗi threat có mitigation cụ thể; §8 chi phí API gồm token ra
> - ☐ §1 có dòng xung đột lợi ích (ghi “Không có” nếu không có); §5.7 đã điền nếu có người tham gia
> - ☐ Slide: `.pptx` và `.pdf` trong `presentation/`; số liệu khớp proposal; đã rehearse
> 
> 
> 
> **Bước tiếp theo:** giảng viên duyệt proposal → chạy thực nghiệm → xem RBL-4.

---

## PHẦN 5: TIÊU CHUẨN NGHIỆM THU & QUY TRÌNH AMENDMENT ĐỀ CƯƠNG

### 5.1 Nguyên Tắc Tính Bất Biến Của Đề Cương (No-HARKing)
Đề cương nghiên cứu sau khi được Giảng viên hướng dẫn phê duyệt trở thành một **Hợp đồng Nghiên cứu Bất Biến (Immutable Research Contract)**.
- **Tuyệt đối cấm HARKing (Hypothesizing After Results are Known):** Không được sửa đổi câu hỏi nghiên cứu, giả thuyết $H_0/H_1$, ngưỡng threshold, hoặc phương pháp kiểm định thống kê sau khi đã quan sát dữ liệu thực nghiệm.
- Mọi kết quả dù thấp hơn kỳ vọng hoặc phủ định giả thuyết ban đầu vẫn phải được báo cáo trung thực, khách quan và thảo luận khoa học tại §5 Discussion.

### 5.2 Quy Trình Thay Đổi Đề Cương (Research Amendment Protocol)
Trong trường hợp phát sinh lỗi khách quan bất khả kháng trong quá trình thực nghiệm (API bị đóng đột ngột, lỗi hạ tầng không thể khắc phục, hoặc tỷ lệ INVALID $> 20\%$ sau pilot):
1. **Lập biên bản sai lệch (Deviation Report):** Ghi rõ nguyên nhân kỹ thuật, mức độ ảnh hưởng và phương án điều chỉnh tối thiểu vào `notes.md`.
2. **Trình ký Amendment:** Gửi văn bản đề nghị điều chỉnh cho Giảng viên hướng dẫn và chỉ được phép triển khai khi nhận được văn bản chấp thuận chính thức.
3. **Minh bạch hóa trong bài báo:** Khai báo toàn bộ lịch sử thay đổi và lý do điều chỉnh tại §3 Methodology và §6 Threats to Validity.
