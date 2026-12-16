import Button from './Button';

/** onRetry 를 넘기면 "다시 시도" 버튼이 나타난다. */
export default function ErrorState({ title = '요청에 실패했습니다. 다시 시도하세요.', message, onRetry }) {
  return (
    <div className="state state-error" role="alert">
      <div className="state-icon">⚠️</div>
      <p className="state-title">{title}</p>
      {message && <p className="state-detail">{message}</p>}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  );
}
