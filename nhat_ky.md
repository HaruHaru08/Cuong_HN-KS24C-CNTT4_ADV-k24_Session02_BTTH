# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `16077aa` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Sửa | Diff chỉ sửa thân hàm `filterByStatus` ở `src/filters.js`; 3 test phần A qua (`tests 14, pass 7, fail 7`). Tự sửa `!t.done`/`t.done` thành `t.done !== true`/`t.done === true`; kiểm tra `node -e`: `' Done '` ra `['T3']`, dữ liệu `done: 'false'` và `done: 1` vào đúng `'active'`. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
File cần sửa hiện tại là src/filters.js hãy sửa hàm filterByStatus(tasks, status) để kết quả trả các việc theo status: 'all' là mọi việc, 'active' là việc chưa xong, 'done' là việc đã xong.status bỏ khoảng trắng hai đầu, không phân biệt chữ hoa chữ thường (' Done ' như 'done'). Giá trị khác ba giá trị trên, kể cả không truyền, null, số, thì lấy mọi việc, không báo lỗi.Ngoài ra nó luôn phải trả một mảng mới,giữ thứ tự của danh sách
