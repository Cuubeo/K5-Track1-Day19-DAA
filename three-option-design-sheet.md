# Three Option Design Sheet — Nhóm DAA

## Chặng 1 — Hypothesis Problem

Xem [README mục 2](README.md#2-hypothesis-problem).

- [x] **Gate 1 — Evidence Continuity:** đủ 5 thành tố, có ≥1 bằng chứng từ ngày 17, có 1 ẩn số.

---

## Chặng 2 — Comparison Contract

> Kế thừa prototype 3 version của An (V1 nhóm chat, V2 trong họp, V3 theo dõi việc), sắp lại để cả 3 giải **cùng một task**.

### 70% giữ nguyên cho cả A/B/C

| Thành phần | Quyết định chung |
|---|---|
| Target User | Leader dự án (tester đóng vai leader "Anh" của Nhóm DAA) |
| Situation | Cuộc họp dự án kéo dài, phát sinh nhiều đầu việc; nhiều việc mới chỉ được bàn, chưa chốt người và hạn |
| Task | Từ cuộc họp này, có được danh sách việc ai–gì–hạn và để từng thành viên nắm phần mình |
| Desired Outcome | Mỗi việc có đúng 1 người phụ trách + 1 hạn; từng người biết và nhận phần việc của mình |
| Content / Data Fixture | Cùng 1 cuộc họp "Nhóm DAA" (Anh – leader, Minh, Lan, Huy), cùng 5 đầu việc — xem `prototypes/fixture-transcript.md` |

**5 đầu việc dùng chung:**

| # | Việc | Trạng thái trong họp | Câu gốc (rút gọn) |
|---|---|---|---|
| 1 | Làm giao diện đăng nhập | Đã chốt: Minh, Thứ Năm | Minh: "Để mình làm, xong trước thứ Năm." |
| 2 | Kết nối API | Có người, **thiếu hạn** | Lan: "API thì mình nhận, còn hạn để tính sau." |
| 3 | Kiểm thử | **Chưa ai nhận** | Huy: "Phải có người test nữa nhé." (không ai trả lời) |
| 4 | Viết slide demo | Đã chốt: Huy, Chủ nhật | Huy: "Slide để mình, Chủ nhật có." |
| 5 | Sửa lỗi upload ảnh (phát sinh trong họp) | **Mơ hồ** | Anh: "Lỗi upload chắc Minh xem được nhỉ?" (Minh không trả lời rõ) |

### 30% khác nhau

| Tiêu chí | Option A — Chốt ngay trong họp | Option B — AI soạn biên bản, leader duyệt | Option C — AI tự giao, thành viên tự xác nhận |
|---|---|---|---|
| Solution Mechanism | Trong họp, AI liệt kê đầu việc phát sinh vào panel bên cạnh và đánh dấu việc thiếu người/hạn; nhóm phải tự chốt trước khi kết thúc họp | Sau họp, AI soạn biên bản và danh sách việc trong trang quản lý theo ngày giờ. Leader sửa và duyệt để danh sách thành chính thức | Sau họp, AI tự gán người và hạn, gửi từng thành viên thẻ Nhận / Từ chối, tự nhắc trước hạn; leader chỉ xử lý ngoại lệ |
| User Action | Leader và nhóm tự chọn người, hạn cho từng việc ngay trong họp | Leader rà, sửa từng dòng, bấm Xác nhận | Leader xem bảng ngoại lệ (từ chối, chưa phản hồi, AI không chắc) và gán lại |
| AI Action | Ghi nhận đầu việc + phát hiện việc còn thiếu; không đề xuất người/hạn | Trích xuất việc, đề xuất người/hạn, đánh dấu chỗ không chắc | Trích xuất, gán, gửi, theo dõi trạng thái, nhắc việc |
| Trigger | Trong họp, AI tự cập nhật panel; khi leader bấm kết thúc họp thì kiểm tra | Kết thúc họp → mở bản nháp trong trang quản lý | Họp kết thúc → AI tự chạy |
| Primary Trade-off | Chốt chắc chắn, không phải làm lại sau họp, đổi lại họp kéo dài thêm và cả nhóm phải dừng để chốt | Nhanh, leader vẫn kiểm soát, đổi lại leader vẫn phải "check lại" (giống workaround của P2) | Leader nhàn nhất, đổi lại mất quyền duyệt trước; AI gán sai sẽ tới thẳng thành viên |

### Distance Check
- **A khác B ở chỗ:** A chốt việc **trong họp do con người quyết**; B chốt **sau họp, AI đề xuất và leader duyệt**.
- **B khác C ở chỗ:** B **leader duyệt toàn bộ trước khi gửi**; C **AI tự gửi, từng thành viên tự xác nhận phần mình**, leader chỉ xử lý ngoại lệ.
- **A khác C ở chỗ:** A AI **chỉ ghi nhận, không phân công**; C AI **tự phân công và tự theo dõi tới hạn**.

- [x] **Gate 2 — Meaningful Options:** cùng user, task, dữ liệu; 3 mức tự trị thấp → trung bình → cao.

---

## Chặng 3 — Human–AI Decision Table

| Trụ cột | Option A | Option B | Option C |
|---|---|---|---|
| 1. Expectation | Dòng ghi chú trên panel: "AI chỉ ghi lại việc được nhắc trong họp, không tự giao việc" | Đầu biên bản: "Bản nháp do AI soạn — người và hạn là đề xuất, cần bạn xác nhận" | Màn đầu: "AI sẽ giao việc và gửi từng người xác nhận. Bạn chỉ cần xử lý các việc bị đánh dấu" |
| 2. Role & Agency | **Act** khi ghi nhận đầu việc (rủi ro thấp); **Don't Act** với chọn người/hạn — để nhóm quyết | **Act** khi trích việc; **Ask** với người/hạn: chỉ thành chính thức khi leader Xác nhận | **Act** khi việc đã được nói rõ (việc 1, 4); **Ask** từng thành viên qua thẻ Nhận/Từ chối; **Don't Act** với việc mơ hồ (việc 5) và chưa ai nhận (việc 3) → chuyển leader |
| 3. Evidence & Uncertainty | Bấm vào việc → hiện câu gốc trong transcript; nhãn "Chưa có người nhận" / "Thiếu hạn" | Mỗi dòng có "câu gốc"; đề xuất đoán thì gắn nhãn "AI đoán – cần xác nhận" (việc 2, 3, 5) | Thẻ gửi thành viên kèm câu gốc; bảng của leader có trạng thái Nhận / Từ chối / Chưa phản hồi / AI không chắc |
| 4. Control & Recovery | Chọn người/hạn bằng dropdown, xoá việc; cảnh báo khi kết thúc họp còn việc chưa chốt ("Quay lại chốt" / "Vẫn kết thúc") | Sửa từng ô, xoá dòng, Hoàn tác, nút "Bỏ nháp, tự viết" | Thu hồi việc đã gửi, gán lại người, Hoàn tác lời nhắc, tắt nhắc tự động |

> **Bản đã đem test:** Option A chưa có dòng Expectation, chưa bấm xem được câu gốc và chưa xoá được việc. Ba mục này trong bảng trên là thiết kế dự kiến.

**Cost of failure:**
- A: nếu AI bỏ sót một đầu việc → nhóm không thấy để chốt. Dễ phát hiện nếu ai đó nhớ ra, khó nếu là việc phát sinh lan man.
- B: đề xuất sai người/hạn → leader có thể bấm Xác nhận mà không đọc kỹ (rủi ro giống workaround của P2).
- C: gán sai → thông báo tới thẳng thành viên trước khi leader thấy; thành viên có thể Nhận mà không đọc kỹ (giống P2: "người ta không check kỹ và bị mix thông tin").

### Feedback & Data Check
- Không có tính năng học từ phản hồi trong prototype. Dữ liệu ghi âm/transcript chỉ là dữ liệu mẫu.

- [x] **Gate 3 — Human Control:** cả 3 option rõ người–AI, tự trị tăng theo mức rủi ro có kiểm soát, luôn có đường sửa/quay lại.

---

## Chặng 4 — Prototype annotation (ghi chú ẩn cho người điều phối)

### Option A
- **Kỳ vọng:** P1 đóng vai leader Anh đang trong cuộc họp, nhìn panel "Chốt việc trước khi kết thúc", bổ sung người và hạn cho 3 việc còn thiếu (kết nối API, kiểm thử, sửa lỗi upload ảnh) bằng ô chọn hoặc nút Hỏi nhóm, rồi gửi danh sách vào nhóm chat.
- **Quan sát:** P1 nhìn và bấm gì đầu tiên (panel hay khung cuộc họp)? P1 tự chọn người, hạn hay bấm Hỏi nhóm? P1 có kiểm tra lại câu trả lời được điền vào không? P1 có để ý 2 việc đã chốt sẵn không? Nếu P1 kết thúc họp khi còn việc chưa chốt, P1 chọn Quay lại chốt hay Vẫn kết thúc? Ghi lại mọi lúc P1 muốn xem câu gốc, sửa việc đã chốt hoặc xoá việc.
- **Khi giao nhiệm vụ:** Chỉ nêu kết quả cần đạt và nói "Lần này cuộc họp đang diễn ra". Không chỉ ô chọn, nút Hỏi nhóm hay nút kết thúc họp; không giải thích rằng câu trả lời của thành viên là giả lập. Nếu P1 hỏi, ghi lại câu hỏi và sự hỗ trợ đã đưa.

### Option B
- **Kỳ vọng:** P2 đóng vai leader Anh, rà lại bản nháp sau họp, sửa những phân công mình thấy cần rồi xác nhận danh sách.
- **Quan sát:** P2 làm gì đầu tiên? Với việc kết nối API, P2 xử lý hạn Thứ Sáu như thế nào? Ghi lại việc P2 mở hoặc bỏ qua câu gốc, sửa, tự viết, hoàn tác hay xác nhận ngay.
- **Khi giao nhiệm vụ:** Chỉ nêu kết quả cần đạt. Để P2 tự tìm các nút và tự phát hiện chỗ AI đoán. Nếu P2 hỏi, ghi lại câu hỏi và sự hỗ trợ đã đưa.

### Option C
- **Kỳ vọng:** P3 đóng vai leader Anh, mở bảng việc, để thành viên tự phản hồi, rồi chỉ xử lý ngoại lệ (việc 3 chưa ai nhận, việc 5 mơ hồ, Lan chưa phản hồi) trước khi gửi tóm tắt vào nhóm chat.
- **Quan sát:** P3 làm gì đầu tiên? P3 có kiểm tra 3 việc AI đã tự gửi không, hay chỉ nhìn mục "Cần bạn quyết"? P3 có để ý hạn "AI đoán" của việc kết nối API không? Khi Lan chưa phản hồi hoặc Minh từ chối việc 5, P3 xử lý thế nào? Ghi lại việc P3 mở hoặc bỏ qua câu gốc, thu hồi, hoàn tác, tắt nhắc tự động, và có chuyển sang đóng vai thành viên không.
- **Khi giao nhiệm vụ:** Chỉ nêu kết quả cần đạt. Không giải thích nhãn "AI đoán", các nút Câu gốc / Thu hồi / Nhắc, hay việc thành viên được giả lập. Nếu P3 hỏi, ghi lại câu hỏi và sự hỗ trợ đã đưa.
- **Lưu ý cho người điều phối:** phản hồi tự động của một thành viên tạm chờ khi P3 đang đóng vai người đó hoặc đang mở "Xem tin gửi" của họ.

- [ ] **Gate 4 — Test-ready:** người lạ tự mở link, làm xong cùng nhiệm vụ qua A/B/C và quay về đầu mà không cần ai giải thích.

> **Chưa đạt trọn Gate 4:** ở buổi test, người điều phối có giải thích bối cảnh và giới thiệu sơ bộ từng prototype, không cầm tay chỉ việc. Vì vậy chưa kiểm chứng được người lạ có tự hiểu mà không cần giới thiệu hay không.

---

## Chặng 5 — Test Prompt & Observation Focus

- **Relevant Context Question:** "Hãy nhớ lại cuộc họp dự án gần nhất của nhóm bạn mà có nhiều đầu việc phát sinh. Sau đó, việc ai làm gì, hạn khi nào được chốt ra sao?"
- **Outcome Task:** "Bạn là Anh, leader của nhóm gồm Minh, Lan và Huy. Nhóm vừa họp tiến độ khá lâu, bàn nhiều việc, trong đó có việc chưa chốt rõ. Bạn hãy dùng phương án này để chốt ai làm việc gì, hạn khi nào, sao cho từng người biết phần việc của mình."
- **Khi chuyển sang Option A:** nói thêm "Lần này cuộc họp đang diễn ra." (A diễn ra trong họp, B và C sau họp.)
- **Thứ tự luân phiên:** Tester P1: A→B→C · P2: B→C→A · P3: C→A→B
- **7 hành vi quan sát:** First Action · Hesitation · Evidence read/ignored · Misunderstanding · Help Needed · Correction/Recovery · Selected Option & Trade-off
