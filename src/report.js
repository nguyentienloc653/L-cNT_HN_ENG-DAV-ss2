/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function formatLocalDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function countOverdueByAssignee(tasks, now) {
  if (Object.prototype.toString.call(now) !== '[object Date]' || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const list = Array.isArray(tasks) ? tasks : [];
  const today = formatLocalDate(now);
  const counts = {};
  for (const task of list) {
    if (!task || task.done === true) continue;
    if (typeof task.due !== 'string') continue;
    const due = task.due.trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(due) || due >= today) continue;
    const assignee =
      typeof task.assignee === 'string' && task.assignee.trim()
        ? task.assignee.trim()
        : 'Chưa giao';
    counts[assignee] = (counts[assignee] || 0) + 1;
  }
  return counts;
}
module.exports = { countOverdueByAssignee };
