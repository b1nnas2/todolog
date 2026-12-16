import { PRIORITY } from '../lib/constants';

export default function PriorityBadge({ priority }) {
  return <span className={`badge badge-${priority}`}>우선순위 {PRIORITY[priority] ?? priority}</span>;
}
