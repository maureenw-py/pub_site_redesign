export default function Section({ className, h, children }) {
  return (
    <section
      className={className}
      style={{
        width: "100%",
        minHeight: `${h}svh`,
        boxSizing: "border-box",
      }}
    >
      {children}
    </section>
  );
}
