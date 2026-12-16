import { useCallback, useEffect, useState } from 'react';
import { toErrorMessage } from '../lib/errors';

/**
 * 비동기 함수를 실행하고 { data, loading, error, refetch, setData } 를 돌려주는 공통 훅.
 *
 * - asyncFn 은 반드시 useCallback 으로 감싸서 넘긴다.
 *   asyncFn 이 바뀔 때(= 그 안의 의존성이 바뀔 때)만 useEffect 가 다시 실행된다.
 * - refetch() 는 reloadKey 를 올려 같은 요청을 다시 보내게 한다(재시도 버튼).
 * - setData() 는 서버 응답을 기다리지 않고 화면 데이터를 먼저 바꿀 때 쓴다(낙관적 업데이트).
 * - ignore 플래그: 응답이 오기 전에 의존성이 바뀌거나 언마운트되면
 *   늦게 도착한 이전 응답이 화면을 덮어쓰지 않도록 막는다(경쟁 상태 방지).
 */
export function useAsync(asyncFn) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let ignore = false;
    setState((prev) => ({ ...prev, status: 'loading', error: null }));

    asyncFn()
      .then((data) => {
        if (!ignore) setState({ status: 'success', data, error: null });
      })
      .catch((err) => {
        if (!ignore) setState({ status: 'error', data: null, error: toErrorMessage(err) });
      });

    return () => {
      ignore = true;
    };
  }, [asyncFn, reloadKey]);

  const refetch = useCallback(() => setReloadKey((k) => k + 1), []);

  const setData = useCallback((updater) => {
    setState((prev) => ({
      ...prev,
      data: typeof updater === 'function' ? updater(prev.data) : updater,
    }));
  }, []);

  return {
    data: state.data,
    loading: state.status === 'loading',
    error: state.error,
    refetch,
    setData,
  };
}
