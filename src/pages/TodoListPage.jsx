import { useCallback, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import AsyncView from '../components/AsyncView';
import FilterBar from '../components/FilterBar';
import TodoList from '../components/TodoList';
import { useToast } from '../contexts/ToastContext';
import { useDebounce } from '../hooks/useDebounce';
import { useTodos } from '../hooks/useTodos';
import { PRIORITY_ORDER } from '../lib/constants';
import { toErrorMessage } from '../lib/errors';

const SORTERS = {
  newest: (a, b) => b.created_at.localeCompare(a.created_at),
  due: (a, b) => (a.due_date ?? '9999').localeCompare(b.due_date ?? '9999'),
  priority: (a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority],
  title: (a, b) => a.title.localeCompare(b.title, 'ko'),
};

const MATCH_STATUS = {
  all: () => true,
  active: (t) => !t.done,
  done: (t) => t.done,
};

/**
 * 상태 위치 설계
 * - status : URL 쿼리(?status=)에 둔다 → 새로고침/뒤로가기/링크 공유해도 필터 유지
 * - search, sort : 이 페이지의 useState
 * - todos : useTodos 훅 (서버 데이터)
 * 보이는 목록(visibleTodos)은 위 값들로부터 "계산"한다. 따로 state 로 저장하지 않는다.
 */
export default function TodoListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const status = MATCH_STATUS[searchParams.get('status')] ? searchParams.get('status') : 'all';
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const debouncedSearch = useDebounce(search);
  const { showToast } = useToast();

  const { todos, loading, error, refetch, toggleDone } = useTodos();

  // 탭 옆 개수: todos 가 바뀔 때만 다시 계산
  const counts = useMemo(
    () => ({
      all: todos.length,
      active: todos.filter((t) => !t.done).length,
      done: todos.filter((t) => t.done).length,
    }),
    [todos]
  );

  // 화면에 보일 목록: todos / 탭 / 검색어 / 정렬이 바뀔 때만 다시 계산
  const visibleTodos = useMemo(() => {
    const keyword = debouncedSearch.trim().toLowerCase();
    return todos
      .filter(MATCH_STATUS[status])
      .filter(
        (t) =>
          !keyword ||
          t.title.toLowerCase().includes(keyword) ||
          (t.memo ?? '').toLowerCase().includes(keyword)
      )
      .sort(SORTERS[sort]);
  }, [todos, status, debouncedSearch, sort]);

  // useCallback: 참조가 유지되어야 React.memo 된 TodoCard 가 불필요하게 다시 그려지지 않는다
  const handleToggle = useCallback(
    async (todo) => {
      try {
        const nowDone = await toggleDone(todo);
        showToast(nowDone ? '완료했어요! 🎉' : '다시 할 일로 옮겼어요.', nowDone ? 'success' : 'info');
      } catch (err) {
        showToast(`변경 실패: ${toErrorMessage(err)}`, 'error');
      }
    },
    [toggleDone, showToast]
  );

  const handleStatusChange = (next) => {
    setSearchParams(next === 'all' ? {} : { status: next });
  };

  const isSearching = debouncedSearch.trim() !== '';
  const emptyMessage = isSearching
    ? `"${debouncedSearch}" 검색 결과가 없습니다.`
    : status === 'done'
      ? '아직 완료한 일이 없습니다.'
      : status === 'active' && todos.length > 0
        ? '남은 할 일이 없습니다. 모두 끝냈어요! 🎉'
        : '표시할 데이터가 없습니다.';

  return (
    <>
      <div className="page-head">
        <h1>할 일 목록</h1>
        <Link to="/todos/new" className="btn btn-primary">
          + 할 일 추가
        </Link>
      </div>

      <FilterBar
        status={status}
        onStatusChange={handleStatusChange}
        counts={loading || error ? null : counts}
        search={search}
        onSearchChange={setSearch}
        sort={sort}
        onSortChange={setSort}
      />

      <AsyncView
        loading={loading}
        error={error}
        onRetry={refetch}
        loadingMessage="할 일을 불러오는 중입니다…"
        isEmpty={visibleTodos.length === 0}
        emptyIcon={isSearching ? '🔍' : '📭'}
        emptyMessage={emptyMessage}
        emptyAction={
          todos.length === 0 && (
            <Link to="/todos/new" className="btn btn-secondary">
              첫 할 일 추가하기
            </Link>
          )
        }
      >
        <TodoList todos={visibleTodos} onToggle={handleToggle} />
      </AsyncView>
    </>
  );
}
