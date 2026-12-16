import { useCallback } from 'react';
import { fetchTodos, setTodoDone } from '../lib/todosApi';
import { useAsync } from './useAsync';

/**
 * 할 일 목록 조회 + 완료 토글 훅.
 * toggleDone 은 "낙관적 업데이트": 화면을 먼저 바꾸고, 서버 요청이 실패하면 되돌린다.
 * 그래서 체크박스를 누르는 순간 바로 반응한다.
 */
export function useTodos() {
  const { data, loading, error, refetch, setData } = useAsync(fetchTodos);

  const toggleDone = useCallback(
    async (todo) => {
      const next = !todo.done;
      const apply = (done) =>
        setData((list) => (list ?? []).map((t) => (t.id === todo.id ? { ...t, done } : t)));

      apply(next);
      try {
        await setTodoDone(todo.id, next);
        return next;
      } catch (err) {
        apply(todo.done); // 실패 → 원래대로
        throw err;
      }
    },
    [setData]
  );

  return { todos: data ?? [], loading, error, refetch, toggleDone };
}
