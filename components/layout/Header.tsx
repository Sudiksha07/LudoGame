import Link from "next/link";

export function Header() {
  return (
    <header className="relative z-20 overflow-hidden border-b border-white/10 bg-[#081420]/95 backdrop-blur">
      <div
        className="pointer-events-none absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"
        aria-hidden
      />

      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-lg">
            🎲
          </div>
          <span className="text-lg font-semibold text-white">Ludo</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-zinc-300 md:flex">
          <span className="opacity-70">How To Play</span>
          <span className="opacity-70">Leaderboard</span>
        </nav>
      </div>
    </header>
  );
}
