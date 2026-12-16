import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import AsyncView from '../components/AsyncView';
import TodoList from '../components/TodoList';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { useTodos } from '../hooks/useTodos';
import { toErrorMessage } from '../lib/errors';

/** 로그인한 경우에만 렌더링된다 → 그때만 useTodos 가 요청을 보낸다. */
function UpcomingTodos() {
  const { todos, loading, error, refetch, toggleDone } = useTodos();
  const { showToast } = useToast();

  // 마감일이 있는 미완료 할 일을 가까운 순으로 3개
  const upcoming = useMemo(
    () =>
      todos
        .filter((t) => !t.done)
        .sort((a, b) => (a.due_date ?? '9999').localeCompare(b.due_date ?? '9999'))
        .slice(0, 3),
    [todos]
  );

  const handleToggle = async (todo) => {
    try {
      await toggleDone(todo);
      showToast('완료했어요! 🎉');
    } catch (err) {
      showToast(toErrorMessage(err), 'error');
    }
  };

  return (
    <section>
      <div className="section-head">
        <h2>다가오는 할 일</h2>
        <Link to="/todos">전체 보기 →</Link>
      </div>
      <AsyncView
        loading={loading}
        error={error}
        onRetry={refetch}
        isEmpty={upcoming.length === 0}
        emptyIcon="🎉"
        emptyMessage="남은 할 일이 없습니다!"
        emptyAction={
          <Link to="/todos/new" className="btn btn-secondary">
            할 일 추가하기
          </Link>
        }
      >
        <TodoList todos={upcoming} onToggle={handleToggle} />
      </AsyncView>
    </section>
  );
}

export default function HomePage() {
  const { user } = useAuth();

  return (
    <>
      <section className="hero">
        <h1>오늘 할 일, 잊지 말고 체크하세요</h1>
        <p>할 일을 등록하고, 우선순위와 마감일로 관리하고, 끝내면 체크! 어디서든 같은 목록을 볼 수 있어요.</p>
        <div className="hero-actions">
          {user ? (
            <>
              <Link to="/todos" className="btn btn-secondary">
                할 일 목록 보기
              </Link>
              <Link to="/todos/new" className="btn btn-primary">
                + 새 할 일
              </Link>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary">
              로그인하고 시작하기
            </Link>
          )}
        </div>
      </section>

      {user && <UpcomingTodos />}
    </>
  );
}
