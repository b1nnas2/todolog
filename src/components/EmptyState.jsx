/** action 에 버튼/링크 요소를 넘기면 빈 화면에서 다음 행동을 안내할 수 있다. */
export default function EmptyState({ icon = '📭', message = '표시할 데이터가 없습니다.', action }) {
  return (
    <div className="state state-empty">
      <div className="state-icon">{icon}</div>
      <p className="state-title">{message}</p>
      {action}
    </div>
  );
}
