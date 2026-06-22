import type { PlayerCount } from "@/lib/ludo/boardLayout";
import {
  ACTIVE_COLORS_BY_COUNT,
  DEFAULT_PLAYER_NAMES,
} from "@/lib/ludo/boardLayout";
import type { PlayerColor } from "@/types/game";

import type { LudoHudPlayer } from "@/components/ludo/types";

export function buildHudPlayers(
  playerCount: PlayerCount,
  humanName: string,
  humanColor: PlayerColor = "blue",
): LudoHudPlayer[] {
  const activeColors = ACTIVE_COLORS_BY_COUNT[playerCount];

  return activeColors.map((color, index) => ({
    color,
    name:
      color === humanColor
        ? humanName
        : `CPU ${index + 1}`,
    isActive: true,
    isCurrentTurn: index === 0,
  }));
}

export function buildFriendHudPlayers(
  playerCount: PlayerCount,
  playerNames: string[],
): LudoHudPlayer[] {
  const activeColors = ACTIVE_COLORS_BY_COUNT[playerCount];

  return activeColors.map((color, index) => ({
    color,
    name: playerNames[index] ?? DEFAULT_PLAYER_NAMES[color],
    isActive: true,
    isCurrentTurn: index === 0,
  }));
}
