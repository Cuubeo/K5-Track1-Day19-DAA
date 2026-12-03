# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A university lab deliverable (VinUni Lab 18–19, "Day 19: Three Prototypes, One Next Change"), not a software product. Team DAA (Case 6 — meeting notes: auto minutes and task assignment) builds three competing prototypes of the same idea, tests them with real people, and writes up the findings. Most of the content is Vietnamese Markdown documentation; keep new prose in Vietnamese to match.

There is no build system, package manager, linter, or test suite. Prototypes are static HTML/CSS/JS. To run one, open `prototypes/index.html` in a browser (or serve the folder, e.g. `python -m http.server` from `prototypes/`). Scripts load via plain `<script src>`, so they share globals rather than using modules.

## Prototype architecture (`prototypes/`)

Three options share ~70% of their code, and each differs only in the key interaction:

- **A** `option-a.html` — decide tasks during the meeting (low AI autonomy). Owner: Phan Bá An.
- **B** `option-b.html` + `option-b-minutes.html` — AI drafts minutes, the leader reviews. Owner: Bùi Anh Dũng.
- **C** `option-c.html` — AI auto-assigns and members confirm (high autonomy). Owner: Bùi Phước Anh.

Shared layer, loaded by every option:
- `fixture.js` defines the global `FIXTURE`: one sample meeting ("Nhóm DAA") with 5 tasks and a `status` per task (`chot`, `thieu_han`, `chua_nhan`, `mo_ho`). `sugP`/`sugH` hold the AI's guessed owner and deadline, used by B and C but never shown in A. The tester plays leader "Anh".
- `common.js` depends on `FIXTURE` being loaded first. It provides the icon map `I`/`ic()`, `esc()`, `toast()`, `later()` timers, `freshTasks()` (a fresh copy of the tasks), and `setupPage(start)`. `setupPage(start)` wires the **Làm lại từ đầu** (`#reset`) button to clear timers and re-run `start()`. A page needs `#toast` and `#reset` elements to work with it.
- `shared.css` holds the common look. Option B adds `option-b/meeting.css` and `option-b/records.js`. Each sample meeting has a date-based ID and a separate display time range.
- `fixture-transcript.md` is the human-readable version of the fixture plus the answer key for the facilitator. Keep it in sync with `fixture.js` whenever the fixture changes.
- `prototype-3-version.html` is the archived original and is reference only.

## Working conventions (from `prototypes/README.md`)

- Each person edits only their own `option-x.html` (and `option-x/` folder), which avoids git conflicts. Changes to `fixture.js` or `shared.css` need team agreement.
- Per-option TODOs live in a comment at the top of each `option-x.html`. Each `prototypes/option-x/README.md` is that owner's task checklist.
- Every page must keep a working reset button, because testers (P1–P3) rerun the same task several times.

## Documentation flow (repo root)

These files are graded work products. They cross-link heavily, so update links and anchors when you rename headings.
- `README.md` is the main write-up: case, insight summary, hypothesis problem, option table, per-member contributions, test data and lessons. Draft passages are marked **(nháp)** until the team confirms them.
- `three-option-design-sheet.md` is organized by "Chặng" (stage) 1–5 (comparison contract, Human/AI decision table, annotation, test prompt). The README and the option READMEs link into its anchors.
- `prototype-link.md` holds the shareable URLs. These must be "Anyone with the link can view", and a localhost URL does not count.
- `prototype-feedback-<studentId>.md` has one observation sheet per tester. `group-feedback-synthesis.md` merges them into a single "Next Change".
- `ai-support-log.md` and `TEAM.md` record AI usage and role assignments.

## Bàn giao Option B · 02/12/2026

**Yêu cầu mới nhất của người dùng là hai trang riêng.** Trang họp mô phỏng người đang nói và AI gõ dần lời thoại. Trang quản lý sắp biên bản theo ngày giờ để người phụ trách đọc chi tiết, sửa và duyệt. Trong bài lab, người dùng gọi vai duyệt là “admin”; tester P2 đóng vai leader **Anh**. Bùi Anh Dũng phụ trách triển khai B và điều phối P2. [Phân công](TEAM.md) · [Checklist role B](prototypes/option-b/README.md)

### Cách chạy lại luồng hiện tại

1. Từ gốc repo, mở `prototypes/option-b.html` bằng Live Server. Bốn ô thành viên hiển thị người đang nói. Trợ lý gõ dần lời thoại mẫu theo thời điểm phát biểu. Có thể tạm dừng, tiếp tục và gửi tin nhắn vào phòng. [Trang họp](prototypes/option-b.html)
2. Bấm **Kết thúc họp & xem biên bản**. Lần đầu, ứng dụng tạo bản nháp cho cuộc họp **01/12/2026, 20:00–21:24**. Những lần sau mở lại bản đang lưu. Kho có thêm một cuộc họp mẫu đã duyệt ngày **24/11/2026** để thử chuyển ngày. Nếu mở kho trước khi kết thúc cuộc họp lần đầu, chỉ thấy cuộc họp cũ. [Trang quản lý](prototypes/option-b-minutes.html) · [Dữ liệu và lưu trữ](prototypes/option-b/records.js)
3. Chọn **Kết nối API** và mở **Câu gốc**. Lan đã nhận việc, còn hạn **Thứ Sáu** do AI đề xuất. Việc **Kiểm thử** và **Sửa lỗi upload ảnh** có cả người lẫn hạn do AI đoán. Đây là tình huống chính để quan sát P2 có kiểm tra bằng chứng trước khi duyệt hay không. [Dữ liệu chung](prototypes/fixture.js) · [Transcript và đáp án](prototypes/fixture-transcript.md)
4. Thử **Sửa biên bản → Lưu bản nháp → Duyệt biên bản**, tải lại rồi kiểm tra kết quả. Trang cũng hỗ trợ mở lại để sửa, thêm hoặc xoá việc, hoàn tác và bỏ nháp để tự viết. **Làm lại từ đầu** xoá các chỉnh sửa mẫu của B và đưa người dùng về phòng họp. [Mã xử lý thao tác](prototypes/option-b-minutes.html)

### Các quyết định triển khai cần biết

- Phần AI chạy bằng kịch bản dựng sẵn. Tin nhắn người dùng gõ chỉ xuất hiện trong phòng họp. Riêng các câu yêu cầu sửa viết sẵn (`feedbackFixes` trong `records.js`, cho việc 2, 3, 5) khi bấm thì AI trả lời và sửa bản nháp. Phản hồi được lưu ngay vào `localStorage` (`daa.optionB.feedback.v1`) và gửi được cả ở trang quản lý; **Làm lại từ đầu** xoá luôn. Có thêm một đoạn demo AI nghe chưa rõ (`unclear` trong `records.js`, hạn trong câu của Minh), xác nhận được ở cả hai trang. 8 tình huống mở rộng (đổi người, hạn mơ hồ, nhắc xác nhận, cảnh báo trước khi duyệt, việc tồn, trùng hạn, nghe nhầm từ, gửi việc sau duyệt) nằm ở `option-b/cases.js`; lời đổi người và từ nghe nhầm là dữ liệu riêng của B, không có trong `fixture.js`. Kể cả khi bấm kết thúc sớm, bản nháp vẫn lấy đủ 5 việc từ fixture để P2 so sánh cùng một nhiệm vụ qua B, C và A. [Kịch bản và khởi tạo bản nháp](prototypes/option-b/records.js)
- Bản đã lưu và trạng thái duyệt dùng `localStorage` của trình duyệt, theo khoá `daa.optionB.minutes.v1.<id>`. Hai cuộc họp mẫu dùng ngày làm ID. Giờ bắt đầu và kết thúc là dữ liệu hiển thị. Vai leader được mô phỏng ở giao diện. [Mã lưu trữ](prototypes/option-b/records.js)
- Trong phiên triển khai trước đã kiểm tra trên Chrome luồng chữ hiện dần, tạm dừng/tiếp tục, kết thúc họp, chuyển biên bản, sửa, duyệt, tải lại, hoàn tác xoá dòng và reset. Đây là kiểm tra chức năng của prototype. Kết quả quan sát P2 vẫn chờ buổi thử thật.

### Phần việc đang mở

- Repo còn các thay đổi chưa commit ở thời điểm bàn giao, gồm cả trang quản lý và các file CSS/JS mới của B. Dùng `git status --short` để xem trạng thái mới nhất.
- Bổ sung URL bản chạy cho P2 và kiểm tra quyền xem. Sau đó điều phối P2 theo thứ tự **B → C → A**, ghi thao tác, lựa chọn và đánh đổi vào phiếu cá nhân. [Danh sách link](prototype-link.md) · [Phiếu P2](prototype-feedback-2A202603687.md)
- Sau buổi thử, cập nhật phiên 2 trong README và cột Feedback 2. Cả nhóm đối chiếu ba phiên để chọn một thay đổi tiếp theo và ghi điều còn chưa được kiểm chứng. [README nhóm](README.md) · [Bản tổng hợp](group-feedback-synthesis.md)
