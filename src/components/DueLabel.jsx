import { describeDue } from '../lib/format';

/** 마감일까지 남은 기간을 "D-2", "오늘 마감", "3일 지남" 처럼 색과 함께 보여준다. */
export default function DueLabel({ dueDate, done }) {
  const due = describeDue(dueDate, done);
  if (!due) return null;
  return <span className={`due due-${due.tone}`}>📅 {due.text}</span>;
}
