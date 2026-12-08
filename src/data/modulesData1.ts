import type { KnowledgeModule } from "./types";

export const MODULES_PART_1: KnowledgeModule[] = [
  {
    id: "m01",
    code: "RBL-1 · A0–A2",
    phase: "GĐ 1",
    pillar: "slr",
    category: "Quy trình SLR",
    roles: ["pl", "dg", "lr", "ms", "rw"],
    title: "Chia 5 CSDL, Search String 3 khối & Xuất Metadata",
    subtitle: "Xây chuỗi truy vấn (P) AND (I) AND (O), cú pháp từng nguồn và pipeline OpenAlex API",
    summary: "Phân bổ 5 cơ sở dữ liệu học thuật để không trùng việc, xây chuỗi tìm kiếm 3 khối P/I/O (chỉ thêm C khi cần), cách xuất CSV thủ công và nguyên lý tự động hóa bằng OpenAlex REST API.",
    blocks: [
      {
        type: "prose",
        heading: "Phân công 5 nguồn học thuật (Bước A0)",
        paragraphs: [
          "Cả nhóm dùng chung một câu hỏi nghiên cứu (RQ) và cùng một search string gốc, nhưng mỗi thành viên phụ trách một cơ sở dữ liệu khác nhau để mở rộng độ phủ mà không làm trùng việc. Toàn nhóm bắt buộc phủ ít nhất 3 cơ sở dữ liệu chính.",
          "Snowballing không phải nguồn riêng của một cá nhân: sau khi hoàn tất sàng lọc phễu chính, mọi thành viên đều tự thực hiện snowballing 1 lượt (lùi + tiến) từ 1 paper Seed INCLUDE của mình."
        ]
      },
      {
        type: "table",
        heading: "5 cơ sở dữ liệu và cách chạy Search String",
        headers: ["Cơ sở dữ liệu", "Thế mạnh", "Cách chạy Search String", "Cách xuất metadata & giới hạn"],
        rows: [
          ["IEEE Xplore", "SE conferences: ICSE, TSE, ASE", "Advanced Search → Command Search (hỗ trợ AND/OR/NOT và ngoặc). Ghi nguyên văn chuỗi lệnh.", "Export → Search Results → CSV (tối đa 2.000 bản ghi/lần; nhiều hơn thì tách khoảng năm)."],
          ["ACM Digital Library", "SE: ISSTA, FSE, ESEC", "Advanced Search, dán vào ô Title/Abstract/Keyword. Ghi rõ trường tìm và bộ lọc năm.", "Chọn kết quả → Export Citations → BibTeX, chuyển CSV qua Zotero hoặc Rayyan."],
          ["OpenAlex", "Mở hoàn toàn, dữ liệu cấu trúc lớn", "Dán chuỗi (AND/OR viết hoa, cụm từ trong ngoặc kép) vào Title & abstract.", "Export CSV trực tiếp (tối đa 100.000 bản ghi) hoặc gọi API miễn phí (cần key từ 02/2026)."],
          ["Semantic Scholar", "AI/ML & trích dẫn học thuật", "Bản rút gọn: tách thành cụm từ khóa ngắn (2–4 từ) chạy nhiều lượt, ghi từng cụm và số kết quả.", "Web: Cite từng bài; số lượng lớn dùng Public API (có rate limit)."],
          ["Google Scholar", "Phủ rộng nhất (chỉ dùng bổ sung)", "Bản rút gọn: chia thành 4–5 chuỗi ngắn (1 cụm/khối, không ngoặc), xem tối đa 1.000 kết quả đầu.", "Chỉ dùng nút Cite / My Library. Cấm crawl tự động (vi phạm điều khoản & captcha)."]
        ]
      },
      {
        type: "list",
        heading: "4 bước viết Search String từ RQ",
        ordered: true,
        items: [
          "Tách RQ thành 3 khối độc lập: P (đối tượng/bài toán), I (kỹ thuật/can thiệp), O (thước đo/đầu ra). Không trộn lĩnh vực ứng dụng với kỹ thuật trong cùng một khối.",
          "Liệt kê 3–6 từ đồng nghĩa cho mỗi khối (viết tắt, số ít/nhiều, tên gọi khác). Đặt cụm nhiều từ trong dấu ngoặc kép.",
          "Nối các từ trong cùng khối bằng OR, nối giữa 3 khối bằng AND để tạo String A.",
          "Chạy thử trên một CSDL rồi điều chỉnh theo ngưỡng kết quả: < 50 → nới thêm từ đồng nghĩa hoặc bỏ khối O; vài chục đến vài trăm → giữ nguyên; > vài nghìn → siết theo thứ tự (a) chỉ tìm Title/Abstract → (b) lọc năm IC-Y → (c) bỏ từ quá chung → (d) mới cân nhắc thêm khối C."
        ]
      },
      {
        type: "callout",
        kind: "warn",
        title: "3 khối hay 4 khối? Vì sao mặc định KHÔNG đưa khối C vào Search String",
        body: "Khối C (đối chứng/baseline) thường không xuất hiện trong tiêu đề hay abstract nên thêm C dễ làm rơi mất paper quan trọng. Chỉ thêm C khi đồng thời (1) C là tên cụ thể hay có ở Title/Abstract (vd. 'EvoMaster', 'random testing') và (2) kết quả vẫn quá lớn sau khi đã lọc Title/Abstract + năm. Nếu thêm C làm kết quả tụt dưới ~50 thì bỏ C ngay. Nếu RQ so sánh X với Y, đưa cả X và Y vào khối I nối bằng OR."
      },
      {
        type: "table",
        heading: "Ví dụ minh họa Search String 3 khối (RQ: LLM sinh test case kiểm thử API hộp đen)",
        headers: ["Khối", "Chuỗi truy vấn"],
        rows: [
          ["P (Population)", "(\"API testing\" OR \"REST API\" OR \"web service\")"],
          ["I (Intervention)", "(\"large language model\" OR LLM OR ChatGPT OR GPT)"],
          ["O (Outcome)", "(\"test case generation\" OR \"test generation\" OR \"test cases\")"],
          ["String A (IEEE/ACM/OpenAlex)", "P AND I AND O"],
          ["Google/Semantic Scholar (tách lượt)", "Lượt 1: LLM \"test case generation\" \"REST API\" · Lượt 2: ChatGPT \"test generation\" \"API testing\" · Lượt 3: \"large language model\" \"test cases\" \"web service\""]
        ]
      },
      {
        type: "code",
        heading: "Pipeline tự động hóa tối thiểu với OpenAlex REST API (Python)",
        lang: "python",
        caption: "Đọc API key từ biến môi trường/.env; luôn kiểm chứng khớp số bản ghi với web, đối chiếu ngẫu nhiên 5 bản ghi và kiểm tính lặp lại trước khi dùng.",
        code: `import requests, time

def openalex(query, api_key, n=500):
    """Lấy tối đa n bản ghi OpenAlex, phân trang bằng cursor."""
    url, cursor, out, retry = "https://api.openalex.org/works", "*", [], 0
    while cursor and len(out) < n:
        r = requests.get(url, timeout=20, params={
            "search": query, "per-page": 200, "cursor": cursor, "api_key": api_key
        })
        if r.status_code == 429:
            retry += 1
            if retry > 5:
                raise RuntimeError("429 quá 5 lần, dừng và ghi vào search-log")
            time.sleep(10)
            continue
        r.raise_for_status()
        data = r.json()
        out += data["results"]
        cursor = data["meta"].get("next_cursor")
    return out[:n]

def reconstruct_abstract(inv):
    """OpenAlex trả abstract dạng chỉ mục đảo {từ: [vị trí]}; dựng lại thành câu."""
    if not inv:
        return ""
    pos = {i: w for w, idx in inv.items() for i in idx}
    return " ".join(pos[i] for i in sorted(pos))`
      }
    ]
  },
  {
    id: "m02",
    code: "RBL-1 · A1 & A3",
    phase: "GĐ 1",
    pillar: "slr",
    category: "Quy trình SLR",
    roles: ["pl", "dg", "lr", "ms", "rw"],
    title: "Tiêu chí IC/EC, 12 cột Metadata CSV & Screening 2 vòng",
    subtitle: "Khóa bộ lọc dùng chung, chuẩn hóa lược đồ CSV truy vết PRISMA và kiểm chéo 20%",
    summary: "Quy chuẩn bộ tiêu chí nhận/loại (IC/EC), bảng 12 cột chuẩn bắt buộc của 01_all_records.csv, quy tắc ánh xạ cột từ IEEE/OpenAlex/BibTeX, và quy trình bỏ trùng + sàng lọc 2 vòng.",
    blocks: [
      {
        type: "table",
        heading: "Tiêu chí Inclusion (IC) & Exclusion (EC) dùng chung toàn nhóm",
        headers: ["Mã", "Loại", "Ý nghĩa / Cách điền"],
        rows: [
          ["IC-L", "Cố định", "Paper viết bằng tiếng Anh"],
          ["IC-T", "Cố định", "Đăng trên conference hoặc journal (không phải blog, thesis)"],
          ["IC-E", "Cố định", "Có ít nhất 1 con số kết quả thực nghiệm trong Table hoặc Figure"],
          ["EC-D", "Cố định", "Trùng lặp với paper đã có (cùng DOI hoặc tiêu đề + tác giả + năm)"],
          ["EC-A", "Cố định", "Không tải được toàn văn (full-text)"],
          ["EC-S", "Cố định", "Bài ngắn dưới 4 trang (abstract, poster, extended abstract)"],
          ["EC-N", "Cố định", "Không có thực nghiệm (vision paper, tutorial, position paper)"],
          ["IC-Y", "Theo RQ", "Năm xuất bản tối thiểu + lý do (vd. từ 2020 vì GPT-3 ra đời năm 2020)"],
          ["IC-P", "Theo RQ", "Task và loại dữ liệu cụ thể lấy từ PICO.P"],
          ["IC-I", "Theo RQ", "Kỹ thuật, công cụ hoặc mô hình AI cụ thể lấy từ PICO.I"],
          ["EC-O", "Theo RQ", "Liệt kê ≥ 2 task dễ bị nhầm với IC-P (vd. loại debugging, code completion)"]
        ]
      },
      {
        type: "table",
        heading: "12 cột Metadata chuẩn cho 01_all_records.csv",
        caption: "Đổi tên cột gốc về đúng tên chuẩn ngay khi xuất. Kiểm tra ô trống (1 phút bằng Excel): nếu cột abstract trống quá 50%, đổi sang API hoặc lấy bổ sung từ OpenAlex/Semantic Scholar theo DOI.",
        headers: ["Cột chuẩn", "Bắt buộc", "Vai trò trong PRISMA", "Ánh xạ từ IEEE / OpenAlex / BibTeX"],
        rows: [
          ["record_id", "Có", "Mã duy nhất (R001, R002...) giữ nguyên từ file 01 → 02 → 03", "Tự đánh số ngay khi gộp trước khi bỏ trùng"],
          ["database", "Có", "Tên CSDL (IEEE, ACM, OpenAlex, Scholar) để tính n1–n4", "Thêm thủ công theo nguồn xuất"],
          ["source", "Có", "search / snowball-back / snowball-fwd (tách phễu chính & nhánh snowball)", "Mặc định search; dòng A2b ghi snowball-*"],
          ["title", "Có", "Đọc ở Vòng 1; khóa bỏ trùng dự phòng khi thiếu DOI", "IEEE: Document Title · OpenAlex/BibTeX: title"],
          ["year", "Có", "Áp IC-Y ở Vòng 1; ghép khóa bỏ trùng", "IEEE: Publication Year · OpenAlex: publication_year · BibTeX: year"],
          ["doi", "Có", "Khóa bỏ trùng chính & truy vết seed (bỏ tiền tố https://doi.org/, viết thường)", "IEEE/BibTeX: DOI/doi · OpenAlex: doi (cắt prefix)"],
          ["abstract", "Có", "Căn cứ quyết định EXCLUDE ở Vòng 1 (thiếu thì đánh Unsure, không loại bừa)", "IEEE: Abstract · OpenAlex: abstract_inverted_index"],
          ["authors, venue", "Nên có", "Bỏ trùng dự phòng; kiểm nơi đăng (EC-S, preprint); điền Evidence Table", "IEEE: Authors / Publication Title · BibTeX: author / booktitle"],
          ["url", "Nên có", "Đường dẫn mở full-text ở Vòng 2", "Tạo từ https://doi.org/ + DOI nếu thiếu"],
          ["query, retrieved_date", "Có", "Bằng chứng tái lập khớp search-log.md", "Ghi đồng loạt ngay thời điểm xuất file"],
          ["seed", "Chỉ snowball", "DOI của paper Seed dẫn tới bản ghi này", "Để trống với dòng source = search"]
        ]
      },
      {
        type: "list",
        heading: "Quy trình Bỏ trùng & Screening 2 vòng",
        ordered: true,
        items: [
          "Bỏ trùng trước khi lọc: dùng Rayyan (khuyên dùng, miễn phí), sắp theo DOI trong Excel (N < 100), hoặc pandas.drop_duplicates(subset=['doi']) (N > 200). Giữ bản đầy đủ thông tin hơn.",
          "Vòng 1 (Title + Abstract): từ 01_all_records.csv tạo 02_after_screening_v1.csv thêm 2 cột v1_decision (INCLUDE / EXCLUDE / Unsure) và v1_reason (mã IC/EC).",
          "Vòng 2 (Full-text): chỉ đọc toàn văn các dòng INCLUDE + Unsure từ V1 → tạo 03_final_included.csv thêm v2_decision và v2_reason.",
          "Kiểm chéo vòng 1: một thành viên khác đọc lại 20% số paper đã bị EXCLUDE ở V1 và ghi số trường hợp bất đồng vào search-log.md. Nếu bất đồng cao, PL phải làm rõ lại định nghĩa IC/EC cho cả nhóm."
        ]
      },
      {
        type: "callout",
        kind: "note",
        title: "Commit review-protocol.md trước khi chạy lượt tìm đầu tiên",
        body: "Trước khi ai bắt đầu tìm kiếm, PL phải commit team-synthesis/review-protocol.md ghi rõ RQ, bảng phân công nguồn, trường tìm, khoảng năm, chuỗi tìm gốc, IC/EC, cấu trúc Evidence Table và cách giải quyết bất đồng. Mọi thay đổi phát sinh về sau phải ghi rõ ngày và lý do vào search-log.md, không sửa lặng lẽ để khớp kết quả."
      }
    ]
  },
  {
    id: "m03",
    code: "RBL-1 · A2b",
    phase: "GĐ 1",
    pillar: "slr",
    category: "Quy trình SLR",
    roles: ["pl", "dg", "lr", "ms", "rw"],
    title: "Snowballing 1 lượt, 4 bước chọn Seed & PRISMA 2 nhánh",
    subtitle: "Tìm paper theo đường trích dẫn lùi/tiến và tách nhánh PRISMA không làm sai lệch phễu chính",
    summary: "Cách chọn Seed đạt chuẩn qua 4 bước, chạy đồng thời Backward (References) và Forward (Citations) đúng 1 lượt, lập bảng log 6 cột và vẽ sơ đồ PRISMA 2 nhánh tách biệt.",
    blocks: [
      {
        type: "diagram",
        id: "prisma-flow",
        caption: "Sơ đồ PRISMA 2 nhánh chuẩn: Phễu chính chốt trước (số liệu không thay đổi), nhánh Snowballing chạy sau từ Seed INCLUDE và cộng gộp ở bước Final."
      },
      {
        type: "table",
        heading: "4 bước chọn Paper Seed đạt chuẩn",
        headers: ["Bước", "Tiêu chí lọc", "Cách kiểm tra"],
        rows: [
          ["1. Điều kiện cần", "Bắt buộc đã qua Vòng 2 (INCLUDE)", "Có mặt trong 03_final_included.csv (tuyệt đối không lấy bài bị loại)"],
          ["2. Độ sát RQ", "Khớp ≥ 3/4 yếu tố P/I/C/O", "Đếm số dấu ✓ ở cột Gần RQ"],
          ["3. Loại & năm", "Ưu tiên Survey/SLR hoặc bài nhiều reference (tốt cho lùi), hoặc bài xuất bản 3 năm gần nhất (tốt cho tiến)", "Kiểm tra năm xuất bản và số lượng References"],
          ["4. Số trích dẫn", "Khoảng 10–200 citations (quá ít thì hướng tiến rỗng; quá nhiều không lướt hết được)", "Kiểm trên Semantic Scholar hoặc Google Scholar"]
        ]
      },
      {
        type: "table",
        heading: "Ví dụ minh họa chọn Seed (RQ: LLM sinh test case kiểm thử API hộp đen)",
        headers: ["Paper INCLUDE", "Gần RQ", "Loại / Năm", "Citations", "Quyết định"],
        rows: [
          ["P1: Khảo sát LLM trong kiểm thử phần mềm", "2/4 (P, I)", "Survey, 2024", "180", "Loại — sát RQ chưa đạt ≥ 3/4"],
          ["P2: LLM sinh test case cho REST API", "4/4", "Bài báo, 2025", "35", "CHỌN — đủ cả 4 bước, năm mới nên hướng tiến có dữ liệu"],
          ["P3: Kiểm thử REST API bằng fuzzing", "3/4", "Bài báo, 2019", "1.200", "Dự phòng — citation quá lớn (> 200)"],
          ["P4: ChatGPT sinh unit test", "2/4", "Bài báo, 2023", "6", "Loại — sát RQ chưa đủ và citation quá ít"]
        ]
      },
      {
        type: "list",
        heading: "Quy tắc thực thi & điểm dừng Snowballing",
        ordered: true,
        items: [
          "Mỗi thành viên tự làm đúng 1 lượt Backward (tab References) và 1 lượt Forward (tab Citations, lọc năm ≥ IC-Y) từ 1 Seed không trùng người khác.",
          "Nếu Seed có > 200 citations: chỉ xét các bài có tiêu đề chứa ít nhất 1 từ thuộc khối P hoặc I và ghi rõ bộ lọc vào search-log.md.",
          "Lướt tiêu đề loại nhanh bài ngoài phạm vi (đếm tổng số đã lướt). Bài có khả năng liên quan → thêm vào 01_all_records.csv với source = snowball-back hoặc snowball-fwd và seed = DOI của Seed.",
          "Mọi dòng snowballing phải qua đủ 2 vòng Screening với cùng IC/EC. Không include thẳng và không snowball đệ quy sang vòng 2 trong GĐ 1.",
          "Lập bảng log 6 cột trong search-log.md: Seed (DOI) | Vòng | Hướng | Số đã lướt | Số thêm vào 01 | Số include cuối."
        ]
      },
      {
        type: "callout",
        kind: "warn",
        title: "Lỗi hay gặp khi làm Snowballing",
        body: "Coi Seed hoặc bài tìm thấy là Included ngay mà không sàng lọc; snowball từ bài bị loại; quên điền cột seed (DOI) làm đứt chuỗi truy vết; hoặc dùng gợi ý của Connected Papers / ResearchRabbit thay cho bảng log (các công cụ đồ thị chỉ dùng tham khảo vì không tái lập được)."
      }
    ]
  },
  {
    id: "m04",
    code: "RBL-1 · A4 & B1–B3",
    phase: "GĐ 1",
    pillar: "slr",
    category: "Quy trình SLR",
    roles: ["pl", "dg", "lr", "ms", "rw"],
    title: "Evidence Table 8 cột, Kiểm chéo 20% & Bản đồ P/I/C/O",
    subtitle: "Trích xuất số liệu thực nghiệm từ Table/Figure, gộp bảng nhóm ≥ 12 paper và nhận diện ứng viên phản chứng",
    summary: "Cấu trúc Evidence Table 8 cột, quy trình kiểm chéo vòng tròn ≥ 20% (tối thiểu 3 paper), quy tắc gộp bảng nhóm (overlap 30–60%) và cách đọc Bản đồ bằng chứng P/I/C/O.",
    blocks: [
      {
        type: "table",
        heading: "Cấu trúc Evidence Table chuẩn (8 cột bắt buộc)",
        caption: "Có ô N/A là bình thường khi trích xuất trung thực; một bảng không có ô N/A nào là dấu hiệu đáng ngờ về việc bịa số liệu.",
        headers: ["Cột", "Nội dung cần ghi", "Lưu ý kiểm chứng"],
        rows: [
          ["Paper", "Tên + Năm + Venue + DOI/URL", "Bắt buộc có liên kết mở kiểm chứng trực tiếp"],
          ["Tool / LLM", "Tên phiên bản cụ thể (EvoSuite 1.2, GPT-4o, LLaMA-3-70B)", "Cấm ghi chung chung 'AI model' hay 'công cụ'"],
          ["Dataset", "Tên + số lượng mẫu + ngôn ngữ/domain", "Phải là dữ liệu thực nghiệm, không phải dữ liệu huấn luyện"],
          ["Metric", "Tên đại lượng cụ thể (mutation score, F1, cosine similarity)", "Không ghi 'accuracy' chung chung"],
          ["Kết quả", "Con số định lượng trích từ Table/Figure thật", "≥ 50% số hàng phải có con số thật; thiếu thì ghi N/A"],
          ["Code", "Đường dẫn GitHub / Zenodo nếu có", "Kiểm thêm trên paperswithcode.com hoặc mục Data Availability"],
          ["Hạn chế", "Trích từ Threats to Validity / Limitations của paper", "Nguyên liệu trực tiếp cho §2 Related Work & Open Gap"],
          ["Gần RQ", "Đánh dấu khớp yếu tố nào trong P / I / C / O", "Khớp ≥ 3/4 yếu tố là ứng viên phản chứng → chuyển sang RBL-2"]
        ]
      },
      {
        type: "diagram",
        id: "pico-map",
        caption: "Cách đọc Bản đồ bằng chứng P/I/C/O: Hàng khớp ≥ 3/4 ô là ứng viên phản chứng; Cột có ít dấu ✓ cho thấy yếu tố đó còn nền mỏng cần tìm bổ sung hoặc ghi rõ 'chưa có'."
      },
      {
        type: "callout",
        kind: "note",
        title: "Kiểm chéo trích xuất 20% (SLR/crosscheck.md)",
        body: "PL phân công xoay vòng: mỗi thành viên kiểm tra Evidence Table của một bạn khác bằng cách đối chiếu trực tiếp với full-text ít nhất 20% số paper (làm tròn lên, tối thiểu 3 paper), ưu tiên các bài có cột Gần RQ ≥ 3 yếu tố. Ghi rõ paper, ô lệch, giá trị hai người đọc và cách chốt vào crosscheck.md. Nếu quá 10% số ô được kiểm bị sai lệch, người trích xuất phải rà lại toàn bộ bảng của mình."
      },
      {
        type: "prose",
        heading: "Gộp bảng nhóm (B1) & Lập Bản đồ bằng chứng (B2–B3)",
        paragraphs: [
          "PL gộp toàn bộ 03_final_included.csv của các thành viên, loại bỏ trùng lặp liên nguồn (mức trùng 30–60% giữa các CSDL là hoàn toàn bình thường), giữ bản đầy đủ thông tin nhất để tạo team-synthesis/evidence-table-merged.md (mục tiêu ≥ 12 paper) và team-synthesis/prisma-team.md.",
          "Cả nhóm cùng điền bảng 4 dòng P / I / C / O trong team-synthesis/rq-evidence-map.md, liệt kê toàn bộ ứng viên phản chứng (khớp ≥ 3/4 yếu tố) và phân công người phụ trách kiểm tra từng ứng viên + 1 lớp tìm bổ sung (L1, L2 hoặc L3) ở Giai đoạn 2."
        ]
      }
    ]
  },
  {
    id: "m05",
    code: "RBL-2 · Bước 1–2",
    phase: "GĐ 2",
    pillar: "design",
    category: "Thiết kế & Proposal",
    roles: ["pl", "dg", "lr", "ms", "rw"],
    title: "Kiểm chứng RQ: 5 cổng P1–P5, Phản chứng P/I/C/O & Lớp L1–L3",
    subtitle: "Xác định RQ đứng vững, Extension hay Replication và tìm bổ sung có mục tiêu khi N < 12",
    hasReviewerUpdate: true,
    summary: "Kiểm tra chất lượng bảng bằng chứng qua 5 cổng P1–P5, thực hiện đối chiếu phản chứng từng yếu tố P/I/C/O, rà 2–3 paper mạnh nhất 12 tháng gần nhất và chiến lược tìm bổ sung L1–L3.",
    blocks: [
      {
        type: "table",
        heading: "5 cổng kiểm soát Evidence Table (P1–P5)",
        caption: "Chỉ bước sang kiểm tra phản chứng khi vượt qua đủ 5 cổng P1–P5.",
        headers: ["Cổng", "Điều kiện Pass", "Nếu Fail → Hành động khắc phục"],
        rows: [
          ["P1", "≥ 12 paper included trong bảng gộp", "Áp dụng tìm bổ sung có mục tiêu L1–L3"],
          ["P2", "Cột Tool/LLM: ≥ 90% hàng có tên công cụ/model cụ thể", "Đọc lại mục Methodology / Setup của paper"],
          ["P3", "Cột Kết quả: ≥ 50% hàng có con số định lượng thật", "Đọc lại Table và Figure của paper"],
          ["P4", "Cột Hạn chế: ≥ 50% hàng có dữ liệu hạn chế thực tế", "Đọc lại mục Threats to Validity / Future Work"],
          ["P5", "Cột Metric: tên thước đo cụ thể (không ghi 'accuracy' chung chung)", "Đọc lại mục Evaluation Metrics của paper"]
        ]
      },
      {
        type: "table",
        heading: "4 kết luận sau Kiểm tra phản chứng P/I/C/O",
        headers: ["Mức độ khớp", "Kết luận tính mới", "Hành động tiếp theo"],
        rows: [
          ["Không bài nào khớp đủ 4/4", "RQ đứng vững (New)", "Giữ RQ; ghi rõ 'xác nhận trong phạm vi tài liệu đã tìm', không khẳng định tuyệt đối."],
          ["Có bài khớp 3/4 yếu tố", "Mở rộng (Extension)", "Giữ RQ; yếu tố thứ 4 khác biệt chính là đóng góp khoa học của nhóm."],
          ["Có bài khớp đủ 4/4 yếu tố", "Tái hiện (Replication)", "Được phép giữ nếu minh bạch ghi là nghiên cứu tái hiện và chỉ rõ giá trị kiểm chứng."],
          ["Khớp 4/4 nhưng không muốn tái hiện", "Đổi I hoặc C", "Đổi kỹ thuật can thiệp (I) hoặc đối chứng (C) trước thời điểm khóa RQ."]
        ]
      },
      {
        type: "callout",
        kind: "reviewer",
        title: "Cập nhật Reviewer EAI FISAT: Vì sao 'dùng model mới hơn' là chưa đủ",
        body: "Ngoài bảng phản chứng từ SLR, bắt buộc rà thêm 2–3 paper mạnh nhất trong 12 tháng gần nhất cùng chủ đề (venue lớn, benchmark lớn, nhiều model). Nhóm phải chứng minh RQ đo được điều gì mà các nghiên cứu đó chưa đo (dataset khác bản chất, thước đo đánh giá lỗi sâu hơn, điều kiện thực tế khác) — tránh đóng góp hời hợt chỉ là 'thay GPT-3.5 bằng GPT-4o'."
      },
      {
        type: "table",
        heading: "Tìm bổ sung có mục tiêu theo 3 lớp L1–L3 (khi N_included < 12)",
        headers: ["Lớp", "Hành động tìm kiếm", "Thông tin phải ghi lại"],
        rows: [
          ["L1", "Search trực diện vào RQ: \"[can thiệp I]\" AND \"[task P]\" AND \"[metric O]\" trên Google Scholar + IEEE", "Số kết quả và có xuất hiện bài phản chứng không"],
          ["L2", "Mở Semantic Scholar, lấy bài mới nhất trong tập included, rà 10–15 bài đã trích dẫn nó (không lặp nếu đã làm ở GĐ 1)", "Có nghiên cứu mới nào đã trả lời đúng RQ không"],
          ["L3", "Tìm 1 bài survey/SLR mới nhất (từ 2023 trở đi): \"systematic review\" AND [chủ đề]", "Survey có liệt kê đúng cách tiếp cận của RQ chưa"]
        ]
      },
      {
        type: "prose",
        heading: "Phân loại 4 kiểu Khoảng trống (GAP) để dùng thẳng cho Proposal §2",
        paragraphs: [
          "GAP-T: Công cụ hoặc kỹ thuật chưa được thử nghiệm trong bối cảnh bài toán. · GAP-M: Khía cạnh chất lượng quan trọng chưa được đo (vd. mới đo line coverage, chưa đo mutation score).",
          "GAP-D: Thiếu kiểm chứng trên miền dữ liệu, ngôn ngữ hoặc quy mô thực tế. · GAP-S: Hạn chế chung mà nhiều nghiên cứu trước cùng thừa nhận ở Threats to Validity."
        ]
      }
    ]
  },
  {
    id: "m06",
    code: "RBL-2 · Bước 3–4 & RBL-3.5",
    phase: "GĐ 2",
    pillar: "design",
    category: "Thiết kế & Proposal",
    roles: ["pl", "dg", "lr", "ms", "rw"],
    title: "Ma trận Khả thi 7 tiêu chí, Downscope & Quy trình Amendment",
    subtitle: "Định lượng rủi ro triển khai trước khi chốt đề cương và cơ chế thay đổi minh bạch sau khi khóa",
    summary: "Bảng chấm điểm khả thi 7 tiêu chí (✅/⚠️/❌), chiến lược thu hẹp phạm vi (Downscope) khi gặp điểm nghẽn và quy trình lập văn bản Amendment chuẩn liêm chính học thuật.",
    blocks: [
      {
        type: "table",
        heading: "Ma trận Khả thi 7 tiêu chí định lượng",
        caption: "Quy tắc ra quyết định: Bất kỳ tiêu chí ❌ → Downscope ngay hoặc đổi RQ trước khi khóa; ≥ 3 ⚠️ → rủi ro cao, phải viết phương án dự phòng trước Proposal; ≤ 2 ⚠️ và 0 ❌ → An toàn.",
        headers: ["Tiêu chí", "An toàn (Đạt)", "Cần xử lý (Cảnh báo)", "Không làm được (Chặn)"],
        rows: [
          ["Dataset", "Công khai, tải được ngay (GitHub/Zenodo)", "Cần thu thập/xử lý < 1 tuần", "Phải thu thập > 1 tháng hoặc đóng kín"],
          ["API / Tool", "Có free tier đủ cho N mẫu", "Chi phí dự kiến ≤ $5 tổng", "Yêu cầu license thương mại đặc biệt"],
          ["Tính toán", "CPU laptop hoặc Colab T4 đủ chạy", "Cần GPU free Colab/Kaggle (phải dùng checkpoint)", "Yêu cầu cụm server/cluster riêng"],
          ["Ground truth", "Có sẵn trong benchmark hoặc đo tự động", "Gán nhãn tay ≤ 5 giờ cả nhóm", "Cần chuyên gia sâu hoặc > 20 giờ"],
          ["Code base", "Paper liên quan có GitHub, điều chỉnh được", "Có code nhưng framework cũ", "Không có, phải tự xây lại từ đầu"],
          ["Kỹ năng", "Thư viện chuẩn sẵn có", "Cần học bổ sung < 1 tuần", "Đòi hỏi kỹ thuật chuyên sâu vượt thời lượng"],
          ["Thời gian", "Hoàn thành với ≥ 3 ngày dự phòng", "Đủ làm nhưng tiến độ sát nút", "Không thể hoàn thành trong khung thời gian"]
        ]
      },
      {
        type: "table",
        heading: "4 chiến lược Downscope khi gặp điểm nghẽn",
        headers: ["Điểm nghẽn gặp phải", "Giải pháp Downscope chuẩn"],
        rows: [
          ["Dataset quá lớn so với ngân sách/thời gian", "Lấy tập con đại diện bằng seed cố định (vd. random.seed(42)), ghi rõ cách chọn và nêu ở Limitations."],
          ["Chi phí API vượt khả năng chi trả", "Chuyển sang mô hình nhỏ/tiết kiệm hơn (vd. GPT-4o mini thay cho GPT-4o)."],
          ["Khối lượng gán nhãn thủ công quá lớn", "Giảm cỡ mẫu N (đảm bảo kiểm tra power) hoặc bổ sung thước đo proxy tự động có kiểm chéo mẫu tay."],
          ["Pipeline quá phức tạp / trễ hạn Proposal", "Bỏ RQ phụ (RQ2), dồn toàn lực hoàn thành chắc chắn RQ1."]
        ]
      },
      {
        type: "callout",
        kind: "warn",
        title: "Quy trình Amendment — Hợp đồng Nghiên cứu Bất biến",
        body: "Sau khi Proposal được phê duyệt, mọi thay đổi lớn (đổi RQ, metric, threshold, dataset, hãng model, sửa prompt, hoặc giảm N dưới 80% N gốc) bắt buộc phải nộp văn bản Amendment và chờ chấp thuận trước khi thực thi. Tự ý sửa trước rồi mới báo cáo là vi phạm liêm chính học thuật tương đương HARKing. Mọi sai lệch đã duyệt phải khai báo rõ tại §3 Methodology và §6 Threats to Validity."
      }
    ]
  },
  {
    id: "m07",
    code: "RBL-3 · Bước 2",
    phase: "GĐ 2",
    pillar: "design",
    category: "Thiết kế & Proposal",
    roles: ["ms", "pl", "dg", "lr"],
    title: "7 Yếu tố Thiết kế, Baseline ≠ Threshold ≠ Metric & 3 Case Threshold",
    subtitle: "Khóa bộ khung thực nghiệm có căn cứ khoa học trước khi viết Proposal",
    hasReviewerUpdate: true,
    summary: "Ánh xạ 7 yếu tố thiết kế từ PICO và Evidence Table, phân biệt rạch ròi Baseline – Threshold – Metric, cây quyết định xác định ngưỡng Threshold theo Case 1/2/3 và nguyên tắc chọn kiểm định khớp cặp giả thuyết H0/H1.",
    blocks: [
      {
        type: "table",
        heading: "7 yếu tố thiết kế thực nghiệm bắt buộc chốt trước Proposal",
        headers: ["#", "Yếu tố", "Bản chất", "Nguồn lấy căn cứ"],
        rows: [
          ["1", "Dataset", "Tập dữ liệu & tập con đánh giá", "PICO.P + cột Dataset trong Evidence Table"],
          ["2", "LLM / Tool", "Công cụ, mô hình, snapshot & chiến lược prompt", "PICO.I + cột Tool/LLM"],
          ["3", "Metric", "Thước đo định lượng (chính là trục đo)", "PICO.O + cột Metric"],
          ["4", "Threshold (θ)", "Con số ngưỡng chấp nhận (Pass/Fail)", "Cột Kết quả → chọn theo Case 1 / 2 / 3"],
          ["5", "Baseline", "Đối tượng đối chứng (không phải một con số)", "PICO.C (người, công cụ cũ, prompt gốc)"],
          ["6", "Pipeline", "Chuỗi xử lý từ đầu vào đến đầu ra", "Paper gần nhất cùng mô thức (paradigm)"],
          ["7", "Statistical Test", "Kiểm định giả thuyết & Effect Size đi kèm", "Kiểu dữ liệu + Thiết kế ghép cặp hay độc lập"]
        ]
      },
      {
        type: "callout",
        kind: "note",
        title: "Phân biệt tuyệt đối: Baseline ≠ Threshold ≠ Metric",
        body: "Trên cùng một trục đánh giá (ví dụ thang 0–1): Metric là CÁCH ĐO (vd. cosine similarity, mutation score — đổi metric là đổi cả trục đo). Threshold là CON SỐ NGƯỠNG cần đạt (vd. ≥ 0.85, có nguồn Case 1/2/3). Baseline là ĐỐI TƯỢNG SO SÁNH (vd. EvoSuite, GPT-3.5, bộ test của chuyên gia — không phải một con số cố định)."
      },
      {
        type: "diagram",
        id: "threshold-tree",
        caption: "Cây quyết định xác định Threshold (Case 1, Case 2, Case 3). Tuyệt đối cấm tự đặt ngưỡng 'vì nghe có vẻ hợp lý' hoặc đặt sau khi đã xem kết quả."
      },
      {
        type: "table",
        heading: "Chi tiết 3 trường hợp (Case 1–3) xác định ngưỡng Threshold",
        headers: ["Case", "Điều kiện áp dụng", "Cách xác định & Yêu cầu bổ sung"],
        rows: [
          ["Case 1", "Có paper trong SLR đề xuất rõ ngưỡng cụ thể", "Dùng chính ngưỡng đó và trích dẫn nguyên paper nguồn."],
          ["Case 2", "Có các kết quả số nhưng không đề xuất ngưỡng", "Lấy TRUNG VỊ (median) các kết quả có cùng metric và tác vụ tương đương. Nếu dùng giá trị thấp nhất (floor) phải giải trình và ghi vào Threats. Bắt buộc chạy phân tích độ nhạy (vd. θ ± 0.05) ở §6."],
          ["Case 3", "Chưa có kết quả số nào phù hợp trong SLR", "Chạy mini-pilot thủ công trên 5–10 mục pilot trước khi nộp Proposal, ghi kết quả làm căn cứ và bắt buộc chạy phân tích độ nhạy ở §6."]
        ]
      },
      {
        type: "table",
        heading: "Khớp loại RQ với cặp giả thuyết H0/H1 (mặc định kiểm định hai phía)",
        headers: ["Loại RQ", "Giả thuyết không (H0)", "Giả thuyết đối (H1)", "Kiểm định gợi ý"],
        rows: [
          ["So sánh 2 điều kiện (có C)", "[Metric] của [I] KHÔNG khác [C]", "[Metric] của [I] khác [C]", "Cùng mục: Wilcoxon ghép cặp (liên tục), McNemar (nhị phân). Khác nhóm: Mann-Whitney U, Fisher exact"],
          ["So sánh ≥ 3 điều kiện", "[Metric] KHÔNG khác nhau giữa các điều kiện", "Ít nhất một cặp điều kiện khác nhau", "Friedman (liên tục) hoặc Cochran's Q (nhị phân), kèm hậu kiểm từng cặp có hiệu chỉnh Holm"],
          ["So sánh tương quan", "ρ(I) = ρ(C) (tức Δρ = 0)", "Δρ ≠ 0", "Bootstrap ghép cặp hoặc kiểm định hoán vị cho Δρ"],
          ["So ngưỡng tuyệt đối (không có C)", "[I] KHÔNG đạt [metric] ≥ θ", "[I] ĐẠT [metric] ≥ θ", "Wilcoxon 1 mẫu một phía (liên tục), Binomial exact một phía (tỷ lệ)"]
        ]
      }
    ]
  },
  {
    id: "m08",
    code: "RBL-3 · Bước 3 (§1–§8)",
    phase: "GĐ 2",
    pillar: "design",
    category: "Thiết kế & Proposal",
    roles: ["pl", "dg", "lr", "ms", "rw"],
    title: "Cấu trúc Đề cương Proposal 8 mục (§1–§8) & Yêu cầu Reviewer",
    subtitle: "Toàn bộ tiêu chuẩn viết §1–§8 gồm §5.7–5.10 (Đạo đức, Đối chứng công bằng, Metric, Thất bại) & §6 Power/TOST",
    hasReviewerUpdate: true,
    summary: "Hướng dẫn chi tiết 8 mục bắt buộc của team-synthesis/proposal.md, nhấn mạnh các điểm hay bị reviewer hội nghị bác bỏ: đạo đức §5.7, đối chứng công bằng §5.8, metric không tự xác nhận §5.9, phân loại thất bại §5.10, power/TOST/cụm/nhiều miền §6 và công thức chi phí API §8.",
    blocks: [
      {
        type: "table",
        heading: "Tổng quan 8 mục của Research Proposal (team-synthesis/proposal.md)",
        headers: ["Mục", "Yêu cầu bắt buộc"],
        rows: [
          ["§1 Tiêu đề & Thông tin", "Tên ngắn gọn, thành viên, ngày nộp, phiên bản (v1.0) và dòng Xung đột lợi ích & Hỗ trợ (ghi 'Không có' nếu không có)."],
          ["§2 Problem Statement (~1 trang)", "Bối cảnh thực tế → Hiện tại cộng đồng đã làm gì → GAP cụ thể → Vì sao GAP quan trọng. Bắt buộc gọi tên ≥ 3 paper cụ thể."],
          ["§3 Related Work", "Tổng hợp theo pattern (nhóm theo LLM/tool, metric, dataset), tuyệt đối không liệt kê rời rạc từng paper; trỏ thẳng vào GAP."],
          ["§4 Research Questions", "Ghi RQ đủ P/I/C/O cụ thể, cặp H0/H1 khớp kiểm định đã chọn (không để TBD), ngưỡng Threshold kèm nguồn Case 1/2/3."],
          ["§5 Experiment Protocol", "Đủ chi tiết để người khác chạy lại chính xác: §5.1–§5.6 cốt lõi + §5.7–§5.10 chuẩn reviewer quốc tế."],
          ["§6 Evaluation Plan", "Chuỗi RQ → Metric → Kiểm định → Điều kiện bác bỏ H0; diễn giải kết quả âm tính; định nghĩa sub-group trước; phân tích Power & 4 chốt nâng cao."],
          ["§7 Threats to Validity", "Đủ 4 nhánh Internal, External, Construct, Conclusion; mỗi Threat kèm Mitigation là hành động cụ thể đã/sẽ làm (không phải ý định mơ hồ)."],
          ["§8 Timeline, Phân công & Chi phí", "Bảng tiến độ 5 vai trò theo từng giai đoạn, công thức chi phí API (tính đủ token vào + ra + buffer 20%) và phương án dự phòng Nếu… thì…"]
        ]
      },
      {
        type: "list",
        heading: "§5.1–§5.6: Thiết kế kỹ thuật đủ tái lập",
        items: [
          "§5.1 LLM / Tool: ghi tên + snapshot chính xác (vd. gpt-4o-mini-2024-07-18), ngày truy cập, đường gọi API (tuyệt đối không trộn giao diện web với API), temperature, top_p, max_tokens và bắt buộc log finish_reason để đếm output bị cắt cụt.",
          "§5.2 Prompt: dán nguyên văn toàn bộ prompt vào Proposal, không ghi 'xem file X'.",
          "§5.3 Dataset & Pipeline: tên, kích thước, URL/license, seed chia mẫu (vd. random.seed(42)), danh sách ID tách bạch mục Pilot và Tập chính thức, thư viện tính metric kèm version.",
          "§5.4 Gán nhãn & IAA: ai gán nhãn, guideline, số người gán, thước đo IAA (Cohen's κ ≥ 0.7; nhãn thứ bậc dùng weighted κ; điểm liên tục dùng ICC / Krippendorff's α). Nếu không cần gán nhãn tay thì ghi rõ nguồn ground truth tự động.",
          "§5.5 Tính không tất định (K lần chạy): chốt số lần lặp K mỗi mục trên tập chính thức (khuyến nghị K ≥ 3) và quy tắc gộp (median cho điểm số, đa số cho nhãn đúng/sai). N phân tích vẫn là số mục, không phải N × K.",
          "§5.6 Thứ tự chạy: chia batch, trong mỗi batch chạy đủ các điều kiện theo thứ tự xáo ngẫu nhiên bằng seed cố định (không chạy hết toàn bộ điều kiện A rồi mới sang B để tránh trôi model theo thời gian)."
        ]
      },
      {
        type: "callout",
        kind: "reviewer",
        title: "Cập nhật Reviewer EAI FISAT — §5.7 đến §5.10 bắt buộc rà kỹ",
        body: "Đây là 4 nhóm lỗi nghiêm trọng mà reviewer hội nghị quốc tế thường dùng để bác bỏ bài thực nghiệm AI/SE:",
        items: [
          "§5.7 Đạo đức nghiên cứu: Khi có người tham gia (baseline người, gán nhãn ngoài nhóm, khảo sát), phải có phiếu đồng ý ngắn, mã ẩn danh (P01, P02...), nơi lưu và phạm vi truy cập; chưa duyệt mục này thì chưa thu dữ liệu người.",
          "§5.8 Đối chứng công bằng: Baseline phải chạy cấu hình mặc định/khuyến nghị của nó (không tắt tính năng sẵn có); mọi điều kiện dùng cùng ngân sách (lượt gọi, token, thời gian); nếu phương pháp đề xuất dùng Best-of-N thì baseline cũng được Best-of-N hoặc báo thêm pass@1.",
          "§5.9 Metric không tự xác nhận: Metric phải đo chất lượng thực chứ không đo việc 'tuân lệnh prompt'; metric dạng đếm (lỗi, assertion, mutant) phải chuẩn hóa theo kích thước (trên 100 LOC hoặc 1.000 token); cosine/SBERT phải kèm oracle chạy được hoặc mẫu chấm tay; metric tự tạo phải chấm tay kiểm chứng ≥ 30 mẫu bởi 2 người và báo κ.",
          "§5.10 Phân loại thất bại (Failure Taxonomy): Gắn đúng 1 nhãn fail_type cho mỗi lần hỏng: api | parse | harness | timeout | method. Lỗi hạ tầng của nhóm (harness) phải sửa và chạy lại TOÀN BỘ điều kiện kèm Amendment. Không điền 0 cho thất bại vào phân tích liên tục; chốt sẵn 2 phân tích: chính (trên các mục hợp lệ ở mọi điều kiện) và phụ (coi thất bại method là 'không đạt')."
        ]
      },
      {
        type: "callout",
        kind: "reviewer",
        title: "§6 Evaluation Plan: Power & 4 điều phải chốt trước khi chạy",
        body: "Nêu rõ chênh lệch nhỏ nhất đáng quan tâm, α = 0.05, power mục tiêu 0.8 (tính bằng G*Power hoặc statsmodels; không đủ power thì khai báo nghiên cứu thăm dò). Chốt rõ 4 điểm nếu áp dụng:",
        items: [
          "Không bác bỏ H0 ≠ tương đương: Kết quả không có ý nghĩa thống kê chỉ được viết 'chưa thấy khác biệt' (H0 không bao giờ được chấp nhận). Muốn kết luận 'tương đương / không kém' phải chốt trước lề δ và dùng kiểm định TOST / non-inferiority.",
          "Phân tích độ nhạy ngưỡng: Ngưỡng lấy từ Case 2/3 phải chạy lại kết luận với ít nhất 2 giá trị lân cận (vd. θ ± 0.05) và ghi rõ nếu kết luận đổi chiều.",
          "Dữ liệu cụm (clustered): Nhiều mục từ cùng 1 repository không độc lập — cần so ghép cặp trong từng repo hoặc gộp điểm theo repo trước khi kiểm định.",
          "Nhiều miền (ngôn ngữ, dự án, loại tác vụ): Phải định nghĩa miền trước khi chạy, báo kết quả và kiểm ngưỡng riêng từng miền chứ không chỉ gộp chung."
        ]
      }
    ]
  }
];
