# TOÀN BỘ THÔNG TIN LỘ TRÌNH 10 TUẦN & TÀI LIỆU HỌC THUẬT TUẦN 10 (SWT302)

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
2. [Phần 2: Kế Hoạch Hành Động Chi Tiết Tuần 10 (D5 - Hoàn Thiện, Kiểm AI & Trình Bày)](#phan-2-ke-hoach-hanh-dong-chi-tiet-tuan-10-d5---hoan-thien-kiem-ai--trinh-bay)
   - 2.1 Mục tiêu và các mốc thời gian cốt tử
   - 2.2 Hoạt động trong lớp (In-Class Activities & Bảo vệ Q&A)
   - 2.3 Phân công vai trò ngoài lớp chi tiết (PL, DG, LR, MS, RW)
   - 2.4 Danh mục sản phẩm giao nộp bắt buộc (Deliverables D5)
   - 2.5 Cổng kiểm soát chất lượng (Quality Gate) & Tiêu chuẩn nghiệm thu
   - 2.6 Nguyên tắc sử dụng AI & Cạm bẫy hay gặp (Common Pitfalls)
3. [Phần 3: Toàn Văn Tài Liệu RBL-5a · Báo Cáo, Trình Bày & Quản Trị Nghiên Cứu](#phan-3-toan-van-tai-lieu-rbl-5a--bao-cao-trinh-bay--quan-tri-nghien-cuu)
   - 3.1 Quản lý mã nguồn, Overleaf và tính tái lập (Reproducibility)
   - 3.2 Từ khóa chuẩn IEEE Thesaurus
   - 3.3 Quy tắc bình duyệt (Internal Peer Review)
4. [Phần 4: Toàn Văn Tài Liệu RBL-5b · Kiểm Tra Văn Phong AI và Đạo Văn](#phan-4-toan-van-tai-lieu-rbl-5b--kiem-tra-van-phong-ai-va-dao-van)
   - 4.1 Quy trình 4 bước kiểm tra và xử lý văn phong AI
   - 4.2 Nhóm 2A: Dấu hiệu văn phong AI (AI Tone & Style Slop)
   - 4.3 Nhóm 2B: Dấu hiệu cấu trúc câu (Syntactic Patterns)
   - 4.4 Nhóm 2C: Dấu hiệu nội dung (Content & Superficiality)
   - 4.5 Nhóm 2D: Ký tự, định dạng và dấu vết công cụ (Artifacts & Format Clues)
   - 4.6 Nhóm 2E: Nguồn dẫn và lập luận (Citation Integrity & Hallucinations)
5. [Phần 5: Toàn Văn Tài Liệu Hướng Dẫn Viết Bài Báo Tuần 10 (GUIDE 10)](#phan-5-toan-van-tai-lieu-huong-dan-viet-bai-bao-tuan-10-guide-10)
   - 5.1 Bảng tiến độ hoàn thiện bản cuối (D5)
   - 5.2 Hướng dẫn chi tiết Abstract (PL, khoảng 150 từ, viết sau cùng)
   - 5.3 Hướng dẫn chi tiết §7 Conclusion (RW, khoảng 0.5 trang)
   - 5.4 Đối chiếu và khóa tính nhất quán số liệu Abstract – §4 – §5
   - 5.5 Chuẩn bị Slide thuyết trình 10–12 phút & Chiến lược trả lời phản biện Q&A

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

## PHẦN 2: KẾ HOẠCH HÀNH ĐỘNG CHI TIẾT TUẦN 10 (D5 - HOÀN THIỆN, KIỂM AI & TRÌNH BÀY)

> **Tên tuần:** Hoàn thiện, kiểm AI & trình bày  
> **Chỉ đạo học thuật:** RBL-5 · AI Writing Check · slide 10–12 phút  
> **Hạn nộp sản phẩm:** **D5 · paper cuối + slide + repo**  
> **Mục tiêu cốt tử:** Nộp paper cuối, slide trình bày và repo đầy đủ; mỗi thành viên bảo vệ được toàn bộ nghiên cứu.

---

### 2.1 Hoạt động trong lớp (In-Class Activities & Bảo vệ Q&A)
- Trình bày 10–12 phút, mỗi thành viên trả lời phần mình viết
- Câu hỏi thường gặp: vì sao dataset này, vì sao metric này, kết quả âm tính nghĩa là gì, làm lại sẽ đổi gì

---

### 2.2 Phân công vai trò ngoài lớp chi tiết (Out-of-Class Work Allocation)
- Ngày 1: RW viết §7 Conclusion (future work cụ thể); PL viết Abstract sau cùng (5 câu, có số)
- Ngày 1–2: PL review tổng thể, sửa nhất quán số liệu Abstract – §4 – §5
- Ngày 2–3: AI Writing Check để khoanh vùng đoạn cần đọc lại; ghi paper/quality/ai_check_log.md; kiểm citation và đạo văn
- Viết lại đoạn được đánh dấu theo quy trình 4 bước; kiểm citation density và số liệu
- Ngày 3–4: slides_final.pptx + pdf, rehearse ≥ 1 lần; tải project Overleaf (Source) commit vào GitHub

#### Cơ cấu phân nhiệm 5 vai trò chuyên trách trong Tuần 10:
1. **PL (Project Lead):** Chấp bút hoàn thiện phần Abstract sau cùng (chính xác 5 câu kinh điển, bắt buộc có số liệu định lượng); chủ trì rà soát đối chiếu nhất quán số liệu giữa Abstract, §4 và §5; điều phối thiết kế và tổng duyệt slide báo cáo; phân công trả lời Q&A.
2. **DG (Data Guardian):** Rà soát toàn bộ thư mục dữ liệu `data/`; kiểm tra file `data/raw/README.md` khai báo đầy đủ nguồn gốc và giấy phép (license); đảm bảo tuyệt đối không có file dữ liệu nào $> 100$ MB hoặc thông tin nhạy cảm; đóng gói dataset tái lập.
3. **LR (Lead Researcher / Tool Runner):** Hoàn thiện và đóng gói mã nguồn thực nghiệm; dọn dẹp sạch sẽ toàn bộ API keys, token bí mật, file `.env`, tệp tạm `__pycache__`; viết hướng dẫn tái lập thực nghiệm từng bước trong `README.md`; kiểm tra chạy script tái lập từ môi trường rỗng.
4. **MS (Methodologist & Statistician):** Chạy kiểm tra "Restart & Run All" trên toàn bộ Jupyter Notebooks đảm bảo không lỗi runtime; đối chiếu mọi con số thống kê ($p$-value, effect size, confidence interval) giữa notebook với text và bảng trong paper; hỗ trợ chuẩn bị các câu trả lời chuyên sâu về thống kê cho phần Q&A.
5. **RW (Research Writer):** Chấp bút hoàn thiện toàn văn §7 Conclusion (nêu bật hạn chế thực tế và định hướng phát triển tương lai cụ thể, không viết chung chung); rà soát toàn bộ văn bản theo bộ tiêu chuẩn RBL-5b; thực hiện AI Writing Check và lập nhật ký `paper/quality/ai_check_log.md`; biên dịch toàn văn ra `paper_final.pdf` (6–8 trang chuẩn IEEE/ACM).

---

### 2.3 Danh mục sản phẩm giao nộp bắt buộc (Deliverables D5)
- `paper/output/paper_final.pdf + LaTeX source`
- `presentation/slides_final.pptx + .pdf`
- `paper/quality/ai_check_log.md`
- `Repo GitHub đủ commit history từ RBL-1 đến RBL-5, README cách reproduce`

---

### 2.4 Cổng kiểm soát chất lượng (Quality Gate) & Tiêu chuẩn nghiệm thu
- Mọi số trong Abstract, §4, §5 khớp nhau và khớp notebook
- Đoạn được công cụ đánh dấu đã được đọc lại và viết lại nếu máy móc; không dùng riêng % làm căn cứ kết luận
- Repo không có API key, .env, file > 100 MB; data/raw có README nguồn và license
- paper_final.pdf compile được; 6–8 trang không tính References

---

### 2.5 Nguyên tắc sử dụng AI & Cạm bẫy hay gặp (Common Pitfalls)
> [!IMPORTANT]
> **Chính sách sử dụng AI (AI Policy):**  
> Khai báo cách dùng AI. Công cụ phát hiện AI không hoàn hảo, có thể báo sai: dùng để khoanh vùng, còn kết luận dựa trên nội dung, dấu hiệu văn phong và lịch sử commit.

#### 3 Cạm bẫy chết người cần tránh tuyệt đối:
- ⚠️ **Chỉ chạy một công cụ rồi kết luận**
- ⚠️ **Sửa số ở Abstract mà không cập nhật §4**
- ⚠️ **Một người hiểu cả bài, người khác không trả lời được Q&A**

---

## PHẦN 3: TOÀN VĂN TÀI LIỆU RBL-5a · BÁO CÁO, TRÌNH BÀY & QUẢN TRỊ NGHIÊN CỨU

### RBL-5a · Báo cáo và trình bày

**3 mục** · theo trình tự
Mở tất cảThu gọn tất cả

> [!NOTE]
> **Slide trình bày (khoảng 2 giờ)01**
>
> File `presentation/slides_final.pptx` + `.pdf`, 10–12 phút.
> 
> 
> 
> 
> | Slide | Nội dung | Thời gian |
> | --- | --- | --- |
> | 1 | Tiêu đề + thành viên | 30 giây |
> | 2 | Vấn đề thực tế (không phải kỹ thuật) | 1 phút |
> | 3 | GAP + RQ + H0/H1 + kết quả chính trong một câu | 1.5 phút |
> | 4 | Dataset + Pipeline (sơ đồ) | 1.5 phút |
> | 5 | Metric + kiểm định | 1 phút |
> | 6–7 | Results (bảng + figures) | 3 phút |
> | 8 | Discussion + limitations | 1.5 phút |
> | 9 | Conclusion + future work | 1 phút |
> 
> 
> 
> 
> 1 slide = 1 ý chính; bảng kết quả tối đa 5 dòng, in đậm dòng quan trọng nhất; số hiển thị to. Nêu ý chính sớm: với người nghe, biết ý chính ngay từ đầu càng có giá trị hơn so với người đọc bài (Booth et al. 2024, tr. 303 bản PDF). Ghi chú nói chỉ gồm từ khoá hoặc câu khẳng định ngắn, không viết cả bài đọc; tiêu đề slide kết quả là câu thông điệp, không phải nhãn chủ đề (cùng nguồn, mục 16.2, tr. 337–339 bản PDF). Không chỉ dùng màu để phân biệt hai điều kiện trong biểu đồ: thêm kiểu nét, ký hiệu hoặc nhãn trực tiếp. **Chuẩn bị Q&A:** mỗi thành viên giải thích được phần mình viết và trả lời: vì sao chọn dataset này? vì sao metric này? kết quả âm tính có ý nghĩa gì? nếu làm lại sẽ đổi gì?

> [!NOTE]
> **Tra deadline và chọn nơi nộp02**
>
> Nơi nộp đã chọn ở Tuần 8 dùng bảng tra deadline và hạng venue (mục **Thiết lập Overleaf**, RBL-5a Tuần 8). Trước khi hoàn thiện bản cuối, kiểm lại:
> 
> 
> 
> - Mở lại **CFP chính thức**: deadline còn đúng, đổi giờ AoE sang giờ Việt Nam (23:59 AoE ngày D = 18:59 ngày D+1).
> - Đúng template, số trang, yêu cầu double-blind và phí của venue.
> - Venue đã lỡ hạn hoặc đổi điều kiện: chọn lại theo bảng ở Tuần 8 và gửi giảng viên duyệt trước khi đổi template.
> 
> 
> 
> [📖 Đọc deadline cho đúng](#ly-deadline) [📖 Hạng venue](#ly-venue-hang)

> [!NOTE]
> **Checklist cuối cùng trước khi nộp03**
>
> - ☐ 6–8 trang (không tính References), theo template venue
> - ☐ Đã đối chiếu lại deadline (giờ AoE), số trang và yêu cầu trong CFP chính thức của venue
> - ☐ §3 có model version chính xác, prompt nguyên văn, số lần chạy lặp
> - ☐ §4 mỗi RQ có metric, p-value chính xác, effect size, khoảng tin cậy 95%, N (số mục, không phải số response)
> - ☐ Mọi claim về prior work có citation; mọi entry có DOI; style trích dẫn đúng template venue; có trích dẫn gốc cho mọi model, công cụ, metric và dataset đã dùng (vd. Qwen2.5, SBERT, Defects4J)
> - ☐ §3 có ngày truy cập model; Abstract có cả kết quả bất lợi; không có câu “tương đương” nếu chưa chạy TOST
> - ☐ Mọi figure có title, nhãn trục, N, ≥ 300 DPI; số §4 khớp `full_analysis.ipynb`
> - ☐ `paper_final.pdf` compile được, LaTeX source đã tải về và commit
> - ☐ Slide: đã rehearse ≥ 1 lần; slide 2 mở bằng vấn đề thực tế, không phải “AI is…”
> - ☐ Repo Private (đã thêm giảng viên): commit history đủ RBL-1 đến RBL-5; README ở root mô tả đề tài và cách reproduce; `data/raw/` có README nguồn; không có API key, `.env`, `__pycache__/`
> - ☐ `paper/claims.md`: mọi claim chính ở §1, §5, §7, Abstract có Evidence và Warrant
> - ☐ Có mục Conflict of Interest trước References (“The authors declare no conflict of interest.” nếu không có); mọi tác giả đã xác nhận bản cuối trong `team-synthesis/authorship.md`
> - ☐ Có câu **Data availability** trước References; gói tái lập (Zenodo hoặc figshare, bản ẩn danh nếu mù đôi) đã tạo; phần không chia sẻ được ghi lý do
> - ☐ Mọi tác giả hiểu và chịu trách nhiệm về toàn bộ bài (kể cả phần người khác viết); người không đủ tiêu chí tác giả ghi ở Acknowledgments; đã chạy kiểm AI và đạo văn từ ngày 1 Tuần 10 và còn ≥ 48 giờ để sửa

---

## PHẦN 4: TOÀN VĂN TÀI LIỆU RBL-5b · KIỂM TRA VĂN PHONG AI VÀ ĐẠO VĂN

### RBL-5b · Kiểm tra văn phong AI và đạo văn

**6 mục** · theo trình tự
Mở tất cảThu gọn tất cả

**Áp dụng:** trước khi nộp báo cáo cuối (Tuần 10). **Mục đích:** tránh các dấu hiệu văn bản do AI viết và giữ đúng giọng văn nghiên cứu.

> [!NOTE]
> Dùng AI để hỗ trợ viết là chấp nhận được; nộp văn bản AI viết nguyên văn là vi phạm. Nhóm phải **khai báo** cách dùng AI ở cuối báo cáo (dùng ở đâu, công cụ nào, đã tự kiểm chứng thế nào) và giữ lịch sử các bản nháp. [📖 Vì sao phải khai báo và giữ bản nháp](#ly-khai-bao-ai)

**Sơ đồ toàn cảnh RBL-5b.** Đọc từ trên xuống: cột giữa cho biết vì sao làm bước đó, cột phải cho biết làm thế nào và nộp gì. Chi tiết từng bước ở bên dưới.

Áp dụng trước khi nộp báo cáo cuối (Tuần 10). Dùng AI để hỗ trợ viết là chấp nhận được; nộp văn bản AI viết nguyên văn
là vi phạm. Nhóm phải khai báo cách dùng AI ở cuối báo cáo và giữ lịch sử các bản nháp.
Bước (ai, khi nào)
Ý nghĩa: vì sao làm
Làm thế nào, nộp gì

1 · Sửa từ ý lớn xuống: mạch
RQ → Method → Results → Claim
PL và người viết từng section · ngày
2 Tuần 10
Mạch RQ, Method, Results, Claim phải
khớp trước khi chỉnh câu chữ.
Đọc cả bài theo chuỗi đó;
paper/claims.md khớp bài.

2 · Sửa câu chữ theo dấu hiệu
văn phong, cấu trúc, nội dung
từng người, section của mình · ngày
2–3
Bỏ dấu hiệu do AI để lại; viết lại từ ý
của mình.
Viết lại đoạn từ bản tóm tắt một
câu, thêm số liệu hoặc paper cụ
thể. Bản nháp trên Overleaf.

3 · Kiểm citation và số liệu
PL · ngày 3
Mọi claim về prior work phải có trích
dẫn; số liệu phải truy được về notebook.
Mỗi claim có \cite{}; số ở §4 đối
chiếu full_analysis.ipynb.

4 · Chạy công cụ phát hiện AI
và kiểm đạo văn, ghi log,
khai báo AI
PL · ngày 3
Công cụ chỉ khoanh vùng đoạn cần đọc
lại; người đọc và giải trình, không dựa
riêng một số %.
Ghi mọi section vào
ai_check_log.md; khai báo dùng AI ở
cuối báo cáo.

Hai loại kiểm tra, phải làm cả hai
Kiểm văn phong AI (khoanh vùng đoạn đọc lại) và kiểm đạo văn (sao chép nguồn khác). Chưa có công cụ thì xin giảng
viên.

Xong khi: mọi section có dòng trong ai_check_log.md · đoạn bị đánh dấu đã đọc lại (viết lại hoặc có giải trình và lịch
sử bản nháp) · kiểm đạo văn đã chạy hoặc đã xin giảng viên · khai báo AI nằm cuối báo cáo.

**Cách đọc:** làm lần lượt 4 bước bên dưới. Gặp từ hay lý do chưa rõ thì bấm **📖** để xem phần giải thích ở RBL-0 trong khung bên phải, xem xong bấm **✕** để đóng. Mục **▸** chứa mẫu file hoặc code thì gập sẵn, mở khi cần. 

| # | Việc | Khi nào | Ai | Nộp / cập nhật |
| --- | --- | --- | --- | --- |
| 1 | Sửa từ ý lớn xuống: mạch RQ → Method → Results → Claim (Phần 3, bước 1) | ngày 2 Tuần 10 | PL + người viết từng section | `paper/claims.md` khớp bài |
| 2 | Sửa câu chữ theo dấu hiệu văn phong, cấu trúc, nội dung (Phần 2, Phần 4) | ngày 2–3 | từng người, section của mình | bản nháp đã sửa trên Overleaf |
| 3 | Kiểm citation và số liệu (Phần 3, bước 3–4) | ngày 3 | PL | mọi claim về prior work có `\cite{}`; số §4 truy được về notebook |
| 4 | Chạy công cụ phát hiện AI và kiểm đạo văn, ghi log, viết khai báo AI (Phần 1, Phần 3 bước 5) | ngày 3 | PL | `paper/quality/ai_check_log.md` |

**Chỉ hoàn tất khi:** mọi section có dòng trong `ai_check_log.md`, đoạn bị đánh dấu đã đọc lại (viết lại hoặc có giải trình + lịch sử bản nháp), kiểm đạo văn đã chạy hoặc đã xin giảng viên, và phần khai báo AI nằm cuối báo cáo.

> [!NOTE]
> **Phân biệt hai loại kiểm tra: phải làm cả hai01**
>
> |  | AI Writing Check | Plagiarism Check |
> | --- | --- | --- |
> | Kiểm gì | Văn bản có dấu hiệu do AI tạo ra không | Văn bản có sao chép từ nguồn khác không |
> | Công cụ | SciSpace, ZeroGPT, GPTZero, Copyleaks | Turnitin, iThenticate, Copyleaks (thường do nhà trường/giảng viên cung cấp) |
> | Vi phạm khi | Nộp văn bản AI viết nguyên văn | Copy từ paper mà không cite đúng cách |
> 
> 
> 
> 
> **Về đạo văn:** [📖 Hai kiểm tra khác nhau ở đâu, vì sao cite chưa đủ](#ly-ai-vs-dao-van)
> 
> 
> 
> 
> - Trích dẫn phải dùng `\cite{}` **và** diễn giải lại bằng lời của mình.
> - Copy nguyên câu, dù có `\cite{}`, vẫn là đạo văn.
> - Muốn giữ nguyên câu thì đặt trong dấu ngoặc kép và ghi rõ là trích dẫn.

> [!NOTE]
> **Phần 1: Công cụ phát hiện AI: dùng đúng cách02**
>
> > [!WARNING]
> > **Công cụ phát hiện AI không hoàn hảo**: kết quả chỉ dùng để **khoanh vùng đoạn cần đọc lại**, không dùng riêng một con số % làm căn cứ kết luận đạt hay không đạt. Kết luận dựa trên nội dung, dấu hiệu văn phong (Phần 2) và lịch sử bản nháp/commit. [📖 Vì sao công cụ báo sai và bỏ sót](#ly-gioi-han-ai-detector)
> 
> 
> 
> 
> > [!NOTE]
> > **Bốn công cụ phát hiện AI (địa chỉ, đặc điểm)**
> >
> > > [!NOTE]
> > > | Công cụ | Địa chỉ | Đặc điểm |
> > > | --- | --- | --- |
> > > | SciSpace | typeset.io/ai-detector | Chuyên cho văn bản học thuật |
> > > | ZeroGPT | zerogpt.com | Phát hiện từng đoạn |
> > > | Copyleaks | copyleaks.com/ai-content-detector | Kết quả chi tiết theo câu, có free tier |
> > > | GPTZero | gptzero.me | Phổ biến, free tier giới hạn |
> 
> 
> 
> 
> **Cách dùng:**
> 
> 
> 
> 
> 1. Chạy **từng section** (không dán cả paper cùng lúc). Chỉ dán văn bản của nhóm; **không dán dữ liệu cá nhân hoặc API key**, và cân nhắc việc bản thảo chưa công bố được tải lên dịch vụ bên thứ ba.
> 2. Chạy qua ≥ 2 công cụ. Đoạn cả hai đều đánh dấu thì đọc lại và viết lại nếu thấy máy móc. [📖 Vì sao ≥ 2 công cụ, từng section](#ly-gioi-han-ai-detector)
> 3. Ghi kết quả (% theo section của từng công cụ + ngày) vào `paper/quality/ai_check_log.md`.
> 
> 
> 
> 
> | % của section (lấy công cụ cho giá trị cao hơn, không tính trung bình) | Cách hiểu | Hành động |
> | --- | --- | --- |
> | < 20% | Ít dấu hiệu | Vẫn kiểm văn phong (Phần 2) |
> | 20–50% | Cần đọc lại | Đọc kỹ các đoạn được đánh dấu; viết lại đoạn máy móc |
> | > 50% | Cần xem xét kỹ | Đọc toàn bộ section, đối chiếu bản nháp; nếu đúng là văn bản máy móc thì viết lại từ đầu. Nếu do nhóm tự viết, ghi giải trình và đính kèm lịch sử bản nháp |

> [!NOTE]
> **Phần 2: Dấu hiệu văn bản AI cần tránh03**
>
> Năm nhóm dấu hiệu: văn phong (2A), cấu trúc câu (2B), nội dung (2C), ký tự và định dạng (2D), nguồn dẫn và lập luận (2E). 2A, 2C và 2D có thêm một đoạn trước-sau để đối chiếu. [📖 Vì sao các dấu hiệu này là vấn đề](#ly-dau-hieu-ai)
> 
> 
> 
> 
> ##### 2A. Văn phong
> 
> 
> 
> 
> > [!NOTE]
> > **2A: 8 dấu hiệu văn phong và ví dụ trước-sau**
> >
> > | Dấu hiệu | Ví dụ | Viết lại thế nào |
> > | --- | --- | --- |
> > | Mở đầu sáo rỗng | “In the rapidly evolving landscape of artificial intelligence…” | Bắt đầu bằng vấn đề cụ thể có số liệu và nguồn |
> > | Tính từ thổi phồng | “groundbreaking”, “revolutionary”, “remarkable” | Dùng số liệu: “increases F1 by 12 percentage points” |
> > | Liệt kê máy móc | “Firstly… Secondly… Thirdly…” | Viết đoạn liền mạch |
> > | Kết luận chung chung | “In conclusion, this paper has demonstrated…” | Nêu finding cụ thể kèm số |
> > | Cụm đệm rườm rà (filler) | “It is worth noting that…”, “It is important to highlight…” | Viết thẳng: “Notably, our results differ from…” Không nhầm với từ thận trọng có chủ đích (*suggests*, *may*): hedge loại đó nên giữ khi dữ liệu chưa đủ để khẳng định chắc (Booth et al. 2024, mục 6.3.2). |
> > | Đối xứng mơ hồ | “While A has advantages, it also has disadvantages” | Nêu cụ thể ưu và nhược điểm là gì |
> > | Từ vựng “ưa thích” của LLM | “delve into”, “underscore”, “pivotal”, “multifaceted”, “tapestry”, “in the realm of”, “leverage”, “showcase”, “foster” | Dùng động từ cụ thể: “use”, “show”, “compare”, “measure”. Một từ lẻ không sao; cả đoạn dày các từ này thì viết lại |
> > | Công thức đối lập | “This is not just a tool, but a paradigm shift”; “not only X but also Y” lặp nhiều lần | Bỏ vế phủ định, nêu thẳng điều nhóm đã làm hoặc đo được |
> > 
> > 
> > 
> > > [!WARNING]
> > > **✘ Chưa tốt**
> > > “In the rapidly evolving landscape of software engineering, large language models have emerged as a groundbreaking paradigm. Firstly, they generate tests. Secondly, they save time. It is worth noting that a significant portion of developers now rely on them.”
> > 
> > 
> > 
> > > [!NOTE]
> > > **✔ Tốt hơn**
> > > “Three of the five studies we reviewed [A, B, C] use LLMs to generate unit tests, and two of them report shorter writing time. In a survey of 400 developers, 38% used an LLM for testing at least weekly [D].”
> > > *Bỏ mở đầu sáo rỗng, tính từ thổi phồng, “Firstly/Secondly”, “It is worth noting”, “a significant portion”.*
> > 
> > 
> > Tô vàng = chỗ đã sửa. Tên paper [A], [B] và mọi con số trong ví dụ là giả định để thấy cấu trúc, không dùng làm số liệu tham khảo.
> 
> 
> 
> 
> ##### 2B. Cấu trúc câu
> 
> 
> 
> 
> > [!NOTE]
> > **2B: 5 dấu hiệu cấu trúc câu và cách sửa**
> >
> > | Dấu hiệu | Sửa |
> > | --- | --- |
> > | Bị động nhiều: “It was found that… It was observed that…” | Dùng chủ động: “Our results show…”, “We observe…” |
> > | Câu quá dài và quá trau chuốt | Cắt thành 2 câu ngắn |
> > | Transition cứng nhắc (“Furthermore,”, “Moreover,” đầu mỗi câu) | Dùng thưa hơn hoặc viết liền |
> > | Tránh số cụ thể: “a significant portion”, “a large number of” | Ghi số thật: “63% of…” |
> > | Luôn liệt kê đủ ba ý (“X, Y, and Z”) và câu cuối mỗi đoạn nhắc lại ý vừa nói (“Overall, …”, “Thus, …”) | Liệt kê đúng số ý có thật (hai hoặc bốn cũng được); bỏ câu nhắc lại, hoặc thay bằng hệ quả mới của đoạn |
> 
> 
> 
> 
> ##### 2C. Nội dung
> 
> 
> 
> 
> > [!NOTE]
> > **2C: 5 dấu hiệu nội dung, cách phát hiện và ví dụ trước-sau**
> >
> > | Dấu hiệu | Cách phát hiện |
> > | --- | --- |
> > | Claim không có citation (“Studies have shown that…”) | Tìm cụm “shown that”, “research suggests”: mỗi chỗ phải có `\cite{}` |
> > | Số liệu không tìm được nguồn | Mỗi số trong §4 truy được về một ô trong `full_analysis.ipynb` |
> > | Related work tóm tắt sai paper | Đối chiếu từng câu với abstract gốc |
> > | Tài liệu tham khảo không có thật hoặc sai chi tiết (tác giả, năm, venue, DOI); entry nhìn rất đúng khuôn | Mở từng DOI/URL trong `references.bib`; không có DOI thì gõ tên paper vào Semantic Scholar hoặc Google Scholar. Không tìm thấy thì bỏ entry, không đoán |
> > | Future work quá chung (“explore more datasets”) | Viết cụ thể: “evaluate GPT-4o on domain-specific datasets such as …” |
> > 
> > 
> > 
> > > [!WARNING]
> > > **✘ Chưa tốt**
> > > “Studies have shown that LLMs can generate high-quality tests. Research suggests that they outperform traditional tools.”
> > 
> > 
> > 
> > > [!NOTE]
> > > **✔ Tốt hơn**
> > > “[A] and [B] report line coverage of 55–80% for LLM-generated tests on Defects4J functions \cite{A,B}; [C] found lower mutation scores than EvoSuite on the same benchmark \cite{C}.”
> > > *Mỗi “studies have shown” được thay bằng tên paper, con số và `\cite{}`; kết quả trái chiều cũng được nêu.*
> > 
> > 
> > Tô vàng = chỗ đã sửa. Tên paper [A], [B] và mọi con số trong ví dụ là giả định để thấy cấu trúc, không dùng làm số liệu tham khảo.
> 
> 
> 
> 
> ##### 2D. Ký tự, định dạng và dấu vết còn sót
> 
> 
> 
> 
> > [!NOTE]
> > **2D: 6 dấu hiệu ký tự, định dạng, dấu vết còn sót và ví dụ trước-sau**
> >
> > | Dấu hiệu | Cách phát hiện | Sửa |
> > | --- | --- | --- |
> > | **Gạch ngang dài (—) hoặc `--`** dùng làm dấu ngắt giữa câu, nhiều lần mỗi trang | Tìm “—” và “--” trong cả project; từ 3 chỗ mỗi trang là dày | Thay bằng dấu phẩy, dấu ngoặc đơn hoặc tách thành hai câu. Trong LaTeX, `--` là gạch cho khoảng số (`55--80`), không dùng làm dấu ngắt câu |
> > | Ký tự lấy thẳng từ chat: nháy cong “ ” ‘ ’, “…”, “≥”, “→”, “×”, khoảng trắng lạ | Compile ra nháy sai chiều, hoặc Overleaf báo *Unicode character not set up* | Dùng ký hiệu LaTeX: ```chữ''` cho nháy kép, `\ldots`, `$\geq$`, `$\rightarrow$`, `$\times$` |
> > | Ký hiệu Markdown còn sót: `**đậm**`, `## tiêu đề`, bảng `\|---\|`, gạch đầu dòng `- ` | Ctrl+F trong Overleaf: `**`, `##`, `\|--` | Dùng `\textbf`, `\section`, `tabular`, `itemize` |
> > | Biểu tượng và emoji (✅ ✔ ➜ 🚀 ⚠) | Ctrl+F từng ký tự; thường nằm ở đầu mục hoặc cuối câu | Xoá; paper khoa học không dùng biểu tượng trang trí |
> > | Câu của chatbot còn dính lại: “Certainly! Here is…”, “As an AI language model…”, “I hope this helps”, “[Insert citation]”, “Note:” | Ctrl+F “Certainly”, “Here is”, “AI language model”, “Insert”, “Note:” | Xoá toàn câu; chỗ chưa có nguồn thì tìm nguồn thật, không để placeholder |
> > | Gần như mọi ý đều là gạch đầu dòng có nhãn đậm kèm dấu hai chấm (“**Efficiency:** …”) | Nhìn lướt từng trang: có trang nào toàn danh sách không | Viết thành đoạn liền; danh sách chỉ dành cho đóng góp (§1) hoặc danh sách threat (§6) |
> > 
> > 
> > 
> > > [!WARNING]
> > > **✘ Chưa tốt**
> > > “The proposed model — which we fine-tuned on the dataset — achieves strong results — outperforming all baselines. ✅ **Key finding:** accuracy ≥ 90%.”
> > 
> > 
> > 
> > > [!NOTE]
> > > **✔ Tốt hơn**
> > > “The fine-tuned model reaches 0.71 F1, 0.06 above the best baseline (Table 3). Accuracy exceeds 90% only on the two smaller projects.”
> > > *Bỏ gạch ngang làm dấu ngắt, biểu tượng, nhãn đậm kiểu chat và “≥” dán thẳng; thay câu chung chung bằng số liệu có bảng dẫn.*
> > 
> > 
> > Tô vàng = chỗ đã sửa. Số liệu trong ví dụ là giả định để thấy cấu trúc, không dùng làm số liệu tham khảo.
> 
> 
> 
> 
> ##### 2E. Nguồn dẫn và lập luận
> 
> 
> 
> 
> > [!WARNING]
> > **Dấu hiệu không phải bằng chứng tác giả dùng AI.** Người tự viết cũng có thể mắc các lỗi này. Không đếm từ khóa hay dấu câu để quy kết; cần đối chiếu nguồn, dữ liệu và lịch sử bản nháp. Mục tiêu là sửa tính chính xác và khả năng kiểm chứng, không phải “né detector”.
> 
> 
> 
> 
> Tham khảo chọn lọc từ [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) (đọc ngày 01/11/2026). Đây là hướng dẫn cộng đồng trong bối cảnh Wikipedia, không phải thang đo đã được kiểm định cho bài báo sinh viên.
> 
> 
> 
> 
> > [!NOTE]
> > **2E: 6 dấu hiệu bổ sung và cách kiểm chứng**
> >
> > | Dấu hiệu | Kiểm và sửa trong paper của nhóm |
> > | --- | --- |
> > | Gắn ý nghĩa lớn vào chi tiết nhỏ | Giới hạn claim theo phạm vi thí nghiệm; không suy rộng từ một benchmark. |
> > | Phân tích bề mặt: “highlighting…”, “ensuring…” | Yêu cầu cơ chế và bằng chứng; bỏ suy diễn chưa kiểm tra. |
> > | Gán ý kiến cho “các chuyên gia” | Chỉ rõ ai, nguồn nào, đoạn nào; không tìm được thì bỏ quy gán. |
> > | DOI có thật nhưng dẫn bài khác | So tiêu đề, tác giả, năm trên trang đích với entry BibTeX. |
> > | Nguồn có thật nhưng không nói điều được dẫn | Đọc phần liên quan trong toàn văn; sửa claim theo nguồn, không chỉ kiểm abstract. |
> > | Dấu vết công cụ: `turn0search0`, `utm_source=chatgpt.com` | Thay mã nội bộ bằng citation thật. Tham số URL không chứng minh AI viết bài. |
> 
> 
> 
> 
> > [!NOTE]
> > **Thực hành review chéo:** chọn một claim chính ở Discussion. Người review ghi câu gốc, vị trí bằng chứng (bảng/ô notebook hoặc trang/mục của paper), điều bằng chứng hỗ trợ và câu sửa. Nếu chưa kiểm được, đánh dấu “chưa xác minh” và giao người phụ trách; không tự điền số hay nguồn cho đủ câu.

> [!NOTE]
> **Phần 3: Quy trình tự kiểm trước khi nộp04**
>
> 1. **Sửa từ ý lớn xuống, trước mọi công cụ:** đọc lại cả bài theo chuỗi RQ → Method → Results → Claim: mỗi RQ có method đo đúng, có kết quả ở §4 và có câu trả lời ở §5/§7; mọi claim chính có trong `claims.md` (RBL-5a). Sửa cấu trúc và đoạn trước, rồi mới sửa câu chữ. [📖 Vì sao sửa từ ý lớn xuống](#ly-sua-tu-y-lon)
> 2. **Đọc thành tiếng từng đoạn:** “Câu này mình đã thực sự nghĩ và viết, hay chỉ là mẫu câu quen thuộc?” Câu nghe hay nhưng không nói điều gì cụ thể thì viết lại.
> 3. **Kiểm citation:** §1 mỗi claim về prior work có `\cite{}`; §2 mỗi tên paper/số liệu có `\cite{}`; §3 dataset và metric tool có cite; §5 mỗi so sánh với prior work có cite. Không cần cite: §4 (số liệu của nhóm), §7 (kết luận của nhóm).
> 4. **Kiểm số liệu:** mỗi số trong §4 truy về ô cụ thể trong notebook; số trong Abstract và §5 khớp §4.
> 5. **Chạy công cụ phát hiện AI (bước cuối)** theo từng section (§1, §2, §3, §4, §5, §6–7), ghi vào `ai_check_log.md`. Công cụ chỉ là bước kiểm cuối, không thay cho phản biện nội dung ở bước 1. [📖 Vì sao bước cuối](#ly-gioi-han-ai-detector)

> [!NOTE]
> **Phần 4: Cách viết lại một đoạn05**
>
> 1. Đọc và hiểu đoạn muốn nói gì, tóm tắt bằng 1 câu đơn giản.
> 2. Bỏ đoạn cũ, viết lại từ bản tóm tắt, không nhìn lại đoạn cũ.
> 3. Thêm số liệu hoặc paper cụ thể cho mọi claim mơ hồ.
> 4. Đọc lại: nghe có như bạn đang nói chuyện không? Nếu không, viết lại thêm một lần.
> 
> 
> 
> > [!WARNING]
> > **✘ Chưa tốt**
> > “It is widely acknowledged that the quality of bug reports plays a crucial role in the software development lifecycle, as high-quality reports enable developers to efficiently identify and resolve defects, thereby enhancing overall software reliability.”
> 
> 
> 
> > [!NOTE]
> > **✔ Tốt hơn**
> > “Poor-quality bug reports [số liệu cụ thể] [citation]. The most frequent deficits are missing steps to reproduce and expected behavior [citation], which developers report as [tác động cụ thể] [citation].”
> > *Phần trong [ ] là chỗ nhóm điền số liệu và nguồn thật đã đọc.*
> 
> 
> 
> Tất cả số liệu trong ví dụ phải được thay bằng số liệu thật từ paper mà nhóm đã đọc; không copy số trong tài liệu mẫu.

> [!NOTE]
> **Template paper/quality/ai_check_log.md06**
>
> > [!NOTE]
> > **Mẫu ai_check_log.md**
> >
> > > [!NOTE]
> > > ```
> > > # AI Writing Check Log
> > > **Paper:** [Tên paper]   **Ngày check cuối:** YYYY-MM-DD   **Công cụ:** [tên + phiên bản/ngày]
> > > | Section | Công cụ 1 % | Công cụ 2 % | Đoạn cần viết lại | Đã sửa |
> > > | §1 Introduction | | | | ✅/❌ |
> > > | §2 Related Work | | | | |
> > > | §3 Methodology  | | | | |
> > > | §4 Results      | | | | |
> > > | §5 Discussion   | | | | |
> > > | §6 Threats      | | | | |
> > > | §7 Conclusion   | | | | |
> > > **Giải trình (nếu có đoạn bị đánh dấu nhưng do nhóm tự viết):** [...]
> > > **Khai báo sử dụng AI:** AI được dùng ở [...]; công cụ [...]; phần đã tự kiểm chứng [...]; AI không được dùng để [...]
> > > **Kết luận:** [Đã đạt / Cần sửa thêm]
> > > ```

---

## PHẦN 5: TOÀN VĂN TÀI LIỆU HƯỚNG DẪN VIẾT BÀI BÁO TUẦN 10 (GUIDE 10)

### Hướng dẫn viết bài báo · Tuần 10

#### Tuần này phải nộp bản cuối (D5)

| Section | Phụ trách | Hạn |
| --- | --- | --- |
| §7 Conclusion (bản hoàn chỉnh) | RW | Ngày 1 Tuần 10 |
| Abstract (viết sau cùng) | PL | Ngày 2 Tuần 10 |
| Review chéo cả bài + kiểm văn phong AI (RBL-5b) + sửa | PL / Tất cả | Ngày 2-3 Tuần 10 |
| **Nộp bản cuối D5:** `paper_final.pdf` + LaTeX source + slide + repo | PL | **Ngày 4 Tuần 10** |

**Tuần 10 là tuần nộp bản cuối, không phải bản nháp.** §1-§6 đã có bản nháp từ Tuần 8-9; §7 và Abstract ngắn, ghép từ §4-§6 đã chốt nên chỉ mất 1-2 ngày. Phần còn lại của tuần dành cho review chéo, kiểm văn phong AI và nộp bản cuối D5. Quy trình 4 bước và quy tắc review xem ở tab Hướng dẫn viết của Tuần 8.

##### §7 Conclusion (RW, khoảng 0.5 trang)

**Nguyên liệu:** RQ trong proposal, số liệu chính ở §4, phần bàn luận ở §5. **Viết khi:** Tuần 10, ngày 1.

| Đoạn | Nội dung | Câu mở gợi ý |
| --- | --- | --- |
| 1 | Mỗi RQ 1-2 câu: câu hỏi và kết luận kèm số | “We investigated [RQ]. Results show [finding] (p = …, effect size = …).” |
| 2 | Contribution nổi bật nhất và một giới hạn chính; nêu ứng dụng thực tế (ai có thể dùng kết quả để làm gì) lấy từ câu lợi ích ở proposal §2, không rộng hơn dữ liệu | “The main contribution is … A key limitation is … Practitioners may use this result to …” |
| 3 | 2-3 hướng future work cụ thể | “Future work could evaluate GPT-4o on domain-specific datasets such as …” |

> [!NOTE]
> **Ví dụ minh họa**
>
> > [!NOTE]
> > **Ví dụ minh họa future work.** Tốt: “Future work could repeat the study on Python functions from [dataset] and add a human-written test baseline.” Chưa tốt: “Future work will explore more datasets and models.”

**Checklist:** không có kết quả hoặc số liệu mới; không có trích dẫn mới; không chép nguyên văn Abstract; mỗi hướng future work đủ cụ thể để một nhóm khác bắt tay làm. Đoạn đầu nêu ý chính rồi trả lời “So what?” bằng ý nghĩa mới, không chỉ nhắc lại kết quả; giới hạn chi tiết nằm ở §6, §7 chỉ nêu một giới hạn chính (Booth et al. 2024, mục 14.7, tr. 308 bản PDF).

**Cần giải thích?** [📖 Kết luận không rộng hơn dữ liệu](#ly-claim-warrant) · [📖 Ứng dụng đặt ở kết luận](#ly-loi-ich)

> [!WARNING]
> **Lỗi hay gặp:** thêm kết quả chưa từng có ở §4; kết luận rộng hơn dữ liệu; “explore more…” chung chung.

##### Abstract (PL, khoảng 150 từ, viết sau cùng)

**Nguyên liệu:** ghép từ chính bài báo đã viết: câu Context từ §1 đoạn 1, Gap từ §1 đoạn 3, Method từ §3, Results từ §4, Implication từ §5 và §7. **Viết khi:** Tuần 10, ngày 2, sau khi các section còn lại đã chốt.

| Câu | Vai trò | Nội dung |
| --- | --- | --- |
| 1 | Context | Vấn đề thực tế quan trọng như thế nào (kèm số nếu có, có nguồn) |
| 2 | Gap | Prior work còn thiếu gì cụ thể |
| 3 | Method | Làm gì, dataset nào, tool/LLM nào |
| 4 | Results | Kết quả số cụ thể (metric, p-value, effect size) |
| 5 | Implication | Ý nghĩa với researcher/practitioner |

> [!WARNING]
> **✘ Chưa tốt**
> “In this paper, we propose a novel approach for unit test generation. We conducted experiments and the results show that our approach is effective and promising.”
> *Không có dataset, metric, số liệu; “effective and promising” không nói gì.*

> [!NOTE]
> **✔ Tốt hơn**
> 1 Context “Unit test generation remains labor-intensive.” 2 Gap “In the papers we reviewed, no study evaluates GPT-4o mini for this task with mutation score as the primary metric.” 3 Method “We apply GPT-4o mini to 200 Java functions and measure mutation score and branch coverage.” 4 Results “GPT-4o mini reaches a median mutation score of 61.3% versus 48.7% for EvoSuite (paired Wilcoxon p = 0.003, r = 0.41, medium).” 5 Implication “The results suggest LLM-generated tests can complement search-based tools for functions with complex logic.”

Tô vàng = chỗ đã sửa. Tên paper [A], [B] và mọi con số trong ví dụ là giả định để thấy cấu trúc, không dùng làm số liệu tham khảo.

**📄 Trích từ paper đã xuất bản** (câu làm đúng vai trò, nguyên văn bản arXiv)
1 Context “Unit testing plays an essential role in detecting bugs in functionally-discrete program units (e.g., methods).” *[Y, tr. 1]*
2 Gap “Although code generation models (e.g., GitHub Copilot) are increasingly being adopted in practice, it is unclear whether they can successfully be used for unit test generation without fine-tuning for a strongly typed language like Java.” *[S, tr. 1]*
3 Method “We used two benchmarks (HumanEval and Evosuite SF110) to investigate the effect of context generation on the unit test generation process.” *[S, tr. 1]*
4 Results “We found that the Codex model achieved above 80% coverage for the HumanEval dataset, but no model had more than 2% coverage for the EvoSuite SF110 benchmark.” *[S, tr. 1]*
5 Implication “Our findings indicate that generating unit tests with ChatGPT could be very promising if the correctness of its generated tests could be further improved.” *[Y, tr. 1]*

Năm câu lấy từ hai abstract khác nhau chỉ để thấy từng vai trò; abstract của nhóm là một mạch liền của cùng một nghiên cứu.

Nguồn (tr. = trang PDF bản arXiv):
[S] M. L. Siddiq, J. C. S. Santos, R. H. Tanvir, N. Ulfat, F. Al Rifat, V. Carvalho Lopes, “Using Large Language Models to Generate JUnit Tests: An Empirical Study,” arXiv:2305.00418v4, CC BY 4.0. Bản đã xuất bản: EASE 2024, doi:10.1145/3661167.3661216.
[Y] Z. Yuan, Y. Lou, M. Liu, S. Ding, K. Wang, Y. Chen, X. Peng, “No More Manual Tests? Evaluating and Improving ChatGPT for Unit Test Generation,” arXiv:2305.04207v3, CC BY 4.0. Bản đã xuất bản: Proc. ACM Softw. Eng. 1(FSE), 2024, doi:10.1145/3660783.

**Checklist:** 150-200 từ, không vượt 200; có ít nhất một con số ở câu Results; không có trích dẫn; số liệu khớp §4; kết quả bất lợi hoặc trái chiều (một RQ không đạt, replication thất bại, mean và rank ngược chiều) phải có mặt trong Abstract (kết quả âm tính có giá trị công bố như kết quả dương tính: A Guide to Responsible Research, mục Publishing negative results, tr. 98); mỗi câu thực hiện đúng một vai trò trong bảng.

**Cần giải thích?** [📖 Kết quả bất lợi vẫn phải có mặt](#ly-ket-qua-am) · [📖 Mỗi câu Results cần Evidence](#ly-claim-warrant)

> [!WARNING]
> **Lỗi hay gặp:** không có số liệu ở câu Results; mở bằng “In this paper, we propose…”; viết Abstract trước khi có kết quả; vượt 200 từ; số trong Abstract lệch với §4.

> [!NOTE]
> **Paper thật viết Abstract thế nào.** 5 câu theo đúng 5 vai trò.
> 
> | Vai trò | Trích nguyên văn (tiếng Anh) | Nguồn |
> | --- | --- | --- |
> | Bối cảnh | *“The rapid evolution of Large Language Models (LLMs) has strongly impacted software engineering, leading to a growing number of studies on automated unit test generation.”* | [B] tr. 1 |
> | Vấn đề | *“However, the standalone use of LLMs without post-processing has proven insufficient, often producing tests that fail to compile or achieve high coverage.”* | [B] tr. 1 |
> | Phương pháp | *“We investigate this issue by replicating four state-of-the-art LLM-based test generation tools, HITS, SymPrompt, TestSpark, and CoverUp”* | [B] tr. 1 |
> | Kết quả chính bằng số | *“Our results show that the plain LLM approach can outperform previous state-of-the-art approaches in all test effectiveness metrics we used: line coverage (by 17.72%), branch coverage (by 19.80%) and mutation score (by 20.92%)”* | [B] tr. 1 |
> | Hàm ý | *“This indicates that with new, relatively strong LLMs, test generation methods provide a limited or no advantage to the generation process.”* | [B] tr. 1 |

/pm

---

### 5.6 Checklist Tổng Kết Nghiệm Thu Trước Giờ G Nộp Bài (Final Camera-Ready Checklist)
1. ☐ **Toàn văn bài báo:** File `paper_final.pdf` biên dịch thành công từ LaTeX Overleaf, độ dài 6–8 trang chuẩn IEEE/ACM (chưa tính References).
2. ☐ **Tính nhất quán số liệu:** Mọi số liệu và tỷ lệ phần trăm trong Abstract, Bảng kết quả §4, Thảo luận §5 và Kết luận §7 khớp nhau 100% và khớp với notebook `full_analysis.ipynb`.
3. ☐ **Kiểm soát AI:** Đã hoàn thành rà soát theo RBL-5b, loại bỏ hoàn toàn các cấu trúc sáo rỗng (overclaiming, superficial balance, listicle addiction, bullet point padding) và ghi nhật ký vào `paper/quality/ai_check_log.md`.
4. ☐ **Trích dẫn khoa học:** 100% mục trong `references.bib` có mã định danh DOI hợp lệ, không có trích dẫn ma (hallucinated references).
5. ☐ **Slide báo cáo:** File `presentation/slides_final.pptx` và `.pdf` đã thiết kế chuẩn mực 10–12 slide, cả nhóm đã tổng duyệt (rehearse) ít nhất 1 lần.
6. ☐ **Kho lưu trữ GitHub:** Commit history phản ánh trung thực quá trình nghiên cứu 5 tuần (RBL-1 đến RBL-5), không commit API key, file `.env` hoặc file rác.
