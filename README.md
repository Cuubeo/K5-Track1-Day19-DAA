# K5-Track1-Day19-DAA — Three Prototypes, One Next Change

Thành viên: xem [TEAM.md](TEAM.md) · Repo ngày 17: `K5-Track1-Day17-DAA`

---

## 1. Case của nhóm

**Case 6 — Meeting notes: Biên bản và chia việc tự động** (giữ nguyên từ ngày 17).

### Dữ liệu đầu vào từ ngày 17

| Tài liệu | Vị trí |
|---|---|
| Hypothesis Problem | Repo Day17 · README mục 2.7 |
| Insight Summary | Mục 1.1 bên dưới |
| 3 Practice Notes | Repo Day17 · `interview/2A202603375-notes.md` (P1), `interview/2A202603687-notes.md` (P2), `interview/2A202604102-notes.md` (P3) |
| Solution Parking Lot | Repo Day17 · README mục 2.8 (7 hướng) |
| Conversation Guide | Repo Day17 · README mục 3 |

### 1.1 Insight Summary ngày 17

1. **Việc thường chưa được chốt ngay trong họp (ủng hộ Pain B).** P3: *"chỉ có những đầu việc mà chưa thể chốt trong cuộc họp"*, nên sau họp leader phải đọc lại biên bản, tổng hợp rồi chia việc lên sheet. P2: *"có trường hợp là không chia rõ trong meeting"*, người nhận việc *"bị mix thông tin"*.
2. **Nút thắt nằm ở leader ở khâu sau họp (tổng hợp → chia việc → nhắc).** P3: *"Mình phải nhớ để mình nhắc mọi người, không thì cũng miss mất cái đó."* P2 phải tag liên tục vì thành viên không tích sheet.
3. **Đã có workaround bằng AI nhưng chưa tin được.** P2 dùng Claude để điền phân công, nhưng vẫn phải tự kiểm tra lại: giao đúng người chưa, đủ chưa, thời gian đúng chưa.

- **Evidence phụ cho Pain A:** P3 ước biên bản sót khoảng 10%; lỗi mic làm phải hỏi lại, có lần ghi sai.
- **Kết luận:** nghiêng về Pain B nhưng mới là tín hiệu. Chưa buổi nào neo được một cuộc họp cụ thể trong 7 ngày qua; P1 chưa lộ pain rõ.

---

## 2. Hypothesis Problem

> **Khi** cuộc họp dự án kéo dài và phát sinh nhiều đầu việc (Situation), **leader dự án** (User) gặp khó khi **biến các đầu việc đó thành phân công rõ ai làm gì, hạn khi nào, và để từng người nắm được** (Job), **bởi vì** trong họp nhiều việc chỉ được thảo luận chứ chưa chốt người và hạn, nên leader phải tự tổng hợp lại từ biên bản (Barrier), **dẫn đến** leader mất thời gian chia và nhắc việc thủ công, thành viên hiểu lẫn việc, deadline bị kéo dài (Consequence).

- **Bằng chứng từ ngày 17:**
  - Họp dài, nhiều đầu việc: P3 họp 3–5 tiếng, *"lúc bàn thì bọn mình bàn rất nhiều việc"*, *"có quá nhiều thông tin"*; P2 họp 5–6 tiếng để *"làm rõ tất cả các đầu việc"*.
  - Việc chưa được chốt trong họp: P3 *"chỉ có những đầu việc mà chưa thể chốt trong cuộc họp"*; P2 *"có trường hợp là không chia rõ trong meeting"*.
  - Hậu quả: P3 phải tự tổng hợp, chia việc lên sheet và *"phải nhớ để mình nhắc mọi người"*; P2 *"deadline bị trải dài ra và chậm tiến độ team"*.
- **Ẩn số then chốt cần buổi thử trả lời:** Khi AI đề xuất người phụ trách và hạn cho những việc chưa chốt, leader muốn tự chốt, sửa bản nháp của AI, hay để AI gửi thẳng từng thành viên xác nhận? Leader có kiểm tra nguồn trích dẫn trước khi tin không?

---

## 3. Three Solution Options

Chi tiết: [three-option-design-sheet.md](three-option-design-sheet.md) · Link: [prototype-link.md](prototype-link.md)

| Option | Cơ chế | Mức tự trị | Phụ trách | Link |
|---|---|---|---|---|
| A — Chốt ngay trong họp | Trong họp, AI liệt kê đầu việc phát sinh và đánh dấu việc thiếu người/hạn; nhóm tự chốt trước khi kết thúc | Thấp | Phan Bá An | [Mở phương án A](https://cuubeo.github.io/K5-Track1-Day19-DAA/prototypes/option-a.html) |
| B — AI soạn biên bản, leader duyệt | AI ghi lời thoại trong phòng họp mô phỏng. Sau họp, leader mở kho biên bản theo ngày giờ để sửa và duyệt phân công | Trung bình | Bùi Anh Dũng | [Mở phương án B](https://cuubeo.github.io/K5-Track1-Day19-DAA/prototypes/option-b.html) |
| C — AI tự giao, thành viên tự xác nhận | Sau họp, AI gán và gửi từng người Nhận/Từ chối, tự nhắc trước hạn; leader chỉ xử lý ngoại lệ | Cao | Bùi Phước Anh | [Mở phương án C](https://cuubeo.github.io/K5-Track1-Day19-DAA/prototypes/option-c.html) |

Cả 3 dùng chung cuộc họp mẫu "Nhóm DAA" với 5 đầu việc (`prototypes/fixture-transcript.md`).

---

## 4. Đóng góp của từng thành viên

### Phan Bá An — 2A202603375
- Option phụ trách: A
- Đóng góp vào Human–AI Decision Table: Prototype 3 version của An là nền cho cả ba option (đặc biệt hướng chốt việc trong họp của A); điền Chặng 4 cho Option A
- Hỗ trợ đồng đội: Gộp A/B/C thành trang ba tab, viết kịch bản test Bingo; ghi chú khi test prototype và đưa vào 3 phiếu feedback

### Bùi Anh Dũng — 2A202603687
- Option phụ trách: B · [Màn hình prototype](prototypes/option-b.html) · [Checklist công việc và tài liệu yêu cầu](prototypes/option-b/README.md)
- Đóng góp vào Human–AI Decision Table: Cập nhật cơ chế và ghi chú điều phối của Option B theo luồng leader duyệt biên bản
- Hỗ trợ đồng đội: Thay phiên phỏng vấn khi test; bổ sung chỗ còn thiếu sau ghi chú của An; làm phòng họp mô phỏng và trang quản lý biên bản của B

### Bùi Phước Anh — 2A202604102
- Option phụ trách: C; quản lý repo
- Đóng góp vào Human–AI Decision Table: Soạn Chặng 1–3 gồm Decision Table; điền câu hỏi và nhiệm vụ Chặng 5, Chặng 4 cho Option C
- Hỗ trợ đồng đội: Dựng repo, tách prototype thành A/B/C với dữ liệu chung, đưa link GitHub Pages; thay phiên phỏng vấn khi test và bổ sung chỗ còn thiếu sau ghi chú của An

---

## 5. Dữ liệu kiểm thử & Bài học

### 5.1 Tóm tắt từng phiên
| Phiên | Người điều phối | Tester | Option chọn | Quan sát chính | Phiếu |
|---|---|---|---|---|---|
| 1 | Phan Bá An | P1 | C | Phải hỏi mới đổi được người nhận; thấy Trạng thái của C khó nhìn | [link](prototype-feedback-2A202603375.md) |
| 2 | Bùi Anh Dũng | P2 | A | Tưởng B tự phân việc; thấy B, C "vắn tắt"; thích A vì chốt xong gửi luôn | [link](prototype-feedback-2A202603687.md) |
| 3 | Bùi Phước Anh | P3 | B (ghép thêm C) | Cần giới thiệu mới thao tác được B; chê giao diện; muốn xem kỹ biên bản | [link](prototype-feedback-2A202604102.md) |

### 5.2 Tổng hợp 3 phiên
Xem [group-feedback-synthesis.md](group-feedback-synthesis.md).

- **Next Change:** Ghi rõ ở đầu màn chốt/duyệt AI đã làm gì và người dùng còn phải làm gì trước khi việc được gửi.
- **Still Unproven:** Leader muốn mức tự trị nào, và có đọc câu gốc trước khi tin đề xuất của AI hay không.

---

## 6. AI Support Log

Tóm tắt: nhóm dùng Claude và Codex để dựng khung repo, soạn nháp Chặng 1–3 và làm prototype. Các lỗi đã phát hiện: README sót bảng option cũ; màn B hiển thị hạn AI đoán giống hạn đã chốt; khi điền phiếu, một câu hỏi xác nhận của P1 bị ghi thành hiểu sai. Quan sát tester lấy từ phiên thật. (chi tiết ở [ai-support-log.md](ai-support-log.md))
