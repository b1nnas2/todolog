import { useCallback } from 'react';
import { fetchTodo } from '../lib/todosApi';
import { useAsync } from './useAsync';

/** 상세 조회 훅. 라우트 파라미터 id 가 바뀌면 다시 불러온다. */
export function useTodo(id) {
  const fetcher = useCallback(() => fetchTodo(id), [id]);
  const { data, loading, error, refetch, setData } = useAsync(fetcher);
  return { todo: data, loading, error, refetch, setTodo: setData };
}
