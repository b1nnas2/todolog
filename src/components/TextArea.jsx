import Field from './Field';

/** maxLength 를 주면 "현재 글자 수 / 최대" 카운터가 표시된다. */
export default function TextArea({ id, label, error, required, value = '', maxLength, ...rest }) {
  const hint = maxLength ? `${value.length} / ${maxLength}자` : undefined;
  return (
    <Field id={id} label={label} error={error} hint={hint} required={required}>
      <textarea
        id={id}
        className="input textarea"
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
    </Field>
  );
}
