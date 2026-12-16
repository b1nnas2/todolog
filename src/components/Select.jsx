import Field from './Field';

/** options: [{ value, label }] 배열을 받아 <option> 을 그린다. */
export default function Select({ id, label, error, required, options, ...rest }) {
  return (
    <Field id={id} label={label} error={error} required={required}>
      <select id={id} className="input" aria-invalid={Boolean(error)} {...rest}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </Field>
  );
}
