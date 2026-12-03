# Prototype Feedback Note — Phan Bá An (2A202603375)

- **Người điều phối:** Phan Bá An — 2A202603375
- **Tester:** P1 (người đã phỏng vấn ở ngày 17)
- **Bối cảnh tester:** …
- **Thứ tự thử:** A → B → C
- **Câu hỏi bối cảnh & câu trả lời:** …

## Ghi nhận hành vi (Fact-First)

| Tiêu điểm | Option A | Option B | Option C |
|---|---|---|---|
| First Action | Điểm chạm đầu: Vào mục phương án trước, xem giao diện và các chức năng đang có của A | Điểm chạm đầu: Click vào các nút "Khởi động dự án" (cuộc họp cũ trong kho biên bản) | Điểm chạm đầu: Click mục "Cần bạn quyết" đầu tiên |
| Hesitation / hiểu sai | Hiểu sai: Tưởng A chốt việc sau họp: "Thì nếu vậy thì là chốt sau cuộc họp mà phải không?" | … | Đứng hình: Cột Trạng thái: "hơi khó nhìn" |
| Evidence đọc hay bỏ qua | … | … | … |
| Help Needed (số lần hỏi) | Cầu cứu: 3 lần hỏi: "Kết nối API muốn đổi người nhận thì đổi như thế nào?" · "Thời hạn sẽ cố định hay thời hạn cuối luôn cố định như vậy?" · "Chốt sau cuộc họp phải không?" (người điều phối có giải thích) | Cầu cứu: Hỏi "Cái này là sau khi cuộc họp kết thúc?" · hỏi các chức năng bên trong; ngoài ra không có ý kiến gì nhiều | Cầu cứu: Hỏi "Chức năng Trạng thái này là như thế nào?" |
| Control & Recovery | Không vừa ý: Muốn đổi người nhận việc Kết nối API nhưng không tự tìm ra cách, phải hỏi | … | … |

- **Selected Option:** Option C
- **Trade-offs (lý do chọn, chấp nhận hy sinh gì):** Chọn C vì AI làm nhiều việc hơn, chấp nhận phần Trạng thái của C khó nhìn; không chọn A vì phải làm tay nhiều.
- **Counter-evidence (điều đi ngược kỳ vọng của nhóm):** Tester hiểu A là chốt sau họp, trong khi cơ chế của A là chốt ngay trong họp. Người thích giao diện B nhưng chọn C vì tính năng.

## Câu trả lời hỏi so sánh
1. Chọn A, B hay C? Vì sao? — Thích tính năng của C nhất; phần giao diện thích B nhất; cảm giác A "làm tay hơi nhiều".
2. Muốn tự làm khâu nào, giao AI khâu nào? — …
3. Điểm nào còn lấn cấn? — Trạng thái ở C khó nhìn, chưa hiểu ngay nghĩa là gì.

## 4 tầng tư duy
1. **OBSERVED** (nguyên văn / thao tác thật): A: hỏi "Kết nối API muốn đổi người nhận thì đổi như thế nào?", "chốt sau cuộc họp phải không?" · C: click "Cần bạn quyết" đầu tiên, hỏi "Trạng thái này là như thế nào", "hơi khó nhìn" · Kết luận: thích tính năng C, giao diện B, A làm tay nhiều.
2. **INTERPRETED** (nhóm suy đoán vì sao): Panel chốt việc của A chưa cho thấy rõ là phải chốt trong lúc họp và cách đổi người nhận. Ở C, cột Trạng thái dùng nhãn chưa tự giải thích được.
3. **DECIDED — Next Change** (đề xuất từ phiên này): A: ghi rõ "chốt trước khi kết thúc họp" trên panel và làm ô người nhận trông như sửa được. C: đổi nhãn Trạng thái cho dễ hiểu hơn.
4. **STILL UNPROVEN:** Tester chọn C vì cơ chế AI tự giao hay chỉ vì A tốn công? Phiên có giải thích hộ nên chưa rõ A có tự hiểu được không.
