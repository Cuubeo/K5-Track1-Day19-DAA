# K5-Track1-Day19-DAA — Three Prototypes, One Next Change

Thành viên: xem [TEAM.md](TEAM.md) · Repo ngày 17: `K5-Track1-Day17-DAA`

> Những đoạn ghi **(nháp)** được soạn từ repo ngày 17, nhóm cần đọc lại và chốt trước khi nộp.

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

### 1.1 Insight Summary ngày 17 (nháp)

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
| A — Chốt ngay trong họp | Trong họp, AI liệt kê đầu việc phát sinh và đánh dấu việc thiếu người/hạn; nhóm tự chốt trước khi kết thúc | Thấp | Phan Bá An | … |
| B — AI soạn biên bản, leader duyệt | Sau họp, AI gửi bản nháp biên bản + việc (có đề xuất người/hạn) vào nhóm chat; leader sửa và xác nhận | Trung bình | Bùi Anh Dũng | … |
| C — AI tự giao, thành viên tự xác nhận | Sau họp, AI gán và gửi từng người Nhận/Từ chối, tự nhắc trước hạn; leader chỉ xử lý ngoại lệ | Cao | Bùi Phước Anh | … |

Cả 3 dùng chung cuộc họp mẫu "Nhóm Hackathon" với 5 đầu việc (`prototypes/fixture-transcript.md`).

---|---|---|---|
| A — Leader tự chốt, AI gợi ý khi được hỏi | Leader điền mẫu "ai–gì–hạn" từ transcript; bấm "gợi ý" ở dòng nào thì AI mới điền dòng đó | Phan Bá An | … |
| B — AI soạn nháp, leader sửa | AI đọc transcript tạo nháp danh sách việc, việc chưa chốt bị đánh dấu "cần quyết"; leader sửa rồi mới gửi | Bùi Anh Dũng | … |
| C — AI tự giao, thành viên tự xác nhận | AI gán người và hạn, gửi từng người bấm Nhận / Từ chối; việc bị từ chối hoặc AI không chắc đẩy lại leader | Bùi Phước Anh | … |

---

## 4. Đóng góp của từng thành viên

### Phan Bá An — 2A202603375
- Option phụ trách: A
- Đóng góp vào Human–AI Decision Table: …
- Hỗ trợ đồng đội: …

### Bùi Anh Dũng — 2A202603687
- Option phụ trách: B
- Đóng góp vào Human–AI Decision Table: …
- Hỗ trợ đồng đội: …

### Bùi Phước Anh — 2A202604102
- Option phụ trách: C; quản lý repo
- Đóng góp vào Human–AI Decision Table: …
- Hỗ trợ đồng đội: …

---

## 5. Dữ liệu kiểm thử & Bài học

### 5.1 Tóm tắt từng phiên
| Phiên | Người điều phối | Tester | Option chọn | Quan sát chính | Phiếu |
|---|---|---|---|---|---|
| 1 | Phan Bá An | P1 | … | … | [link](prototype-feedback-2A202603375.md) |
| 2 | Bùi Anh Dũng | P2 | … | … | [link](prototype-feedback-2A202603687.md) |
| 3 | Bùi Phước Anh | P3 | … | … | [link](prototype-feedback-2A202604102.md) |

### 5.2 Tổng hợp 3 phiên
Xem [group-feedback-synthesis.md](group-feedback-synthesis.md).

- **Next Change:** …
- **Still Unproven:** …

---

## 6. AI Support Log

Tóm tắt: … (chi tiết ở [ai-support-log.md](ai-support-log.md))
