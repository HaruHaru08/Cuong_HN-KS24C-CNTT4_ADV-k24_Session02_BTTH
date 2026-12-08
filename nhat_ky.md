# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `16077aa` | Hỏi trước (Manual) | `src/filters.js` | tests 14, pass 7, fail 7 | Sửa | Diff chỉ sửa thân hàm `filterByStatus` ở `src/filters.js`; 3 test phần A qua (`tests 14, pass 7, fail 7`). Tự sửa `!t.done`/`t.done` thành `t.done !== true`/`t.done === true`; kiểm tra `node -e`: `' Done '` ra `['T3']`, dữ liệu `done: 'false'` và `done: 1` vào đúng `'active'`. |
| 2 | B | `ed20a0e` | Hỏi trước (Manual) | `src/report.js` | tests 14, pass 9, fail 5 | Sửa | Diff chỉ sửa hàm `countOverdueByAssignee` ở `src/report.js`; 2 test phần B qua (`tests 14, pass 9, fail 5`). Tự sửa `task.done` thành `task.done === true`; kiểm tra `node -e`: `07/12` ra `{ Nam: 2, 'Chưa giao': 1 }`, `08/12` ra `{ Nam: 2, Linh: 1, 'Chưa giao': 1 }`, dữ liệu `done: 'false'` và `now` không hợp lệ đúng quy tắc. |
| 3 | C | `5866d23` | Hỏi trước (Manual) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm `renameTask` ở `src/tasks.js`; 3 test phần C qua (`tests 14, pass 12, fail 2`). Kiểm tra `node -e`: bỏ khoảng trắng tiêu đề, giữ nguyên mảng gốc, không phải chuỗi/rỗng/quá 60 ký tự/không có mã `T9` đều ném đúng lỗi. |
| - | D | `fe008b2` | Không dùng agent | Không có | tests 14, pass 14, fail 0 | Giữ | Tự viết hàm `renderTabs` trong `src/tabs.js` không dùng AI; chạy `npm test` đạt `tests 14, pass 14, fail 0` (2 test phần D và toàn bộ 14 test đều qua). |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
File cần sửa hiện tại là src/filters.js hãy sửa hàm filterByStatus(tasks, status) để kết quả trả các việc theo status: 'all' là mọi việc, 'active' là việc chưa xong, 'done' là việc đã xong.status bỏ khoảng trắng hai đầu, không phân biệt chữ hoa chữ thường (' Done ' như 'done'). Giá trị khác ba giá trị trên, kể cả không truyền, null, số, thì lấy mọi việc, không báo lỗi.Ngoài ra nó luôn phải trả một mảng mới,giữ thứ tự của danh sách
### Lượt 2
Tệp cần sửa hiện tại là src/report.js hãy sửa hàm countOverdueByAssignee(tasks, now) trả một đối tượng: khóa là tên người phụ trách, giá trị là số việc quá hạn của người đó tại thời điểm now. Chỉ có người có ít nhất 1 việc quá hạn; không ai thì trả {}. Với việc quá hạn là việc chưa xong và có hạn (due, dạng YYYY-MM-DD) trước ngày của now theo giờ máy. Việc có hạn đúng ngày hôm nay chưa quá hạn. Hạn trống (null, chuỗi rỗng, không có trường due) không tính.Với Tên người bỏ khoảng trắng hai đầu; trống hoặc không có (null, chuỗi rỗng, không có trường assignee) thì ghi là 'Chưa giao'.Dùng đúng thời điểm now được truyền vào, cho kết quả đúng ở mọi múi giờ của máy. now không phải một ngày giờ hợp lệ thì ném lỗi Error với thông báo Thời điểm không hợp lệ.
### Lượt 3
Tệp cần sửa hiện tại là src/tasks.js Hãy sửa hàm renameTask(list, id, newTitle) trả danh sách mới, trong đó việc có mã id mang tiêu đề mới đã bỏ khoảng trắng hai đầu; các trường khác của việc đó và các việc khác giữ nguyên.Ném lỗi Error với đúng thông báo, danh sách gốc vẫn không đổi: 
Khi newTitle không phải chuỗi, hoặc rỗng sau khi bỏ khoảng trắng hai đầu thì thông báo Tiêu đề phải là chuỗi khác rỗng.
Khi Dài hơn 60 ký tự sau khi bỏ khoảng trắng hai đầu thì thông báo Tiêu đề tối đa 60 ký tự.
Khi Không có việc mã id thì thông báo Không có việc T9 (chữ Không có việc, một khoảng trắng, rồi mã)
