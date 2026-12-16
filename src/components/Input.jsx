import Field from './Field';

/** 제어 컴포넌트(controlled input): value 와 onChange 를 부모 state 에서 받는다. */
export default function Input({ id, label, error, hint, required, ...rest }) {
  return (
    <Field id={id} label={label} error={error} hint={hint} required={required}>
      <input
        id={id}
        className="input"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
    </Field>
  );
}
