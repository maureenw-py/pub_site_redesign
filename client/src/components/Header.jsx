export default function Header() {
  return (
    <div
      className="bg-myCream border-b-2 border-myAmber p-1 font-['Fraunces'] items-center text-center text-xl sm:text-2xl"
      style={{
        width: "100%",
        minHeight: "5svh",
        boxSizing: "border-box",
      }}
    >
      <span className="flex items-center justify-between gap-2">
        <img
          src="/logo.png"
          alt="The Plough Inn Logo"
          className="h-8 w-8 sm:h-10 sm:w-10"
        />
        THE PLOUGH INN
        <p>#</p>
      </span>
    </div>
  );
}
