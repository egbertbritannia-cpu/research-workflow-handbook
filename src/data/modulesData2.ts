import type { KnowledgeModule } from "./types";

export const MODULES_PART_2: KnowledgeModule[] = [
  {
    id: "m09",
    code: "RBL-4 · Gate E1–E7",
    phase: "GĐ 3",
    pillar: "experiment",
    category: "Thực nghiệm & Dữ liệu",
    roles: ["pl", "dg", "lr", "ms"],
    title: "Tập chính thức Niêm phong (4 lần chạy) & 7 Gate E1–E7 trước Pilot",
    subtitle: "Quy tắc tách đề thi niêm phong khỏi bài nháp và 7 cổng kỹ thuật bắt buộc trước khi chạy thử",
    hasReviewerUpdate: true,
    summary: "Phân định rạch ròi 4 lần chạy (Thử khả thi → Mini-pilot → Pilot → Chạy thật), cách bốc mẫu ngẫu nhiên bằng seed cố định và bảng 7 Gate E1–E7 phải đạt 100% trước khi chạy Pilot.",
    blocks: [
      {
        type: "diagram",
        id: "four-runs",
        caption: "4 lần chạy chuẩn trong nghiên cứu thực nghiệm: Mục Pilot (5–10 mẫu) dùng để thử và sửa kỹ thuật; Tập chính thức niêm phong hoàn toàn và chỉ mở 1 đợt ở Giai đoạn 4."
      },
      {
        type: "table",
        heading: "Phân biệt 4 lần chạy trong toàn bộ nghiên cứu",
        headers: ["Lần chạy", "Thời điểm", "Chạy trên mục nào", "Mục đích", "Đưa vào bài báo?"],
        rows: [
          ["① Thử khả thi", "Đầu GĐ 1", "1 mục bất kỳ", "Kiểm chứng tải được dữ liệu, chạy được 1 prompt và công cụ đo.", "Không"],
          ["② Mini-pilot", "GĐ 2 (chỉ khi ngưỡng Case 3)", "5–10 mục pilot", "Tạo căn cứ định lượng để đặt ngưỡng Threshold θ ghi vào Proposal.", "Chỉ dùng để đặt θ"],
          ["③ Pilot", "GĐ 3 (sau khi duyệt Proposal)", "Toàn bộ mục pilot", "Chạy toàn bộ pipeline đúng cấu hình Proposal để bắt lỗi kỹ thuật & kiểm giả định.", "Không (tránh luận vòng)"],
          ["④ Chạy thật (Full)", "GĐ 4", "Toàn bộ tập chính thức", "Thu dữ liệu chính thức (đủ K lần lặp mỗi mục) để kiểm định H0/H1.", "CÓ — Kết quả chính thức"]
        ]
      },
      {
        type: "callout",
        kind: "warn",
        title: "Quy tắc chọn mẫu & bảo vệ Tập chính thức",
        body: "Lấy các mục thỏa tiêu chí dataset rồi bốc ngẫu nhiên với seed cố định (vd. random.seed(42)) để ai chạy lại cũng ra cùng danh sách ID. Ghi nguồn + phiên bản dataset, tiêu chí lọc, seed và danh sách ID Pilot vs Chính thức vào Proposal §5. Mục hỏng kỹ thuật (không build được, sai định dạng) được thay bằng mục kế tiếp theo thứ tự bốc và ghi lý do vào notes.md — tuyệt đối không thay mục sau khi đã xem kết quả."
      },
      {
        type: "table",
        heading: "7 Quality Gates bắt buộc (E1–E7) trước khi chạy Pilot",
        headers: ["Gate", "Điều kiện Pass", "Nếu Fail → Xử lý"],
        rows: [
          ["E1 · Proposal duyệt", "Proposal đã được phê duyệt (kèm §5.7 đạo đức nếu có người); PL gắn tag Git proposal-v1.", "Dừng — tuyệt đối chưa chạy pilot hay thu dữ liệu."],
          ["E2 · Dataset", "File gốc đã có tại data/raw/ đúng format kèm README; từ đây data/raw/ chỉ đọc (read-only).", "DG hoàn thiện và kiểm tra format trước."],
          ["E3 · API test", "Script test_api.py chạy thông suốt và thu được 1 output mẫu.", "LR khắc phục kết nối / cấu hình API."],
          ["E4 · Metric script", "compute_metric.py chạy sạch trên dữ liệu giả và khớp 100% với 3–5 test case tính tay (hoàn hảo, rỗng, case thường).", "MS kiểm định lại công thức metric."],
          ["E5 · Kế hoạch IAA", "Proposal §5.4 có quy trình gán nhãn & ngưỡng IAA (hoặc ghi rõ không cần gán nhãn).", "Bổ sung rõ quy trình ở §5.4 trước khi chạy."],
          ["E6 · Ngân sách", "Chi phí ước tính (tính đủ token vào + ra + buffer 20%) ≤ ngân sách thực có.", "LR tính lại theo N thực tế hoặc Downscope."],
          ["E7 · GitHub & Secret", "Repo Private hoạt động, mọi thành viên push được, git status không lộ .env / api_key.txt / __pycache__/.", "PL sửa .gitignore ngay trong ngày."]
        ]
      }
    ]
  },
  {
    id: "m10",
    code: "RBL-4 · Mục 8.1–8.4",
    phase: "GĐ 3",
    pillar: "experiment",
    category: "Thực nghiệm & Dữ liệu",
    roles: ["dg", "lr", "ms", "pl"],
    title: "Quy trình chạy Pilot, Quyết định Scale & Xử lý INVALID > 20%",
    subtitle: "Các bước 8.1–8.4 trên mục Pilot và quy trình xác minh tối đa 1 lần khi lỗi vượt ngưỡng",
    summary: "Quy trình chuẩn chạy Pilot (chuẩn bị mẫu & IAA → chạy LLM & ghi JSONL log → phân tích histogram & giả định → ra quyết định Scale) cùng quy trình xử lý khi tỷ lệ INVALID vượt 20%.",
    blocks: [
      {
        type: "list",
        heading: "4 bước thực hiện Pilot (Mục 8.1–8.4)",
        ordered: true,
        items: [
          "8.1 Chuẩn bị mẫu Pilot (DG): lấy đúng danh sách mục Pilot ghi trong Proposal §5 lưu vào data/pilot_sample.csv (tuyệt đối không lấy mục của tập chính thức). Nếu cần gán nhãn tay, tạo pilot_ground_truth.csv và tính Cohen's κ ngay (κ ≥ 0.8 tốt; 0.7–0.8 chấp nhận; < 0.7 dừng sửa guideline rồi gán lại).",
          "8.2 Chạy LLM trên Pilot (LR): thực thi run_experiment.py đúng cấu hình Proposal §5 (model snapshot, temperature, top_p, max_tokens, prompt nguyên văn, số lần lặp). Ghi từng lượt gọi dạng JSONL vào results/pilot_api_log.txt (timestamp, response.model, token, cost, hash prompt, ID mục, điều kiện, lần lặp, thứ tự chạy, finish_reason) và giữ nguyên output gốc trong pilot_llm_output.csv.",
          "8.3 Phân tích Pilot (MS): chạy pilot_analysis.ipynb để tính metric, vẽ histogram phân phối và xác nhận lại kiểm định thống kê. Mục pilot không bao giờ được gộp vào phân tích xác nhận ở GĐ 4 để tránh luận vòng.",
          "8.4 Quyết định sau Pilot (PL chủ trì): đối chiếu bảng cây quyết định bên dưới trước khi mở Tập chính thức."
        ]
      },
      {
        type: "table",
        heading: "Bảng quyết định sau khi chạy Pilot (Mục 8.4)",
        headers: ["Kết quả Pilot", "Hành động bắt buộc"],
        rows: [
          ["Pipeline chạy sạch, format đúng, IAA đạt, INVALID ≤ 20%", "Phê duyệt Scale — chuyển sang Full Experiment ở GĐ 4."],
          ["Lỗi kỹ thuật nhỏ (script bug, parser format không đổi thiết kế)", "LR sửa trong ngày, ghi notes.md, không cần Amendment."],
          ["Metric không tính được", "Dừng ngay, báo người hướng dẫn và lập Amendment trong 24 giờ."],
          ["Tỷ lệ lượt chạy INVALID > 20%", "Dừng, điều tra nguyên nhân, ghi notes.md và áp dụng Quy trình xác minh lại Pilot bên dưới."],
          ["Phân phối dữ liệu rất khác giả định ban đầu", "Ghi notes.md và thảo luận với người hướng dẫn để quyết định có lập Amendment đổi kiểm định hay không."]
        ]
      },
      {
        type: "callout",
        kind: "warn",
        title: "Quy trình xác minh khi INVALID > 20% (Tối đa 1 lần xác minh)",
        body: "Tỷ lệ INVALID = (Số lượt theo Proposal chưa có output hợp lệ sau retry) / (Tổng số lượt dự kiến). Khi vượt 20%:",
        items: [
          "1. Dừng chạy, điều tra nguyên nhân gốc và ghi chi tiết vào notes.md.",
          "2. Nếu chỉ sửa lỗi kỹ thuật (không đổi thiết kế): chỉ được chạy xác minh lại Pilot TỐI ĐA 1 LẦN trên đúng các mục Pilot và cấu hình đã duyệt; lưu tách biệt log/output lần đầu và lần xác minh.",
          "3. Chỉ được sang Full khi lần xác minh đạt INVALID ≤ 20%, metric tính được và IAA đạt chuẩn.",
          "4. Nếu phải đổi prompt, model, metric hoặc thiết kế: bắt buộc xin duyệt Amendment trước.",
          "5. Nếu lần xác minh vẫn không đạt: không chạy Full, báo người hướng dẫn quyết định."
        ]
      }
    ]
  },
  {
    id: "m11",
    code: "RBL-4 · Mục 9.1–9.4",
    phase: "GĐ 4",
    pillar: "experiment",
    category: "Thực nghiệm & Dữ liệu",
    roles: ["dg", "lr", "ms", "rw"],
    title: "Full Experiment, Retry Backoff, Quy tắc K lần lặp & Failure Taxonomy",
    subtitle: "Mở tập chính thức đúng 1 đợt, xử lý lỗi API chuẩn xác, 6 quy tắc INVALID và trình tự thống kê 8 bước",
    hasReviewerUpdate: true,
    summary: "Trọn bộ kỹ thuật chạy Full Experiment (9.1–9.4): sơ đồ xử lý lỗi API + code Python Exponential Backoff, 6 quy tắc xử lý K lần lặp & Failure Taxonomy (api/parse/harness/timeout/method), kiểm giả định trước khi đọc p-value và chuẩn Figures ≥ 300 DPI.",
    blocks: [
      {
        type: "diagram",
        id: "api-retry",
        caption: "Sơ đồ xử lý lỗi API khi chạy Tập chính thức: phân tách rõ output hợp lệ, output rỗng (INVALID), rate limit 429 (Exponential Backoff + jitter), lỗi khác (raise) và đổi format (báo PL)."
      },
      {
        type: "code",
        heading: "Mã Python chuẩn: Gọi LLM với Exponential Backoff & Jitter",
        lang: "python",
        caption: "1 lần gọi ban đầu + tối đa 5 lần retry (chờ 1s, 2s, 4s, 8s, 16s + jitter). Hết retry trả về None để đánh dấu INVALID — không tự điền giá trị giả.",
        code: `import time, random

def call_llm_with_retry(prompt, max_retries=5):
    for retry in range(max_retries + 1):
        try:
            return client.chat.completions.create(
                model="gpt-4o-mini-2024-07-18",
                temperature=0.0,
                top_p=1.0,
                max_tokens=1024,
                messages=[{"role": "user", "content": prompt}],
            )
        except Exception as e:
            if "rate_limit" in str(e).lower() or "429" in str(e):
                if retry == max_retries:
                    break
                wait = (2 ** retry) + random.uniform(0, 1)
                print(f"Rate limit. Retry {retry + 1}/{max_retries} sau {wait:.1f}s")
                time.sleep(wait)
            else:
                raise  # Lỗi khác: dừng để biết nguyên nhân, không nuốt lỗi
    return None  # Hết retry: đánh dấu INVALID`
      },
      {
        type: "table",
        heading: "Failure Taxonomy — 5 nhãn bắt buộc trong excluded.csv & api_log",
        headers: ["Nhãn fail_type", "Ý nghĩa kỹ thuật", "Cách xử lý chuẩn"],
        rows: [
          ["api", "Lỗi HTTP 429 Rate Limit, 500/503, mất kết nối sau khi đã hết retry", "Ghi INVALID, không tự điền, tính riêng tỷ lệ lỗi API."],
          ["parse", "Output không đúng JSON RFC 8259, thiếu trường bắt buộc hoặc codeblock lỗi cấu trúc", "Lưu nguyên raw output, gắn nhãn parse trong excluded.csv."],
          ["harness", "Lỗi môi trường sandbox/Docker, script chấm lỗi hoặc tràn bộ nhớ/đĩa", "Lỗi hạ tầng của nhóm: sửa và chạy lại TOÀN BỘ điều kiện kèm Amendment."],
          ["timeout / length", "Quá thời gian thực thi hoặc finish_reason = length (cắt cụt max_tokens)", "Đếm riêng số lần cắt cụt token và báo rõ trong §3.2 & §4."],
          ["method", "Bản chất phương pháp tạo kết quả sai (vd. test không biên dịch được)", "Giữ nguyên trong phân tích phụ (coi là 'không đạt'); không thay bằng 0 ở phân tích liên tục."]
        ]
      },
      {
        type: "list",
        heading: "6 quy tắc xử lý K lần chạy & INVALID (Chốt trước khi mở Tập chính thức)",
        ordered: true,
        items: [
          "Một mục ở một điều kiện chỉ hợp lệ khi có ĐỦ K output hợp lệ để áp dụng quy tắc gộp (median / đa số). Không tự điền, không thay bằng 0 và không gọi thêm lượt bù ngoài K.",
          "Thiếu dù chỉ 1 output → đánh dấu mục–điều kiện là incomplete và ghi từng call/lý do kèm cột fail_type vào results/excluded.csv.",
          "Với so sánh ghép cặp, nếu mục thiếu K output ở bất kỳ điều kiện nào thì loại mục đó khỏi mọi điều kiện trong kiểm định chính (listwise deletion); sau đó so sánh đặc điểm nhóm bị loại với nhóm giữ lại (độ dài, độ khó, repo) để kiểm thiên lệch.",
          "Luôn báo riêng số call INVALID, N dự kiến, N hợp lệ và lý do loại theo điều kiện. Chạy thêm phân tích phụ (coi lỗi method là 'không đạt'); nếu hai phân tích ngược chiều phải báo cả hai ở §4 và Abstract.",
          "Nếu N hợp lệ < 80% N đã duyệt: dừng phân tích chính và xin duyệt Amendment — tuyệt đối không thay mẫu sau khi đã xem kết quả.",
          "Tra lại bảng cỡ mẫu và Power: nếu N hợp lệ thấp hơn N cần thiết để đạt power 0.8 thì phải ghi nhận cặp so sánh đó là thăm dò (exploratory)."
        ]
      },
      {
        type: "list",
        heading: "8 bước phân tích thống kê chuẩn trong full_analysis.ipynb (MS)",
        ordered: true,
        items: [
          "Chạy script kiểm sạch dữ liệu trước: kiểm ID trùng/thiếu, lỗi parser, giá trị ngoài miền hợp lệ (loại), lệch lịch xáo batch; outlier nằm trong miền hợp lệ KHÔNG tự loại mà báo kèm phân tích có/không có outlier.",
          "Tính thống kê mô tả TRƯỚC kiểm định: trung vị (median), IQR, min–max mỗi điều kiện; vẽ boxplot và histogram của hiệu từng mục (Wohlin et al., 2024).",
          "Kiểm tra giả định trước khi đọc p-value: kiểm tính đối xứng của hiệu cặp (Wilcoxon), tính độc lập giữa các mục (cảnh báo dữ liệu cụm theo repo), ghi số cặp có hiệu bằng 0.",
          "Chạy đúng kiểm định đã khóa trong Proposal (α = 0.05; có hiệu chỉnh Holm/Bonferroni khi chạy nhiều kiểm định).",
          "Tính Effect Size khớp thiết kế (ghép cặp: rank-biserial r / Cohen's dz; độc lập: Cliff's δ / Cohen's d) kèm khoảng tin cậy 95% của chênh lệch.",
          "Xuất results/summary.csv (mỗi dòng 1 metric × điều kiện hoặc cặp so sánh: N hợp lệ, median, IQR, statistic, p-value chính xác, effect size, 95% CI) để §4 chép thẳng không tính lại.",
          "Viết results/codebook.md định nghĩa ý nghĩa, đơn vị và miền giá trị của từng cột trong full_llm_output.csv, excluded.csv và summary.csv.",
          "Kết luận minh bạch từng RQ (reject / fail to reject H0) và xuất ≥ 2 biểu đồ sắc nét ≥ 300 DPI (distribution + comparison) vào figures/."
        ]
      },
      {
        type: "table",
        heading: "Bảng xử lý sự cố: Khi gặp vấn đề trong Full Experiment (RBL-4.03)",
        headers: ["Vấn đề phát sinh", "✘ Tuyệt đối không được làm", "✔ Bắt buộc phải làm"],
        rows: [
          ["Kết quả thấp hơn Threshold (âm tính)", "Đổi threshold, thêm RQ mới, chọn tập con tốt hơn để báo cáo", "Báo cáo kết quả thật trung thực và giải thích nguyên nhân trong §5 Discussion"],
          ["Dataset bị thiếu cỡ mẫu N", "Tự thêm dữ liệu bên ngoài chưa qua kiểm chứng", "Ghi nhận Deviation ở §3, báo người hướng dẫn và lập Amendment nếu N < 80% N gốc"],
          ["API trả kết quả khác lạ / lỗi", "Bỏ qua hoặc âm thầm xóa khỏi file CSV", "Ghi đầy đủ vào log JSONL, phân loại fail_type và tính riêng tỷ lệ INVALID"],
          ["Metric không tính được ở một số case", "Bỏ qua không báo hoặc tự điền 0 vào phân tích chính", "Ghi INVALID kèm nguyên nhân cụ thể vào excluded.csv và báo cáo riêng"]
        ]
      }
    ]
  },
  {
    id: "m12",
    code: "RBL-4.2 & RBL-0.11",
    phase: "GĐ 4",
    pillar: "experiment",
    category: "Hạ tầng & Đọc thêm",
    roles: ["lr", "dg", "ms", "pl"],
    title: "Chạy Thực nghiệm trên Colab / Kaggle & Đọc thêm ScientistTwo",
    subtitle: "Quản lý Secrets, checkpoint chống ngắt phiên trên cloud và 3 luật vàng khi đọc paper do AI tự sinh",
    summary: "So sánh Google Colab và Kaggle Notebooks kèm mẫu code Secrets + checkpoint mỗi 50 dòng, cùng mục đọc thêm về hệ thống ScientistTwo và 3 quy tắc học thuật bắt buộc khi tham khảo paper do AI tạo.",
    blocks: [
      {
        type: "table",
        heading: "So sánh Google Colab vs Kaggle Notebooks khi chạy thực nghiệm dài",
        caption: "Hạn mức GPU/RAM miễn phí thay đổi theo thời gian — luôn kiểm tra trang chính thức trước khi lập kế hoạch và bắt buộc dùng cơ chế checkpoint. Mọi kết quả cuối cùng phải commit lên GitHub.",
        headers: ["Tiêu chí", "Google Colab", "Kaggle Notebooks"],
        rows: [
          ["Phù hợp nhất", "Gọi API LLM, xử lý dữ liệu nhẹ, dễ mount Google Drive và chia sẻ notebook", "Chạy model local cần GPU ổn định và dataset dung lượng lớn"],
          ["Lưu trữ kết quả", "Mount Google Drive trực tiếp để ghi checkpoint liên tục", "Lưu tại /kaggle/working/ và bấm Save Version → Save & Run All"],
          ["Quản lý API Key", "Colab Secrets (biểu tượng chìa khóa) → userdata.get(...)", "Kaggle Secrets → UserSecretsClient().get_secret(...)"]
        ]
      },
      {
        type: "code",
        heading: "Mẫu code Colab: Mount Drive, Secrets an toàn & Checkpoint mỗi 50 dòng",
        lang: "python",
        caption: "Khi phiên bị ngắt, đọc lại file checkpoint để lọc những item_id chưa chạy rồi chạy tiếp, tuyệt đối không hardcode API key trong notebook.",
        code: `from google.colab import drive, userdata
import os, pandas as pd

# 1. Mount Google Drive để bảo toàn kết quả
drive.mount('/content/drive')
OUTPUT_DIR = '/content/drive/MyDrive/RBL-experiment/results'
CHECKPOINT_PATH = f'{OUTPUT_DIR}/checkpoint_full.csv'

# 2. Lấy API key qua Colab Secrets (KHÔNG hardcode)
os.environ['OPENAI_API_KEY'] = userdata.get('OPENAI_API_KEY')

# 3. Lưu checkpoint định kỳ mỗi 50 dòng
results = []
for i, row in enumerate(dataset_rows, start=1):
    res = run_one_item(row)
    results.append(res)
    if i % 50 == 0:
        pd.DataFrame(results).to_csv(CHECKPOINT_PATH, index=False)`
      },
      {
        type: "prose",
        heading: "Đọc thêm: Một vòng nghiên cứu do AI tự làm (ScientistTwo)",
        paragraphs: [
          "ScientistTwo (Google Cloud AI Research, arXiv 2609.19644) là hệ thống AI tự động chạy trọn vòng nghiên cứu: sinh ý tưởng → thiết kế thí nghiệm → ablation → viết bài báo → tự bình duyệt, công khai 86 bài kèm code (chủ yếu ở mảng LLM, robotics, neuroscience, health).",
          "Cách khai thác đúng mục đích: chỉ xem như tài liệu tham khảo cấu trúc (cách tổ chức bài báo thực nghiệm, bảng ablation, cách đóng gói mã nguồn tái lập) và đối chiếu với quy trình RBL-1 → RBL-5 của nhóm."
        ]
      },
      {
        type: "callout",
        kind: "warn",
        title: "3 luật bắt buộc khi đọc paper từ ScientistTwo",
        body: "Tuyệt đối không nhầm lẫn sản phẩm do AI tự sinh với công trình khoa học đã qua bình duyệt độc lập:",
        items: [
          "① Không phải bằng chứng khoa học: Paper do AI sinh chưa qua peer review — KHÔNG đưa vào Evidence Table, KHÔNG đếm vào PRISMA, KHÔNG trích làm nguồn cho ngưỡng Threshold hay Baseline (các tỷ lệ 'beating SOTA' hay 'acceptance' trên trang là tự báo cáo / do AI reviewer chấm).",
          "② Không sao chép về làm của mình: Không lấy RQ, ý tưởng, mã nguồn (không ghi license) hay câu chữ từ các bài này đưa vào nghiên cứu của nhóm.",
          "③ Khai báo minh bạch nếu tham khảo: Nếu có đọc để học cấu trúc trình bày hoặc cách tổ chức gói tái lập, ghi rõ đã đọc bài nào và học điểm gì trong phần Phương pháp."
        ]
      }
    ]
  },
  {
    id: "m13",
    code: "RBL-5a · Setup & Venue",
    phase: "GĐ 3 & 5",
    pillar: "writing",
    category: "Viết bài báo §1–§7",
    roles: ["pl", "dg", "lr", "ms", "rw"],
    title: "Overleaf, Tra hạng Venue (CORE/CCF/Q1–Q4), BibTeX & Gói tái lập Zenodo",
    subtitle: "Dựng khung LaTeX chuẩn IEEE/ACM/LNCS ngay từ đầu, kiểm deadline giờ AoE và đóng gói DOI tái lập",
    hasReviewerUpdate: true,
    summary: "Bảng chọn template Overleaf theo venue, 4 trang tra deadline và xếp hạng CORE/CCF/SCImago Q1–Q4, quy tắc quản lý references.bib, và chuẩn đóng gói gói tái lập trên Zenodo/figshare kèm mục Data Availability.",
    blocks: [
      {
        type: "table",
        heading: "Chọn Template Overleaf đúng chuẩn ngay từ đầu",
        headers: ["Loại Venue nhắm tới", "Template LaTeX", "Ghi chú định dạng"],
        rows: [
          ["IEEE Conference (ICSME, SANER, ASE, FISAT, KSE…)", "IEEEtran (2 cột, 10pt)", "Phổ biến nhất trong Kỹ nghệ phần mềm; mặc định dùng nếu chưa chốt venue cụ thể."],
          ["ACM Conference (ESEC/FSE, ISSTA, ICSE…)", "acmart (option sigconf)", "Kiểm kỹ yêu cầu double-blind (option anonymous) trong Call for Papers."],
          ["Springer LNCS", "llncs (1 cột)", "Không tự ý đổi lề (margin) hay cỡ chữ của template gốc."]
        ]
      },
      {
        type: "table",
        heading: "4 cổng tra cứu Deadline & Bảng xếp hạng Venue",
        caption: "Lưu ý đổi giờ AoE sang giờ Việt Nam: 23:59 AoE ngày D = 18:59 ngày D+1 (GMT+7). Chọn venue có hạn nộp cách ngày hoàn tất kết quả thực nghiệm ít nhất 30 ngày; tuyệt đối không nộp song song 1 bản thảo cho 2 nơi.",
        headers: ["Cổng tra cứu", "Phạm vi & Cách dùng", "Xếp hạng hiển thị"],
        rows: [
          ["SE Deadlines (se-deadlines.github.io)", "Chuyên ngành SE (ICSE, FSE, ISSTA, ASE, ICSME, SANER, ESEM, RE…); lọc track research/industry — nên mở đầu tiên.", "CORE"],
          ["Conference Deadlines (conference-deadlines.github.io)", "~320 hội nghị CNTT across 10 lĩnh vực (SE, AI, Security…); tự đổi về múi giờ địa phương.", "CORE"],
          ["CCF Deadlines (ccfddl.com)", "Đếm ngược deadline hội nghị CNTT, tiện đối chiếu song song hai bảng xếp hạng.", "CCF (A/B/C) + CORE"],
          ["CORE Portal & SCImago (SJR)", "Tra hạng hội nghị chính thức tại CORE Portal; tra hạng tạp chí (ghi đủ 'Q1, Software, 2024') tại SCImago.", "CORE / Q1–Q4"]
        ]
      },
      {
        type: "list",
        heading: "Quy chuẩn BibTeX (references.bib) & IEEE Keywords",
        items: [
          "Key trích dẫn theo chuẩn authorYEARkeyword (vd. chen2023testgen); 100% entry bắt buộc có doi hoặc url hợp lệ.",
          "Bài báo đã đăng kỷ yếu/tạp chí phải trích bản đã xuất bản chính thức, không trích bản arXiv (chỉ ghi preprint nếu chưa xuất bản).",
          "Bắt buộc trích dẫn bài gốc của mọi model, công cụ, metric và dataset sử dụng trong bài (vd. technical report model, paper SBERT, paper Defects4J) — reviewer coi thiếu trích dẫn nền tảng là lỗi.",
          "Tuyệt đối không cite Wikipedia, blog cá nhân, Stack Overflow hay README GitHub.",
          "IEEE Keywords: 4–6 thuật ngữ chữ thường phân tách bằng dấu phẩy, chuẩn theo IEEE Thesaurus (viết đầy đủ 'large language models', không viết tắt 'LLMs')."
        ]
      },
      {
        type: "callout",
        kind: "note",
        title: "Gói tái lập (Zenodo / figshare) & Mục Data Availability",
        body: "Vì kho GitHub nhóm để chế độ Private, trước khi nộp bài cần đóng gói code, prompt nguyên văn, raw output, dữ liệu được phép chia sẻ và README hướng dẫn chạy lại rồi lưu trữ trên Zenodo hoặc figshare để nhận mã DOI cố định (bền vững hơn link web cá nhân). Nếu venue chấm mù đôi (double-blind), nộp bản ẩn danh (bỏ tên tác giả, tên repo, lời cảm ơn) và chỉ chèn DOI thật ở bản camera-ready. Đặt 2 mục Conflict of Interest và Data Availability ngay trước References."
      }
    ]
  },
  {
    id: "m14",
    code: "GUIDE 8 · §1 & §2",
    phase: "GĐ 3",
    pillar: "writing",
    category: "Viết bài báo §1–§7",
    roles: ["rw", "dg", "pl"],
    title: "Viết §1 Introduction (5 đoạn) & §2 Related Work (Theo Theme)",
    subtitle: "Cấu trúc 5 đoạn chuẩn quốc tế, ví dụ ✘/✔, trích dẫn nguyên văn từ paper arXiv/EASE/FSE/TSE và lỗi Reviewer",
    hasReviewerUpdate: true,
    summary: "Hướng dẫn viết §1 Introduction (tách biệt lợi ích hiểu biết ở §1 và ứng dụng ở §7) và §2 Related Work gom theo chủ đề dẫn tới GAP, kèm ví dụ đối chiếu ✘ Chưa tốt / ✔ Tốt hơn và trích dẫn nguyên văn từ các paper đã xuất bản [A]/[B]/[S]/[Y].",
    blocks: [
      {
        type: "table",
        heading: "Cấu trúc 5 đoạn của §1 Introduction (RW · ~1 trang)",
        caption: "Lưu ý của Booth et al. (2024): Đoạn 3 nêu lợi ích về HIỂU BIẾT ngay sau GAP (kết quả giúp giải thích điều gì); phần ứng dụng thực tế 'ai dùng làm gì' đưa xuống §7 Conclusion.",
        headers: ["Đoạn", "Vai trò lập luận", "Câu mở gợi ý"],
        rows: [
          ["Đoạn 1", "Vấn đề thực tế: vì sao tốn kém / quan trọng (có trích dẫn & số)", "“Writing [X] manually is time-consuming and error-prone…”"],
          ["Đoạn 2", "State of the Art: cộng đồng đã làm được 2–3 hướng nào (có cite)", "“Recent studies have shown that LLMs can…”"],
          ["Đoạn 3", "GAP cụ thể (tên LLM, metric, dataset) + lợi ích về hiểu biết", "“However, in the studies we reviewed, none evaluates … on … using …”"],
          ["Đoạn 4", "Contribution cụ thể (không cite; khớp RQ; điền 1 dòng kết quả sau khi §4 xong)", "“In this paper, we investigate / compare…”"],
          ["Đoạn 5", "Cấu trúc bài báo (1–2 câu, tùy chọn khi giới hạn trang)", "“The rest of this paper is structured as follows…”"]
        ]
      },
      {
        type: "compare",
        heading: "Đối chiếu §1 Introduction: ✘ Chưa tốt vs ✔ Tốt hơn",
        bad: "“Artificial intelligence is increasingly used in software engineering. Many studies show that LLMs are powerful. However, there are still few studies on test generation. In this paper, we propose a novel approach to evaluate LLMs. The results are promising.”",
        good: "[1 Vấn đề] “Writing unit tests by hand takes about [x]% of developer time [A].” [2 SOTA] “Recent studies [B, C, D] use LLMs to generate unit tests and report line coverage between 55% and 80%.” [3 GAP] “However, none of them reports mutation score for Java functions with branching logic, so fault-detection ability remains unclear.” [4 Contribution] “We compare GPT-4o mini with EvoSuite on 200 functions from [dataset] using mutation score.” [5 Cấu trúc] “Section 2 reviews related work, Section 3 describes the method…”",
        note: "Tránh câu mở rỗng ('AI is increasingly...'), tránh 'Previous studies show...' không có trích dẫn và tuyệt đối không tự phong 'novel approach' nếu chỉ là replication có thay đổi."
      },
      {
        type: "quote",
        heading: "📄 Trích dẫn nguyên văn từ paper đã xuất bản cho §1 Introduction",
        intro: "Học cách từng câu làm đúng nhiệm vụ lập luận (không chép câu vào bài của nhóm):",
        items: [
          { role: "[1 Vấn đề]", text: "“Manually writing and maintaining high-quality unit tests can be very time-consuming and laborious [19, 44].”", source: "[Y] Yuan et al. (FSE 2024), tr. 2" },
          { role: "[2 State of the art]", text: "“Traditional unit test generation techniques leverage search-based [10, 20, 37], constraint-based [16, 28, 83], or random-based strategies [59, 87] to generate a suite of unit tests with the main goal of maximizing the coverage in the software under test.”", source: "[Y] Yuan et al. (FSE 2024), tr. 2" },
          { role: "[3 GAP]", text: "“However, it is currently unclear the effectiveness of using prompt-based pre-trained code generation models to generate unit tests for strongly typed languages such as Java.”", source: "[S] Siddiq et al. (EASE 2024), tr. 1" },
          { role: "[1 Bối cảnh]", text: "“Unit testing is a widely accepted approach to software testing that aims to validate the functionality of individual units within an application.”", source: "[A] Tang et al. (TSE 2024), tr. 1" },
          { role: "[2 Vấn đề]", text: "“Despite the SBST performing well in generating unit tests, there is still a learning cost for test personnel with limited experience.”", source: "[A] Tang et al. (TSE 2024), tr. 1" },
          { role: "[3 Khoảng trống]", text: "“However, it is still unknown whether the unit tests generated by SBST can be compared with advanced artificial intelligence models and techniques.”", source: "[A] Tang et al. (TSE 2024), tr. 1–2" },
          { role: "[4 Contribution]", text: "“A systematic study of three LLMs for zero-shot unit test generation for 194 classes from 47 open-source projects in the SF110 dataset [21] and 160 classes from the HumanEval dataset [5].”", source: "[S] Siddiq et al. (EASE 2024), tr. 2" },
          { role: "[RQ tường minh]", text: "“RQ3 (Code Coverage): How does ChatGPT perform with SBST in terms of code coverage?”", source: "[A] Tang et al. (TSE 2024), tr. 2" },
          { role: "[Báo trước kết quả bằng số]", text: "“Plain-LLM obtains, in total, 49.95%, 35.33%, and 33.82% on line/branch/mutation coverage”", source: "[B] Konstantinou et al. (arXiv 2026), tr. 1" }
        ],
        sourcesNote: "Nguồn CC BY 4.0: [A/T] Tang et al. (IEEE TSE 2024, arXiv:2307.00588); [B] Konstantinou et al. (arXiv:2601.09695); [S] Siddiq et al. (EASE 2024, arXiv:2305.00418); [Y] Yuan et al. (ACM FSE 2024, arXiv:2305.04207)."
      },
      {
        type: "list",
        heading: "4 bước viết §2 Related Work theo Theme (DG · ~1–1.5 trang)",
        ordered: true,
        items: [
          "Nhóm theo 2–3 Theme (vd. 2.1 LLM sinh test, 2.2 Đánh giá năng lực bắt lỗi bằng mutation): mỗi theme 4–6 paper, bỏ các bài không phục vụ GAP.",
          "Mỗi theme viết đủ 3 lớp ý: (a) các nghiên cứu này làm gì nhìn chung → (b) họ tìm thấy gì (kèm 1–2 con số có nguồn) → (c) hạn chế chung của cả nhóm.",
          "Tùy chọn thêm bảng tổng hợp (Paper | Tool/LLM | Metric | Dataset | Kết quả chính) để người đọc nhìn thấy pattern ngay lập tức.",
          "Kết bằng Đoạn định vị ('Unlike prior work, this paper...') khớp chặt với GAP ở §1 đoạn 3 và có một đoạn ngắn so trực tiếp với paper phản chứng gần nhất."
        ]
      },
      {
        type: "compare",
        heading: "Đối chiếu §2 Related Work: Liệt kê rời rạc vs Tổng hợp theo Theme",
        bad: "“Smith (2023) used GPT-3.5. Jones (2024) used GPT-4. Tran (2024) evaluated LLaMA.”",
        good: "“Studies that use LLMs to generate unit tests report line coverage between 55% and 80% [A, B, D]. These works evaluate on small benchmarks and do not measure fault detection [A, C], which leaves open how well generated tests find real faults.”"
      },
      {
        type: "callout",
        kind: "warn",
        title: "Lỗi hay gặp khi viết §1 Introduction & §2 Related Work",
        body: "Rà lại bản nháp để tránh dứt điểm các lỗi khiến reviewer mất điểm ấn tượng ban đầu:",
        items: [
          "§1: Mở bằng câu rỗng ('Artificial intelligence is increasingly...'); viết 'Previous studies show...' mà không \\cite{}; hứa hẹn contribution mơ hồ ('novel approach'); viết dài quá 1.5 trang lấn sang nội dung Related Work.",
          "§2: Liệt kê từng bài theo thứ tự thời gian; trích dẫn bài chưa từng đọc (chỉ thấy tên trong bài khác); quên so sánh với paper phản chứng gần nhất trong rq-validation.md; dài quá 1.5 trang hoặc không dẫn tới GAP."
        ]
      },
      {
        type: "callout",
        kind: "reviewer",
        title: "Cập nhật Reviewer EAI FISAT cho §2 Related Work",
        body: "Phải dùng TÊN CHUẨN của hiện tượng trong cộng đồng học thuật và trích dẫn các công trình nền của mảng đó (không chỉ trích bài gốc của model, metric, dataset). Tuyệt đối không chỉ tìm theo tên gọi nhóm tự đặt khiến bỏ sót cả một nhánh nghiên cứu lớn; mọi trích dẫn trong references.bib phải là bài nhóm thực sự đã đọc ít nhất abstract và kết quả."
      }
    ]
  },
  {
    id: "m15",
    code: "GUIDE 8 · §3 & Claims",
    phase: "GĐ 3",
    pillar: "writing",
    category: "Viết bài báo §1–§7",
    roles: ["lr", "ms", "pl"],
    title: "Viết §3 Methodology (§3.1–3.4) & Bảng Claim → Evidence → Warrant",
    subtitle: "Viết phương pháp đủ tái lập, mẫu khai báo Deviation và kiểm soát lập luận bằng claims.md",
    hasReviewerUpdate: true,
    summary: "Quy trình 4 bước viết mọi section, 6 quy tắc chung của bài báo khoa học, bảng Claim → Evidence → Warrant (claims.md), chi tiết §3.1–§3.4 kèm ví dụ ✘/✔ và trích dẫn nguyên văn từ paper [S]/[T]/[Y]/[B].",
    blocks: [
      {
        type: "list",
        heading: "Quy trình 4 bước & 6 quy tắc vàng cho toàn bộ bài báo",
        ordered: true,
        items: [
          "4 bước viết: (1) Gom nguyên liệu đúng file trong repo (không viết từ trí nhớ) → (2) Lập khung 1 dòng/đoạn → (3) Viết bản nháp (số liệu chép thẳng từ summary.csv) → (4) Tự kiểm (chép riêng câu đầu mọi đoạn ra đọc xem có thành mạch lập luận không) rồi gửi PL review.",
          "Mỗi đoạn 1 ý, câu đầu là CÂU THÔNG ĐIỆP (điều cần nhớ), đặt tham chiếu bảng/hình trong ngoặc cuối câu — hạn chế mở đầu bằng 'Table 2 shows...'.",
          "Thì quá khứ cho việc nhóm đã làm ('We ran...', 'We excluded...'); thì hiện tại cho điều bảng/hình đang thể hiện ('The two approaches differ most... (Table 2).').",
          "Mọi khẳng định phải có ít nhất 1 trong 3 chỗ dựa: trích dẫn, số liệu của nhóm, hoặc tham chiếu bảng/hình. Số liệu luôn đi kèm N và đơn vị.",
          "Cấm dùng 'significantly', 'novel', 'state-of-the-art' khi chưa có kiểm định thống kê hoặc nguồn chứng minh tương ứng."
        ]
      },
      {
        type: "table",
        heading: "Bảng lập luận Claim → Evidence → Warrant (paper/claims.md)",
        caption: "Nếu một Claim không viết được cột Warrant thì phải thu hẹp Claim. Giới hạn phạm vi luôn ghi thành một câu tách riêng sau Warrant. Người review độc lập hỏi 4 câu: Claim có vượt Evidence? Warrant nào bị ẩn? Có cách giải thích khác chưa thừa nhận? Đoạn này trả lời RQ nào?",
        headers: ["Claim (Nhóm khẳng định gì)", "Evidence (Số liệu / Bảng / Cite)", "Warrant (Vì sao Evidence đủ suy ra Claim) + Giới hạn riêng"],
        rows: [
          [
            "Test do LLM sinh phát hiện nhiều mutant hơn baseline",
            "Mutation score hai điều kiện, N, p-value, Effect Size (Bảng 3)",
            "Warrant: Mutation score cao hơn phản ánh bộ test tiêu diệt nhiều đột biến nhân tạo hơn — thước đo được chấp nhận cho năng lực bắt lỗi. Giới hạn: chỉ áp dụng cho các project Java trong dataset, không suy ra cho ngôn ngữ khác."
          ]
        ]
      },
      {
        type: "table",
        heading: "Cấu trúc 4 tiểu mục của §3 Methodology (LR: §3.1–3.2 · MS: §3.3–3.4)",
        headers: ["Tiểu mục", "Phụ trách", "Nội dung bắt buộc để người khác chạy lại được"],
        rows: [
          ["3.1 Dataset", "LR", "Tên, URL, phiên bản/commit, license; cỡ mẫu N; tiêu chí lọc & số mục loại; thống kê mô tả; trích bài gốc dataset; checksum hoặc ngày tải."],
          ["3.2 Setup / Pipeline", "LR", "Model snapshot chính xác + ngày truy cập + đường gọi API (không trộn web); temperature, top_p, max_tokens + số output cắt cụt (finish_reason=length); số lần lặp K; prompt nguyên văn (hoặc Appendix); cách xử lý 5 loại fail_type; link gói tái lập."],
          ["3.3 Metrics", "MS", "Tên metric, ý nghĩa, công thức (nếu không chuẩn); tên thư viện & version; ngưỡng Threshold cùng nguồn Case 1/2/3."],
          ["3.4 Statistical Analysis", "MS", "Kiểm định đã chọn & lý do (kiểu dữ liệu, ghép cặp/độc lập); mức α & hiệu chỉnh đa kiểm định; Effect Size + thang đọc; trích dẫn 1 tài liệu chuẩn SE (vd. Arcuri & Briand / Wohlin et al.)."]
        ]
      },
      {
        type: "compare",
        heading: "Đối chiếu §3.2 Setup: ✘ Chưa tốt vs ✔ Tốt hơn (có cập nhật Reviewer EAI FISAT)",
        bad: "“We used GPT-4 to generate tests with a suitable prompt. Each function was tested and the results were evaluated. Invalid answers were removed.”",
        good: "“We queried gpt-4o-mini-2024-07-18 through the API (accessed 3–12 March 2026) with temperature 0, top_p 1 and max_tokens 1024. Each of the 200 functions was submitted three times; the full prompt is given in Appendix A. Every failed response was logged with its failure type (API error, unparsable output, harness, timeout, method); the primary paired analysis uses the 184 of 200 functions with valid outputs under every condition, and a sensitivity analysis counts each method failure as a fail for that condition. Scripts and raw outputs are available at [repo link].”",
        note: "Mọi sai lệch so với Proposal đã duyệt phải khai báo nguyên mẫu: “We deviated from the proposed protocol in that … (approved on [date]).”"
      },
      {
        type: "quote",
        heading: "📄 Trích dẫn nguyên văn từ paper đã xuất bản cho §3 Methodology",
        items: [
          { role: "[Đối tượng & LLM cụ thể]", text: "“For our experiments, we selected six complete open-source Java repositories [...] All five approaches are executed on the latest available models, namely GPT-4o-mini, Llama 3.3 70B, and DeepSeek V3.”", source: "[B] Konstantinou et al., tr. 1 & 3" },
          { role: "[Model + version]", text: "“In this study, we used code-davinci-002, the most powerful codex model version of Codex.”", source: "[S] Siddiq et al., tr. 3" },
          { role: "[Tham số + lý do]", text: "“[…] we set the model’s temperature as zero in order to produce more deterministic and reproducible output motivated by previous studies [15, 53, 56].”", source: "[S] Siddiq et al., tr. 4" },
          { role: "[Pipeline & Metric]", text: "“We measure the effectiveness of the generated test suites using standard test adequacy metrics [13], namely line coverage, branch coverage, and the mutation score [14].”", source: "[B] Konstantinou et al., tr. 3" },
          { role: "[Cỡ mẫu + lý do]", text: "“Considering the costs of using ChatGPT API and the manual efforts, we further sample 1,000 data pairs as our final benchmark for the empirical study…”", source: "[Y] Yuan et al., tr. 5" },
          { role: "[Chạy lặp kiểm soát ngẫu nhiên]", text: "“As Evosuite leverages genetic algorithms in selecting and generating test cases, to reduce the bias introduced by randomness, we run 30 times for each class.”", source: "[T] Tang et al., tr. 3" },
          { role: "[Quy tắc loại trừ & Dữ liệu công khai]", text: "“That is, if the length of a class is larger than 4,096 tokens, we discard it.” · “The experimental results and raw data are available at: https://sites.google.com/view/chatgpt-sbst”", source: "[T] Tang et al., tr. 3 & 10" },
          { role: "[Kiểm định + Effect size Â12]", text: "“We employ the Mann–Whitney U test [33]... p-value is less than 0.05.” · “negligible, small, medium, and large differences are indicated by A12 over 0.56, 0.64, 0.71, and 0.8, respectively.”", source: "[B] tr. 3 & [A] tr. 8" }
        ]
      },
      {
        type: "callout",
        kind: "warn",
        title: "Lỗi hay gặp khi viết §3 Methodology",
        body: "Chỉ ghi tên chung chung 'GPT-4' không kèm snapshot & ngày truy cập; giấu prompt hoặc chỉ viết 'xem file X' thay cho mô tả cần thiết; quên số lần chạy lặp K; tự ý đổi kiểm định sau khi thấy dữ liệu mà không khai báo Deviation; thiếu công thức hoặc nguồn gốc của metric và baseline."
      }
    ]
  },
  {
    id: "m16",
    code: "GUIDE 9 · §4, §5 & §6",
    phase: "GĐ 4",
    pillar: "writing",
    category: "Viết bài báo §1–§7",
    roles: ["ms", "pl", "rw"],
    title: "Viết §4 Results, §5 Discussion (5.1–5.5) & §6 Threats to Validity",
    subtitle: "Trình bày số liệu khách quan, phân tích 10–20 case lỗi thận trọng và cấu trúc 3 phần cho 4 nhánh Threats",
    hasReviewerUpdate: true,
    summary: "Cách trình bày §4 Results chuẩn (chỉ báo số, đủ p chính xác + Effect Size + 95% CI + INVALID), §5 Discussion 5 tiểu mục với ngôn ngữ thận trọng, và §6 Threats to Validity 4 nhánh kèm Mitigation đã thực hiện.",
    blocks: [
      {
        type: "list",
        heading: "4 bước viết mỗi RQ trong §4 Results (MS · 1–1.5 trang · KHÔNG giải thích nguyên nhân)",
        ordered: true,
        items: [
          "Nêu lại nguyên văn RQ và cặp H0/H1 từ Proposal.",
          "Báo thống kê mô tả: trung vị & IQR (hoặc mean ± std nếu gần chuẩn), kèm N thực tế hợp lệ và tỷ lệ INVALID theo từng fail_type & điều kiện.",
          "Báo kết quả kiểm định: tên phép kiểm định, p-value chính xác (không chỉ viết p < 0.05), Effect Size kèm mức diễn giải, khoảng tin cậy 95% của chênh lệch và kết luận reject / fail to reject H0.",
          "Đặt tham chiếu (Table X), (Figure Y) trong ngoặc cuối câu phát hiện. Nếu có nhiều miền (ngôn ngữ, dự án) phải báo từng miền; nếu mean và median/rank ngược chiều phải báo cả hai."
        ]
      },
      {
        type: "compare",
        heading: "Đối chiếu §4 Results: ✘ Chưa tốt vs ✔ Tốt hơn",
        bad: "“Approach A performed significantly better than Approach B (p < 0.05), which shows that LLMs are effective for this task.”",
        good: "“For RQ1, Approach A reached a median of 0.84 (IQR 0.78–0.90, N = 197 of 200 functions; each function run K = 3 times and summarised by its median; 49 of 600 responses (8.2%) were invalid). Compared with Approach B, the difference was statistically significant (paired Wilcoxon, p = 0.007) with a medium effect (paired rank-biserial r = 0.38; median paired difference 0.11, 95% CI 0.05–0.17), so we reject H0.”",
        note: "Tuyệt đối không kèm câu giải thích nguyên nhân trong §4 — toàn bộ phần diễn giải và phân tích cơ chế để sang §5 Discussion."
      },
      {
        type: "quote",
        heading: "📄 Trích dẫn nguyên văn từ paper đã xuất bản cho §4 Results & §6 Threats",
        items: [
          { role: "[§4 Kết quả có N & tỷ lệ]", text: "“Under class-level prompting, Plain-LLM generates 3,232 test cases, of which 50.53% pass successfully.”", source: "[B] Konstantinou et al., tr. 6" },
          { role: "[§4 Tỷ lệ output lỗi]", text: "“Overall, we could observe that a large portion of tests generated by ChatGPT suffer from correctness issues, i.e., 42.1% of the generated tests are successfully compiled while only 24.8% of the generated tests are executed successfully without any execution errors.”", source: "[Y] Yuan et al., tr. 8" },
          { role: "[§4 p-value chính xác]", text: "“Statistical analysis using the Mann–Whitney U test [33] confirms that these differences are not statistically significant (p = 0.92 for branch coverage and p = 0.75 for line coverage).”", source: "[B] Konstantinou et al., tr. 7" },
          { role: "[§4 Effect size kèm thang]", text: "“The overall Vargha-Delaney measure for all classes is 0.71 (medium).”", source: "[T/A] Tang et al., tr. 8" },
          { role: "[§6 Threat + Mitigation đã làm]", text: "“Additionally, to limit nondeterminism, we configured all models with a low temperature setting (0.1), aiming to make the generation process as deterministic as possible.”", source: "[B] Konstantinou et al., tr. 10" }
        ],
        sourcesNote: "Lưu ý đối chiếu chuẩn RBL: ngay cả bài đã xuất bản vẫn có thể thiếu một yếu tố ([A] thiếu p-value và ngày snapshot; [B] thiếu Effect Size). Cẩm nang yêu cầu ĐỦ cả p-value chính xác, Effect Size, 95% CI và model snapshot để đảm bảo mức tái lập cao nhất."
      },
      {
        type: "table",
        heading: "5 tiểu mục của §5 Discussion (PL + MS · ~1 trang)",
        headers: ["Tiểu mục", "Nhiệm vụ", "Lưu ý & Ngôn ngữ thận trọng"],
        rows: [
          ["5.1 Giải thích finding chính", "Mổ xẻ 10–20 case điểm thấp nhất, gán nhãn nguyên nhân và lập bảng tần suất.", "Dùng từ thận trọng (suggests, may, is consistent with); không khẳng định nhân quả vô căn cứ."],
          ["5.2 So với Prior Work", "So chiều kết quả với ≥ 2 paper trong Evidence Table.", "Chỉ so con số trực tiếp khi CÙNG dataset & scorer; khác thì nêu rõ chỗ khác và chỉ so định tính."],
          ["5.3 Implications", "Hàm ý cho nhà nghiên cứu và kỹ sư thực hành: nên dùng trong điều kiện nào.", "Không phóng đại vượt dữ liệu (cấm viết 'LLMs will replace testers')."],
          ["5.4 Kết quả bất ngờ", "Phân tích kết quả trái kỳ vọng hoặc kết quả âm tính (không xin lỗi).", "Không bác bỏ H0 chỉ viết 'chưa thấy khác biệt' (H0 không bao giờ được 'chấp nhận' — Wohlin et al., 2024); chỉ viết 'tương đương' khi đã chạy TOST."],
          ["5.5 Bài học khi chạy", "Chia sẻ bài học thực tế từ notes.md: lỗi API, chi phí, sai lệch kế hoạch (Wohlin et al., 2024).", "Không lặp lại chi tiết cài đặt của §3."]
        ]
      },
      {
        type: "callout",
        kind: "note",
        title: "Ví dụ minh họa cách viết §5 Discussion thận trọng có căn cứ",
        body: "“The gap between the two approaches concentrates in functions with nested conditionals (18 of the 25 lowest scores). This pattern suggests that the model struggles to enumerate branches, which may explain why the coverage-oriented baseline performs closer on simple functions.” — Chú ý các từ thận trọng có chủ đích: suggests, may, is consistent with."
      },
      {
        type: "table",
        heading: "4 nhánh của §6 Threats to Validity (RW · 0.5–1 trang)",
        caption: "Mỗi threat phải đủ 3 thành phần: (1) Nó là gì và ảnh hưởng thế nào đến kết luận → (2) Nhóm đã làm hành động cụ thể gì để giảm thiểu → (3) Phần rủi ro còn lại. Bổ sung 1–2 hạn chế review từ prisma-team.md (độ phủ nguồn, chỉ tiếng Anh, publication bias).",
        headers: ["Nhánh", "Câu hỏi trọng tâm", "Ví dụ Threat + Mitigation cụ thể"],
        rows: [
          ["6.1 Internal", "Yếu tố bên trong nào khác ngoài phương pháp gây ra kết quả?", "LLM không tất định giữa các lần chạy. Mitigation: chạy lặp K = 3 lần lấy trung vị, khóa temperature/seed và lịch xáo batch."],
          ["6.2 External", "Kết quả có tổng quát ra ngoài dataset và model này không?", "Chỉ đánh giá trên các hàm Java & 1 họ model. Mitigation: nêu rõ biên giới phạm vi, không suy rộng sang ngôn ngữ khác; lưu ý rủi ro model bị ngừng hỗ trợ."],
          ["6.3 Construct", "Metric có thực sự đo đúng thứ cần kết luận không?", "Nguy cơ data contamination hoặc metric tự xác nhận/cosine bỏ qua phủ định. Mitigation: kiểm tra mẫu đối chiếu, bổ sung oracle chạy được hoặc chấm tay."],
          ["6.4 Conclusion", "Kiểm định thống kê có đủ mạnh và thỏa giả định không?", "Cỡ mẫu nhỏ ở phân nhóm hoặc đa kiểm định. Mitigation: đăng ký trước phân nhóm trong Proposal, hiệu chỉnh Holm/Bonferroni, báo Effect Size và 95% CI."]
        ]
      },
      {
        type: "callout",
        kind: "warn",
        title: "Lỗi hay gặp ở §4 Results, §5 Discussion & §6 Threats",
        body: "Đối chiếu kỹ 3 mục này trước khi khóa bản thảo:",
        items: [
          "§4: Chỉ viết 'p < 0.05' thiếu p-value chính xác & Effect Size; trộn diễn giải nguyên nhân vào §4; lấy N × K làm cỡ mẫu kiểm định thay vì N mục độc lập.",
          "§5: Chép lại số liệu của §4; khẳng định nhân quả vô căn cứ ('because the model is bad at logic'); bỏ qua kết quả trái kỳ vọng; không so với prior work; hàm ý vượt dữ liệu ('LLMs will replace testers').",
          "§6: Liệt kê threat chung chung mà không có hành động Mitigation cụ thể nhóm đã thực hiện; quên tính không tất định / ngừng hỗ trợ model / data contamination hoặc hạn chế SLR từ prisma-team.md."
        ]
      }
    ]
  },
  {
    id: "m17",
    code: "GUIDE 10 · §7, Abstract & Slides",
    phase: "GĐ 5",
    pillar: "writing",
    category: "Viết bài báo §1–§7",
    roles: ["rw", "pl", "dg", "lr", "ms"],
    title: "Viết §7 Conclusion, Abstract 5 câu & Thiết kế Slide Bảo vệ (Q&A)",
    subtitle: "Chốt kết luận không rộng hơn dữ liệu, viết Abstract sau cùng và cấu trúc slide Proposal & Final",
    summary: "Cấu trúc 3 đoạn của §7 Conclusion, công thức 5 câu (150–200 từ) viết Abstract sau cùng kèm ví dụ ✘/✔ và trích paper thật [B]/[S]/[Y], cộng khung slide bảo vệ Proposal (6–8 slide) và Final (9–12 slide) cùng chiến lược Q&A.",
    blocks: [
      {
        type: "table",
        heading: "Cấu trúc 3 đoạn của §7 Conclusion (RW · ~0.5 trang)",
        caption: "Không đưa số liệu hay trích dẫn mới; không copy nguyên văn Abstract; trả lời câu hỏi 'So what?' và chỉ nêu 1 giới hạn chính (chi tiết nằm ở §6).",
        headers: ["Đoạn", "Nội dung cốt lõi", "Ví dụ tốt vs chưa tốt"],
        rows: [
          ["Đoạn 1", "Mỗi RQ 1–2 câu: nhắc câu hỏi và kết luận kèm con số chính (p, effect size).", "“We investigated [RQ]. Results show [finding] (p = …, r = …).”"],
          ["Đoạn 2", "Đóng góp nổi bật nhất, 1 giới hạn chính và ứng dụng thực tế (ai dùng kết quả làm gì).", "Không suy rộng vượt phạm vi dataset đã thử nghiệm."],
          ["Đoạn 3", "2–3 hướng Future Work đủ cụ thể để một nhóm khác bắt tay làm được ngay.", "✔ “Repeat the study on Python functions from [dataset] with a human-written baseline.” · ✘ “Explore more datasets and models.”"]
        ]
      },
      {
        type: "table",
        heading: "Công thức 5 câu viết Abstract sau cùng (PL · 150–200 từ · Không trích dẫn)",
        caption: "Bắt buộc đưa cả kết quả bất lợi / trái chiều vào Abstract nếu có (một RQ không đạt, replication thất bại, mean và rank ngược chiều). Số liệu phải khớp 100% với §4 và notebook.",
        headers: ["Câu", "Vai trò", "Trích nguyên văn từ paper đã xuất bản [B] Konstantinou et al. (arXiv 2026)"],
        rows: [
          ["1", "Context", "“The rapid evolution of Large Language Models (LLMs) has strongly impacted software engineering, leading to a growing number of studies on automated unit test generation.”"],
          ["2", "Gap", "“However, the standalone use of LLMs without post-processing has proven insufficient, often producing tests that fail to compile or achieve high coverage.”"],
          ["3", "Method", "“We investigate this issue by replicating four state-of-the-art LLM-based test generation tools, HITS, SymPrompt, TestSpark, and CoverUp.”"],
          ["4", "Results (có số)", "“Our results show that the plain LLM approach can outperform previous state-of-the-art approaches in all test effectiveness metrics we used: line coverage (by 17.72%), branch coverage (by 19.80%) and mutation score (by 20.92%).”"],
          ["5", "Implication", "“This indicates that with new, relatively strong LLMs, test generation methods provide a limited or no advantage to the generation process.”"]
        ]
      },
      {
        type: "compare",
        heading: "Đối chiếu Abstract: ✘ Chưa tốt vs ✔ Tốt hơn",
        bad: "“In this paper, we propose a novel approach for unit test generation. We conducted experiments and the results show that our approach is effective and promising.”",
        good: "[1 Context] “Unit test generation remains labor-intensive.” [2 Gap] “In the papers we reviewed, no study evaluates GPT-4o mini for this task with mutation score as the primary metric.” [3 Method] “We apply GPT-4o mini to 200 Java functions and measure mutation score and branch coverage.” [4 Results] “GPT-4o mini reaches a median mutation score of 61.3% versus 48.7% for EvoSuite (paired Wilcoxon p = 0.003, r = 0.41, medium).” [5 Implication] “The results suggest LLM-generated tests can complement search-based tools for functions with complex logic.”"
      },
      {
        type: "table",
        heading: "Khung Slide Bảo vệ Đề cương (6–8 slide · 5–7 phút) & Slide Cuối (9–12 slide · 10–12 phút)",
        headers: ["Slide Final (10–12 phút)", "Nội dung & Phân bổ thời gian", "Slide Proposal (5–7 phút)"],
        rows: [
          ["Slide 1 (30s)", "Tiêu đề + thành viên", "Slide 1: Tiêu đề, nhóm, ngày (PL)"],
          ["Slide 2 (1 phút)", "Vấn đề thực tế (không mở bằng 'AI is...')", "Slide 2: Pain point thực tế (RW)"],
          ["Slide 3 (1.5 phút)", "GAP + RQ + H0/H1 + Kết quả chính ngay 1 câu", "Slide 3: 1–2 câu GAP + bảng Evidence 3–4 dòng (RW)"],
          ["Slide 4 (1.5 phút)", "Dataset + Pipeline (sơ đồ trực quan)", "Slide 4: RQ nguyên văn + H0/H1 (PL)"],
          ["Slide 5 (1 phút)", "Metric + Kiểm định thống kê", "Slide 5: 7 yếu tố Design — trọng tâm hỏi đáp (MS)"],
          ["Slide 6–7 (3 phút)", "Results: Bảng ≤ 5 dòng in đậm dòng chính + Figures to", "Slide 6: Timeline GĐ 3–5, phân công & dự phòng (PL)"],
          ["Slide 8 (1.5 phút)", "Discussion + Limitations (so sánh prior work & hạn chế)", "Slide 7–8 (tùy chọn): Chi phí API & kế hoạch dự phòng"],
          ["Slide 9 (1 phút)", "Conclusion + Future Work cụ thể", "Quy tắc chung: 1 slide = 1 ý, font ≥ 24pt, rehearse ≥ 1 lần"]
        ]
      },
      {
        type: "callout",
        kind: "note",
        title: "Chiến lược Trình bày & Phản biện Q&A (Booth et al., 2024)",
        body: "Nêu thông điệp chính sớm; đặt tiêu đề slide kết quả là CÂU THÔNG ĐIỆP chứ không phải nhãn 'Results'; ghi chú nói chỉ gồm từ khóa/câu ngắn (không viết cả bài đọc); phân biệt 2 điều kiện trên biểu đồ bằng cả kiểu nét/ký hiệu/nhãn trực tiếp chứ không chỉ bằng màu. Mọi thành viên phải tự trả lời được 4 câu kinh điển: (1) Vì sao chọn dataset này? (2) Vì sao chọn metric này? (3) Kết quả âm tính có ý nghĩa gì? (4) Nếu làm lại từ đầu sẽ thay đổi điều gì?"
      },
      {
        type: "callout",
        kind: "warn",
        title: "Lỗi hay gặp khi viết §7 Conclusion & Abstract",
        body: "Ở §7: thêm kết quả hoặc trích dẫn mới chưa từng xuất hiện ở §4; kết luận rộng hơn phạm vi dữ liệu; viết future work chung chung ('explore more datasets'). Ở Abstract: vượt quá 200 từ, chèn \\cite{}, thiếu số liệu thật hoặc giấu kết quả bất lợi, hoặc dùng từ 'effective and promising' không có chứng cứ."
      }
    ]
  },
  {
    id: "m18",
    code: "RBL-5b · 2A–2E",
    phase: "GĐ 5",
    pillar: "writing",
    category: "Văn phong AI & Đạo văn",
    roles: ["pl", "rw", "dg", "lr", "ms"],
    title: "Kiểm tra Văn phong AI (2A–2E) & Đạo văn 4 bước",
    subtitle: "Phân biệt AI Writing Check vs Plagiarism Check, 4 công cụ & ngưỡng, 5 nhóm dấu hiệu AI và kỹ thuật viết lại",
    summary: "Quy trình 4 bước xử lý văn phong AI và đạo văn trước khi nộp bản cuối, bảng 4 công cụ phát hiện AI cùng ngưỡng đọc, phân tích đầy đủ 5 nhóm dấu hiệu (2A Văn phong, 2B Cấu trúc, 2C Nội dung, 2D Ký tự/Markdown sót, 2E Nguồn dẫn + review chéo) kèm đối chiếu trước–sau.",
    blocks: [
      {
        type: "table",
        heading: "Phân biệt 2 loại kiểm tra bắt buộc (phải làm cả hai)",
        headers: ["Tiêu chí", "AI Writing Check", "Plagiarism Check (Đạo văn)"],
        rows: [
          ["Kiểm tra điều gì", "Văn bản có dấu hiệu máy móc do AI viết thay không", "Văn bản có sao chép trùng khớp từ nguồn khác không"],
          ["Công cụ tiêu biểu", "SciSpace, ZeroGPT, Copyleaks, GPTZero (chạy ≥ 2 công cụ)", "Turnitin, iThenticate, Copyleaks"],
          ["Khi nào vi phạm", "Nộp văn bản AI viết nguyên văn, không khai báo / không tự kiểm chứng", "Copy nguyên câu của paper khác (dù có \\cite{} vẫn là đạo văn; phải diễn giải hoặc đặt trong ngoặc kép)"]
        ]
      },
      {
        type: "table",
        heading: "4 công cụ phát hiện AI phổ biến (địa chỉ & đặc điểm)",
        caption: "Chỉ dán văn bản của nhóm theo TỪNG SECTION (không dán cả paper cùng lúc, tuyệt đối không dán dữ liệu cá nhân hay API key).",
        headers: ["Công cụ", "Địa chỉ", "Đặc điểm sử dụng"],
        rows: [
          ["SciSpace", "typeset.io/ai-detector", "Chuyên cho văn bản học thuật và bài báo nghiên cứu"],
          ["ZeroGPT", "zerogpt.com", "Khoanh vùng phát hiện theo từng đoạn văn"],
          ["Copyleaks", "copyleaks.com/ai-content-detector", "Kết quả chi tiết đến từng câu, có gói miễn phí"],
          ["GPTZero", "gptzero.me", "Phổ biến rộng rãi, có giới hạn ở bản miễn phí"]
        ]
      },
      {
        type: "table",
        heading: "Bảng ngưỡng hành động theo công cụ cho giá trị cao hơn",
        caption: "Luôn lấy giá trị CAO HƠN giữa ≥ 2 công cụ (không tính trung bình) để khoanh vùng đoạn cần đọc lại. Không lấy riêng một con số % làm căn cứ kết luận đạt hay vi phạm.",
        headers: ["Mức % (công cụ cao hơn)", "Cách hiểu", "Hành động bắt buộc"],
        rows: [
          ["< 20%", "Ít dấu hiệu tự động", "Vẫn tự đọc và rà kỹ 5 nhóm dấu hiệu văn phong 2A–2E."],
          ["20–50%", "Cần rà soát trọng điểm", "Đọc kỹ mọi đoạn cả 2 công cụ cùng đánh dấu; viết lại các đoạn máy móc."],
          ["> 50%", "Cần xem xét toàn diện", "Đọc lại toàn bộ section và đối chiếu lịch sử bản nháp Overleaf/Git; nếu máy móc phải viết lại từ đầu; nếu tự viết thì ghi giải trình kèm lịch sử bản nháp vào ai_check_log.md."]
        ]
      },
      {
        type: "table",
        heading: "5 nhóm dấu hiệu văn bản AI cần rà soát (2A → 2E)",
        caption: "Tham khảo chọn lọc từ Wikipedia: Signs of AI writing (chỉ là hướng dẫn cộng đồng, không phải thang đo quy kết). Người tự viết cũng có thể mắc — mục tiêu là nâng tính chính xác và khả năng kiểm chứng, không phải 'né detector'.",
        headers: ["Nhóm", "Dấu hiệu điển hình", "Cách kiểm tra & Sửa dứt điểm"],
        rows: [
          ["2A · Văn phong (8 dấu hiệu)", "Mở đầu sáo ('In the rapidly evolving landscape...'); từ thổi phồng ('groundbreaking', 'revolutionary'); liệt kê máy móc ('Firstly... Secondly...'); kết luận chung chung ('In conclusion, this paper has demonstrated...'); filler ('It is worth noting...'); đối xứng mơ hồ ('While A has advantages, it also has disadvantages'); từ ưa thích LLM ('delve into', 'underscore', 'pivotal', 'multifaceted', 'tapestry', 'in the realm of', 'leverage', 'showcase', 'foster'); công thức đối lập ('not just X, but Y').", "Bắt đầu thẳng bằng vấn đề có số liệu & cite; thay tính từ bằng con số cụ thể; viết đoạn liền mạch; giữ hedge có chủ đích (suggests, may) nhưng bỏ cụm đệm vô nghĩa."],
          ["2B · Cấu trúc câu (5 dấu hiệu)", "Bị động dày đặc ('It was found that...'); câu quá dài trau chuốt; transition đầu mọi câu ('Furthermore,', 'Moreover,'); tránh con số ('a significant portion'); luôn liệt kê đủ 3 ý ('X, Y, and Z') + câu tóm cuối đoạn ('Overall,...', 'Thus,...').", "Chuyển sang chủ động ('Our results show...'); tách thành 2 câu ngắn; thay từ ước lượng bằng con số thật ('63% of...'); bỏ câu nhắc lại ý vừa nói."],
          ["2C · Nội dung (5 dấu hiệu)", "Claim không cite ('Studies have shown...'); số liệu không truy ra ô notebook; tóm tắt sai paper; trích dẫn ma (hallucinated DOI/năm/tác giả trông rất đúng khuôn); future work chung chung ('explore more datasets').", "Ctrl+F 'shown that'/'suggests' bắt buộc gắn \\cite{}; mở kiểm 100% DOI trên trang đích; truy mọi số §4 về full_analysis.ipynb."],
          ["2D · Ký tự & Định dạng sót (6 dấu hiệu)", "Gạch ngang dài '—' hoặc '--' dày đặc (≥ 3 chỗ/trang); nháy cong “ ”, ký tự Unicode (≥, →, ×) lỗi compile; sót Markdown (**đậm**, ##, |---|); emoji (✅ 🚀); câu chatbot ('Certainly!', 'As an AI language model', '[Insert citation]'); cả trang toàn gạch đầu dòng nhãn đậm ('**Efficiency:** ...').", "Thay bằng dấu phẩy/ngoặc đơn hoặc tách câu; đổi sang cú pháp LaTeX (\\textbf, $\\geq$, ``...''); Ctrl+F tìm 'Certainly', '**', 'Insert'; chuyển danh sách thừa thành đoạn văn xuôi."],
          ["2E · Nguồn dẫn & Lập luận (6 dấu hiệu)", "Thổi phồng chi tiết nhỏ; phân tích bề mặt ('highlighting...', 'ensuring...'); quy gán mơ hồ cho 'các chuyên gia'; DOI thật nhưng trỏ sang bài khác; bài thật nhưng không nói điều được dẫn; sót tham số công cụ (turn0search0, utm_source=chatgpt.com).", "Giới hạn claim đúng phạm vi thí nghiệm; so khớp tiêu đề + tác giả + năm ở trang đích DOI; đọc toàn văn đoạn được dẫn; xóa sạch mã tham số nội bộ."]
        ]
      },
      {
        type: "compare",
        heading: "Ví dụ trước–sau Nhóm 2A (Văn phong) & 2D (Định dạng)",
        bad: "“In the rapidly evolving landscape of software engineering, LLMs have emerged as a groundbreaking paradigm — transforming all workflows. Firstly, they generate tests. Secondly, they save time. ✅ **Key finding:** accuracy ≥ 90%.”",
        good: "“Three of the five studies we reviewed [A, B, C] use LLMs to generate unit tests, and two report shorter authoring time. Our fine-tuned model reaches 0.71 F1, 0.06 above the best baseline (Table 3), and exceeds 90% accuracy only on the two smaller projects.”"
      },
      {
        type: "compare",
        heading: "Ví dụ trước–sau Nhóm 2C (Claim không có nguồn dẫn)",
        bad: "“Studies have shown that LLMs can generate high-quality tests. Research suggests that they outperform traditional tools.”",
        good: "“[A] and [B] report line coverage of 55–80% for LLM-generated tests on Defects4J functions \\cite{A,B}; [C] found lower mutation scores than EvoSuite on the same benchmark \\cite{C}.”",
        note: "Mọi cụm 'studies have shown' phải được thay bằng tên paper, con số cụ thể, \\cite{} và nêu cả kết quả trái chiều."
      },
      {
        type: "callout",
        kind: "note",
        title: "Thực hành Review chéo cho Nhóm 2E (Nguồn dẫn & Lập luận)",
        body: "Chọn một claim chính ở §5 Discussion: người review độc lập ghi lại (1) câu gốc, (2) vị trí bằng chứng (bảng/ô notebook hoặc trang/mục của paper gốc), (3) điều bằng chứng thực sự hỗ trợ, và (4) câu sửa. Nếu chưa xác minh được, đánh dấu 'chưa xác minh' và trả về người phụ trách — tuyệt đối không tự điền số hay nguồn cho đủ câu."
      },
      {
        type: "list",
        heading: "Quy trình Tự kiểm 5 bước & Kỹ thuật Viết lại đoạn 4 bước",
        ordered: true,
        items: [
          "Tự kiểm trước khi nộp: (1) Sửa từ Ý LỚN xuống (mạch RQ → Method → Results → Claim & claims.md) → (2) Đọc thành tiếng từng đoạn loại câu rỗng → (3) Kiểm 100% citation (§1, §2, §3, §5 có cite; §4 và §7 không cần cite) → (4) Đối chiếu từng số liệu §4 với full_analysis.ipynb → (5) Bước cuối chạy ≥ 2 công cụ AI detector từng section + kiểm đạo văn + ghi ai_check_log.md và mục Khai báo AI cuối bài.",
          "Viết lại đoạn bị đánh dấu (4 bước): (1) Đọc hiểu và tóm đoạn đó thành đúng 1 câu đơn giản → (2) Che hẳn đoạn cũ đi, viết lại từ câu tóm tắt → (3) Chèn số liệu hoặc tên paper thật cho mọi ý mơ hồ → (4) Đọc lại xem có tự nhiên như chính mình đang trình bày không."
        ]
      },
      {
        type: "compare",
        heading: "Ví dụ Viết lại đoạn (Phần 4 — Báo cáo lỗi phần mềm)",
        bad: "“It is widely acknowledged that the quality of bug reports plays a crucial role in the software development lifecycle, as high-quality reports enable developers to efficiently identify and resolve defects, thereby enhancing overall software reliability.”",
        good: "“Poor-quality bug reports [số liệu cụ thể] [citation]. The most frequent deficits are missing steps to reproduce and expected behavior [citation], which developers report as [tác động cụ thể] [citation].”",
        note: "Phần trong ngoặc vuông là chỗ điền số liệu và trích dẫn thật từ bài báo nhóm đã trực tiếp đọc."
      }
    ]
  }
];

export const ALL_MODULES_ORDER_NOTE = "m01–m18";
