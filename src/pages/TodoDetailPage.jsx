import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AsyncView from '../components/AsyncView';
import Button from '../components/Button';
import Card from '../components/Card';
import DueLabel from '../components/DueLabel';
import PriorityBadge from '../components/PriorityBadge';
import { useToast } from '../contexts/ToastContext';
import { useTodo } from '../hooks/useTodo';
import { toErrorMessage } from '../lib/errors';
import { formatDate } from '../lib/format';
import { deleteTodo, setTodoDone } from '../lib/todosApi';

export default function TodoDetailPage() {
  const { id } = useParams(); // 라우트 파라미터 → useTodo(id) → 데이터 요청
  const { todo, loading, error, refetch, setTodo } = useTodo(id);
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(null); // null | 'toggle' | 'delete'
  const [actionError, setActionError] = useState(null);

  const handleToggle = async () => {
    setBusy('toggle');
    setActionError(null);
    try {
      await setTodoDone(todo.id, !todo.done);
      setTodo((prev) => ({ ...prev, done: !prev.done })); // 상태 변경 → 버튼/배지 즉시 리렌더링
      showToast(todo.done ? '다시 할 일로 옮겼어요.' : '완료했어요! 🎉', todo.done ? 'info' : 'success');
    } catch (err) {
      setActionError(toErrorMessage(err));
    } finally {
      setBusy(null);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`"${todo.title}" 을(를) 삭제할까요? 되돌릴 수 없습니다.`)) return;
    setBusy('delete');
    setActionError(null);
    try {
      await deleteTodo(todo.id);
      showToast('삭제되었습니다.');
      navigate('/todos', { replace: true }); // 목록으로 이동 → 목록이 새로 요청됨
    } catch (err) {
      setActionError(toErrorMessage(err));
      setBusy(null);
    }
  };

  return (
    <>
      <Link to="/todos" className="back-link">
        ← 목록으로
      </Link>
      <AsyncView
        loading={loading}
        error={error}
        onRetry={refetch}
        isEmpty={!todo}
        emptyIcon="🔎"
        emptyMessage="해당 할 일을 찾을 수 없습니다. 삭제되었거나 잘못된 주소입니다."
        emptyAction={
          <Link to="/todos" className="btn btn-secondary">
            목록으로 가기
          </Link>
        }
      >
        {() => (
          <Card as="article" className={`detail ${todo.done ? 'is-done' : ''}`}>
            {actionError && (
              <div className="alert alert-error" role="alert">
                <strong>요청에 실패했습니다.</strong> {actionError}
              </div>
            )}
            <div className="detail-meta">
              <span className={`status-pill ${todo.done ? 'done' : ''}`}>
                {todo.done ? '✓ 완료' : '진행 중'}
              </span>
              <PriorityBadge priority={todo.priority} />
              <DueLabel dueDate={todo.due_date} done={todo.done} />
            </div>
            <h1 className="detail-title">{todo.title}</h1>
            <div className="detail-memo">
              {todo.memo ? todo.memo : <span className="muted">메모가 없습니다.</span>}
            </div>
            <p className="detail-date">
              {todo.due_date && `마감 ${formatDate(todo.due_date)} · `}
              등록 {formatDate(todo.created_at)}
              {todo.updated_at !== todo.created_at && ` · 수정 ${formatDate(todo.updated_at)}`}
            </p>

            <div className="form-actions">
              <Button
                variant="danger"
                onClick={handleDelete}
                loading={busy === 'delete'}
                loadingText="삭제 중…"
                disabled={busy !== null}
              >
                삭제
              </Button>
              <Link to={`/todos/${todo.id}/edit`} className="btn btn-secondary">
                수정
              </Link>
              <Button
                onClick={handleToggle}
                loading={busy === 'toggle'}
                loadingText="변경 중…"
                disabled={busy !== null}
              >
                {todo.done ? '완료 취소' : '완료로 표시'}
              </Button>
            </div>
          </Card>
        )}
      </AsyncView>
    </>
  );
}
