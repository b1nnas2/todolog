export function formatDate(iso) {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/** 오늘(로컬 기준) 0시 */
function today() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * 마감일 → { text, tone }
 * tone: 'overdue' | 'today' | 'soon' | 'normal'
 */
export function describeDue(dueDate, done) {
  if (!dueDate) return null;
  const [y, m, d] = dueDate.split('-').map(Number);
  const due = new Date(y, m - 1, d);
  const diff = Math.round((due - today()) / 86400000);

  if (done) return { text: `${m}/${d}`, tone: 'normal' };
  if (diff < 0) return { text: `${-diff}일 지남`, tone: 'overdue' };
  if (diff === 0) return { text: '오늘 마감', tone: 'today' };
  if (diff <= 3) return { text: `D-${diff}`, tone: 'soon' };
  return { text: `${m}/${d}까지`, tone: 'normal' };
}
