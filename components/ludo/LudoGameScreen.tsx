"use client";

import Link from "next/link";

import { LudoBoard } from "./LudoBoard";
import { PlayerHud } from "./PlayerHud";
import type { LudoGameScreenProps } from "./types";

function BoardBackground() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="absolute inset-0 bg-ludo-game-bg" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:28px_28px] opacity-60" />
      <div className="absolute left-1/2 top-0 h-[280px] w-[280px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[100px]" />
      <div className="absolute bottom-0 left-1/4 h-[200px] w-[200px] rounded-full bg-yellow-500/8 blur-[80px]" />
    </div>
  );
}

export function LudoGameScreen({
  playerCount,
  players,
  mockTokens,
  title,
  subtitle,
  onLeave,
  leaveLabel = "Leave",
  isLeaving = false,
}: LudoGameScreenProps) {
  const currentTurnColor = players?.find((player) => player.isCurrentTurn)?.color;

  return (
    <div className="fixed inset-0 z-50 flex flex-col overflow-hidden">
      <BoardBackground />

      <div className="relative flex min-h-0 flex-1 flex-col">
        <header className="shrink-0 px-3 pb-2 pt-[max(0.5rem,env(safe-area-inset-top))] sm:px-4">
          <div className="mx-auto flex max-w-[min(100vw,560px)] items-center justify-between gap-2">
            <div className="min-w-0">
              {title ? (
                <p className="truncate text-[10px] font-bold uppercase tracking-[0.2em] text-yellow-400/90 sm:text-xs">
                  {title}
                </p>
              ) : null}
              {subtitle ? (
                <p className="truncate text-xs text-slate-400 sm:text-sm">
                  {subtitle}
                </p>
              ) : null}
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {onLeave ? (
                <button
                  type="button"
                  onClick={onLeave}
                  disabled={isLeaving}
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 disabled:opacity-50 sm:px-4 sm:py-2 sm:text-sm"
                >
                  {isLeaving ? "Leaving..." : leaveLabel}
                </button>
              ) : (
                <Link
                  href="/"
                  className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 sm:px-4 sm:py-2 sm:text-sm"
                >
                  Home
                </Link>
              )}
            </div>
          </div>

          <div className="mx-auto mt-3 flex justify-center">
            <PlayerHud
              playerCount={playerCount}
              players={players}
              currentTurnColor={currentTurnColor}
            />
          </div>
        </header>

        <main className="flex min-h-0 flex-1 flex-col items-center justify-center px-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-4">
          <LudoBoard playerCount={playerCount} mockTokens={mockTokens} />
        </main>
      </div>
    </div>
  );
}
