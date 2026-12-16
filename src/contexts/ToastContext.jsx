import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import Toast from '../components/Toast';

/**
 * 전역 상태 ② 알림(토스트).
 * 저장 성공 후 다른 페이지로 navigate 해도 알림이 남아 있어야 하므로
 * 페이지보다 위(App 최상단)에 상태를 둔다.
 */
const ToastContext = createContext(null);
let nextId = 1;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  // useCallback: showToast 의 참조가 바뀌지 않아야 이를 쓰는 컴포넌트가 불필요하게 리렌더링되지 않는다.
  const showToast = useCallback(
    (message, type = 'success') => {
      const id = nextId++;
      setToasts((list) => [...list, { id, message, type }]);
      setTimeout(() => dismiss(id), 3000);
    },
    [dismiss]
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="toast-stack" aria-live="polite">
        {toasts.map((t) => (
          <Toast key={t.id} message={t.message} type={t.type} onClose={() => dismiss(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast 는 ToastProvider 안에서만 사용할 수 있습니다.');
  return ctx;
}
