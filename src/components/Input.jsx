export default function Input({
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  min,
  step,
  required = false,
}) {
  return (
    <input
      name={name}
      type={type}
      min={min}
      step={step}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="border rounded px-3 py-2 w-full"
    />
  );
}
