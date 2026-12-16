/**
 * 둥근 체크박스. label 은 화면에 보이거나(showLabel) 스크린리더용으로만 쓰인다.
 */
export default function Checkbox({ checked, onChange, label, showLabel = false, disabled, id }) {
  return (
    <label className={`checkbox ${checked ? 'checked' : ''}`} htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        disabled={disabled}
        aria-label={showLabel ? undefined : label}
      />
      <span className="checkbox-box" aria-hidden="true">
        ✓
      </span>
      {showLabel && <span className="checkbox-label">{label}</span>}
    </label>
  );
}
