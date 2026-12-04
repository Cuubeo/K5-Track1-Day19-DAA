/* Kết quả buổi test 03/12/2026 (cùng nội dung với prototype-feedback-*.md).
   bingo.html tự điền vào những ô còn trống; ô đã gõ trên máy của bạn được giữ nguyên.
   Người A → P1, người B → P2, người C → P3. */
window.BINGO_SEED = {
  "P1": {
    "ctx": "Người đã phỏng vấn ở ngày 17; khi thử đóng vai leader \"Anh\" của nhóm gồm Minh, Lan, Huy (họp 20:00 Thứ Ba, làm app chia việc nhóm, Chủ nhật demo với mentor, còn việc chưa chốt rõ)",
    "ans": "Hỏi: \"Hãy nhớ lại cuộc họp dự án gần nhất của nhóm bạn mà có nhiều đầu việc phát sinh. Sau đó, việc ai làm gì, hạn khi nào được chốt ra sao?\" · Trả lời: không ghi nhận",
    "q2": "Muốn AI ghi biên bản họp, gợi ý phân việc và nhắc trước ngày deadline.",
    "A0": {
      "hit": true,
      "note": "Vào mục phương án trước, xem giao diện và các chức năng đang có của A"
    },
    "A5": {
      "hit": true,
      "note": "3 lần hỏi: \"Kết nối API muốn đổi người nhận thì đổi như thế nào?\" · \"Thời hạn sẽ cố định hay thời hạn cuối luôn cố định như vậy?\" · \"Chốt sau cuộc họp phải không?\" (hỏi để xác nhận: chốt sau khi bàn xong, trước khi bấm kết thúc họp) (người điều phối có giải thích)"
    },
    "A6": {
      "hit": true,
      "note": "Muốn đổi người nhận việc Kết nối API nhưng không tự tìm ra cách, phải hỏi"
    },
    "B0": {
      "hit": true,
      "note": "Click vào các nút \"Khởi động dự án\" (cuộc họp cũ trong kho biên bản)"
    },
    "B5": {
      "hit": true,
      "note": "Hỏi \"Cái này là sau khi cuộc họp kết thúc?\" · hỏi các chức năng bên trong; ngoài ra không có ý kiến gì nhiều"
    },
    "C0": {
      "hit": true,
      "note": "Click mục \"Cần bạn quyết\" đầu tiên"
    },
    "C1": {
      "hit": true,
      "note": "Cột Trạng thái: \"hơi khó nhìn\""
    },
    "C5": {
      "hit": true,
      "note": "Hỏi \"Chức năng Trạng thái này là như thế nào?\""
    },
    "pick": "C",
    "q1": "Thích tính năng của C nhất; phần giao diện thích B nhất; cảm giác A \"làm tay hơi nhiều\".",
    "trade": "Chọn C vì AI làm nhiều việc hơn, chấp nhận phần Trạng thái của C khó nhìn; không chọn A vì phải làm tay nhiều.",
    "q3": "Trạng thái ở C khó nhìn, chưa hiểu ngay nghĩa là gì.",
    "counter": "Người thích giao diện B nhưng chọn C vì tính năng.",
    "obs": "A: hỏi \"Kết nối API muốn đổi người nhận thì đổi như thế nào?\", \"chốt sau cuộc họp phải không?\" · C: click \"Cần bạn quyết\" đầu tiên, hỏi \"Trạng thái này là như thế nào\", \"hơi khó nhìn\" · Kết luận: thích tính năng C, giao diện B, A làm tay nhiều.",
    "interp": "Panel chốt việc của A chưa cho thấy rõ cách đổi người nhận. Ở C, cột Trạng thái dùng nhãn chưa tự giải thích được.",
    "next": "A: làm ô người nhận trông như sửa được. C: đổi nhãn Trạng thái cho dễ hiểu hơn.",
    "unproven": "Tester chọn C vì cơ chế AI tự giao hay chỉ vì A tốn công? Phiên có giải thích hộ nên chưa rõ A có tự hiểu được không."
  },
  "P2": {
    "ctx": "Người đã phỏng vấn ở ngày 17; khi thử đóng vai leader \"Anh\" của nhóm gồm Minh, Lan, Huy (họp 20:00 Thứ Ba, làm app chia việc nhóm, Chủ nhật demo với mentor, còn việc chưa chốt rõ)",
    "ans": "Hỏi: \"Hãy nhớ lại cuộc họp dự án gần nhất của nhóm bạn mà có nhiều đầu việc phát sinh. Sau đó, việc ai làm gì, hạn khi nào được chốt ra sao?\" · Trả lời: không ghi nhận",
    "q2": "Muốn AI giao việc để chốt luôn ngay trước khi kết thúc họp.",
    "B0": {
      "hit": true,
      "note": "Click phương án B đầu tiên, xem các tính năng với gương mặt hào hứng, cười: \"À là nó sẽ tự phân việc cho mình luôn đúng không, à rồi, ok\""
    },
    "B4": {
      "hit": true,
      "note": "Tưởng B tự phân việc luôn, sau đó: \"Ơ thế là mình vẫn phải tự bấm nhận việc à\""
    },
    "A1": {
      "hit": true,
      "note": "Hơi cau mày khi test sâu hơn các chức năng của A"
    },
    "A5": {
      "hit": true,
      "note": "Hỏi \"Chức năng này làm gì?\""
    },
    "C3": {
      "hit": true,
      "note": "Test C rất nhanh, lướt qua"
    },
    "pick": "A",
    "q1": "\"Hay nhất là phương án A, làm xong phân chia công việc xong nó gửi về luôn.\" Không thích C và B vì \"vắn tắt nhiều quá. Nó phải phân tích được\".",
    "trade": "Chấp nhận tự tay chốt việc ở A (cau mày khi đi sâu) để kết quả đầy đủ, chia xong là gửi luôn cho cả nhóm.",
    "q3": "B và C \"vắn tắt nhiều quá\", muốn hệ thống phân tích được.",
    "counter": "Lúc dùng thì hào hứng với B nhất (cười, test kỹ), nhưng cuối cùng chọn A. Tester thấy B, C quá vắn tắt, trong khi nhóm kỳ vọng phần AI tóm tắt là điểm mạnh.",
    "obs": "B: \"À là nó sẽ tự phân việc cho mình luôn đúng không\" → \"Ơ thế là mình vẫn phải tự bấm nhận việc à\" · A: cau mày khi đi sâu · C: test rất nhanh · Chọn A: \"làm xong phân chia công việc xong nó gửi về luôn\".",
    "interp": "Tester kỳ vọng B tự động hơn thực tế (mô hình tâm lý lệch). Tester đánh giá cao việc chốt xong là gửi ngay hơn cảm giác thích thú ban đầu.",
    "next": "B: ghi rõ ở đầu biên bản rằng AI chỉ soạn nháp, leader phải duyệt. B/C: hiện đủ căn cứ (câu gốc) thay vì chỉ tóm tắt ngắn.",
    "unproven": "\"Vắn tắt\" là do thiếu thông tin hay do cách trình bày? C được test quá nhanh nên chưa đủ dữ liệu về C."
  },
  "P3": {
    "ctx": "Người đã phỏng vấn ở ngày 17; khi thử đóng vai leader \"Anh\" của nhóm gồm Minh, Lan, Huy (họp 20:00 Thứ Ba, làm app chia việc nhóm, Chủ nhật demo với mentor, còn việc chưa chốt rõ)",
    "ans": "Hỏi: \"Hãy nhớ lại cuộc họp dự án gần nhất của nhóm bạn mà có nhiều đầu việc phát sinh. Sau đó, việc ai làm gì, hạn khi nào được chốt ra sao?\" · Trả lời: không ghi nhận",
    "q2": "Muốn AI ghi biên bản họp và gợi ý phân việc, sau đó tự kiểm tra lại.",
    "A0": {
      "hit": true,
      "note": "Click phương án A đầu tiên, check bảng chốt việc trước khi lưu, xem chức năng cuộn ngang"
    },
    "B0": {
      "hit": true,
      "note": "Chuyển sang B, nhìn và bật cười"
    },
    "B1": {
      "hit": true,
      "note": "Xem bảng \"Họp tiến độ dự án\" rất lâu, gõ thử các chức năng trong đó"
    },
    "B5": {
      "hit": true,
      "note": "Cần người điều phối giới thiệu và chỉ các chức năng rồi mới thao tác"
    },
    "B6": {
      "hit": true,
      "note": "Nhận xét \"UI xấu chưa có tối ưu\", \"giao diện không thân thiện, nhìn rất là khó\", B \"thao tác tay hơi nhiều\""
    },
    "C0": {
      "hit": true,
      "note": "Click \"Trạng thái\" đầu tiên, sau đó là mục \"Cần bạn quyết\""
    },
    "C1": {
      "hit": true,
      "note": "Nhận xét giao diện không thân thiện, lỗi giao diện; cười \"không phải vì tính năng tốt, vì nó không có tính năng\""
    },
    "pick": "B",
    "q1": "Chọn phương án B, sau đó có thể ghép C vào. Xem lại A sơ qua, so sánh với B và C, thấy A \"hơi vắn tắt\".",
    "trade": "Chấp nhận B thao tác tay nhiều và giao diện khó nhìn để được xem kỹ biên bản; muốn thêm phần tự động của C.",
    "q3": "Giao diện B và C chưa thân thiện, khó nhìn.",
    "counter": "Chọn B dù chê UI B xấu và thao tác tay nhiều. Thấy A \"vắn tắt\", ngược với tester P2 cho rằng A mới là phân tích đầy đủ.",
    "obs": "A: check bảng chốt việc, cuộn ngang · B: bật cười, xem bảng họp tiến độ rất lâu, \"UI xấu chưa có tối ưu\", \"thao tác tay hơi nhiều\" · C: click Trạng thái → Cần bạn quyết, \"giao diện không thân thiện\" · Chọn B, ghép thêm C.",
    "interp": "Tester coi trọng việc được xem biên bản đầy đủ (B) và vẫn muốn bớt thao tác bằng phần tự động của C, tức là muốn mức tự trị ở giữa B và C.",
    "next": "Thử bản B + C: AI soạn biên bản để leader duyệt, rồi tự gửi từng người xác nhận. Đồng thời làm gọn giao diện bảng họp của B.",
    "unproven": "Tester chọn B vì cơ chế hay vì đã được giới thiệu kỹ? Phiên có giải thích hộ ở B nên chưa đo được B có tự hiểu được không."
  }
};
