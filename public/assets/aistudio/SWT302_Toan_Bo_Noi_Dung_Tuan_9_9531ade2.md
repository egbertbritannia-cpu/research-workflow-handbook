# TOÀN BỘ THÔNG TIN LỘ TRÌNH 10 TUẦN & TÀI LIỆU HỌC THUẬT TUẦN 9 (SWT302)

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
2. [Phần 2: Kế Hoạch Hành Động Chi Tiết Tuần 9 (D4 - Thực Nghiệm Đầy Đủ & Bản Thảo §4–§6)](#phan-2-ke-hoach-hanh-dong-chi-tiet-tuan-9-d4---thuc-nghiem-day-du--ban-thao-46)
   - 2.1 Mục tiêu và các mốc thời gian cốt tử
   - 2.2 Hoạt động trong lớp (In-Class Activities)
   - 2.3 Phân công vai trò ngoài lớp chi tiết (PL, DG, LR, MS, RW)
   - 2.4 Danh mục sản phẩm giao nộp bắt buộc (Deliverables D4)
   - 2.5 Cổng kiểm soát chất lượng (Quality Gate) & Tiêu chuẩn nghiệm thu
   - 2.6 Nguyên tắc sử dụng AI & Cạm bẫy hay gặp (Common Pitfalls)
3. [Phần 3: Toàn Văn Tài Liệu RBL-4 · Kỹ Thuật Thực Nghiệm (Giai Đoạn Thực Nghiệm Đầy Đủ)](#phan-3-toan-van-tai-lieu-rbl-4--ky-thuat-thuc-nghiem-giai-doan-thuc-nghiem-day-du)
   - 3.1 Gán nhãn toàn bộ (DG)
   - 3.2 Chạy LLM toàn bộ (LR)
   - 3.3 Phân tích thống kê & Kiểm định giả thuyết (MS)
   - 3.4 Tạo biểu đồ và hình vẽ Figures (RW)
   - 3.5 Checklist commit GitHub và kiểm soát phiên bản
4. [Phần 4: Toàn Văn Tài Liệu Hướng Dẫn Viết Bài Báo Tuần 9 (GUIDE 9)](#phan-4-toan-van-tai-lieu-huong-dan-viet-bai-bao-tuan-9-guide-9)
   - 4.1 Bảng tiến độ nội bộ nhóm & Hạn nộp bản nháp D4
   - 4.2 Hướng dẫn chi tiết §4 Results (MS, khoảng 1-1.5 trang)
   - 4.3 Hướng dẫn chi tiết §5 Discussion (PL + MS, khoảng 1 trang)
   - 4.4 Hướng dẫn chi tiết §6 Threats to Validity (RW, khoảng 0.5-1 trang)
   - 4.5 Các đoạn văn trích dẫn mẫu từ bài báo khoa học đã xuất bản
5. [Phần 5: Toàn Văn Quy Chuẩn & Ma Trận Phân Loại Thất Bại](#phan-5-toan-van-quy-chuan--ma-tran-phan-loai-that-bai)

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

## PHẦN 2: KẾ HOẠCH HÀNH ĐỘNG CHI TIẾT TUẦN 9 (D4 - THỰC NGHIỆM ĐẦY ĐỦ & BẢN THẢO §4–§6)

> **Tên tuần:** Thực nghiệm đầy đủ & viết kết quả  
> **Chỉ đạo học thuật:** RBL-4 (full) · thống kê · §4–§6  
> **Hạn nộp sản phẩm:** **D4 · kết quả + bản thảo**  
> **Mục tiêu cốt tử:** Chạy toàn bộ dữ liệu đúng proposal, kiểm định, tính effect size, kết luận từng RQ và viết phần kết quả.

---

### 2.1 Hoạt động trong lớp (In-Class Activities)
- Họp kiểm tra giữa tuần: đối chiếu §4 và §6 của proposal
- Xử lý lỗi API (retry với exponential backoff) và các lệch protocol
- Review chéo nhanh bản nháp §1–§3

---

### 2.2 Phân công vai trò ngoài lớp chi tiết (Out-of-Class Work Allocation)
- LR: chạy full experiment đúng cấu hình và đủ K lần chạy/mục/điều kiện như proposal; commit sau mỗi batch lớn; log full_api_log.txt
- DG: gán nhãn toàn bộ (nếu cần), IAA đạt ngưỡng trong proposal
- MS: kiểm tra đủ K output hợp lệ; với so sánh ghép cặp, giữ cùng tập mục hợp lệ giữa các điều kiện; ghi excluded.csv, báo N dự kiến/N hợp lệ/INVALID riêng; chạy full_analysis.ipynb theo proposal, ghi metric, p, effect size, N vào summary.csv
- RW: figures/ ≥ 2 hình (title, nhãn trục, N, ≥ 300 DPI)
- MS viết §4 Results; PL + MS viết §5 Discussion; RW viết §6 Threats; thêm citation vào references.bib (mọi entry có DOI)

#### Cơ cấu phân nhiệm 5 vai trò chuyên trách trong Tuần 9:
1. **PL (Project Lead):** Chủ trì cuộc họp kiểm tra giữa tuần; đối chiếu dữ liệu thu thập với §4 và §6 của proposal; phối hợp cùng MS viết §5 Discussion; rà soát bảng `claims.md` và kiểm soát tiến độ hoàn thiện bản thảo D4.
2. **DG (Data Guardian):** Thực hiện gán nhãn toàn bộ tập mẫu (nếu bài toán yêu cầu human ground-truth); kiểm tra độ thống nhất liên quan sát viên (IAA) đảm bảo đạt ngưỡng cam kết trong proposal; lưu trữ ground-truth sạch vào `data/ground_truth.csv`.
3. **LR (Lead Researcher / Tool Runner):** Thực thi full experiment trên toàn bộ tập dữ liệu đã khóa theo đúng cấu hình và số lần lặp $K$ ghi trong proposal; ghi nhật ký từng lượt gọi (timestamp, model snapshot, tokens, latency, cost) vào `results/full_api_log.txt`; lưu raw outputs vào `results/full_llm_output.csv`; commit mã nguồn và dữ liệu theo từng batch lớn.
4. **MS (Methodologist & Statistician):** Kiểm tra tính toàn vẹn của outputs (đủ $K$ output hợp lệ); loại trừ và ghi nhận riêng các trường hợp INVALID vào `excluded.csv`; chạy toàn bộ notebook `results/full_analysis.ipynb`; tính toán các chỉ số thống kê mô tả, kiểm định giả thuyết thống kê, effect size và ghi nhận vào `results/summary.csv`; chấp bút toàn văn §4 Results (1–1.5 trang).
5. **RW (Research Writer):** Thiết kế và xuất tối thiểu 2 biểu đồ/hình vẽ khoa học chuẩn $\ge 300$ DPI vào thư mục `figures/` (đầy đủ title, nhãn trục, đơn vị, giá trị $N$); chấp bút hoàn thiện toàn văn §6 Threats to Validity (0.5–1 trang, đủ 4 khía cạnh validity); rà soát và bổ sung citation chuẩn vào `references.bib` (100% entry có DOI).

---

### 2.3 Danh mục sản phẩm giao nộp bắt buộc (Deliverables D4)
- `results/full_llm_output.csv + full_api_log.txt + full_analysis.ipynb + summary.csv`
- `figures/ (≥ 2 hình)`
- `paper/sections/04–06 (bản nháp)`

---

### 2.4 Cổng kiểm soát chất lượng (Quality Gate) & Tiêu chuẩn nghiệm thu
- Số mẫu, K lần chạy và cấu hình đúng proposal; mọi lệch được ghi deviation
- full_analysis.ipynb chạy lại từ đầu không lỗi (Restart & Run All)
- Kết quả thấp hơn threshold vẫn báo cáo trung thực: không đổi threshold, không thêm RQ, không chọn subset đẹp; phân tích ngoài kế hoạch phải gắn nhãn exploratory
- Báo N dự kiến, N hợp lệ và tỷ lệ INVALID; nếu N hợp lệ dưới 80% N đã duyệt, dừng phân tích chính và xin amendment/giảng viên duyệt
- Mỗi RQ ở §4 có metric, p-value chính xác, effect size và N sau khi áp dụng quy tắc loại mục incomplete đã chốt

---

### 2.5 Nguyên tắc sử dụng AI & Cạm bẫy hay gặp (Common Pitfalls)
> [!IMPORTANT]
> **Chính sách sử dụng AI (AI Policy):**  
> AI chỉ hỗ trợ; văn bản AI viết nguyên văn là vi phạm. Copy nguyên câu của paper khác dù có \cite{} vẫn là đạo văn: phải diễn giải hoặc để trong ngoặc kép.

#### 3 Cạm bẫy chết người cần tránh tuyệt đối:
- ⚠️ **HARKing: đổi test, metric hoặc threshold sau khi thấy dữ liệu**
- ⚠️ **Chỉ báo p-value mà thiếu effect size**
- ⚠️ **Không tính riêng tỷ lệ INVALID**

---

## PHẦN 3: TOÀN VĂN TÀI LIỆU RBL-4 · KỸ THUẬT THỰC NGHIỆM (GIAI ĐOẠN THỰC NGHIỆM ĐẦY ĐỦ)

### RBL-4 · Thực nghiệm (Pilot + Full)

**3 mục** · theo trình tự
Mở tất cảThu gọn tất cả

> [!NOTE]
> **Tuần 9: Full experiment01**
>
> ##### 9.1 Gán nhãn toàn bộ (DG)
> 
> 
> 
> 
> Gán nhãn `data/full_ground_truth.csv` (nếu cần). Tính IAA trên tập đầy đủ: phải đạt ngưỡng đã ghi trong proposal. Không đạt: dừng, làm rõ guideline, gán lại phần bất đồng trước khi chạy LLM. [📖 IAA là gì](#t-iaa)
> 
> 
> 
> 
> 
> 
> 
> ##### 9.2 Chạy LLM toàn bộ (LR)
> 
> 
> 
> 
> 1. Chạy toàn bộ **tập chính thức** trong proposal (lần đầu chạy tập này), cùng cấu hình như pilot, đủ K lần lặp mỗi mục và theo lịch chạy xáo thứ tự đã chốt (RBL-3 §5.5-5.6).
> 2. Log `results/full_api_log.txt`: timestamp, `response.model`, chi phí, lỗi, cùng các trường như ở 8.2 (hash prompt, tham số, ID mục, điều kiện, lần lặp, thứ tự chạy thật); lưu thêm `results/run_manifest.json` ghi phiên bản dataset, ngày chạy và seed của lịch xáo.
> 3. Lưu `results/full_llm_output.csv`; commit sau mỗi batch lớn để không mất dữ liệu.
> 
> 
> 
> 
> **Xử lý lỗi API:** output rỗng → đánh dấu `INVALID`, không tự điền; rate limit → retry với exponential backoff; model đổi format giữa chừng → báo PL ngay. [📖 Vì sao không tự điền, vì sao retry có chờ tăng dần](#ly-invalid-retry)
> 
> 
> 
> 
> > [!NOTE]
> > **Sơ đồ xử lý lỗi API: output rỗng, rate limit, model đổi format**
> >
> > Gọi LLMmột mục của tập chính thức
> > 
> > 
> > Có output hợp lệ
> > lưu full_llm_output.csv, log full_api_log.txt
> > 
> > 
> > Output rỗng
> > → INVALID, KHÔNG tự điền kết quả “hợp lý”
> > 
> > 
> > Rate limit (429)
> > 1 lần gọi + tối đa 5 retry; chờ 1s, 2s, 4s, 8s, 16s + jitter
> > 
> > 
> > Lỗi khác
> > raise: không retry, đọc lỗi để biết nguyên nhân
> > 
> > 
> > Model đổi format giữa chừng
> > báo PL ngay
> > 
> > 
> > 
> > Hết 5 retry → None
> > → INVALID
> > 
> > Commit sau mỗi
> > batch lớn để không
> > mất dữ liệu
> > 
> > Tỷ lệ INVALID
> > tính và báo RIÊNG
> > (N, N_valid ở §4),
> > không xoá, không điền 0
> 
> 
> 
> 
> > [!NOTE]
> > **Mã mẫu: gọi LLM có retry**
> >
> > > [!NOTE]
> > > ```
> > > import time, random
> > > def call_llm_with_retry(prompt, max_retries=5):
> > >     for retry in range(max_retries + 1):  # một lần gọi ban đầu + tối đa 5 lần retry
> > >         try:
> > >             return client.chat.completions.create(...)
> > >         except Exception as e:
> > >             if "rate_limit" in str(e).lower() or "429" in str(e):
> > >                 if retry == max_retries:
> > >                     break
> > >                 wait = (2 ** retry) + random.uniform(0, 1)  # 1s, 2s, 4s, 8s, 16s + jitter
> > >                 print(f"Rate limit. Retry {retry+1}/{max_retries} sau {wait:.1f}s")
> > >                 time.sleep(wait)
> > >             else:
> > >                 raise          # lỗi khác: không retry, để biết nguyên nhân
> > >     return None                # hết retry: đánh dấu INVALID
> > > ```
> 
> 
> 
> 
> ##### 9.3 Phân tích thống kê (MS)
> 
> 
> 
> 
> **Kiểm dữ liệu trước khi kiểm định.** Chạy một script kiểm: ID trùng hoặc thiếu so với danh sách tập chính thức; dòng parser lỗi; giá trị metric ngoài miền hợp lệ; cặp điều kiện ghép sai mục; thứ tự chạy thật trong log lệch lịch xáo đã chốt (mỗi điều kiện phải được áp đúng và đúng thứ tự: Wohlin et al. 2024, mục 10.3, tr. 151). Mỗi dòng bị loại ghi lý do vào `results/excluded.csv`. Chỉ sau bước này mới chốt *N hợp lệ* và gộp K lần lặp thành một giá trị mỗi mục. Giá trị ngoài miền (lỗi đo) thì loại; outlier nằm trong miền thì không tự loại: tìm nguyên nhân, giữ nếu là mục khó hoặc sự kiện có thể lặp lại, và báo thêm phân tích có/không có điểm đó. [📖 Ngoài miền và outlier](#ly-quy-tac-k)
> 
> 
> 
> 
> > [!NOTE]
> > **Quy tắc K lần chạy và INVALID của 9.3 (chốt trước khi mở tập chính thức)**
> >
> > > [!NOTE]
> > > **Quy tắc xử lý K lần chạy và INVALID (chốt trước khi mở tập chính thức):** [📖 Vì sao từng quy tắc](#ly-quy-tac-k)
> > > 
> > > 
> > > 1. Một mục ở một điều kiện chỉ hợp lệ khi có đủ K output hợp lệ để áp dụng quy tắc gộp đã ghi trong proposal. Không tự điền, không thay bằng 0 và không gọi thêm lượt ngoài K để bù output rỗng/lỗi.
> > > 2. Nếu thiếu dù chỉ một output, đánh dấu mục–điều kiện là incomplete và ghi từng call/lý do trong `results/excluded.csv` kèm cột `fail_type` (api / parse / harness / timeout / method, RBL-3 §5.10).
> > > 3. Với so sánh ghép cặp, nếu một mục thiếu K output hợp lệ ở bất kỳ điều kiện nào, loại mục đó khỏi tất cả điều kiện trong kiểm định chính; với thiết kế tuyệt đối, loại mục incomplete khỏi kiểm định chính. Sau khi loại, so đặc điểm của các mục bị loại với các mục giữ lại (độ dài, độ khó, repo, miền): khác hẳn nhau thì kết quả chính có thể lệch, nói rõ trong §4 và §6. Loại cả mục (listwise deletion) là cách đơn giản nhất nhưng chưa chắc là cách tốt nhất (Torkar et al. trong Felderer & Travassos 2020, tr. 297).
> > > 4. Giữ nguyên và báo riêng số call INVALID, N mục dự kiến, N mục hợp lệ và lý do loại theo điều kiện. Ngoài kiểm định chính, chạy phân tích phụ đã nêu trong proposal: coi thất bại `method` là “không đạt” của điều kiện đó; hai phân tích ngược chiều thì báo cả hai trong §4 và Abstract. Mục bị loại tập trung ở một điều kiện hoặc ở mục khó thì nói rõ trong §4 vì kết quả có thể lệch; chỉ tin kết luận khi phân tích phụ cùng chiều.
> > > 5. Nếu N hợp lệ dưới 80% N đã duyệt, dừng và xin amendment/giảng viên duyệt trước khi tiếp tục phân tích chính; không thay mẫu sau khi đã xem kết quả.
> > > 6. Dù trên hay dưới 80%, tra lại bảng N ([📖 Cỡ mẫu và power](#ly-power)): N hợp lệ thấp hơn N cần thì kết quả của cặp đó ghi là thăm dò.
> 
> 
> 
> 
> Chạy `results/full_analysis.ipynb`:
> 
> 
> 
> 
> 1. Tính metric trên toàn bộ output.
> 2. **Thống kê mô tả trước, kiểm định sau:** trung vị, IQR, nhỏ nhất–lớn nhất mỗi điều kiện; vẽ boxplot và histogram của hiệu từng mục (dùng lại làm hình ở 9.4). Mục đích là thấy outlier, lệch, nhiều giá trị trùng nhau; không dùng hình để đổi kiểm định đã chọn (Wohlin et al. 2024, chương 11, tr. 153: mô tả, rồi giảm dữ liệu, rồi kiểm định).
> 3. **Kiểm giả định trước khi đọc p-value:** Wilcoxon ghép cặp cần phân phối của hiệu từng mục xấp xỉ đối xứng (xem histogram ở việc 2); các mục phải độc lập (nhiều mục cùng repo: [📖 dữ liệu cụm](#ly-cum-mien)); ghi số cặp có hiệu bằng 0. Giả định không thoả thì dùng kiểm định thay thế đã ghi trong proposal (nếu có) hoặc xin amendment, không tự đổi theo kết quả (Wohlin et al. 2024, mục 11.3.14, tr. 181).
> 4. Chạy đúng kiểm định trong proposal, α = 0.05 (hiệu chỉnh nếu nhiều kiểm định).
> 5. Tính **effect size khớp với thiết kế**: ghép cặp dùng rank-biserial r ghép cặp hoặc Cohen’s dz; hai nhóm độc lập dùng Cliff’s δ hoặc Cohen’s d. [📖 Thang đọc từng đại lượng](#ly-kiem-dinh)
> 6. Ghi `results/summary.csv` mỗi dòng một metric × điều kiện hoặc một cặp so sánh: N hợp lệ, trung vị và IQR, giá trị thống kê của kiểm định (statistic), p-value chính xác, effect size, khoảng tin cậy 95% của chênh lệch. Đủ để §4 chép số mà không phải tính lại (RBL-5a §4).
> 7. Ghi `results/codebook.md`: mỗi cột của `full_llm_output.csv`, `excluded.csv` và `summary.csv` nghĩa là gì, đơn vị, giá trị cho phép; đặt tên cột nhất quán trong cả repo (Mendez et al. trong Felderer & Travassos 2020, tr. 491).
> 8. Kết luận từng RQ: reject / fail to reject H0.
> 
> 
> 
> 
> 
> 
> 
> Effect size là mức độ chênh lệch thực tế: p nhỏ nhưng effect size không đáng kể nghĩa là có ý nghĩa thống kê nhưng ít giá trị thực tế. [📖 p-value và effect size](#t-pvalue)
> 
> 
> 
> 
> > [!WARNING]
> > **Không được:** đổi kiểm định sau khi xem dữ liệu để ra kết quả “đẹp hơn”: đó là HARKing. Phân tích thêm phải gắn nhãn **exploratory**.
> 
> 
> 
> 
> ##### 9.4 Tạo figures (RW)
> 
> 
> 
> 
> Mỗi figure có title, nhãn trục, chú thích N, độ phân giải ≥ 300 DPI. Tối thiểu 2 hình: distribution plot (boxplot/violin) cho metric chính; comparison plot nếu có RQ so sánh. Hình phân phối đã vẽ ở bước thống kê mô tả của 9.3 dùng lại ở đây sau khi chỉnh nhãn và độ phân giải.

> [!NOTE]
> **Chạy trên Google Colab / Kaggle (khi cần)02**
>
> Dùng khi laptop không đủ RAM/GPU hoặc cần chạy liên tục nhiều giờ. **Hạn mức miễn phí do nhà cung cấp quy định và thay đổi theo thời gian; không được dựa vào một con số cố định**: kiểm tra trang chính thức trước khi lên kế hoạch và luôn dùng checkpoint.
> 
> 
> 
> 
> > [!NOTE]
> > **Colab / Kaggle: so sánh, lưu kết quả, API key, checkpoint**
> >
> > > [!NOTE]
> > > | Tiêu chí | Google Colab | Kaggle Notebooks |
> > > | --- | --- | --- |
> > > | Phù hợp với | Gọi API + xử lý nhẹ; dễ mount Drive, chia sẻ notebook | Model chạy local, dataset lớn |
> > > | Lưu kết quả | Google Drive mount | Kaggle Output (tải về) |
> > > | API key | Colab Secrets | Kaggle Secrets |
> > > 
> > > 
> > > 
> > > ```
> > > # Colab: mount Drive để lưu kết quả
> > > from google.colab import drive; drive.mount('/content/drive')
> > > OUTPUT_DIR = '/content/drive/MyDrive/RBL-experiment/results'
> > > # API key: KHÔNG hardcode. Dùng Secrets (biểu tượng chìa khóa):
> > > from google.colab import userdata; import os
> > > os.environ['OPENAI_API_KEY'] = userdata.get('OPENAI_API_KEY')
> > > # Checkpoint mỗi 50 dòng để không mất dữ liệu khi session bị ngắt
> > > if i % 50 == 0: pd.DataFrame(results).to_csv(CHECKPOINT_PATH, index=False)
> > > ```
> > > 
> > > 
> > > 
> > > Kaggle: tạo Secret tên `OPENAI_API_KEY` rồi `UserSecretsClient().get_secret('OPENAI_API_KEY')`; output nằm ở `/kaggle/working/`; bấm *Save Version → Save & Run All* để lưu vĩnh viễn. Session bị ngắt: đọc file checkpoint để biết đã chạy đến dòng nào, lọc các dòng chưa chạy và chạy tiếp, rồi gộp kết quả.
> 
> 
> 
> 
> **Bắt buộc:** dù chạy ở đâu, kết quả cuối cùng phải commit lên GitHub, không chỉ nằm trên Drive hoặc Kaggle.

> [!NOTE]
> **Khi gặp vấn đề03**
>
> | Vấn đề | Không được làm | Phải làm |
> | --- | --- | --- |
> | Kết quả thấp hơn threshold | Đổi threshold, thêm RQ mới, chọn subset tốt hơn | Báo cáo kết quả thật, giải thích nguyên nhân trong paper |
> | Dataset thiếu N | Tự thêm dữ liệu chưa kiểm chứng | Ghi deviation, báo giảng viên, viết amendment nếu cần |
> | API trả kết quả khác lạ | Bỏ qua hoặc xóa | Ghi vào log, tính riêng invalid rate |
> | Metric không tính được một số case | Bỏ qua hoặc điền 0 | Ghi INVALID, tính riêng |
> 
> 
> 
> 
> 
> Vấn đề
> ✔ Phải làm
> ✘ Không được làm
> 
> Kết quả thấp hơn threshold
> 
> Báo cáo kết quả thật, giải thíchnguyên nhân trong paper
> ✘ Đổi threshold, thêm RQ mới,chọn subset tốt hơn
> 
> Dataset thiếu N
> 
> Ghi deviation, báo giảng viên,viết amendment nếu cần
> ✘ Tự thêm dữ liệuchưa kiểm chứng
> 
> API trả kết quả khác lạ
> 
> Ghi vào log,tính riêng invalid rate
> ✘ Bỏ qua hoặc xoá
> 
> Metric không tínhđược một số case
> 
> Ghi INVALID,tính riêng
> ✘ Bỏ qua hoặc điền 0
> Kết quả âm tính (fail to reject H0) vẫn là kết quả hợp lệ (RBL-3 §6): viết nguyên nhân, đừng sửa dữ liệu cho đẹp.
> 
> 
> 
> ##### Checklist commit GitHub
> 
> 
> 
> - ☐ Không commit API key, `.env`, `__pycache__/`, `.DS_Store`
> - ☐ `data/raw/README.md` ghi đủ nguồn URL, license, ngày tải, cấu trúc cột
> - ☐ Mỗi batch chạy xong commit ngay; message theo quy ước RBL-0, ví dụ `[RBL-4] full experiment - N=2619, 98.1% valid`
> - ☐ `full_analysis.ipynb` chạy lại từ đầu không lỗi (Restart & Run All)
> 
> 
> 
> > [!NOTE]
> > **Cây thư mục kết quả của RBL-4**
> >
> > > [!NOTE]
> > > ```
> > > ├── data/  raw/ (README.md), pilot_sample.csv, pilot_ground_truth.csv, full_ground_truth.csv
> > > ├── scripts/  test_api.py, run_experiment.py, compute_metric.py
> > > ├── results/  pilot_llm_output.csv, pilot_api_log.txt, pilot_analysis.ipynb,
> > > │             full_llm_output.csv, full_api_log.txt, full_analysis.ipynb, summary.csv
> > > ├── figures/  fig1_distribution.png, fig2_comparison.png
> > > └── notes.md  (cách chọn mẫu + seed, commit/phiên bản dataset, quyết định kỹ thuật, error log)
> > > ```
> 
> 
> 
> 
> **Bước tiếp theo:** viết báo cáo và chuẩn bị trình bày → xem RBL-5a, RBL-5b.

---

## PHẦN 4: TOÀN VĂN TÀI LIỆU HƯỚNG DẪN VIẾT BÀI BÁO TUẦN 9 (GUIDE 9)

### Hướng dẫn viết bài báo · Tuần 9

#### Tuần này phải nộp bản nháp (nội bộ nhóm)

| Section | Phụ trách | Hạn nộp bản nháp cho nhóm |
| --- | --- | --- |
| §4 Results | MS | Ngày 4 Tuần 9 |
| §5 Discussion | PL + MS | Ngày 5 Tuần 9 |
| §6 Threats to Validity | RW | Ngày 5 Tuần 9 |

Quy trình 4 bước và quy tắc chung xem ở mục "Cách viết mỗi section" trong tab Hướng dẫn viết của Tuần 8. Quy tắc review: viết xong section của mình thì assign cho PL review; PL không tự sửa nội dung kỹ thuật của LR/MS mà comment để người đó sửa.

##### §4 Results (MS, khoảng 1-1.5 trang)

**Nguyên liệu:** `results/full_analysis.ipynb`, `results/summary.csv`, `figures/`. **Viết khi:** Tuần 9, sau khi full experiment chạy xong và phân tích đã chốt. Chỉ báo số liệu, **không giải thích nguyên nhân** (để §5).

| Bước trong mỗi RQ (4.1, 4.2…) | Nội dung |
| --- | --- |
| 1 | Nêu RQ và H0/H1 nguyên văn từ proposal |
| 2 | Số liệu mô tả: trung vị và IQR (hoặc mean ± std nếu gần chuẩn), kèm N thực tế sau khi bỏ mục invalid |
| 3 | Kiểm định: tên, p-value chính xác, effect size và mức, **khoảng tin cậy 95%** của chênh lệch (hoặc của đại lượng so với ngưỡng); kết luận reject hoặc fail to reject H0 |
| 4 | Tham chiếu Table X và Figure Y, đặt trong ngoặc cuối câu phát hiện, ví dụ “… (Table 3)”, thay vì mở đoạn bằng “Table 3 shows…” khi bảng có phát hiện rõ |

| Condition | Metric (median, IQR) | p-value | Effect size |
| --- | --- | --- | --- |
| Approach A | 0.84 (0.78–0.90) | — | — |
| Approach B | 0.71 (0.63–0.80) | p = 0.007 (paired Wilcoxon) | r = 0.38 (trung bình) |

*(Bảng và số liệu minh họa cách trình bày, không phải kết quả thật.)* Câu mẫu, đối chiếu với cách viết hay gặp:

> [!WARNING]
> **✘ Chưa tốt**
> “Approach A performed significantly better than Approach B (p < 0.05), which shows that LLMs are effective for this task.”

> [!NOTE]
> **✔ Tốt hơn**
> “For RQ1, Approach A reached a median of 0.84 (IQR 0.78–0.90, N = 197 of 200 functions; each function run K = 3 times and summarised by its median; 49 of 600 responses (8.2%) were invalid). Compared with Approach B, the difference was statistically significant (paired Wilcoxon, p = 0.007) with a medium effect (paired rank-biserial r = 0.38; median paired difference 0.11, 95% CI 0.05–0.17), so we reject H0.”
> *Không có câu giải thích nguyên nhân: phần đó để §5.*

Tô vàng = chỗ đã sửa. Tên paper [A], [B] và mọi con số trong ví dụ là giả định để thấy cấu trúc, không dùng làm số liệu tham khảo.

**📄 Trích từ paper đã xuất bản** (câu làm đúng vai trò, nguyên văn bản arXiv)
Kết quả có N và tỉ lệ “Of the 207 Java test cases generated, 69.6% were compiled and executed without human intervention.” *[T, tr. 4]*
Tỉ lệ output không hợp lệ “Overall, we could observe that a large portion of tests generated by ChatGPT suffer from correctness issues, i.e., 42.1% of the generated tests are successfully compiled while only 24.8% of the generated tests are executed successfully without any execution errors.” *[Y, tr. 8]*
Effect size kèm thang “The overall Vargha-Delaney measure for all classes is 0.71 (medium).” *[T, tr. 8]*

Ba bài này chủ yếu báo thống kê mô tả; [T] có effect size kèm nhãn diễn giải. Không bài nào báo p-value cho phép so sánh chính, nên phần kiểm định + effect size + kết luận về H0 của nhóm vẫn theo khung “Tốt hơn” ở trên (RBL-4).

Nguồn (tr. = trang PDF bản arXiv):
[T] Y. Tang, Z. Liu, Z. Zhou, X. Luo, “ChatGPT vs SBST: A Comparative Assessment of Unit Test Suite Generation,” arXiv:2307.00588v1, CC BY 4.0. Bản đã xuất bản: IEEE Trans. Softw. Eng., 2024, doi:10.1109/TSE.2024.3382365.
[Y] Z. Yuan, Y. Lou, M. Liu, S. Ding, K. Wang, Y. Chen, X. Peng, “No More Manual Tests? Evaluating and Improving ChatGPT for Unit Test Generation,” arXiv:2305.04207v3, CC BY 4.0. Bản đã xuất bản: Proc. ACM Softw. Eng. 1(FSE), 2024, doi:10.1145/3660783.

**Checklist:** ghi p chính xác chứ không chỉ “p < 0.05”; luôn có effect size; nêu tỷ lệ invalid theo từng loại thất bại và từng điều kiện; phân tích chính trên các mục hợp lệ ở mọi điều kiện, kèm phân tích phụ coi thất bại `method` là “không đạt”; có nhiều miền (ngôn ngữ, dự án, loại tác vụ) thì báo và kiểm ngưỡng từng miền, không chỉ số gộp; mean và rank (hoặc trung vị) ngược chiều thì báo cả hai; kết quả exploratory (không có trong proposal) gắn nhãn riêng; hình ≥ 300 DPI, có trục, đơn vị, chú thích tự đủ nghĩa; kết quả âm tính vẫn được báo cáo đầy đủ.

**Cần giải thích?** [📖 N là số mục, không phải số response](#ly-don-vi-phan-tich) · [📖 Thang đọc effect size](#ly-kiem-dinh) · [📖 INVALID theo loại thất bại](#ly-fail-type) · [📖 Nhiều miền](#ly-cum-mien) · [📖 p-value và effect size](#t-pvalue) · [📖 Câu mô tả và câu thông điệp](#ly-cau-dau-doan)

> [!WARNING]
> **Lỗi hay gặp:** bình luận nguyên nhân ngay trong Results; mở đoạn bằng “Table 3 shows…” trong khi bảng có phát hiện rõ (nêu phát hiện, để bảng trong ngoặc); chọn kết quả đẹp bỏ kết quả xấu; chỉ báo mean không báo phân phối; dùng “significantly” khi không chạy kiểm định; chạy nhiều kiểm định mà không nói đến hiệu chỉnh; đổi kiểm định sau khi thấy dữ liệu.

> [!NOTE]
> **Paper thật viết §4 thế nào.** Mỗi con số đi kèm N hoặc phạm vi; kiểm định có p chính xác; có câu trả lời RQ tường minh.
> 
> | Vai trò | Trích nguyên văn (tiếng Anh) | Nguồn |
> | --- | --- | --- |
> | Kết quả có số tuyệt đối (N) | *“Under class-level prompting, Plain-LLM generates 3,232 test cases, of which 50.53% pass successfully.”* | [B] tr. 6 |
> | Kiểm định + p-value chính xác | *“Statistical analysis using the Mann–Whitney U test [33] confirms that these differences are not statistically significant (p = 0.92 for branch coverage and p = 0.75 for line coverage).”* | [B] tr. 7 |
> | Effect size + mức độ | *“The overall Vargha-Delaney measure for all classes is 0.71 (medium).”* | [A] tr. 8 |
> | Trả lời RQ tường minh | *“Answer to RQ3: Code Coverage … In contrast, for ChatGPT, on average, the average SC can reach 55.4%;”* | [A] tr. 8 |

/pm

> [!NOTE]
> **Bài đã xuất bản vẫn có thể thiếu một yếu tố.** Đối chiếu hai bài với yêu cầu của RBL: [A] báo effect size (Vargha–Delaney Â12) nhưng không báo kiểm định thống kê hay p-value, và chỉ ghi model là GPT-3 (không có phiên bản theo ngày, không ghi temperature); [B] báo kiểm định Mann–Whitney U với p-value chính xác nhưng không báo effect size, và tên model không kèm phiên bản theo ngày. Đây không phải lỗi để chê tác giả: mỗi venue có chuẩn riêng. Lý do RBL yêu cầu **cả** p-value, effect size, khoảng tin cậy 95% và phiên bản model chính xác là để người đọc biết vừa “có khác biệt không”, vừa “khác nhiều hay ít”, và chạy lại được.

/pm

##### §5 Discussion (PL + MS, khoảng 1 trang)

**Nguyên liệu:** §4 (đã chốt), `evidence-table-merged.md` để so với prior work, một mẫu case sai từ `results/full_llm_output.csv`. MS viết bản đầu (hiểu dữ liệu nhất), PL bổ sung góc nhìn và soát mạch lập luận. **Viết khi:** Tuần 9, ngày 5.

| Mục | Nội dung | Câu mở gợi ý |
| --- | --- | --- |
| 5.1 Giải thích finding chính | Vì sao ra kết quả này? Xem 10-20 case sai nhất, gán nhãn nguyên nhân, lập bảng tần suất. Không lặp lại số ở §4. | “A closer look at the 20 lowest-scoring cases suggests that…” |
| 5.2 So với prior work | Cùng chiều hay ngược chiều với paper trong evidence table? Chỉ so con số trực tiếp khi cùng dataset, cùng cách chấm (scorer và version); khác thì nêu khác ở đâu và chỉ so định tính. Không dùng con số của paper khác như một hằng số để kiểm định hay để tuyên bố “cao hơn”. | “Consistent with [A], the model rarely produced compilable tests for classes with external dependencies; a direct numeric comparison is not meaningful because [A] used a different benchmark and scorer.” |
| 5.3 Implications | Nên dùng approach này không, và trong điều kiện nào; hàm ý với researcher và practitioner | “These results suggest that practitioners can … when …” |
| 5.4 Kết quả bất ngờ (nếu có) | Điều không dự đoán được và giả thuyết giải thích | “Unexpectedly, …” |
| 5.5 Bài học khi chạy (nếu có) | Điều gặp khi chạy thực nghiệm mà nhóm khác nên biết: lỗi API, dữ liệu, chi phí, chỗ lệch so với proposal (lấy từ `notes.md`, không lặp §3). Wohlin et al. 2024, mục 12.1, tr. 189: phần kết luận nêu cả outcomes, problems và deviations from the plans | “During the runs, we found that …” |

> [!NOTE]
> **Ví dụ minh họa**
>
> > [!NOTE]
> > **Ví dụ minh họa.** “The gap between the two approaches concentrates in functions with nested conditionals (18 of the 25 lowest scores). This pattern suggests that the model struggles to enumerate branches, which may explain why the coverage-oriented baseline performs closer on simple functions.” Chú ý các từ thận trọng: *suggests*, *may*, *is consistent with*.

**Checklist:** câu đầu mỗi đoạn nêu cách giải thích hoặc ý nghĩa của phát hiện, không mở bằng chuỗi “A found…, B reported…”; mọi giải thích là giả thuyết có căn cứ (số case, pattern), không khẳng định nhân quả; có so sánh cụ thể với ít nhất 2 paper (so chiều kết quả; chỉ so con số khi cùng dataset và scorer); không bác bỏ H0 thì viết “chưa thấy khác biệt” (H0 không bao giờ được “chấp nhận”: Wohlin et al. 2024, mục 9.2, tr. 117), chỉ viết “tương đương” khi đã chạy TOST với lề chốt trong proposal (nâng cao, RBL-3 §6); kết quả âm tính được phân tích chứ không xin lỗi (biết approach X không hiệu quả trong setting Y vẫn có giá trị).

**Cần giải thích?** [📖 So với prior work](#ly-so-prior-work) · [📖 Từ thận trọng, không khẳng định nhân quả](#ly-quy-tac-claim) · [📖 “Chưa thấy khác biệt” và TOST](#ly-power) · [📖 Câu mô tả và câu thông điệp](#ly-cau-dau-doan)

> [!WARNING]
> **Lỗi hay gặp:** chép lại số của §4; khẳng định nhân quả không có bằng chứng (“because the model is bad at logic”); bỏ qua kết quả trái với kỳ vọng; không so với prior work; hàm ý vượt quá dữ liệu (“LLMs will replace testers”).

##### §6 Threats to Validity (RW, khoảng 0.5-1 trang)

**Nguyên liệu:** bảng threat trong `proposal.md`, `notes.md` (các sự cố đã gặp), phần deviation ở §3. **Viết khi:** Tuần 9, ngày 5.

| Loại | Câu hỏi cần trả lời | Ví dụ threat và mitigation (minh họa) |
| --- | --- | --- |
| 6.1 Internal | Yếu tố nào khác ngoài approach có thể gây kết quả? | Kết quả LLM không tất định giữa các lần chạy. Mitigation: chạy lặp 3 lần và báo trung vị; ghi lại seed và version. |
| 6.2 External | Kết quả tổng quát ra ngoài dataset và model này được không? | Chỉ thử trên hàm Java. Mitigation: nêu rõ phạm vi, không khái quát sang ngôn ngữ khác. |
| 6.3 Construct | Metric có đo đúng thứ cần đo không? | Dữ liệu benchmark có thể đã nằm trong dữ liệu huấn luyện (contamination). Mitigation: kiểm tra một mẫu đối chiếu với nguồn công khai. Metric trùng đúng điều prompt đã yêu cầu thì đo việc tuân lệnh, không đo chất lượng (cần mẫu chấm tay); cosine/SBERT không phân biệt phủ định, con số, thứ tự. |
| 6.4 Conclusion | Kiểm định có phù hợp và đủ mạnh không? | N nhỏ ở nhóm con. Mitigation: nhóm con đã đăng ký trước trong proposal; báo effect size cùng p. |

**Checklist:** mỗi loại 1-2 threat; mỗi threat gồm **ba phần**: nó là gì và ảnh hưởng gì đến kết luận, nhóm đã **làm gì** để giảm (hành động cụ thể đã thực hiện), và phần rủi ro còn lại. Với thực nghiệm LLM, luôn xét: tính không tất định, model version có thể ngừng hỗ trợ, khả năng contamination. Phần tìm và chọn paper cho §2 cũng có threat riêng: lấy 1–2 gạch từ mục “Hạn chế của review này” trong `team-synthesis/prisma-team.md` (độ phủ nguồn, chỉ tiếng Anh, thiên lệch công bố, bài không có full-text).

**Cần giải thích?** [📖 Bốn loại threat ứng với mục nào](#ly-validity) · [📖 Tính không tất định](#ly-khong-tat-dinh) · [📖 Metric không tự xác nhận, contamination](#ly-metric-ngoai)

> [!WARNING]
> **Lỗi hay gặp:** threat chung chung (“dataset nhỏ”) mà không nói hệ quả; mitigation là ý định (“sẽ mở rộng sau”) thay vì hành động đã làm; bỏ trống loại Conclusion; liệt kê threat rồi kết luận “không ảnh hưởng”.

> [!NOTE]
> **Paper thật viết §6 thế nào.** Một mối đe doạ đi cùng hành động giảm thiểu cụ thể.
> 
> | Vai trò | Trích nguyên văn (tiếng Anh) | Nguồn |
> | --- | --- | --- |
> | Mối đe doạ + cách giảm | *“Additionally, to limit nondeterminism, we configured all models with a low temperature setting (0.1), aiming to make the generation process as deterministic as possible.”* | [B] tr. 10 |

/pm

---

## PHẦN 5: TOÀN VĂN QUY CHUẨN & MA TRẬN PHÂN LOẠI THẤT BẠI

### 5.1 Phân Loại Thất Bại & Taxonomy Xử Lý Lỗi Hạ Tầng
Trong quá trình thực nghiệm gọi mô hình LLM, nhóm bắt buộc phải phân loại và đếm riêng biệt các loại thất bại (Failure Taxonomy) thay vì gộp chung vào tỷ lệ đoán sai:
1. **Lỗi API (`api_error`):** Lỗi kết nối HTTP (429 Rate Limit, 500/503 Service Unavailable, Connection Reset). Xử lý: Áp dụng chiến lược exponential backoff retry tối đa 3–5 lần trước khi gắn nhãn `INVALID`.
2. **Lỗi Định Dạng (`parse_error`):** Mô hình trả về văn bản không tuân thủ cấu trúc JSON RFC 8259, thiếu các trường bắt buộc, hoặc Markdown codeblock bị cắt cụt.
3. **Lỗi Hạ Tầng Thao Tác (`harness_error`):** Lỗi môi trường sandbox, timeout khi thực thi kiểm thử Docker, thiếu tài nguyên bộ nhớ hoặc đĩa cứng.
4. **Lỗi Cắt Cụt Token (`length_truncation`):** `finish_reason = length`, mô hình vượt quá ngưỡng `max_tokens` đã cấu hình.

### 5.2 Khóa Mẫu Số Phân Tích & Nguyên Tắc Không Bỏ Rơi Dữ Liệu
- Mẫu số tổng của nghiên cứu phải được khóa cố định theo số lượng lượt gọi dự kiến ($N \times K$).
- Báo cáo rõ ràng:
  - $N_{\text{dự kiến}}$: Tổng số lượt gọi theo thiết kế proposal.
  - $N_{\text{hợp lệ}}$: Số lượt gọi trả về kết quả hợp lệ để đưa vào kiểm định thống kê.
  - Tỷ lệ $\text{INVALID} = \frac{N_{\text{INVALID}}}{N_{\text{dự kiến}}} \times 100\%$.
- Nếu tỷ lệ $\text{INVALID} > 20\%$, dừng phân tích chính và làm thủ tục Amendment với Giảng viên hướng dẫn.
