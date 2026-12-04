# Prototype Feedback Note — Bùi Phước Anh (2A202604102)

- **Người điều phối:** Bùi Phước Anh — 2A202604102
- **Tester:** P3 (người đã phỏng vấn ở ngày 17)
- **Bối cảnh tester:** Người đã phỏng vấn ở ngày 17; khi thử đóng vai leader "Anh" của nhóm gồm Minh, Lan, Huy (họp 20:00 Thứ Ba, làm app chia việc nhóm, Chủ nhật demo với mentor, còn việc chưa chốt rõ)
- **Thứ tự thử:** C → A → B
- **Câu hỏi bối cảnh & câu trả lời:** Hỏi: "Hãy nhớ lại cuộc họp dự án gần nhất của nhóm bạn mà có nhiều đầu việc phát sinh. Sau đó, việc ai làm gì, hạn khi nào được chốt ra sao?" · Trả lời: không ghi nhận

## Ghi nhận hành vi (Fact-First)

| Tiêu điểm | Option A | Option B | Option C |
|---|---|---|---|
| First Action | Điểm chạm đầu: Click phương án A đầu tiên, check bảng chốt việc trước khi lưu, xem chức năng cuộn ngang | Điểm chạm đầu: Chuyển sang B, nhìn và bật cười | Điểm chạm đầu: Click "Trạng thái" đầu tiên, sau đó là mục "Cần bạn quyết" |
| Hesitation / hiểu sai | không ghi nhận | Đứng hình: Xem bảng "Họp tiến độ dự án" rất lâu, gõ thử các chức năng trong đó | Đứng hình: Nhận xét giao diện không thân thiện, lỗi giao diện; cười "không phải vì tính năng tốt, vì nó không có tính năng" |
| Evidence đọc hay bỏ qua | không ghi nhận | không ghi nhận | không ghi nhận |
| Help Needed (số lần hỏi) | không ghi nhận | Cầu cứu: Cần người điều phối giới thiệu và chỉ các chức năng rồi mới thao tác | không ghi nhận |
| Control & Recovery | không ghi nhận | Không vừa ý: Nhận xét "UI xấu chưa có tối ưu", "giao diện không thân thiện, nhìn rất là khó", B "thao tác tay hơi nhiều" | không ghi nhận |

- **Selected Option:** Option B
- **Trade-offs (lý do chọn, chấp nhận hy sinh gì):** Chấp nhận B thao tác tay nhiều và giao diện khó nhìn để được xem kỹ biên bản; muốn thêm phần tự động của C.
- **Counter-evidence (điều đi ngược kỳ vọng của nhóm):** Chọn B dù chê UI B xấu và thao tác tay nhiều. Thấy A "vắn tắt", ngược với tester P2 cho rằng A mới là phân tích đầy đủ.

## Câu trả lời hỏi so sánh
1. Chọn A, B hay C? Vì sao? — Chọn phương án B, sau đó có thể ghép C vào. Xem lại A sơ qua, so sánh với B và C, thấy A "hơi vắn tắt".
2. Muốn tự làm khâu nào, giao AI khâu nào? — Muốn AI ghi biên bản họp và gợi ý phân việc, sau đó tự kiểm tra lại.
3. Điểm nào còn lấn cấn? — Giao diện B và C chưa thân thiện, khó nhìn.

## 4 tầng tư duy
1. **OBSERVED** (nguyên văn / thao tác thật): A: check bảng chốt việc, cuộn ngang · B: bật cười, xem bảng họp tiến độ rất lâu, "UI xấu chưa có tối ưu", "thao tác tay hơi nhiều" · C: click Trạng thái → Cần bạn quyết, "giao diện không thân thiện" · Chọn B, ghép thêm C.
2. **INTERPRETED** (nhóm suy đoán vì sao): Tester coi trọng việc được xem biên bản đầy đủ (B) và vẫn muốn bớt thao tác bằng phần tự động của C, tức là muốn mức tự trị ở giữa B và C.
3. **DECIDED — Next Change** (đề xuất từ phiên này): Thử bản B + C: AI soạn biên bản để leader duyệt, rồi tự gửi từng người xác nhận. Đồng thời làm gọn giao diện bảng họp của B.
4. **STILL UNPROVEN:** Tester chọn B vì cơ chế hay vì đã được giới thiệu kỹ? Phiên có giải thích hộ ở B nên chưa đo được B có tự hiểu được không.
