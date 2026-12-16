/** 라벨 + 입력 요소 + 에러/도움말을 묶는 공통 래퍼. Input/TextArea/Select 가 공유한다. */
export default function Field({ id, label, error, hint, required, children }) {
  return (
    <div className={`field ${error ? 'field-invalid' : ''}`}>
      {label && (
        <label htmlFor={id} className="field-label">
          {label}
          {required && <span className="required"> *</span>}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      ) : (
        hint && <p className="field-hint">{hint}</p>
      )}
    </div>
  );
}
