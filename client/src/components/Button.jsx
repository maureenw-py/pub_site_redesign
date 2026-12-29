export default function Button({ className, onClick, label }) {
  return (
    <button type="button" className={className} onClick={onClick}>
      {label}
    </button>
  );
}
