# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `ff22285` | Auto (Claude Code) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa thân hàm `filterByStatus` ở `src/filters.js` (+9/-1 dòng); 3 test phần A và 4 test cũ qua; đã thử `' Done '`, `null`, `123`, `'false'`, `1` đều đúng và trả mảng mới |
| 2 | B | `e2c0a66` | Auto (Claude Code) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ thêm `formatLocalDate` (dùng giờ địa phương `getFullYear/getMonth/getDate`) và thân hàm `countOverdueByAssignee` ở `src/report.js` (+24/-1 dòng); 2/2 test phần B qua; đã thử `00:30` ngày 08/12, múi giờ `UTC`/`America/New_York`, due rỗng/null, `now` không hợp lệ ném đúng lỗi |
| 3 | C | `758d6b4` | Auto (Claude Code) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ sửa thân hàm `renameTask` ở `src/tasks.js` (+15/-1 dòng); 3/3 test phần C qua (12/14 pass); đã thử trim tên mới, giữ nguyên trường khác & mảng gốc, lỗi chuỗi rỗng/không phải chuỗi, > 60 ký tự và `id` không tồn tại |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Triển khai hàm `filterByStatus(tasks, status)` trong `src/filters.js` (sử dụng Claude Code): hỗ trợ `'all'`, `'active'`, `'done'` (trim và không phân biệt hoa thường), chỉ `done === true` là đã xong, giá trị khác trả về mọi việc, luôn trả về mảng mới giữ nguyên thứ tự và không làm đổi mảng gốc.

### Lượt 2
Triển khai hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js` (sử dụng Claude Code): chỉ tính việc chưa xong (`done !== true`) có hạn `YYYY-MM-DD` trước ngày địa phương của `now`, bỏ qua hạn rỗng/null/thiếu, trim tên người phụ trách (trống thì dùng `'Chưa giao'`), chỉ giữ người có ít nhất 1 việc quá hạn, ném `Error('Thời điểm không hợp lệ')` nếu `now` không hợp lệ, xử lý đúng múi giờ địa phương và không đổi dữ liệu gốc.

### Lượt 3
Triển khai hàm `renameTask(list, id, newTitle)` trong `src/tasks.js` (sử dụng Claude Code): trả về danh sách mới giữ nguyên các việc và thuộc tính khác, trim `newTitle`; ném đúng `Error` với thông báo `'Tiêu đề phải là chuỗi khác rỗng'`, `'Tiêu đề tối đa 60 ký tự'` (sau khi trim), hoặc `` `Không có việc ${id}` ``, không làm đổi danh sách gốc.
