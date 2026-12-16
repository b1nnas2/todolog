/** type: 'success' | 'error' | 'info' */
export default function Toast({ message, type = 'success', onClose }) {
  return (
    <div className={`toast toast-${type}`} role="status">
      <span>{message}</span>
      <button type="button" className="toast-close" aria-label="알림 닫기" onClick={onClose}>
        ×
      </button>
    </div>
  );
}
