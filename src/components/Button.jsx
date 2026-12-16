/**
 * variant: 'primary' | 'secondary' | 'danger' | 'ghost'
 * loading: true 면 비활성화 + 스피너 + loadingText 표시
 */
export default function Button({
  variant = 'primary',
  loading = false,
  loadingText,
  disabled,
  children,
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {loading && <span className="spinner spinner-sm" aria-hidden="true" />}
      {loading ? loadingText ?? children : children}
    </button>
  );
}
