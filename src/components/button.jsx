export default function Button({
  color,
  onClick,
  value,
  type = "button",
  disabled,
  ariaLabel,
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      className={` ${color} text-white px-5 py-3 rounded-3xl text-xl font-bold hover:cursor-pointer disabled:opacity-50`}
      onClick={onClick}
    >
      {value}
    </button>
  );
}
