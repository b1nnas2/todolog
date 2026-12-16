import EmptyState from './EmptyState';
import ErrorState from './ErrorState';
import Loading from './Loading';

/**
 * 로딩 → 에러 → 빈 상태 → 성공 순서로 무엇을 보여줄지 한 곳에서 결정한다.
 * 모든 페이지가 이 컴포넌트를 쓰므로 비동기 UI 패턴이 일관된다.
 *
 * children 은 함수로도 받을 수 있다: 데이터가 준비된 뒤에만 실행되어
 * null 데이터에 접근하는 실수를 막는다.
 */
export default function AsyncView({
  loading,
  error,
  isEmpty = false,
  onRetry,
  loadingMessage,
  emptyMessage,
  emptyIcon,
  emptyAction,
  children,
}) {
  if (loading) return <Loading message={loadingMessage} />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (isEmpty) return <EmptyState message={emptyMessage} icon={emptyIcon} action={emptyAction} />;
  return typeof children === 'function' ? children() : children;
}
