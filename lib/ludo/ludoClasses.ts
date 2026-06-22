import type { BoardCell } from "@/lib/ludo/boardGrid";
import type { PlayerColor } from "@/types/game";

const CELL_BASE = "relative h-full w-full border border-black/6";

export const LUDO_COLOR = {
  blue: {
    base: "bg-ludo-blue",
    baseDark: "bg-ludo-blue-dark",
    path: "bg-ludo-blue",
    star: "text-ludo-blue-star",
    entry: "text-ludo-blue-dark",
    avatar: "bg-linear-to-br from-ludo-blue-star to-ludo-blue-dark",
    tokenBase:
      "bg-linear-to-b from-ludo-blue-dark to-ludo-token-shadow shadow-[0_2px_4px_rgba(0,0,0,0.35)]",
    tokenHead:
      "bg-[radial-gradient(circle_at_35%_30%,var(--color-ludo-blue-star)_0%,var(--color-ludo-blue)_55%,var(--color-ludo-blue-dark)_100%)] shadow-[inset_0_-3px_6px_rgba(0,0,0,0.25),0_2px_6px_rgba(0,0,0,0.3)]",
  },
  yellow: {
    base: "bg-ludo-yellow",
    baseDark: "bg-ludo-yellow-dark",
    path: "bg-ludo-yellow",
    star: "text-ludo-yellow-star",
    entry: "text-ludo-yellow-dark",
    avatar: "bg-linear-to-br from-ludo-yellow-star to-ludo-yellow-dark",
    tokenBase:
      "bg-linear-to-b from-ludo-yellow-dark to-ludo-token-shadow shadow-[0_2px_4px_rgba(0,0,0,0.35)]",
    tokenHead:
      "bg-[radial-gradient(circle_at_35%_30%,var(--color-ludo-yellow-star)_0%,var(--color-ludo-yellow)_55%,var(--color-ludo-yellow-dark)_100%)] shadow-[inset_0_-3px_6px_rgba(0,0,0,0.25),0_2px_6px_rgba(0,0,0,0.3)]",
  },
  red: {
    base: "bg-ludo-red",
    baseDark: "bg-ludo-red-dark",
    path: "bg-ludo-red",
    star: "text-ludo-red-star",
    entry: "text-ludo-red-dark",
    avatar: "bg-linear-to-br from-ludo-red-star to-ludo-red-dark",
    tokenBase:
      "bg-linear-to-b from-ludo-red-dark to-ludo-token-shadow shadow-[0_2px_4px_rgba(0,0,0,0.35)]",
    tokenHead:
      "bg-[radial-gradient(circle_at_35%_30%,var(--color-ludo-red-star)_0%,var(--color-ludo-red)_55%,var(--color-ludo-red-dark)_100%)] shadow-[inset_0_-3px_6px_rgba(0,0,0,0.25),0_2px_6px_rgba(0,0,0,0.3)]",
  },
  green: {
    base: "bg-ludo-green",
    baseDark: "bg-ludo-green-dark",
    path: "bg-ludo-green",
    star: "text-ludo-green-star",
    entry: "text-ludo-green-dark",
    avatar: "bg-linear-to-br from-ludo-green-star to-ludo-green-dark",
    tokenBase:
      "bg-linear-to-b from-ludo-green-dark to-ludo-token-shadow shadow-[0_2px_4px_rgba(0,0,0,0.35)]",
    tokenHead:
      "bg-[radial-gradient(circle_at_35%_30%,var(--color-ludo-green-star)_0%,var(--color-ludo-green)_55%,var(--color-ludo-green-dark)_100%)] shadow-[inset_0_-3px_6px_rgba(0,0,0,0.25),0_2px_6px_rgba(0,0,0,0.3)]",
  },
} as const satisfies Record<
  PlayerColor,
  {
    base: string;
    baseDark: string;
    path: string;
    star: string;
    entry: string;
    avatar: string;
    tokenBase: string;
    tokenHead: string;
  }
>;

export const BOARD_FRAME_CLASS =
  "absolute inset-0 rounded-[clamp(0.75rem,3vw,1.25rem)] bg-ludo-frame p-[clamp(0.35rem,1.5vw,0.65rem)] shadow-[0_0_0_3px_var(--color-ludo-frame-dark),0_12px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.25)]";

export const BOARD_GRID_CLASS =
  "relative grid h-full w-full grid-cols-[repeat(15,minmax(0,1fr))] grid-rows-[repeat(15,minmax(0,1fr))] overflow-hidden rounded-[clamp(0.5rem,2vw,0.85rem)] bg-ludo-surface";

export const CENTER_HOME_GRID_CLASS =
  "z-[5] row-start-7 row-end-10 col-start-7 col-end-10";

export function getCellClassName(cell: BoardCell): string {
  if (cell.kind === "empty" || cell.kind === "center") {
    return "h-full w-full";
  }

  if (cell.kind === "path" || cell.kind === "safe" || cell.kind === "entry") {
    return `${CELL_BASE} bg-ludo-path`;
  }

  if (!cell.color) {
    return CELL_BASE;
  }

  const palette = LUDO_COLOR[cell.color];

  if (cell.kind === "base-outer") {
    return `${CELL_BASE} ${palette.base}`;
  }

  if (cell.kind === "base-pocket" || cell.kind === "token-slot") {
    return `${CELL_BASE} ${palette.baseDark}`;
  }

  if (cell.kind === "home" || cell.kind === "start") {
    return `${CELL_BASE} ${palette.path}`;
  }

  return CELL_BASE;
}
