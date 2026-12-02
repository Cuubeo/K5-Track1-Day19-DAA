# Three Option Design Sheet — Nhóm DAA

> Các đoạn ghi **(nháp)** là gợi ý, nhóm chốt ở Chặng 2–3.

## Chặng 1 — Hypothesis Problem

Xem [README mục 2](README.md#2-hypothesis-problem-nháp).

- [ ] **Gate 1 — Evidence Continuity:** đủ 5 thành tố, có ≥1 bằng chứng từ ngày 17, có 1 ẩn số.

---

## Chặng 2 — Comparison Contract

### 70% giữ nguyên cho cả A/B/C (nháp)

| Thành phần | Quyết định chung |
|---|---|
| Target User | Leader nhóm sinh viên làm dự án |
| Situation | Vừa kết thúc buổi họp online, có nhiều đầu việc chưa chốt |
| Task | Có danh sách việc ai–gì–hạn và gửi được cho nhóm |
| Desired Outcome | Mỗi việc có đúng 1 người phụ trách + 1 hạn; thành viên biết phần mình |
| Content / Data Fixture | Cùng một transcript cuộc họp mẫu (8–10 đầu việc, trong đó 3–4 việc nói kiểu "phần này chắc bạn X làm" chưa ai chốt) — xem `prototypes/fixture-transcript.md` |

### 30% khác nhau

| Tiêu chí | Option A | Option B | Option C |
|---|---|---|---|
| Solution Mechanism | Leader tự điền mẫu ai–gì–hạn; AI gợi ý tại dòng khi được bấm | AI soạn nháp danh sách việc, đánh dấu việc chưa chốt; leader sửa rồi gửi | AI gán người và hạn, gửi từng người Nhận/Từ chối; ngoại lệ đẩy về leader |
| User Action | Gần như toàn bộ | Duyệt và sửa | Chỉ xử lý ngoại lệ |
| AI Action | Gợi ý tại chỗ | Trích xuất, soạn nháp | Trích xuất, gán, gửi, nhắc |
| Trigger | Leader bấm | Hết họp, leader mở | Hết họp, AI tự chạy |
| Primary Trade-off | Chắc chắn nhưng tốn công | Nhanh hơn nhưng vẫn phải "check lại" | Leader nhàn nhất nhưng ít kiểm soát, sai lan cả nhóm |

### Distance Check (nháp)
- **A khác B ở chỗ:** ai tạo bản đầu tiên — leader hay AI.
- **B khác C ở chỗ:** việc chốt nằm ở leader hay chuyển sang chính người nhận việc.
- **A khác C ở chỗ:** leader chốt toàn bộ hay chỉ xử lý việc bị từ chối hoặc AI không chắc.

- [ ] **Gate 2 — Meaningful Options:** cùng user, task, đích đến; khác rõ về cơ chế / chia quyền.

---

## Chặng 3 — Human–AI Decision Table (nháp)

| Trụ cột | Option A | Option B | Option C |
|---|---|---|---|
| 1. Expectation | Ghi chú "AI chỉ gợi ý khi bạn bấm, không tự giao việc" | Banner "Đây là bản nháp, AI có thể sai người hoặc hạn" | Màn đầu: "AI sẽ gửi từng người xác nhận, bạn chỉ xử lý việc bị đánh dấu" |
| 2. Role & Agency (Act/Ask/Don't Act) | Ask: gợi ý, leader chấp nhận | Act khi trích đầu việc; Ask với người phụ trách và hạn | Act khi gán rõ ràng; Don't Act với việc "chưa chốt" → chuyển leader |
| 3. Evidence & Uncertainty | Bấm dòng → highlight câu gốc trong transcript | Mỗi việc có link câu gốc; badge "chưa chốt" / "độ tin: thấp" | Thành viên nhận việc kèm câu gốc; leader thấy trạng thái Nhận / Từ chối / Chưa phản hồi |
| 4. Control & Recovery | Sửa trực tiếp, xoá dòng | Sửa từng ô, bỏ việc, Undo, "Bỏ nháp, tự làm" | Thu hồi việc đã gửi, gán lại, tắt nhắc tự động |

**Cost of failure:** gán sai người hoặc sai hạn → deadline bị kéo (đúng hậu quả P2 kể). Lỗi có dễ nhìn ra không: …

### Feedback & Data Check (nếu có)
- Phản hồi Like/Dislike tác động khi nào: …
- Dữ liệu cá nhân đưa vào mô hình / quyền rút lại: …

- [ ] **Gate 3 — Human Control:** rõ ranh giới người–AI, tự trị tương xứng rủi ro, luôn có đường sửa/quay lại.

---

## Chặng 4 — Prototype annotation (ghi chú ẩn cho người điều phối)

### Option A
- We expect the tester to: …
- Watch for: …
- Do not explain: …

### Option B
- We expect the tester to: …
- Watch for: …
- Do not explain: …

### Option C
- We expect the tester to: …
- Watch for: …
- Do not explain: …

- [ ] **Gate 4 — Test-ready:** người lạ tự mở link, làm xong cùng nhiệm vụ qua A/B/C và quay về đầu mà không cần ai giải thích.

---

## Chặng 5 — Test Prompt & Observation Focus

- **Relevant Context Question:** "Gần đây bạn có từng gặp khó khăn khi … không?"
- **Outcome Task:** "Trong tình huống này, bạn hãy thử dùng từng phương án để …"
- **Thứ tự luân phiên:** Tester P1: A→B→C · P2: B→C→A · P3: C→A→B
- **7 hành vi quan sát:** First Action · Hesitation · Evidence read/ignored · Misunderstanding · Help Needed · Correction/Recovery · Selected Option & Trade-off
