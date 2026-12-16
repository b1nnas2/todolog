import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import AsyncView from '../components/AsyncView';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import { useAuth } from '../contexts/AuthContext';
import { useTodos } from '../hooks/useTodos';
import { describeDue } from '../lib/format';

export default function ProfilePage() {
  const { user } = useAuth();
  const { todos, loading, error, refetch } = useTodos();

  const stats = useMemo(() => {
    const done = todos.filter((t) => t.done).length;
    const overdue = todos.filter((t) => describeDue(t.due_date, t.done)?.tone === 'overdue').length;
    const high = todos.filter((t) => !t.done && t.priority === 'high').length;
    return { total: todos.length, done, active: todos.length - done, overdue, high };
  }, [todos]);

  return (
    <>
      <h1>내 정보</h1>
      <Card className="profile-card">
        <p>
          <strong>{user.email}</strong> 님의 할 일 현황
        </p>
        <AsyncView
          loading={loading}
          error={error}
          onRetry={refetch}
          isEmpty={todos.length === 0}
          emptyMessage="아직 등록한 할 일이 없습니다."
          emptyAction={
            <Link to="/todos/new" className="btn btn-primary">
              첫 할 일 추가하기
            </Link>
          }
        >
          <ProgressBar value={stats.done} max={stats.total} label="완료율" />
          <div className="stats">
            <Link to="/todos?status=active" className="stat">
              <span className="stat-num">{stats.active}</span>
              <span className="stat-label">남은 할 일</span>
            </Link>
            <Link to="/todos?status=done" className="stat">
              <span className="stat-num">{stats.done}</span>
              <span className="stat-label">완료</span>
            </Link>
            <div className="stat">
              <span className="stat-num warn">{stats.overdue}</span>
              <span className="stat-label">기한 지남</span>
            </div>
            <div className="stat">
              <span className="stat-num">{stats.high}</span>
              <span className="stat-label">중요한 일</span>
            </div>
          </div>
        </AsyncView>
      </Card>
    </>
  );
}
