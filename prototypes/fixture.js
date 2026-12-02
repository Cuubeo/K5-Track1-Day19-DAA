/* Dữ liệu dùng chung cho cả 3 phương án (phần 70% giữ nguyên).
   Một cuộc họp mẫu của "Nhóm DAA"; tester đóng vai leader "Anh".
   status: 'chot' = đã chốt người + hạn trong họp
           'thieu_han' = có người nhận, chưa có hạn
           'chua_nhan' = chưa ai nhận
           'mo_ho' = được nhắc tới nhưng chưa rõ ai làm
   sugP / sugH: người / hạn mà "AI" đoán được (dùng cho B, C; A không hiện đề xuất). */
const FIXTURE = {
  team: 'Nhóm DAA',
  leader: 'Anh',
  people: ['Minh', 'Lan', 'Huy', 'Anh'],
  meeting: 'Họp tiến độ – 20:00 Thứ Ba',
  decisions: ['Chọn đề tài: app chia việc nhóm', 'Demo với mentor vào Chủ nhật'],
  tasks: [
    { id: 1, v: 'Làm giao diện đăng nhập', p: 'Minh', h: 'Thứ Năm', status: 'chot',
      quote: { who: 'Minh', t: 'Phần giao diện đăng nhập để mình làm, xong trước thứ Năm.', at: '20:14' } },
    { id: 2, v: 'Kết nối API', p: 'Lan', h: '', sugH: 'Thứ Sáu', status: 'thieu_han',
      quote: { who: 'Lan', t: 'API thì mình nhận, còn hạn thì để tính sau nhé.', at: '20:31' } },
    { id: 3, v: 'Kiểm thử', p: '', h: '', sugP: 'Huy', sugH: 'Chủ nhật', status: 'chua_nhan',
      quote: { who: 'Huy', t: 'Trước demo phải có người kiểm thử nữa nhé.', at: '20:52' } },
    { id: 4, v: 'Viết slide demo', p: 'Huy', h: 'Chủ nhật', status: 'chot',
      quote: { who: 'Huy', t: 'Slide demo để mình, Chủ nhật có.', at: '21:05' } },
    { id: 5, v: 'Sửa lỗi upload ảnh', p: '', h: '', sugP: 'Minh', sugH: 'Thứ Sáu', status: 'mo_ho',
      quote: { who: 'Anh', t: 'Lỗi upload ảnh chắc Minh xem được nhỉ?', at: '21:20' } }
  ]
};
