import type { PlayerColor } from "@/types/game";

export const BOARD_SIZE = 15;

export type PlayerCount = 2 | 3 | 4;

export const CORNER_POSITION: Record<
  PlayerColor,
  "top-left" | "top-right" | "bottom-left" | "bottom-right"
> = {
  blue: "top-left",
  yellow: "top-right",
  red: "bottom-left",
  green: "bottom-right",
};

export const BOARD_PALETTE: Record<
  PlayerColor,
  { base: string; baseDark: string; path: string; star: string }
> = {
  blue: {
    base: "var(--color-ludo-blue)",
    baseDark: "var(--color-ludo-blue-dark)",
    path: "var(--color-ludo-blue)",
    star: "var(--color-ludo-blue-star)",
  },
  yellow: {
    base: "var(--color-ludo-yellow)",
    baseDark: "var(--color-ludo-yellow-dark)",
    path: "var(--color-ludo-yellow)",
    star: "var(--color-ludo-yellow-star)",
  },
  red: {
    base: "var(--color-ludo-red)",
    baseDark: "var(--color-ludo-red-dark)",
    path: "var(--color-ludo-red)",
    star: "var(--color-ludo-red-star)",
  },
  green: {
    base: "var(--color-ludo-green)",
    baseDark: "var(--color-ludo-green-dark)",
    path: "var(--color-ludo-green)",
    star: "var(--color-ludo-green-star)",
  },
};

export const ACTIVE_COLORS_BY_COUNT: Record<PlayerCount, PlayerColor[]> = {
  2: ["blue", "green"],
  3: ["blue", "red", "yellow"],
  4: ["blue", "red", "yellow", "green"],
};

export const COLOR_LABEL: Record<PlayerColor, string> = {
  blue: "Blue",
  yellow: "Yellow",
  red: "Red",
  green: "Green",
};

export const DEFAULT_PLAYER_NAMES: Record<PlayerColor, string> = {
  blue: "Player 1",
  yellow: "Player 2",
  red: "Player 3",
  green: "Player 4",
};

export function isColorActive(
  color: PlayerColor,
  playerCount: PlayerCount,
): boolean {
  return ACTIVE_COLORS_BY_COUNT[playerCount].includes(color);
}
