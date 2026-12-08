# TOÀN BỘ THÔNG TIN LỘ TRÌNH 10 TUẦN & TÀI LIỆU HỌC THUẬT TUẦN 8 (SWT302)

> **Thông tin đồng bộ từ Cổng thông tin học phần SWT302:**
> - **Địa chỉ Portal:** `https://swt302.chiltq.workers.dev/fa26-se2038/`
> - **Học kỳ:** `FA26-SE2038`
> - **Giảng viên phụ trách:** Cô Lê Thị Quỳnh Chi (`L.T.Q.Chi`)
> - **Phiên bản hệ thống / Build:** `2026-10-29` (Shell: `288a7a17`)
> - **Cập nhật Live Manifest:** `2026-11-01`
> - **Trạng thái lớp:** Đang hoạt động (`closed: false`)

---

## MỤC LỤC TỔNG QUAN

1. [Phần 1: Cấu Trúc Khóa Học & Lộ Trình 10 Tuần Tổng Thể](#phan-1-cau-truc-khoa-hoc--lo-trinh-10-tuan-tong-the)
   - 1.1 Tổng quan 3 Giai đoạn đào tạo
   - 1.2 Bảng tra cứu chi tiết 10 Tuần học & 2 Bài thi thử PE
   - 1.3 Quy chế bài thực hành Lab 2 & Luyện thi ISTQB
2. [Phần 2: Kế Hoạch Hành Động Chi Tiết Tuần 8 (D3 - Pilot & Bản Thảo §1–§3)](#phan-2-ke-hoach-hanh-dong-chi-tiet-tuan-8-d3---pilot--ban-thao-13)
   - 2.1 Mục tiêu và các mốc thời gian cốt tử
   - 2.2 Hoạt động trong lớp (Quality Gates E1–E7 & Họp Pilot)
   - 2.3 Phân công vai trò ngoài lớp chi tiết (PL, DG, LR, MS, RW)
   - 2.4 Danh mục sản phẩm giao nộp (Deliverables D3)
   - 2.5 Cổng kiểm soát chất lượng (Quality Gate) & Tiêu chuẩn nghiệm thu
   - 2.6 Nguyên tắc sử dụng AI & Cạm bẫy hay gặp (Common Pitfalls)
3. [Phần 3: Toàn Văn Tài Liệu RBL-4 · Kỹ Thuật Thực Nghiệm (Pilot + Full)](#phan-3-toan-van-tai-lieu-rbl-4--ky-thuat-thuc-nghiem-pilot--full)
   - 3.1 Bảy Gate bắt buộc trước khi chạy Pilot (E1–E7)
   - 3.2 Quy trình thực hiện Pilot (Mục 8.1 đến 8.4)
   - 3.3 Cây quyết định sau Pilot & Quy trình xử lý lỗi hạ tầng / Invalid > 20%
4. [Phần 4: Toàn Văn Tài Liệu Hướng Dẫn Viết Bài Báo Tuần 8 (GUIDE 8)](#phan-4-toan-van-tai-lieu-huong-dan-viet-bai-bao-tuan-8-guide-8)
   - 4.1 Bảng tiến độ nội bộ nhóm & Quy trình 4 bước
   - 4.2 Bảng Claim → Evidence → Warrant (`claims.md`)
   - 4.3 Hướng dẫn chi tiết §1 Introduction (RW)
   - 4.4 Hướng dẫn chi tiết §2 Related Work (DG)
   - 4.5 Hướng dẫn chi tiết §3 Methodology (LR & MS - §3.1 đến §3.4)
   - 4.6 Các đoạn văn trích dẫn từ bài báo khoa học đã xuất bản (TSE, EASE, FSE)
   - 4.7 Mẫu khai báo sai lệch đề cương (Deviation Template) & Checklist rà soát
5. [Phần 5: Toàn Văn Tài Liệu RBL-5a · Báo Cáo, Trình Bày & Quản Trị Nghiên Cứu](#phan-5-toan-van-tai-lieu-rbl-5a--bao-cao-trinh-bay--quan-tri-nghien-cuu)
   - 5.1 Quản lý mã nguồn, Overleaf và tính tái lập (Reproducibility)
   - 5.2 Từ khóa chuẩn IEEE Thesaurus
   - 5.3 Quy tắc bình duyệt (Review) nội bộ
6. [Phần 6: Phụ Lục Mẫu Biểu Dùng Lại (Templates)](#phan-6-phu-luc-mau-bieu-dung-lai-templates)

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
| **Tuần 5** (`w5`) | Giai đoạn 1: Nền tảng kiểm thử | **White-Box Testing** | Statement coverage, MC/DC, đồ thị luồng điều khiển và mutation testing với PITest. |  |
| **Tuần 6** (`w6`) | Giai đoạn 2: NCKH theo nhóm (RBL) | **Tìm tài liệu cho RQ** | Mỗi người một nguồn, gộp nhóm, bản đồ bằng chứng. | D1 · SLR + evidence map |
| **Tuần 7** (`w7`) | Giai đoạn 2: NCKH theo nhóm (RBL) | **Kiểm chứng RQ & Proposal** | Phản chứng, khả thi, chốt threshold, duyệt đề cương. | D2 · proposal.md + slide |
| **Tuần 8** (`w8`) | Giai đoạn 2: NCKH theo nhóm (RBL) | **Pilot & viết Intro, Related Work, Method** | Chạy thử trên mục pilot, viết §1 Introduction, §2 Related Work, §3 Methodology song song. | D3 · pilot + bản thảo §1–§3 |
| **Tuần 9** (`w9`) | Giai đoạn 2: NCKH theo nhóm (RBL) | **Thực nghiệm đầy đủ** | Chạy toàn bộ, thống kê, viết kết quả. | D4 · kết quả + bản thảo §4–§6 |
| **Tuần 10** (`w10`) | Giai đoạn 2: NCKH theo nhóm (RBL) | **Hoàn thiện & trình bày** | Kiểm văn phong AI, slide 10–12 phút, nộp repo. | D5 · paper cuối + slide |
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
- Hỗ trợ giải thích chi tiết từng câu hỏi, phân biệt khái niệm cốt lõi: Error (Human error) $ightarrow$ Defect (Fault/Bug trong mã nguồn) $ightarrow$ Failure (Sự sai lệch hành vi khi thực thi).

---


## PHẦN 2: KẾ HOẠCH HÀNH ĐỘNG CHI TIẾT TUẦN 8 (D3 - PILOT & BẢN THẢO §1–§3)

> **Tên tuần:** Pilot & viết Introduction, Related Work, Methodology (§1–§3)  
> **Chỉ đạo học thuật:** RBL-4 (Pilot) song song với GUIDE-8 (Viết §1–§3)  
> **Hạn nộp sản phẩm:** **D3 · pilot + bản thảo §1–§3**  
> **Mục tiêu cốt tử:** Chạy thử trên các mục pilot đã ghi trong proposal để bắt lỗi kỹ thuật trước khi chạy tập chính thức; trong lúc chờ, viết các phần không phụ thuộc kết quả.

---

### 2.1 Hoạt động trong lớp (In-Class Activities)
- Ngày 1: kiểm bảy gate E1–E7; chưa có xác nhận duyệt proposal thì dừng, chưa chạy pilot/thu dữ liệu
- Họp pilot cuối ngày 3: xem histogram phân phối metric, xác nhận lại kiểm định
- Ra quyết định sau pilot: chỉ scale khi pipeline/metric chạy được, IAA đạt và output rỗng ≤ 20%; nếu không, điều tra, chạy lại pilot sau sửa kỹ thuật hoặc xin amendment

---

### 2.2 Phân công vai trò ngoài lớp chi tiết (Out-of-Class Work Allocation)
- DG: lấy đúng các mục pilot đã ghi trong proposal → data/pilot_sample.csv; không lấy mục của tập chính thức
- DG: gán nhãn pilot_ground_truth.csv (nếu cần), tính IAA (κ ≥ 0.7 mới đi tiếp)
- LR: chạy run_experiment.py đúng cấu hình proposal; log từng call (timestamp, response.model, cost) → results/pilot_api_log.txt
- MS: pilot_analysis.ipynb: metric, histogram, xác nhận kiểm định
- RW viết §1 Introduction; DG viết §2 Related Work (theo theme); LR viết §3.1–3.2, MS viết §3.3–3.4 trên Overleaf

#### Cơ cấu phân nhiệm 5 vai trò chuyên trách:
1. **PL (Project Lead):** Rà soát đủ 7 quality gates E1–E7; chủ trì họp pilot cuối ngày 3; review bản thảo các section từ thành viên; kiểm soát bảng `claims.md` và ra quyết định scale hoặc làm việc với giảng viên.
2. **DG (Data Guardian):** Trích xuất đúng danh sách mẫu pilot từ proposal vào `data/pilot_sample.csv` (tuyệt đối không xâm phạm tập chính thức); tổ chức gán nhãn ground-truth (nếu có), đo lường độ thống nhất liên quan sát viên (IAA, Cohen's Kappa $\kappa \ge 0.7$); chấp bút hoàn thiện §2 Related Work theo theme.
3. **LR (Lead Researcher / Tool Runner):** Cài đặt và thực thi pipeline `run_experiment.py`; ghi nhật ký call API đầy đủ (timestamp, model snapshot, tokens, latency, cost) vào `results/pilot_api_log.txt`; lưu trữ raw outputs vào `results/pilot_llm_output.csv`; chấp bút §3.1 Dataset và §3.2 Setup/Pipeline.
4. **MS (Methodologist & Statistician):** Xây dựng `results/pilot_analysis.ipynb`; tính toán các metrics; trực quan hóa histogram phân phối; kiểm tra giả định phân phối (chuẩn vs phi tham số); chấp bút §3.3 Metrics và §3.4 Statistical Analysis.
5. **RW (Research Writer):** Tổng hợp nguyên liệu từ `evidence-table-merged.md` và `rq-validation.md`; chấp bút hoàn thiện toàn văn §1 Introduction (khoảng 1 trang chuẩn, cấu trúc 4 đoạn kinh điển).

---

### 2.3 Danh mục sản phẩm giao nộp bắt buộc (Deliverables D3)
- `data/pilot_sample.csv (+ pilot_ground_truth.csv nếu có gán nhãn) và results/pilot_*`
- `notes.md: quyết định kỹ thuật và error log`
- `paper/sections/01–03 (bản nháp)`

---

### 2.4 Cổng kiểm soát chất lượng (Quality Gate) & Tiêu chuẩn nghiệm thu
- Pipeline chạy đúng, metric tính được và tỷ lệ lượt chạy INVALID ≤ 20% (số lượt theo proposal chưa có output hợp lệ sau retry / tổng số lượt chạy dự kiến); nếu > 20% thì dừng, điều tra, ghi notes.md và chỉ chạy xác minh pilot thêm tối đa 1 lần sau sửa kỹ thuật, giữ riêng log/output từng lần; chỉ scale khi lần xác minh đạt, nếu không hoặc phải đổi thiết kế thì xin giảng viên/amendment
- IAA đạt ngưỡng ghi trong proposal (nếu có gán nhãn)
- Chỉ chạy pilot khi E1 đã được duyệt; mọi thay đổi prompt/model/metric/thiết kế cần amendment được duyệt trước khi làm
- Không đổi model version hoặc prompt nếu chưa có amendment được duyệt

---

### 2.5 Nguyên tắc sử dụng AI & Cạm bẫy hay gặp (Common Pitfalls)
> [!IMPORTANT]
> **Chính sách sử dụng AI (AI Policy):**  
> Giữ nguyên đầu ra gốc của LLM. Không dùng chính LLM đang thử nghiệm để chấm kết quả của nó. LR và MS không được là cùng một người.

#### 3 Cạm bẫy chết người cần tránh tuyệt đối:
- ⚠️ **Chọn mẫu pilot “dễ” thay vì ngẫu nhiên**
- ⚠️ **Sửa prompt giữa chừng mà không amendment**
- ⚠️ **Điền số “hợp lý” khi API lỗi**

---


## PHẦN 3: TOÀN VĂN TÀI LIỆU RBL-4 · KỸ THUẬT THỰC NGHIỆM (PILOT + FULL)

## RBL-4 · Thực nghiệm (Pilot + Full)

**2 mục** · theo trình tựMở tất cảThu gọn tất cả

🆕 **Bổ sung 10/2026** theo nhận xét của reviewer hội nghị (EAI FISAT 2026) trên bài của sinh viên: các đoạn **tô nền xanh** là lỗi reviewer đã bắt, đọc kỹ trước khi làm.

**Tuần:** 8 (Pilot) và 9 (Full) · **Đầu vào:** `team-synthesis/proposal.md` đã được duyệt · **Output:** `results/full_analysis.ipynb` + `figures/` + commit history trên GitHub.

> [!WARNING]
> **Lưu ý cốt lõi:**
> **Nguyên tắc cốt lõi:** proposal đã duyệt là hợp đồng. Không đổi RQ, metric, threshold, kiểm định sau khi thấy dữ liệu.

**Sơ đồ toàn cảnh RBL-4.** Đọc từ trên xuống: cột giữa cho biết vì sao làm bước đó, cột phải cho biết làm thế nào và nộp gì. Chi tiết từng bước ở bên dưới.

**Cách đọc:** làm lần lượt 4 bước bên dưới. Gặp từ hay lý do chưa rõ thì bấm **📖** để xem phần giải thích ở RBL-0 trong khung bên phải, xem xong bấm **✕** để đóng. Mục **▸** chứa mẫu file hoặc code thì gập sẵn, mở khi cần.

| # | Việc | Khi nào | Ai | Nộp / cập nhật |
| --- | --- | --- | --- | --- |
| 1 | Qua 7 gate trước khi chạy pilot | đầu Tuần 8 | PL | không có file riêng; đủ 7 gate mới chạy pilot |
| 2 | Chuẩn bị mẫu và chạy LLM trên pilot (8.1–8.2) | Tuần 8 | DG, LR | `data/pilot_sample.csv`, `results/pilot_llm_output.csv`, `results/pilot_api_log.txt` |
| 3 | Phân tích pilot và quyết định có sang full không (8.3–8.4) | Tuần 8 | MS, PL | `results/pilot_analysis.ipynb`, `notes.md` |
| 4 | Full experiment: gán nhãn, chạy, phân tích, vẽ hình (9.1–9.4) | Tuần 9 | DG, LR, MS, RW | `results/full_llm_output.csv`, `results/full_analysis.ipynb`, `results/summary.csv`, `figures/` |

**Chỉ hoàn tất khi:** đủ 7 gate, pilot được quyết định “sang full”, mọi call INVALID được đếm riêng, kiểm định đúng như proposal, kết quả đã commit lên GitHub và checklist cuối tài liệu đạt. Khi gặp vấn đề, xem mục “Khi gặp vấn đề”.

#### 📌 Trước khi chạy pilot: 7 gate bắt buộc (đầu Tuần 8)01

| Gate | Pass khi | Fail → làm gì |
| --- | --- | --- |
| E1 Proposal duyệt | Giảng viên xác nhận (hoặc email xác nhận); có người tham gia thì §5.7 đạo đức cũng đã duyệt; PL đã gắn tag `proposal-v1` lên commit proposal được duyệt | Chưa duyệt: chưa chạy pilot hoặc thu dữ liệu. Sửa/downscope proposal, nộp lại và chờ giảng viên duyệt; chỉ bắt đầu khi E1 đạt. |
| E2 Dataset | File thật đã có trong `data/raw/`, đúng format; từ đây `data/raw/` chỉ đọc, mọi bước xử lý ghi ra file mới bằng script | DG xong trong Tuần 7 |
| E3 API test | `test_api.py` chạy được, có 1 output mẫu | LR cài đặt trong Tuần 7 |
| E4 Metric script | `compute_metric.py` chạy trên dữ liệu giả, không lỗi và đúng với 3–5 test case có kết quả tính tay (ví dụ output hoàn hảo cho metric cao nhất, output rỗng cho metric thấp nhất, một case có đáp án tự tính) | MS cài đặt trong Tuần 7 |
| E5 Kế hoạch gán nhãn | Proposal §5.4 có quy trình gán nhãn và ngưỡng IAA (hoặc ghi rõ không cần gán nhãn) | Đọc lại proposal §5.4 |
| E6 Ngân sách | Chi phí ước tính (cả token ra) ≤ ngân sách có sẵn | LR tính lại theo N thực tế |
| E7 GitHub | Repo Private có giảng viên, mọi thành viên push được, `.gitignore` đúng | PL sửa trong ngày |

Kiểm tra `.gitignore`: chạy `git status`; nếu thấy `.env`, `api_key.txt` hoặc `__pycache__/` trong “Untracked files” thì `.gitignore` chưa đúng (file chuẩn xem RBL-0). 📖 .gitignore chuẩn

#### 📌 Tuần 8: Pilot02

**Pilot** = chạy thử toàn bộ quy trình, đúng cấu hình proposal, trên các **mục pilot** đã ghi trong proposal để phát hiện vấn đề kỹ thuật trước khi chạy thật. **Tập chính thức** vẫn niêm phong đến Tuần 9. 📖 Vì sao tách mục pilot và tập chính thức

#### 8.1 Chuẩn bị mẫu pilot (DG)

1. Mẫu pilot = **đúng các mục pilot đã ghi trong proposal §5**, không bốc lại. **Không bao giờ lấy mục của tập chính thức làm pilot.**
2. Lưu `data/pilot_sample.csv`.
3. Gán nhãn `data/pilot_ground_truth.csv` (nếu proposal yêu cầu).
4. Nếu có ≥ 2 người gán nhãn, tính IAA ngay: Cohen’s κ ≥ 0.8 tốt; 0.7–0.8 chấp nhận được; < 0.7 dừng, làm rõ hướng dẫn gán nhãn, gán lại. 📖 IAA là gì 📖 Nhãn thứ bậc, điểm liên tục dùng đại lượng nào

#### 8.2 Chạy LLM trên pilot (LR)

1. Load `data/pilot_sample.csv`.
2. Chạy đúng cấu hình proposal §5 (model version, temperature, prompt nguyên văn, số lần chạy lặp).
3. Log từng call vào `results/pilot_api_log.txt`: timestamp, `response.model`, chi phí/call, hash của prompt, tham số (temperature, top_p, max_tokens, seed nếu có), ID mục, điều kiện, lần lặp, thứ tự chạy thật.
4. Lưu `results/pilot_llm_output.csv` (giữ nguyên output gốc).

> [!CAUTION]
> **Cảnh báo / Lỗi thường gặp:**
> **Không được:** dùng model version khác hoặc sửa prompt mà không có amendment được duyệt.

#### 8.3 Phân tích pilot (MS)

1. Chạy `results/pilot_analysis.ipynb`: tính metric, vẽ histogram phân phối, xác nhận lại lựa chọn kiểm định.
2. Phân phối như dự kiến → giữ nguyên kiểm định trong proposal.
3. Phân phối khác → ghi `notes.md`, báo PL, viết amendment nếu cần.
4. Mục pilot **không bao giờ** vào phân tích xác nhận: Tuần 7 đặt ngưỡng trên mục pilot, Tuần 9 kiểm định trên tập chính thức, nên kết quả không bị luận vòng. 📖 Vì sao

#### 8.4 Quyết định sau pilot

| Kết quả pilot | Hành động |
| --- | --- |
| Pipeline chạy đúng, format output đúng | Tiến hành full experiment Tuần 9 |
| Lỗi kỹ thuật nhỏ (format output, script bug) | LR sửa trong ngày, ghi `notes.md`, không cần amendment |
| Metric không tính được | Báo giảng viên ngay, viết amendment trong 24 giờ |
| Tỷ lệ lượt chạy INVALID > 20% (số lượt theo proposal chưa có output hợp lệ sau retry / tổng số lượt chạy dự kiến) | Dừng, điều tra và ghi nguyên nhân vào `notes.md`; làm theo quy trình xác minh ở mục ▸ ngay dưới bảng. 📖 Vì sao chỉ xác minh lại một lần |
| Phân phối dữ liệu rất khác dự kiến | Ghi `notes.md`, giảng viên quyết định có amendment không |

#### 📌 Khi INVALID > 20%: quy trình xác minh lại pilot

> [!NOTE]
> 1. Dừng, điều tra và ghi nguyên nhân vào `notes.md`.
> 2. Nếu chỉ sửa lỗi kỹ thuật không đổi thiết kế: được chạy lại pilot **tối đa 1 lần** trên đúng các mục pilot và cấu hình đã duyệt; giữ riêng output/log lần đầu và lần xác minh.
> 3. Chỉ scale khi lần xác minh có INVALID ≤ 20%, metric tính được và IAA đạt.
> 4. Cần đổi prompt, model, metric hoặc thiết kế: xin amendment và chờ duyệt.
> 5. Vẫn không đạt sau lần xác minh: không chạy full; báo giảng viên để quyết định.

---


## PHẦN 4: TOÀN VĂN TÀI LIỆU HƯỚNG DẪN VIẾT BÀI BÁO TUẦN 8 (GUIDE 8)

## Hướng dẫn viết bài báo · Tuần 8

### Tuần này phải nộp bản nháp (nội bộ nhóm)

| Section | Phụ trách | Hạn nộp bản nháp cho nhóm |
| --- | --- | --- |
| §1 Introduction | RW | Ngày 2 Tuần 8 |
| §2 Related Work | DG | Ngày 3 Tuần 8 |
| §3 Methodology (§3.1-3.2 dataset và pipeline) | LR | Ngày 4 Tuần 8 |
| §3 Methodology (§3.3-3.4 metric và thống kê) | MS | Ngày 4 Tuần 8 |

#### Cách viết mỗi section: quy trình 4 bước và quy tắc chung

🆕 **Bổ sung 10/2026** theo nhận xét của reviewer hội nghị (EAI FISAT 2026) trên bài của sinh viên: các đoạn **tô nền xanh** là lỗi reviewer đã bắt, đọc kỹ trước khi làm.

| Bước | Làm gì | Ví dụ |
| --- | --- | --- |
| 1. Gom nguyên liệu | Mở đúng file trong repo, không viết từ trí nhớ | §1 lấy từ `evidence-table-merged.md` và `rq-validation.md`; §4 lấy từ `results/summary.csv` |
| 2. Lập khung | Viết 1 dòng cho mỗi đoạn (ý chính của đoạn) trước khi viết câu đầy đủ | “Đoạn 3: GAP = chưa ai đo mutation score cho GPT-4o mini” |
| 3. Viết bản nháp | Viết vào `paper/sections/0X_*.tex`; số liệu **chép từ file kết quả**, không gõ lại bằng tay | Copy giá trị từ `summary.csv`, ghi rõ N |
| 4. Tự kiểm và gửi review | Chạy checklist cuối mục, chép riêng câu đầu của từng đoạn ra danh sách và đọc thử xem có ra mạch lập luận không, sửa, rồi assign cho PL review (xem quy tắc review ở bảng phân công) | PL comment; người viết tự sửa |

> [!NOTE]
> **Quy tắc chung cho cả bài báo.** 📖 Vì sao từng quy tắc
>
>
> 1. Mỗi đoạn một ý, câu đầu nêu ý chính. Câu đầu là thông điệp của đoạn (điều người đọc cần nhớ), không chỉ báo đoạn sẽ trình bày gì; tên bảng hoặc hình đặt trong ngoặc cuối câu. 📖 Câu mô tả và câu thông điệp
> 2. Thì quá khứ cho việc nhóm đã làm (“We ran…”, “We excluded…”); thì hiện tại cho điều bảng/hình đang cho thấy (“The two approaches differ most on nested conditionals (Table 2).”).
> 3. Mỗi khẳng định phải có một trong ba thứ: trích dẫn, số liệu của nhóm, hoặc tham chiếu bảng/hình.
> 4. Số liệu luôn kèm N và đơn vị.
> 5. Không dùng “significantly”, “novel”, “state-of-the-art” nếu chưa có kiểm định hoặc chưa có nguồn chứng minh.
> 6. Dùng AI để soát lỗi diễn đạt là được, nhưng không nộp văn bản AI viết thay; xem RBL-5b.

> [!NOTE]
> **Bảng Claim → Evidence → Warrant** (`paper/claims.md`; người viết section lập, PL kiểm) 📖 Ba cột này là gì, vì sao cần cột Warrant
>
>
> 1. Với mỗi khẳng định chính ở §1, §5, §7 và Abstract, ghi một dòng ba cột: **Claim** (nhóm khẳng định gì), **Evidence** (số liệu, bảng hoặc trích dẫn nào), **Warrant** (vì sao evidence đó đủ để kết luận claim).
> 2. Claim không điền được Warrant thì thu hẹp claim.
> 3. Giới hạn phạm vi (claim chỉ áp dụng cho đâu, không suy ra cho đâu) ghi thành một câu riêng sau Warrant, không trộn vào Warrant.
> 4. **Người review** (không phải người viết section đó) trả lời 4 câu: claim có vượt quá evidence không; warrant nào chưa nói ra; có cách giải thích khác cho kết quả không và bài đã thừa nhận chưa; đoạn này trả lời RQ nào.
>
>
>
>
> #### 📌 Ví dụ một dòng củaclaims.md
>
>
> Claim “test do LLM sinh phát hiện nhiều mutant hơn baseline” → Evidence “mutation score hai điều kiện, N, p, effect size (Bảng 3)” → Warrant “mutation score cao hơn nghĩa là bộ test làm fail nhiều mutant hơn, và khả năng phát hiện lỗi nhân tạo là thước đo chấp nhận được cho khả năng phát hiện lỗi”. Giới hạn (ghi riêng): “kết luận chỉ áp dụng cho các project Java trong dataset, không suy ra cho ngôn ngữ khác”.

> [!NOTE]
> **Học từ paper đã xuất bản.** Các bảng “Paper thật viết thế nào” trong từng section dưới đây trích **nguyên văn** từ hai bài cùng chủ đề sinh unit test bằng LLM, phát hành theo giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) (được trích lại khi ghi nguồn; ở đây chỉ cắt đoạn, đánh dấu “…”, không sửa chữ):[A] Y. Tang, Z. Liu, Z. Zhou, X. Luo, “ChatGPT vs SBST: A Comparative Assessment of Unit Test Suite Generation”, arXiv:2307.00588, 2023. [https://arxiv.org/abs/2307.00588](https://arxiv.org/abs/2307.00588)[B] M. Konstantinou, R. Degiovanni, M. Papadakis, “How well LLM-based test generation techniques perform with newer LLM versions?”, arXiv:2601.09695, 2026. [https://arxiv.org/abs/2601.09695](https://arxiv.org/abs/2601.09695)Dùng để học **câu đó làm nhiệm vụ gì** trong section, **không chép câu** vào bài của nhóm (đạo văn). Ví dụ “Chưa tốt / Tốt hơn” là ví dụ tự viết để chỉ lỗi hay gặp; bảng trích là cách bài thật làm đúng.

/pm

#### §1 Introduction (RW, khoảng 1 trang)

**Nguyên liệu:** `team-synthesis/evidence-table-merged.md` (đoạn 1-2), `rq-validation.md` và `proposal.md` §2, §4 (đoạn 3-4). **Viết khi:** Tuần 8, không cần chờ kết quả.

| Đoạn | Nội dung | Câu mở gợi ý |
| --- | --- | --- |
| 1 | Vấn đề thực tế: việc này quan trọng và đang tốn kém ở đâu | “Writing [X] manually is time-consuming and error-prone…” |
| 2 | State of the art: cộng đồng đã làm được gì (2-3 hướng, có cite) | “Recent studies have shown that LLMs can…” |
| 3 | GAP: điều cụ thể còn thiếu, và vì sao thiếu đó quan trọng | “However, in the studies we reviewed, none evaluates … on … using …” |
| 4 | Contribution: nhóm làm gì (không cite) | “In this paper, we investigate / compare…” |
| 5 | Cấu trúc bài báo (1-2 câu) | “The rest of this paper is structured as follows…” |

**Lợi ích trong bài báo khác với trong proposal.** Proposal §2 cần câu “ai dùng kết quả, mỗi hướng kết quả họ làm gì” để nhóm tự kiểm RQ có đáng làm. Trong Introduction của bài báo, đoạn 3 nêu lợi ích về **hiểu biết** ngay sau GAP: kết quả giúp người đọc hiểu hoặc giải thích được điều gì mà trước đây chưa làm được. Phần ứng dụng “ai làm gì” đưa xuống §7 Conclusion. Booth et al. (2024, tr. 72–73) khuyên nêu vấn đề dạng khái niệm ở phần mở đầu, rồi chờ đến phần kết luận mới đề xuất ứng dụng thực tế. 📖 Lợi ích khi lấp gap

#### 📌 Ví dụ minh họa

> [!NOTE]
> **Ví dụ minh họa (tên và số liệu giả, chỉ để thấy khung).** Đoạn 3: “However, prior evaluations [A, B, C] measure line coverage only, and none reports mutation score for LLM-generated unit tests on Java functions with branching logic. Coverage can be high while the tests fail to detect faults, so the effectiveness of these tests remains unclear.” Đoạn 4, contribution dạng bullet: (1) đánh giá thực nghiệm [I] cho [task] bằng [metric] trên [dataset]; (2) kết quả chính trong một dòng (Tuần 8 để trống, điền khi §4 xong); (3) dữ liệu và code công khai (nếu có).
> [!CAUTION]
> **Cảnh báo / Lỗi thường gặp:**
> **✘ Chưa tốt**“Artificial intelligence is increasingly used in software engineering. Many studies show that LLMs are powerful. However, there are still few studies on test generation. In this paper, we propose a novel approach to evaluate LLMs. The results are promising.”

> [!NOTE]
> **✔ Tốt hơn****[1 Vấn đề]**  “Writing unit tests by hand ==takes about [x]% of developer time [A]==.”**[2 State of the art]**  “==Recent studies [B, C, D]== use LLMs to generate unit tests and report ==line coverage between 55% and 80%==.”**[3 GAP]**  “However, ==none of them reports mutation score== for ==Java functions with branching logic==, so fault-detection ability remains unclear.”**[4 Contribution]**  “We ==compare GPT-4o mini with EvoSuite on 200 functions from [dataset]== using mutation score.”**[5 Cấu trúc]**  “Section 2 reviews related work, Section 3 describes the method…”

Tô vàng = chỗ đã sửa. Tên paper [A], [B] và mọi con số trong ví dụ là giả định để thấy cấu trúc, không dùng làm số liệu tham khảo.

**📄 Trích từ paper đã xuất bản** (câu làm đúng vai trò, nguyên văn bản arXiv)**[1 Vấn đề]**  “Manually writing and maintaining high-quality unit tests can be very time-consuming and laborious [19, 44].” *[Y, tr. 2]***[2 State of the art]**  “Traditional unit test generation techniques leverage search-based [10, 20, 37], constraint-based [16, 28, 83], or random-based strategies [59, 87] to generate a suite of unit tests with the main goal of maximizing the coverage in the software under test.” *[Y, tr. 2]***[3 GAP]**  “However, it is currently unclear the effectiveness of using prompt-based pre-trained code generation models to generate unit tests for strongly typed languages such as Java.” *[S, tr. 1]***[4 Contribution]**  “A systematic study of three LLMs for zero-shot unit test generation for 194 classes from 47 open-source projects in the SF110 dataset [21] and 160 classes from the HumanEval dataset [5].” *[S, tr. 2]*

Vai trò 5 (câu giới thiệu cấu trúc các section) không có trong ba bài này: đây là câu tuỳ chọn, nhiều bài lược đi khi giới hạn trang; nếu nhóm viết thì theo mẫu “Tốt hơn” ở trên. Để ý câu 4: nêu luôn số model, số lớp và tên dataset, không dừng ở “we propose an approach”.

Nguồn (tr. = trang PDF bản arXiv):[S] M. L. Siddiq, J. C. S. Santos, R. H. Tanvir, N. Ulfat, F. Al Rifat, V. Carvalho Lopes, “Using Large Language Models to Generate JUnit Tests: An Empirical Study,” arXiv:2305.00418v4, CC BY 4.0. Bản đã xuất bản: EASE 2024, doi:10.1145/3661167.3661216.[Y] Z. Yuan, Y. Lou, M. Liu, S. Ding, K. Wang, Y. Chen, X. Peng, “No More Manual Tests? Evaluating and Improving ChatGPT for Unit Test Generation,” arXiv:2305.04207v3, CC BY 4.0. Bản đã xuất bản: Proc. ACM Softw. Eng. 1(FSE), 2024, doi:10.1145/3660783.

**Checklist tự kiểm:**

- Đoạn 3 nêu GAP bằng tên cụ thể (LLM, metric, dataset), không phải “còn ít nghiên cứu”.
- Contribution khớp đúng RQ trong proposal, không hứa nhiều hơn phần thực nghiệm làm được.
- Đoạn 4 nói rõ khác gì so với paper gần nhất (gọi tên paper), lấy từ bảng khác biệt ở proposal §3; chỉ đổi model hoặc dataset thì gọi đúng là replication có thay đổi, không gọi là “novel approach”.
- Đoạn 1-2 có 8-10 cite lấy từ evidence table; mỗi cite có DOI hoặc URL trong `references.bib`.
- Kết quả chỉ nêu một câu ở đoạn contribution (1-2 con số chính, khớp §4), điền sau khi §4 xong; không đưa bảng hay chi tiết số liệu vào Introduction.
- Đoạn 3 nêu lợi ích về hiểu biết (kết quả giúp hiểu hoặc giải thích điều gì); ứng dụng “ai làm gì” để ở §7 Conclusion, không đặt trong Introduction.

**Cần giải thích?** 📖 GAP: khoảng trống tốt · 📖 Vì sao coverage cao vẫn chưa đủ · 📖 GAP là gì

> [!CAUTION]
> **Cảnh báo / Lỗi thường gặp:**
> **Lỗi hay gặp:** mở bằng “Artificial intelligence is increasingly…” (câu rỗng); “Previous studies show…” mà không cite; contribution mơ hồ (“we propose a novel approach”); viết Introduction dài quá 1.5 trang vì kể cả nội dung của Related Work.

> [!NOTE]
> **Paper thật viết §1 thế nào.** Mỗi dòng là một vai trò trong 5 đoạn của §1.
>
> | Vai trò | Trích nguyên văn (tiếng Anh) | Nguồn |
> | --- | --- | --- |
> | Bối cảnh | *“Unit testing is a widely accepted approach to software testing that aims to validate the functionality of individual units within an application.”* | [A] tr. 1 |
> | Vấn đề | *“Despite the SBST performing well in generating unit tests, there is still a learning cost for test personnel with limited experience.”* | [A] tr. 1 |
> | Khoảng trống | *“However, it is still unknown whether the unit tests generated by SBST can be compared with advanced artificial intelligence models and techniques.”* | [A] tr. 1–2 |
> | RQ (một trong bốn) | *“RQ3 (Code Coverage): How does ChatGPT perform with SBST in terms of code coverage?”* | [A] tr. 2 |
> | Đóng góp | *“In this paper, we conduct the first comparative assessment of LLMs and SBST in terms of generating unit test suites for programs in Java programming language;”* | [A] tr. 2 |
> | Báo trước kết quả bằng số | *“Plain-LLM obtains, in total, 49.95%, 35.33%, and 33.82% on line/branch/mutation coverage”* | [B] tr. 1 |

/pm

#### §2 Related Work (DG, khoảng 1-1.5 trang)

**Nguyên liệu:** `evidence-table-merged.md`, `rq-validation.md`, phần “Related Work” trong `proposal.md` (đã có bản nhóm theo pattern, dùng làm khung). **Viết khi:** Tuần 8.

| Bước | Làm gì |
| --- | --- |
| 1. Nhóm theo theme | Trong evidence table, gom paper theo 2-3 theme (ví dụ: theme A “LLM sinh test”, theme B “đo bằng mutation”). Mỗi theme 4-6 paper; loại paper không phục vụ GAP. |
| 2. Viết mỗi theme 3 câu | (a) các nghiên cứu này làm gì nhìn chung; (b) họ tìm thấy gì (kèm 1-2 con số có nguồn); (c) hạn chế chung của nhóm này. |
| 3. Bảng tổng hợp (tùy chọn) | Cột: Paper | LLM/tool | Metric | Dataset | Kết quả chính. Giúp người đọc thấy pattern trong 1 nhìn. |
| 4. Đoạn định vị | Cuối section: “Unlike prior work, this paper [gap statement].” Phải trùng với GAP ở §1 đoạn 3. |

#### 📌 Ví dụ minh họa

> [!NOTE]
> **Ví dụ minh họa (tên paper và số liệu là giả).** Sai: “Smith (2023) used GPT-3.5. Jones (2024) used GPT-4.” Đúng: “Studies that use LLMs to generate unit tests report line coverage between 55% and 80% [A, B, D]. These works evaluate on small benchmarks and do not measure fault detection [A, C], which leaves open how well generated tests find real faults.”

**Checklist:** theme có tiêu đề (2.1, 2.2); mỗi theme kết thúc bằng hạn chế chứ không dừng ở liệt kê; đoạn định vị khớp §1; số cite hợp lý (khoảng 12-20); mọi cite có mặt trong `references.bib` và **bạn thực sự đã đọc** ít nhất abstract và kết quả**[Cập nhật 10/2026 - Reviewer EAI FISAT bắt lỗi]:** ; dùng tên chuẩn của hiện tượng và cite công trình nền của mảng đó (không chỉ bài gốc của model, metric, dataset), tìm bằng snowballing từ paper gần nhất; có một đoạn ngắn so trực tiếp với paper gần nhất theo bảng khác biệt ở proposal §3.

**Cần giải thích?** 📖 Đoạn định vị và GAP · 📖 Paper phản chứng gần nhất · 📖 Tên chuẩn và công trình gần nhất

> [!CAUTION]
> **Cảnh báo / Lỗi thường gặp:**
> **Lỗi hay gặp:** liệt kê từng paper theo thứ tự thời gian; cite paper chưa đọc (chỉ thấy tên trong bài khác); thiếu paper phản chứng gần nhất từ `rq-validation.md`; dài quá 1.5 trang hoặc không dẫn tới GAP**[Cập nhật 10/2026 - Reviewer EAI FISAT bắt lỗi]:** ; chỉ tìm theo tên gọi nhóm tự đặt nên bỏ sót cả một mảng có tên chuẩn khác.

#### §3 Methodology (LR + MS, khoảng 1.5-2 trang)

**Nguyên liệu:** `proposal.md` §5.1-§5.4 (đã có gần đủ nội dung, chỉ chuyển sang văn xuôi và cập nhật theo pilot; chỗ nào khác proposal thì ghi theo câu mẫu deviation ở checklist cuối mục), `scripts/`, `results/pilot_api_log.txt`. **Viết khi:** Tuần 8, LR viết §3.1-3.2 trong lúc pilot chạy, MS viết §3.3-3.4. Mục tiêu: người đọc chạy lại được chỉ với đoạn này.

| Mục | Ai | Phải có |
| --- | --- | --- |
| 3.1 Dataset | LR | Tên, URL, phiên bản/commit, license; kích thước N; cách lọc và số mục bị loại; thống kê mô tả; cite paper gốc của dataset; checksum hoặc ngày tải |
| 3.2 Setup / Pipeline | LR | Tên model và version chính xác **[Cập nhật 10/2026 - Reviewer EAI FISAT bắt lỗi]:** (snapshot) kèm ngày truy cập, đường gọi (API; không trộn với giao diện web), temperature, top_p, max_tokens **[Cập nhật 10/2026 - Reviewer EAI FISAT bắt lỗi]:** và số output bị cắt cụt (`finish_reason = length`), số lần chạy lặp; prompt nguyên văn (hoặc Appendix); các bước từ input đến output; xử lý empty response, rate limit **[Cập nhật 10/2026 - Reviewer EAI FISAT bắt lỗi]:** và từng loại thất bại (API, parse, harness, timeout, phương pháp); link replication package (GitHub) |
| 3.3 Metrics | MS | Tên metric, ý nghĩa, công thức nếu không chuẩn; thư viện và version; threshold cùng nguồn của nó (Case 1/2/3 trong proposal) |
| 3.4 Statistical Analysis | MS | Kiểm định đã chọn và lý do (kiểu dữ liệu, ghép cặp hay độc lập); mức α (nêu hiệu chỉnh nếu có nhiều kiểm định); effect size và thang diễn giải (xem RBL-0); một paper SE dùng kiểm định này (ví dụ Arcuri và Briand) |

**Ví dụ trước-sau cho 3.2 Setup.**

> [!CAUTION]
> **Cảnh báo / Lỗi thường gặp:**
> **✘ Chưa tốt**“We used GPT-4 to generate tests with a suitable prompt. Each function was tested and the results were evaluated. Invalid answers were removed.”

> [!NOTE]
> **✔ Tốt hơn**“We queried ==gpt-4o-mini-2024-07-18== through the API **[Cập nhật 10/2026 - Reviewer EAI FISAT bắt lỗi]:** (==accessed 3–12 March 2026==) with ==temperature 0, top_p 1 and max_tokens 1024==. Each of the ==200 functions was submitted three times==; the full prompt is given in ==Appendix A==. **[Cập nhật 10/2026 - Reviewer EAI FISAT bắt lỗi]:** Every failed response was ==logged with its failure type (API error, unparsable output, harness, timeout, method)==; the primary paired analysis uses the ==184 of 200 functions with valid outputs under every condition==, and a sensitivity analysis counts each method failure as a fail for that condition. Scripts and raw outputs are available at ==[repo link]==.”

Tô vàng = chỗ đã sửa. Tên paper [A], [B] và mọi con số trong ví dụ là giả định để thấy cấu trúc, không dùng làm số liệu tham khảo.

**📄 Trích từ paper đã xuất bản** (câu làm đúng vai trò, nguyên văn bản arXiv)**[Model + version]**  “In this study, we used code-davinci-002, the most powerful codex model version of Codex.” *[S, tr. 3]***[Tham số]**  “[…] we set the model’s temperature as zero in order to produce more deterministic and reproducible output motivated by previous studies [15, 53, 56].” *[S, tr. 4]***[Dataset có số lượng]**  “Considering the costs of using ChatGPT API and the manual efforts, we further sample 1,000 data pairs as our final benchmark for the empirical study, which includes test methods and focal methods of diverse scales and structures.” *[Y, tr. 5]***[Chạy lặp, kiểm soát ngẫu nhiên]**  “As Evosuite leverages genetic algorithms in selecting and generating test cases, to reduce the bias introduced by randomness, we run 30 times for each class.” *[T, tr. 3]***[Quy tắc loại trừ]**  “That is, if the length of a class is larger than 4,096 tokens, we discard it.” *[T, tr. 3]***[Dữ liệu công khai]**  “The experimental results and raw data are available at: https://sites.google.com/view/chatgpt-sbst” *[T, tr. 10]*

Mỗi câu trả lời đúng một mục trong checklist 3.2: tên model chính xác, tham số kèm lý do, cỡ mẫu có con số, số lần lặp kèm lý do, ngưỡng loại trừ viết thành quy tắc kiểm được, và nơi lấy dữ liệu gốc.

Nguồn (tr. = trang PDF bản arXiv):[T] Y. Tang, Z. Liu, Z. Zhou, X. Luo, “ChatGPT vs SBST: A Comparative Assessment of Unit Test Suite Generation,” arXiv:2307.00588v1, CC BY 4.0. Bản đã xuất bản: IEEE Trans. Softw. Eng., 2024, doi:10.1109/TSE.2024.3382365.[S] M. L. Siddiq, J. C. S. Santos, R. H. Tanvir, N. Ulfat, F. Al Rifat, V. Carvalho Lopes, “Using Large Language Models to Generate JUnit Tests: An Empirical Study,” arXiv:2305.00418v4, CC BY 4.0. Bản đã xuất bản: EASE 2024, doi:10.1145/3661167.3661216.[Y] Z. Yuan, Y. Lou, M. Liu, S. Ding, K. Wang, Y. Chen, X. Peng, “No More Manual Tests? Evaluating and Improving ChatGPT for Unit Test Generation,” arXiv:2305.04207v3, CC BY 4.0. Bản đã xuất bản: Proc. ACM Softw. Eng. 1(FSE), 2024, doi:10.1145/3660783.

**Checklist:** có version chính xác của mọi model/thư viện; không ghi “xem file X” thay cho nội dung cần có; mọi khác biệt so với proposal được ghi: “We deviated from the proposed protocol in that … (approved by the instructor on [date])”; số liệu N khớp `data/`; **[Cập nhật 10/2026 - Reviewer EAI FISAT bắt lỗi]:** có ngày truy cập model; baseline chạy đúng cấu hình mặc định và cùng ngân sách (số lượt, token, Best-of-N) với điều kiện được đề xuất; RQ thao tác lên input thì có điều kiện input sạch.

**Cần giải thích?** 📖 Threshold và nguồn của nó · 📖 Số lần chạy lặp · 📖 Chọn kiểm định và effect size · 📖 Baseline chạy công bằng · 📖 Phân loại thất bại

> [!CAUTION]
> **Cảnh báo / Lỗi thường gặp:**
> **Lỗi hay gặp:** chỉ ghi “GPT-4” không có version; giấu prompt; quên số lần chạy lặp; đổi kiểm định sau khi thấy dữ liệu mà không ghi deviation; metric không có công thức hoặc nguồn.

> [!NOTE]
> **Paper thật viết §3 thế nào.** Chú ý: tên model cụ thể, metric có tên, kiểm định kèm ngưỡng, số lần chạy lặp.
>
> | Vai trò | Trích nguyên văn (tiếng Anh) | Nguồn |
> | --- | --- | --- |
> | Đối tượng nghiên cứu | *“For our experiments, we selected six complete open-source Java repositories”* | [B] tr. 3 |
> | LLM cụ thể | *“All five approaches are executed on the latest available models, namely GPT-4o-mini, Llama 3.3 70B, and DeepSeek V3.”* | [B] tr. 1 |
> | Quy trình (pipeline) | *“As shown in Figure 1, the approach uses a single generation prompt to produce unit tests for a given class or method, with the full class code as input.”* | [B] tr. 4 |
> | Metric | *“We measure the effectiveness of the generated test suites using standard test adequacy metrics [13], namely line coverage, branch coverage, and the mutation score [14].”* | [B] tr. 3 |
> | Kiểm định + ngưỡng p | *“We employ the Mann–Whitney U test [33] to assess whether observed differences between approaches are statistically significant. Following standard practice, we consider results to be statistically significant when the p-value is less than 0.05.”* | [B] tr. 3 |
> | Effect size + cách đọc | *“negligible, small, medium, and large differences are indicated by A12 over 0.56, 0.64, 0.71, and 0.8, respectively.”* | [A] tr. 8 |
> | Chạy lặp vì ngẫu nhiên | *“to reduce the bias introduced by randomness, we run 30 times for each class.”* | [A] tr. 3 |

/pm

---


## PHẦN 5: TOÀN VĂN TÀI LIỆU RBL-5a · BÁO CÁO, TRÌNH BÀY & QUẢN TRỊ NGHIÊN CỨU

## RBL-5a · Báo cáo và trình bày

**3 mục** · theo trình tựMở tất cảThu gọn tất cả

🆕 **Bổ sung 10/2026** theo nhận xét của reviewer hội nghị (EAI FISAT 2026) trên bài của sinh viên: các đoạn **tô nền xanh** là lỗi reviewer đã bắt, đọc kỹ trước khi làm.

**Tuần:** 8–10 (viết song song với thực nghiệm) · **Đầu vào:** `results/full_analysis.ipynb` + `figures/` · **Output:** paper viết trên Overleaf (6–8 trang IEEE, tùy venue) + `presentation/slides_final.pdf` (10–12 phút).

> [!NOTE]
> **Lịch viết song song:** các phần không phụ thuộc kết quả (§1 Intro, §2 Related Work, §3 Methodology) viết trong **Tuần 8** khi pilot chạy; các phần cần kết quả (§4 Results, §5 Discussion, §6 Threats) viết trong **Tuần 9**; §7 Conclusion, Abstract, hoàn thiện và kiểm tra trong **Tuần 10**.

**Sơ đồ toàn cảnh RBL-5a.** Đọc từ trên xuống: cột giữa cho biết vì sao làm bước đó, cột phải cho biết làm thế nào và nộp gì. Chi tiết từng bước ở bên dưới.

**Cách đọc:** làm lần lượt 4 bước bên dưới. Gặp từ hay lý do chưa rõ thì bấm **📖** để xem phần giải thích ở RBL-0 trong khung bên phải, xem xong bấm **✕** để đóng. Mục **▸** chứa mẫu file hoặc code thì gập sẵn, mở khi cần.

| # | Việc | Khi nào | Ai | Nộp / cập nhật |
| --- | --- | --- | --- | --- |
| 1 | Dựng project Overleaf đúng template, chọn venue và deadline | đầu Tuần 8 | PL | project Overleaf; venue + deadline (giờ VN) + hạng gửi giảng viên duyệt |
| 2 | Viết §1 Introduction, §2 Related Work, §3 Methodology (không cần chờ kết quả) | Tuần 8 | RW, DG, LR, MS | `paper/sections/01_*.tex` đến `03_*.tex` |
| 3 | Viết §4 Results, §5 Discussion, §6 Threats (sau khi phân tích đã chốt) | Tuần 9 | MS, PL, RW | `paper/sections/04_*.tex` đến `06_*.tex`, `paper/claims.md` |
| 4 | Viết §7 Conclusion và Abstract, làm slide, review chéo, kiểm văn phong AI (RBL-5b), nộp bản cuối D5 | Tuần 10 | RW, PL, tất cả | `paper_final.pdf` + LaTeX source + `presentation/slides_final.pdf` + repo |

**Chỉ hoàn tất khi:** checklist cuối tài liệu đạt, mọi con số ở §4 và Abstract khớp `full_analysis.ipynb`, và mọi claim chính có Evidence và Warrant.

#### 📌 Thiết lập Overleaf (PL làm đầu Tuần 8)01

Overleaf là editor LaTeX online, nhiều người cùng chỉnh sửa. Dùng đúng template của venue ngay từ đầu; không tự đặt font/margin.

| Venue nhắm tới | Template | Tìm trên Overleaf |
| --- | --- | --- |
| IEEE Conference (ICSME, SANER, ASE, FISAT, KSE…) | `IEEEtran` (2 cột, 10pt) | New Project → Templates → “IEEE Conference” |
| ACM Conference (ESEC/FSE, ISSTA, ICSE…) | `acmart` với option `sigconf` | Templates → “ACM SIG Proceedings” |
| Springer LNCS | `llncs` (1 cột) | Templates → “Springer LNCS” |
| Chưa biết nộp đâu / nội bộ | IEEE Conference | Phổ biến nhất trong SE, dùng mặc định |

Nếu giảng viên chỉ định venue cụ thể: dùng đúng template của venue (đọc Call for Papers → Author Guidelines). Cách lấy template: Overleaf Gallery → *Open as Template*, hoặc tải zip từ trang chủ venue rồi *Upload Project*.

> [!NOTE]
> **Tra deadline và hạng của venue trước khi chọn nơi nộp**
>
> | Trang | Dùng để | Hạng hiển thị |
> | --- | --- | --- |
> | [SE Deadlines](https://se-deadlines.github.io/) | Riêng ngành Kỹ thuật phần mềm: ICSE, FSE, ISSTA, ASE, ICSME, SANER, ESEM, RE và nhiều workshop; lọc theo loại track (research, industry, doctoral…), xuất lịch iCal. **Nên xem trước tiên.** | CORE |
> | [Conference Deadlines](https://conference-deadlines.github.io/) | Khoảng 320 hội nghị CNTT ở 10 lĩnh vực (có Software Engineering, AI, Security…); lọc theo lĩnh vực, quốc gia, hạng CORE; tự đổi giờ sang múi giờ của bạn. | CORE |
> | [CCF Deadlines](https://ccfddl.com/) | Đếm ngược deadline hội nghị CNTT, có mục Software Engineering; tiện để so hai bảng xếp hạng cùng lúc. | CCF (A/B/C) + CORE |
> | [MPC Deadlines](https://mpc-deadlines.github.io/) | Hội nghị, tạp chí, workshop về mật mã và tính toán đa bên (MPC), bảo mật, privacy. Chỉ dùng khi RQ thuộc mảng này. | CORE |
>
>
>
> **Cách dùng:**
>
>
>
> 1. Mở **SE Deadlines** trước, lọc theo track research, chọn 2-3 venue hợp với RQ.
> 2. Tra hạng: hội nghị tại [CORE Conference Portal](https://portal.core.edu.au/conf-ranks/); tạp chí tại [SCImago Journal Rank](https://www.scimagojr.com/), ghi đủ “Q1, Software, 2024”. 📖 Hạng venue: CORE, CCF, Q1–Q4
> 3. Mở **CFP chính thức** đối chiếu deadline (đổi giờ AoE sang giờ Việt Nam), số trang, template, double-blind, phí; chọn venue có deadline cách ngày có kết quả cuối **ít nhất 30 ngày**. 📖 Đọc deadline cho đúng
> 4. Ghi venue + deadline (giờ VN) + hạng và gửi giảng viên duyệt trước khi chọn template. Không nộp cùng một bản thảo cho hai nơi; cảnh giác venue “săn mồi”.
>
>
>
> Tạp chí thường nhận bài quanh năm, chỉ **special issue** mới có deadline: xem trang “Call for papers” của tạp chí (vd. IST, JSS trên ScienceDirect; [EMSE special issues](https://emsejournal.github.io/special_issues/)).

#### 📌 Khungmain.texmẫu (IEEEtran)

> [!NOTE]
> ```text
> \documentclass[conference]{IEEEtran}
> \usepackage[utf8]{inputenc}  \usepackage{graphicx}  \usepackage{booktabs}  \usepackage{hyperref}
> \begin{document}
> \title{Your Paper Title}
> \author{\IEEEauthorblockN{Author 1, Author 2, ...} \IEEEauthorblockA{FPT University, Vietnam}}
> \maketitle
> \begin{abstract} \input{sections/00_abstract} \end{abstract}
> \begin{IEEEkeywords} large language models, unit test generation, mutation score \end{IEEEkeywords}
> \input{sections/01_intro}  \input{sections/02_related}  \input{sections/03_method}
> \input{sections/04_results}  \input{sections/05_discussion}  \input{sections/06_threats}  \input{sections/07_conclusion}
> \bibliographystyle{IEEEtran}  \bibliography{references}
> \end{document}
> ```

Keywords: 4–6 từ, chữ thường, phân tách bằng dấu phẩy, chuẩn hóa theo IEEE Thesaurus (viết “large language models”, không viết “LLMs”). Mỗi file section viết độc lập, không có `\begin{document}`; ảnh đặt trong `figures/` (PNG/PDF ≥ 300 DPI).

#### Chia sẻ và sao lưu

- Chia sẻ Overleaf bằng **lời mời theo email** (quyền Edit cho thành viên, quyền View cho giảng viên) hoặc link chỉ xem. Không mở quyền sửa cho “bất kỳ ai có link”.
- Đồng bộ với GitHub bằng tính năng Overleaf nếu gói tài khoản của trường có hỗ trợ; nếu không, định kỳ tải project (*Menu → Download → Source*) và commit vào `paper/`. Trước khi nộp bắt buộc phải có bản tải về trong repo.
- Compile thử ngay sau khi tạo project để chắc template chạy.
- **Gói tái lập:** repo nhóm là Private nên người đọc bài không xem được. Trước khi nộp, tạo gói gồm code, prompt, output gốc, dữ liệu được phép chia sẻ và README cách chạy lại; đăng lên Zenodo hoặc figshare để có DOI (kho có DOI bền hơn đường link tự đăng vì trang web có thể biến mất: Mendez et al. trong Felderer & Travassos 2020, tr. 496). Venue chấm mù đôi thì nộp bản ẩn danh (bỏ tên tác giả, tên repo, lời cảm ơn) và chỉ thay bằng DOI ở bản cuối. Bài có câu **Data availability** trước References nêu gói ở đâu; phần không chia sẻ được (license, dữ liệu người) ghi lý do.

#### 📌 Phân công viết và deadline nội bộ02

| Section | Phụ trách | Hạn |
| --- | --- | --- |
| §1 Introduction | RW | Ngày 2 Tuần 8 |
| §2 Related Work | DG | Ngày 3 Tuần 8 |
| §3 Methodology (§3.1–3.2 dataset và pipeline) | LR | Ngày 4 Tuần 8 |
| §3 Methodology (§3.3–3.4 metric và thống kê) | MS | Ngày 4 Tuần 8 |
| §4 Results | MS | Ngày 4 Tuần 9 |
| §5 Discussion | PL + MS | Ngày 5 Tuần 9 |
| §6 Threats to Validity | RW | Ngày 5 Tuần 9 |
| §7 Conclusion | RW | Ngày 1 Tuần 10 |
| Abstract | PL (viết sau cùng) | Ngày 2 Tuần 10 |
| Kiểm văn phong AI + đạo văn (RBL-5b): §1–§6 chạy từ ngày 1 Tuần 10 (hoặc cuối Tuần 9), §7 và Abstract chạy ngay khi viết xong | PL / Tất cả | Xong chậm nhất ngày 2 Tuần 10 |
| Review chéo cả bài + sửa | PL / Tất cả | Ngày 2–3 Tuần 10 |
| **Nộp bản cuối D5:** `paper_final.pdf` + LaTeX source + slide + repo | PL | **Ngày 4 Tuần 10** |

Tuần 8-9: hạn trên là hạn nộp **bản nháp cho nhóm** (nội bộ). Tuần 10: nộp **bản cuối** cho giảng viên (D5); §7 và Abstract ghép từ §4-§6 đã chốt nên chỉ mất 1-2 ngày. Kiểm AI và đạo văn làm sớm để còn ít nhất 48 giờ sửa trước hạn nộp; nhiều venue cũng chạy kiểm tra độ giống văn bản trên bài nộp (Marušić (chủ biên) 2023, tr. 102).

Quy tắc review: viết xong section của mình thì assign cho PL review. PL không tự sửa nội dung kỹ thuật của LR/MS mà comment để người đó sửa.

#### 📌 Quản lý citation (references.bib)03

#### 📌 Mẫu một entry BibTeX

> [!NOTE]
> ```text
> @inproceedings{chen2023testgen,
>   author    = {Chen, Mark and others},
>   title     = {Evaluating Large Language Models for Unit Test Generation},
>   booktitle = {Proc. ICSE 2023},  year = {2023},  doi = {10.1145/XXXXXXX}
> }   % (entry minh họa)
> ```

- Key dạng `authorYEARkeyword`; mỗi entry phải có `doi` hoặc `url`. Dùng `\cite{key}` trong văn bản.
- Tìm BibTeX nhanh: Semantic Scholar (Cite → BibTeX), IEEE Xplore (Cite This → BibTeX), Google Scholar (dấu “ ” → Cite → BibTeX). Mỗi người tự thêm citation của section mình.
- Không cite Wikipedia, blog, Stack Overflow, README GitHub.
- Paper đã có ở kỷ yếu hoặc tạp chí thì cite **bản đã xuất bản**, không cite bản arXiv: bản xuất bản là bản chính thức của công bố (Marušić (chủ biên) 2023, tr. 101). Chỉ còn preprint thì ghi rõ đó là preprint trong entry.
- Mỗi model, công cụ, metric và dataset dùng trong bài phải cite bài gốc của nó (technical report của model, paper của SBERT, paper của benchmark). Reviewer coi thiếu trích dẫn nền tảng là lỗi.
- Style trích dẫn theo đúng template venue (IEEE đánh số [1], Springer LNCS, ACM); đổi venue thì đổi `\bibliographystyle` tương ứng.

---


## PHẦN 6: PHỤ LỤC MẪU BIỂU DÙNG LẠI (TEMPLATES)

### 6.1 Mẫu Evidence Table 7 Cột Bắt Buộc (Chuẩn RBL-1)
| Cột | Nội dung cần ghi | Yêu cầu kiểm chứng |
|---|---|---|
| **Paper** | Tên bài báo + Năm + Hội nghị/Tạp chí + DOI / Link | Phải có liên kết DOI hoặc arXiv để kiểm chứng trực tiếp |
| **Tool / LLM** | Tên mô hình/công cụ cụ thể (ví dụ: `GPT-4o-2024-08-06`, `Claude 3.5 Sonnet`) | CẤM ghi chung chung “AI model”, “LLM” |
| **Dataset** | Tên bộ dữ liệu + Số lượng mẫu + Ngôn ngữ / Domain | Phải là dữ liệu thực nghiệm, không phải dữ liệu huấn luyện |
| **Metric** | Tên đại lượng đo lường cụ thể (Coverage, Mutation Score, Precision, Recall) | Ghi rõ định nghĩa nếu là custom metric |
| **Finding** | Phát hiện chính hoặc con số định lượng nổi bật nhất | Kèm con số cụ thể (ví dụ: 68.5% line coverage) |
| **Near RQ** | Khớp các yếu tố P/I/C/O so với câu hỏi nghiên cứu của nhóm | Đánh giá mức độ liên quan (khớp >= 3/4 yếu tố để chọn làm seed) |
| **Limitation** | Điểm hạn chế hoặc khoảng trống còn bỏ ngỏ của bài báo | Nguồn nguyên liệu để viết §2 Related Work và xác lập Open Gap |

---

### 6.2 Mẫu Bảng Claim → Evidence → Warrant (`paper/claims.md`)
| Claim (Nhóm khẳng định gì) | Evidence (Số liệu, bảng hoặc trích dẫn nào) | Warrant (Vì sao bằng chứng đủ để suy ra khẳng định) |
|---|---|---|
| *Ví dụ:* Kỹ thuật Few-shot giúp tăng mutation score so với Zero-shot | *Ví dụ:* Bảng 3: Điểm mutation tăng từ 42.1% lên 58.4% ($N=200, p < 0.001$, Cliff's $\delta = 0.45$) | *Ví dụ:* Mutation score phản ánh năng lực bắt lỗi; kiểm định thống kê và cỡ ảnh hưởng vừa chứng minh sự khác biệt không do ngẫu nhiên; kết luận giới hạn trên tập SWE-Mutation. |

---

### 6.3 Mẫu Nhật Ký Gọi API Thực Nghiệm (`results/pilot_api_log.txt`)
Mỗi lượt gọi API phải được ghi thành 1 dòng JSON Lines (JSONL) hoặc bảng log với cấu trúc:
```json
{
  "call_id": "pilot_001",
  "timestamp": "2026-11-02T14:30:00Z",
  "model_requested": "gpt-4o-mini-2024-07-18",
  "model_response": "gpt-4o-mini-2024-07-18",
  "temperature": 0.0,
  "top_p": 1.0,
  "prompt_tokens": 850,
  "completion_tokens": 320,
  "total_tokens": 1170,
  "cost_usd": 0.00032,
  "latency_ms": 1420,
  "finish_reason": "stop",
  "failure_type": null
}
```

---
*Tài liệu được trích xuất và tổng hợp hoàn chỉnh tự động vào ngày 02/11/2026.*
