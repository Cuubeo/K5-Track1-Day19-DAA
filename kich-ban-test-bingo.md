# Kịch bản test prototype + ghi Thẻ Bingo

Mỗi tester ~15 phút: 2' mở đầu → 3 × 3' thử A/B/C → 4' hỏi cuối.
Mở [prototypes/ba-phuong-an.html](prototypes/ba-phuong-an.html), mỗi option **1 thẻ Bingo riêng** (tổng 3 thẻ/tester).
Đổi thứ tự A/B/C giữa các tester (VD: tester 1: A→B→C, tester 2: B→C→A, tester 3: C→A→B).

---

## 0. Chuẩn bị (trước khi tester ngồi vào)
- [ ] Bấm **Làm lại từ đầu** ở cả 3 tab (B: bấm khi đang ở phòng họp để xoá biên bản cũ).
- [ ] Ghi sẵn trên thẻ: Nhóm, Tên tester, khoanh Option.
- [ ] Bên quan sát chỉ **xem + ghi**, không chỉ bài. Tester hỏi → đáp: *"Bạn nghĩ nên làm gì?"* (ghi vào ô 6).

## 1. Lời mở đầu (đọc nguyên văn)
> "Mình đang thử vài ý tưởng giúp nhóm khỏi quên việc sau khi họp. Mình test sản phẩm, không test bạn — không có đúng sai.
> Bạn cứ vừa làm vừa **nói to suy nghĩ**: đang nhìn gì, định bấm gì, thấy lạ chỗ nào.
> Trước khi bắt đầu: hãy nhớ lại cuộc họp dự án gần nhất của nhóm bạn mà có nhiều đầu việc phát sinh. Sau đó, việc ai làm gì, hạn khi nào được chốt ra sao?"

*(Chờ tester trả lời, ghi nguyên văn, rồi đọc tiếp.)*

> "Bây giờ bạn là Anh, leader của nhóm gồm Minh, Lan và Huy. Nhóm họp tiến độ lúc 20:00 Thứ Ba, chốt làm app chia việc nhóm, Chủ nhật demo với mentor. Buổi họp khá lâu, bàn nhiều việc, trong đó có việc chưa chốt rõ."

---

## 2. Nhiệm vụ cho từng option (đọc nhiệm vụ, rồi im lặng quan sát)

### Option A – Chốt ngay trong họp (bạn là leader "Anh")
**Nói với tester:** *"Bạn là trưởng nhóm, lần này cuộc họp đang diễn ra và sắp kết thúc. Hãy làm sao để mọi việc đều có người nhận, có hạn và cả nhóm nắm được trước khi họp xong."*

| Ô | Chỗ dễ xảy ra trong A |
|---|---|
| 1. Điểm chạm đầu | Nhìn khung cuộc họp hay panel "Chốt việc trước khi kết thúc" trước? |
| 2. Đứng hình | Dòng "Chưa có người nhận" / "Thiếu hạn": không biết nên tự chọn hay bấm **Hỏi nhóm** |
| 3. Có kiểm chứng | Đối chiếu câu trả lời hiện trên khung họp với người/hạn vừa được điền; tìm cách xem lại câu nói gốc (bản này chưa có) |
| 4. Tin luôn | Bấm **Hỏi nhóm** rồi gửi ngay, không đọc lại bảng |
| 5. Hiểu sai | Tưởng AI tự đoán người/hạn; tưởng bấm nút kết thúc cuộc họp là đã gửi danh sách |
| 6. Cầu cứu | "Sao chưa gửi được?", "Hỏi nhóm là hỏi ai?" |
| 7. Không vừa ý | Muốn đổi việc đã chốt sẵn hoặc xoá việc (bản này chưa làm được) |

### Option B – Phòng họp + kho biên bản (bạn là leader "Anh")
**Nói với tester:** *"Bạn là trưởng nhóm. Cuộc họp đang diễn ra, AI ghi chép trực tiếp. Khi thấy đủ, hãy kết thúc họp và làm sao để biên bản được chốt, đúng người đúng hạn."*

| Ô | Chỗ dễ xảy ra trong B |
|---|---|
| 1. Điểm chạm đầu | Đọc phụ đề AI, nhìn ô người nói, hay bấm luôn "Kết thúc họp"? |
| 2. Đứng hình | Trong kho biên bản: chữ **gạch chân vàng** là gì? |
| 3. Có kiểm chứng | Mở **"Câu gốc"** để đối chiếu phần AI đoán trước khi duyệt |
| 4. Tin luôn | Duyệt ngay, không mở câu gốc, không sửa người/hạn AI đoán (Kiểm thử → Huy, Upload ảnh → Minh) |
| 5. Hiểu sai | Tưởng duyệt xong là đã gửi cho cả nhóm; tưởng gạch vàng là lỗi |
| 6. Cầu cứu | "Biên bản ở đâu?", "Duyệt rồi thì mọi người thấy chưa?" |
| 7. Không vừa ý | Tìm **Sửa biên bản / Bỏ nháp, tự viết / Mở lại để sửa** |

### Option C – AI tự giao việc (bạn là leader "Anh")
**Nói với tester:** *"Bạn là trưởng nhóm, cuộc họp vừa kết thúc. Hãy làm sao để mọi việc đều có người nhận và cả nhóm nắm được."*

| Ô | Chỗ dễ xảy ra trong C |
|---|---|
| 1. Điểm chạm đầu | Đọc 4 dòng tiến trình hay bấm ngay **Mở bảng việc**? |
| 2. Đứng hình | Mục **"Cần bạn quyết"** bên phải; chip "AI đoán"; Lan "Chưa phản hồi" |
| 3. Có kiểm chứng | Bấm **"Câu gốc"** ở dòng việc, xem lý do AI không tự giao |
| 4. Tin luôn | Để AI giao hết, không xem việc AI đoán hạn (API → Thứ Sáu) |
| 5. Hiểu sai | Tưởng AI đã chốt xong hết; tưởng "Gửi tóm tắt" là giao việc |
| 6. Cầu cứu | "Lan chưa nhận thì làm sao?", "Gửi được chưa?" |
| 7. Không vừa ý | Khi Minh **từ chối** việc upload ảnh: tìm thu hồi / giao người khác / tự nhận |

---

## 3. Ghi chú trong lúc quan sát (áp dụng cả 3 option)
- **Ghi nguyên văn**, kèm thời điểm nếu kịp. VD ô 2: *"0:40 – dừng ở dòng Kiểm thử ~5s: 'cái này ai làm ta?'"*
- Ô **5, 7** thường xảy ra một lần mỗi option → để ý kỹ đoạn giữa.
- Tester im lặng lâu → nhắc nhẹ: *"Bạn đang nghĩ gì?"* (không gợi ý chỗ bấm).
- Hết 3' mà chưa xong → *"Ok, mình qua phần tiếp nhé"*, ghi "chưa hoàn thành" vào ô 2 hoặc 6.

## 4. Câu hỏi sau mỗi option (30 giây, ghi vào thẻ của option đó)
1. *"Bạn có chắc mọi việc giờ đã đúng người, đúng hạn không? Vì sao?"* → ô **3 / 4**
2. *"Có chỗ nào bạn muốn sửa mà không biết sửa ở đâu?"* → ô **7**
3. *"Lúc nãy bạn nghĩ nút ___ làm gì?"* (chỉ hỏi nếu thấy dấu hiệu hiểu sai) → ô **5**

## 5. Câu hỏi cuối (sau cả 3 option) → ô 8 và 9
1. *"Nếu nhóm bạn dùng thật, bạn chọn cách nào? Vì sao?"* → ô **9** (ghi cả 3 thẻ)
2. *"Cách đó bạn phải chịu thiệt gì? Bạn chấp nhận ___ để được ___?"* → ô **8**
   - Gợi ý nếu tester bí: *"A cả nhóm phải tự bấm, C thì AI tự giao, B thì leader phải duyệt — bạn ưng mất công ở khâu nào?"*
3. *"Có lúc nào bạn không tin AI ghi đúng không?"* → bổ sung ô **3 / 4**

---

## 6. Sau buổi test (5 phút, cả nhóm)
- Chụp 3 thẻ, gõ các dòng nguyên văn vào `prototype-feedback-<MSSV>.md`.
- Đếm ô nào **nhiều tester cùng tick** nhất ở mỗi option → đó là điểm cần sửa.
- Ghi lại tester chọn option nào (ô 9) + lý do đánh đổi (ô 8) cho phần tổng hợp.

> Lưu ý: cả A, B, C dùng cùng 5 việc trong `fixture-transcript.md`, tester đều là leader "Anh". A diễn ra trong họp, B và C sau họp.
