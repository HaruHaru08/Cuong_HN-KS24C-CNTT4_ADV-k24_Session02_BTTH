/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const allCount = tasks.length;

  let activeCount = 0;
  let doneCount = 0;

  for (const task of tasks) {
    if (task.done) {
      doneCount++;
    } else {
      activeCount++;
    }
  }

  const parts = [];
  if (current === "all") {
    parts.push(`[Tất cả (${allCount})]`);
  } else {
    parts.push(`Tất cả (${allCount})`);
  }

  if (current === "active") {
    parts.push(`[Đang làm (${activeCount})]`);
  } else {
    parts.push(`Đang làm (${activeCount})`);
  }

  if (current === "done") {
    parts.push(`[Đã xong (${doneCount})]`);
  } else {
    parts.push(`Đã xong (${doneCount})`);
  }

  return parts.join(" · ");
}
module.exports = { renderTabs };
