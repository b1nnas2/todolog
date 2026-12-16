import { memo } from 'react';
import { Link } from 'react-router-dom';
import Card from './Card';
import Checkbox from './Checkbox';
import DueLabel from './DueLabel';
import PriorityBadge from './PriorityBadge';

/**
 * 할 일 한 개. 목록에서도, 폼의 "미리보기"에서도 쓴다.
 * - onToggle 이 있으면 왼쪽에 체크박스가 생긴다.
 * - linkTo 가 있으면 제목 영역이 상세 페이지 링크가 된다.
 * - React.memo: 다른 할 일을 체크하거나 검색어를 입력해 목록이 리렌더링돼도
 *   이 todo 객체와 onToggle 이 그대로면 이 카드는 다시 그리지 않는다.
 */
function TodoCard({ todo, linkTo, onToggle }) {
  const body = (
    <>
      <p className="todo-title">{todo.title || '할 일 제목'}</p>
      <div className="todo-meta">
        <PriorityBadge priority={todo.priority} />
        <DueLabel dueDate={todo.due_date} done={todo.done} />
      </div>
      {todo.memo && <p className="todo-memo">{todo.memo}</p>}
    </>
  );

  return (
    <Card className={`todo-card priority-${todo.priority} ${todo.done ? 'is-done' : ''}`}>
      {onToggle && (
        <Checkbox
          checked={todo.done}
          onChange={() => onToggle(todo)}
          label={`"${todo.title}" ${todo.done ? '완료 취소' : '완료로 표시'}`}
        />
      )}
      {linkTo ? (
        <Link to={linkTo} className="todo-body">
          {body}
        </Link>
      ) : (
        <div className="todo-body">{body}</div>
      )}
    </Card>
  );
}

export default memo(TodoCard);
