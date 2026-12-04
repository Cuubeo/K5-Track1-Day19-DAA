# Prototype Feedback Note — Bùi Anh Dũng (2A202603687)

- **Người điều phối:** Bùi Anh Dũng — 2A202603687
- **Tester:** P2 (người đã phỏng vấn ở ngày 17)
- **Bối cảnh tester:** Người đã phỏng vấn ở ngày 17; khi thử đóng vai leader "Anh" của nhóm gồm Minh, Lan, Huy (họp 20:00 Thứ Ba, làm app chia việc nhóm, Chủ nhật demo với mentor, còn việc chưa chốt rõ)
- **Thứ tự thử:** B → C → A
- **Câu hỏi bối cảnh & câu trả lời:** Hỏi: "Hãy nhớ lại cuộc họp dự án gần nhất của nhóm bạn mà có nhiều đầu việc phát sinh. Sau đó, việc ai làm gì, hạn khi nào được chốt ra sao?" · Trả lời: không ghi nhận

## Ghi nhận hành vi (Fact-First)

| Tiêu điểm | Option A | Option B | Option C |
|---|---|---|---|
| First Action | không ghi nhận | Điểm chạm đầu: Click phương án B đầu tiên, xem các tính năng với gương mặt hào hứng, cười: "À là nó sẽ tự phân việc cho mình luôn đúng không, à rồi, ok" | không ghi nhận |
| Hesitation / hiểu sai | Đứng hình: Hơi cau mày khi test sâu hơn các chức năng của A | Hiểu sai: Tưởng B tự phân việc luôn, sau đó: "Ơ thế là mình vẫn phải tự bấm nhận việc à" | không ghi nhận |
| Evidence đọc hay bỏ qua | không ghi nhận | không ghi nhận | Tin luôn: Test C rất nhanh, lướt qua |
| Help Needed (số lần hỏi) | Cầu cứu: Hỏi "Chức năng này làm gì?" | không ghi nhận | không ghi nhận |
| Control & Recovery | không ghi nhận | không ghi nhận | không ghi nhận |

- **Selected Option:** Option A
- **Trade-offs (lý do chọn, chấp nhận hy sinh gì):** Chấp nhận tự tay chốt việc ở A (cau mày khi đi sâu) để kết quả đầy đủ, chia xong là gửi luôn cho cả nhóm.
- **Counter-evidence (điều đi ngược kỳ vọng của nhóm):** Lúc dùng thì hào hứng với B nhất (cười, test kỹ), nhưng cuối cùng chọn A. Tester thấy B, C quá vắn tắt, trong khi nhóm kỳ vọng phần AI tóm tắt là điểm mạnh.

## Câu trả lời hỏi so sánh
1. Chọn A, B hay C? Vì sao? — "Hay nhất là phương án A, làm xong phân chia công việc xong nó gửi về luôn." Không thích C và B vì "vắn tắt nhiều quá. Nó phải phân tích được".
2. Muốn tự làm khâu nào, giao AI khâu nào? — Muốn AI giao việc để chốt luôn ngay trước khi kết thúc họp.
3. Điểm nào còn lấn cấn? — B và C "vắn tắt nhiều quá", muốn hệ thống phân tích được.

## 4 tầng tư duy
1. **OBSERVED** (nguyên văn / thao tác thật): B: "À là nó sẽ tự phân việc cho mình luôn đúng không" → "Ơ thế là mình vẫn phải tự bấm nhận việc à" · A: cau mày khi đi sâu · C: test rất nhanh · Chọn A: "làm xong phân chia công việc xong nó gửi về luôn".
2. **INTERPRETED** (nhóm suy đoán vì sao): Tester kỳ vọng B tự động hơn thực tế (mô hình tâm lý lệch). Tester đánh giá cao việc chốt xong là gửi ngay hơn cảm giác thích thú ban đầu.
3. **DECIDED — Next Change** (đề xuất từ phiên này): B: ghi rõ ở đầu biên bản rằng AI chỉ soạn nháp, leader phải duyệt. B/C: hiện đủ căn cứ (câu gốc) thay vì chỉ tóm tắt ngắn.
4. **STILL UNPROVEN:** "Vắn tắt" là do thiếu thông tin hay do cách trình bày? C được test quá nhanh nên chưa đủ dữ liệu về C.
