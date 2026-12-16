import { useEffect, useState } from 'react';

/** 값이 delay 동안 바뀌지 않을 때만 반영한다. (검색어 입력마다 필터링하지 않도록) */
export function useDebounce(value, delay = 250) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer); // 다음 입력이 오면 이전 타이머 취소
  }, [value, delay]);

  return debounced;
}
