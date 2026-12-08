# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `ff22285` | Auto (Claude Code) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa thân hàm `filterByStatus` ở `src/filters.js` (+9/-1 dòng); 3 test phần A và 4 test cũ qua; đã thử `' Done '`, `null`, `123`, `'false'`, `1` đều đúng và trả mảng mới |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Triển khai hàm `filterByStatus(tasks, status)` trong `src/filters.js` (sử dụng Claude Code): hỗ trợ `'all'`, `'active'`, `'done'` (trim và không phân biệt hoa thường), chỉ `done === true` là đã xong, giá trị khác trả về mọi việc, luôn trả về mảng mới giữ nguyên thứ tự và không làm đổi mảng gốc.
