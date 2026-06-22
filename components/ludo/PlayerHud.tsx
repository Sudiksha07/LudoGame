import {
  ACTIVE_COLORS_BY_COUNT,
  COLOR_LABEL,
  DEFAULT_PLAYER_NAMES,
  type PlayerCount,
} from "@/lib/ludo/boardLayout";
import { LUDO_COLOR } from "@/lib/ludo/ludoClasses";
import type { PlayerColor } from "@/types/game";

import type { LudoHudPlayer } from "./types";

interface PlayerHudProps {
  playerCount: PlayerCount;
  players?: LudoHudPlayer[];
  currentTurnColor?: PlayerColor;
}

function buildDefaultPlayers(playerCount: PlayerCount): LudoHudPlayer[] {
  return ACTIVE_COLORS_BY_COUNT[playerCount].map((color, index) => ({
    color,
    name: DEFAULT_PLAYER_NAMES[color],
    isActive: true,
    isCurrentTurn: index === 0,
  }));
}

export function PlayerHud({
  playerCount,
  players,
  currentTurnColor,
}: PlayerHudProps) {
  const hudPlayers = players ?? buildDefaultPlayers(playerCount);

  return (
    <div className="flex w-full max-w-[min(100vw-1rem,520px)] items-stretch justify-center gap-2 px-1 sm:gap-3">
      {hudPlayers.map((player) => {
        const palette = LUDO_COLOR[player.color];
        const isCurrent =
          currentTurnColor === player.color || player.isCurrentTurn;

        return (
          <div
            key={player.color}
            className={[
              "flex min-w-0 flex-1 items-center gap-2 rounded-2xl border px-2 py-2 sm:gap-3 sm:px-3 sm:py-2.5",
              isCurrent
                ? "border-yellow-400/70 bg-white/10 shadow-[0_0_16px_rgba(250,204,21,0.2)]"
                : "border-white/10 bg-white/5",
            ].join(" ")}
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-md sm:h-10 sm:w-10 ${palette.avatar}`}
            >
              {player.name.charAt(0).toUpperCase()}
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-white sm:text-sm">
                {player.name}
              </p>
              <p
                className={`truncate text-[10px] font-semibold uppercase tracking-wide sm:text-xs ${palette.star}`}
              >
                {COLOR_LABEL[player.color]}
                {isCurrent ? " · Turn" : ""}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
