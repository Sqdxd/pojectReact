

export function FormField({
  label,
  type = "text",
  value,
  onChange,
  required,
  minLength,
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        minLength={minLength}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}
