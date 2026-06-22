export function CenterHome() {
  return (
    <div className="relative h-full w-full border-[3px] border-black bg-ludo-center shadow-[inset_0_0_0_1px_rgba(0,0,0,0.15)]">
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full"
        aria-hidden
      >
        {/* Yellow — top */}
        <polygon points="50,50 0,0 100,0" className="fill-ludo-yellow" />
        {/* Blue — left */}
        <polygon points="50,50 0,100 0,0" className="fill-ludo-blue" />
        {/* Green — right */}
        <polygon points="50,50 100,0 100,100" className="fill-ludo-green" />
        {/* Red — bottom */}
        <polygon points="50,50 0,100 100,100" className="fill-ludo-red" />
        {/* Center finish circle */}
        <circle
          cx="50"
          cy="50"
          r="17"
          className="fill-white stroke-black/20"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}
