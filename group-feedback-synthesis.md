# Group Feedback Synthesis — Nhóm DAA

| Nội dung | Feedback 1 (P1 · An) | Feedback 2 (P2 · Dũng) | Feedback 3 (P3 · Phước Anh) | Pattern / Điểm đối lập |
|---|---|---|---|---|
| First Action | A: xem giao diện, chức năng · B: bấm cuộc họp cũ trong kho biên bản · C: bấm "Cần bạn quyết" | B (thử đầu tiên): hào hứng, "À là nó sẽ tự phân việc cho mình luôn đúng không" | C (thử đầu tiên): bấm "Trạng thái" rồi "Cần bạn quyết" · A: check bảng chốt việc | P1 và P3 đều vào "Cần bạn quyết" của C |
| Major Breakdown | Không tự đổi được người nhận; cột Trạng thái của C "hơi khó nhìn" | Tưởng B tự phân việc: "Ơ thế là mình vẫn phải tự bấm nhận việc à" | Cần giới thiệu mới thao tác được B; chê giao diện "không thân thiện, nhìn rất là khó" | Cả 3 có chỗ không tự hiểu được. P1, P3 cùng vướng giao diện/nhãn; P2 lệch kỳ vọng về mức tự động |
| Control Taken | Muốn đổi người nhận Kết nối API, phải hỏi mới làm được | Không ghi nhận được | B: gõ thử các chức năng, nhận xét "thao tác tay hơi nhiều" | Dữ liệu mỏng: chưa phiên nào ghi được tester sửa hay hoàn tác thành công |
| Selected Option | Option C | Option A | Option B (muốn ghép thêm C) | Ba người chọn ba phương án khác nhau |
| Key Trade-off | Muốn AI làm nhiều hơn, chấp nhận Trạng thái khó nhìn; A "làm tay hơi nhiều" | Chấp nhận tự chốt để chia xong gửi luôn; B, C "vắn tắt nhiều quá" | Chấp nhận thao tác tay để xem kỹ biên bản; thấy A "hơi vắn tắt" | Đối lập: P1 muốn bớt tay, P2 và P3 chịu làm tay. P2 và P3 trái nhau về việc A hay B đủ chi tiết |
| Muốn giao AI (tester tự nói) | Ghi biên bản, gợi ý phân việc, nhắc trước deadline | Giao việc để chốt ngay trước khi kết thúc họp | Ghi biên bản, gợi ý phân việc, rồi tự kiểm tra lại | P1, P3 muốn AI gợi ý; P2 muốn AI giao và chốt ngay trong họp |

## Quyết định của nhóm
- **Đúng MỘT Next Change:** Trên màn chốt/duyệt việc, ghi rõ ngay đầu màn hình AI đã làm gì và người dùng còn phải làm gì trước khi việc được gửi (ví dụ: "AI mới soạn nháp. Bạn sửa người, hạn rồi bấm Duyệt để gửi").
- **Dữ kiện từ 3 phiên dẫn đến quyết định này:** P1 không tự đổi được người nhận ở A, phải hỏi; P2 tưởng B tự phân việc; P3 cần được giới thiệu mới thao tác được B.
- **Still Unproven sau 3 phiên:** Leader muốn mức tự trị nào trong thực tế: lời tester nói (P1, P3 muốn AI gợi ý, P2 muốn AI giao việc) chưa được kiểm chứng bằng hành vi. Ba người chọn ba phương án, tester đều được giới thiệu bối cảnh và sơ bộ từng prototype trước khi tự thao tác, và chưa ghi được tester có đọc câu gốc trước khi tin hay không.

- [x] **Gate 5 — Learning, Not Praise:** 3 note độc lập, có pattern/mâu thuẫn, 1 Next Change, 1 ẩn số. Không đếm phiếu, không tuyên bố "đã validate".
