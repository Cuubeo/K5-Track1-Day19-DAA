# Prototypes — Nhóm DAA

Mở `index.html` để chọn phương án. Mỗi trang có nút **Làm lại từ đầu**.

| File | Nội dung | Phụ trách |
|---|---|---|
| `shared.css` | Giao diện chung (70% giữ nguyên) | Phan Bá An |
| `fixture.js` | 5 đầu việc + quyết định của cuộc họp mẫu, dùng chung cho A/B/C | Phan Bá An |
| `common.js` | Icon, toast, nút reset | Phan Bá An |
| `fixture-transcript.md` | Transcript cuộc họp mẫu + đáp án cho người điều phối | Cả nhóm |
| `index.html` | Trang chọn phương án | — |
| `ba-phuong-an.html` | **Gộp A/B/C thành 3 tab** (A = V1 nhóm chat của An); mỗi tab nhúng nguyên trang của từng người qua `embed.js` | Phan Bá An |
| `option-a.html` | **A — Chốt ngay trong họp** (dựng từ V2 của An) | Phan Bá An |
| `option-b.html` | **B — Phòng họp mô phỏng**, mở [trang quản lý biên bản](option-b-minutes.html) để leader rà và duyệt | Bùi Anh Dũng |
| `option-c.html` | **C — AI tự giao, thành viên tự xác nhận** (hiện vẫn là V3 của An, cần dựng lại) | Bùi Phước Anh |
| `prototype-3-version.html` | Bản gốc 3 version của An (giữ để tham khảo) | Phan Bá An |

**Quy tắc khi sửa**
- Mỗi người chỉ sửa file `option-x.html` của mình → không xung đột git.
- Muốn đổi dữ liệu mẫu hoặc giao diện chung thì báo nhóm, sửa `fixture.js` / `shared.css` (và cập nhật `fixture-transcript.md`).
- Việc cần làm cho từng option ghi trong comment `TODO` ở đầu mỗi file `option-x.html`.
- Quy tắc 70/30: chung màn hình bối cảnh, dữ liệu, UI, nhiệm vụ; chỉ khác ở tương tác then chốt.
