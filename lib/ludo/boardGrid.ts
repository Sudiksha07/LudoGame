import type { PlayerColor } from "@/types/game";

import { BOARD_SIZE } from "./boardLayout";

export type ArrowDirection = "right" | "left" | "up" | "down";

export type CellKind =
  | "base-outer"
  | "base-pocket"
  | "token-slot"
  | "path"
  | "home"
  | "start"
  | "entry"
  | "safe"
  | "center"
  | "empty";

export interface BoardCell {
  row: number;
  col: number;
  kind: CellKind;
  color?: PlayerColor;
  arrow?: ArrowDirection;
  centerTriangle?: PlayerColor;
}

const BASE_CORNERS: Record<
  PlayerColor,
  { rowStart: number; colStart: number }
> = {
  blue: { rowStart: 0, colStart: 0 },
  yellow: { rowStart: 0, colStart: 9 },
  red: { rowStart: 9, colStart: 0 },
  green: { rowStart: 9, colStart: 9 },
};

const TOKEN_SLOT_OFFSETS = [
  { row: 2, col: 2 },
  { row: 2, col: 3 },
  { row: 3, col: 2 },
  { row: 3, col: 3 },
];

/** Colored safe stars on the outer track (one per player). */
const START_CELLS: Array<{ row: number; col: number; color: PlayerColor }> = [
  { row: 6, col: 1, color: "blue" },
  { row: 1, col: 8, color: "yellow" },
  { row: 13, col: 6, color: "red" },
  { row: 8, col: 13, color: "green" },
];

/** Board-edge cells where pawns leave base onto the track. */
const ENTRY_CELLS: Array<{
  row: number;
  col: number;
  color: PlayerColor;
  arrow: ArrowDirection;
}> = [
  { row: 7, col: 0, color: "blue", arrow: "right" },
  { row: 0, col: 7, color: "yellow", arrow: "down" },
  { row: 14, col: 7, color: "red", arrow: "up" },
  { row: 7, col: 14, color: "green", arrow: "left" },
];

const HOME_CELLS: Array<{ row: number; col: number; color: PlayerColor }> = [
  { row: 7, col: 1, color: "blue" },
  { row: 7, col: 2, color: "blue" },
  { row: 7, col: 3, color: "blue" },
  { row: 7, col: 4, color: "blue" },
  { row: 7, col: 5, color: "blue" },
  { row: 1, col: 7, color: "yellow" },
  { row: 2, col: 7, color: "yellow" },
  { row: 3, col: 7, color: "yellow" },
  { row: 4, col: 7, color: "yellow" },
  { row: 5, col: 7, color: "yellow" },
  { row: 13, col: 7, color: "red" },
  { row: 12, col: 7, color: "red" },
  { row: 11, col: 7, color: "red" },
  { row: 10, col: 7, color: "red" },
  { row: 9, col: 7, color: "red" },
  { row: 7, col: 9, color: "green" },
  { row: 7, col: 10, color: "green" },
  { row: 7, col: 11, color: "green" },
  { row: 7, col: 12, color: "green" },
  { row: 7, col: 13, color: "green" },
];

const SAFE_CELLS: Array<{ row: number; col: number }> = [
  { row: 1, col: 6 },
  { row: 8, col: 1 },
  { row: 6, col: 13 },
  { row: 13, col: 8 },
];

export const CENTER_HOME_BOUNDS = {
  rowStart: 6,
  rowEnd: 8,
  colStart: 6,
  colEnd: 8,
};

function isInCenterHome(row: number, col: number): boolean {
  return (
    row >= CENTER_HOME_BOUNDS.rowStart &&
    row <= CENTER_HOME_BOUNDS.rowEnd &&
    col >= CENTER_HOME_BOUNDS.colStart &&
    col <= CENTER_HOME_BOUNDS.colEnd
  );
}

function isInBase(row: number, col: number, color: PlayerColor): boolean {
  const { rowStart, colStart } = BASE_CORNERS[color];
  return (
    row >= rowStart &&
    row < rowStart + 6 &&
    col >= colStart &&
    col < colStart + 6
  );
}

function isTokenSlot(row: number, col: number, color: PlayerColor): boolean {
  const { rowStart, colStart } = BASE_CORNERS[color];
  return TOKEN_SLOT_OFFSETS.some(
    (offset) =>
      row === rowStart + offset.row && col === colStart + offset.col,
  );
}

function isPocket(row: number, col: number, color: PlayerColor): boolean {
  const { rowStart, colStart } = BASE_CORNERS[color];
  return (
    row >= rowStart + 1 &&
    row <= rowStart + 4 &&
    col >= colStart + 1 &&
    col <= colStart + 4 &&
    !isTokenSlot(row, col, color)
  );
}

function getBaseColor(row: number, col: number): PlayerColor | null {
  const colors: PlayerColor[] = ["blue", "yellow", "red", "green"];
  return colors.find((color) => isInBase(row, col, color)) ?? null;
}

function isPathCell(row: number, col: number): boolean {
  if (isInCenterHome(row, col)) {
    return false;
  }

  const inTopArm = col >= 6 && col <= 8 && row >= 0 && row <= 5;
  const inBottomArm = col >= 6 && col <= 8 && row >= 9 && row <= 14;
  const inLeftArm = row >= 6 && row <= 8 && col >= 0 && col <= 5;
  const inRightArm = row >= 6 && row <= 8 && col >= 9 && col <= 14;

  return inTopArm || inBottomArm || inLeftArm || inRightArm;
}

function cellKey(row: number, col: number): string {
  return `${row},${col}`;
}

function buildCellMap(): Map<string, BoardCell> {
  const map = new Map<string, BoardCell>();

  for (let row = 0; row < BOARD_SIZE; row += 1) {
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      const baseColor = getBaseColor(row, col);

      if (baseColor) {
        if (isTokenSlot(row, col, baseColor)) {
          map.set(cellKey(row, col), {
            row,
            col,
            kind: "token-slot",
            color: baseColor,
          });
          continue;
        }

        if (isPocket(row, col, baseColor)) {
          map.set(cellKey(row, col), {
            row,
            col,
            kind: "base-pocket",
            color: baseColor,
          });
          continue;
        }

        map.set(cellKey(row, col), {
          row,
          col,
          kind: "base-outer",
          color: baseColor,
        });
        continue;
      }

      const start = START_CELLS.find(
        (entry) => entry.row === row && entry.col === col,
      );

      if (start) {
        map.set(cellKey(row, col), {
          row,
          col,
          kind: "start",
          color: start.color,
        });
        continue;
      }

      const entry = ENTRY_CELLS.find(
        (entryCell) => entryCell.row === row && entryCell.col === col,
      );

      if (entry) {
        map.set(cellKey(row, col), {
          row,
          col,
          kind: "entry",
          color: entry.color,
          arrow: entry.arrow,
        });
        continue;
      }

      const home = HOME_CELLS.find(
        (entry) => entry.row === row && entry.col === col,
      );

      if (home) {
        map.set(cellKey(row, col), {
          row,
          col,
          kind: "home",
          color: home.color,
        });
        continue;
      }

      const safe = SAFE_CELLS.find(
        (entry) => entry.row === row && entry.col === col,
      );

      if (safe) {
        map.set(cellKey(row, col), {
          row,
          col,
          kind: "safe",
        });
        continue;
      }

      if (isInCenterHome(row, col)) {
        map.set(cellKey(row, col), {
          row,
          col,
          kind: "center",
        });
        continue;
      }

      if (isPathCell(row, col)) {
        map.set(cellKey(row, col), {
          row,
          col,
          kind: "path",
        });
        continue;
      }

      map.set(cellKey(row, col), {
        row,
        col,
        kind: "empty",
      });
    }
  }

  return map;
}

const CELL_MAP = buildCellMap();

export function getBoardCell(row: number, col: number): BoardCell {
  return (
    CELL_MAP.get(cellKey(row, col)) ?? {
      row,
      col,
      kind: "empty",
    }
  );
}

export function getAllBoardCells(): BoardCell[] {
  const cells: BoardCell[] = [];

  for (let row = 0; row < BOARD_SIZE; row += 1) {
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      cells.push(getBoardCell(row, col));
    }
  }

  return cells;
}

export const TOKEN_SLOT_POSITIONS: Record<
  PlayerColor,
  Array<{ row: number; col: number }>
> = {
  blue: TOKEN_SLOT_OFFSETS.map((offset) => ({
    row: BASE_CORNERS.blue.rowStart + offset.row,
    col: BASE_CORNERS.blue.colStart + offset.col,
  })),
  yellow: TOKEN_SLOT_OFFSETS.map((offset) => ({
    row: BASE_CORNERS.yellow.rowStart + offset.row,
    col: BASE_CORNERS.yellow.colStart + offset.col,
  })),
  red: TOKEN_SLOT_OFFSETS.map((offset) => ({
    row: BASE_CORNERS.red.rowStart + offset.row,
    col: BASE_CORNERS.red.colStart + offset.col,
  })),
  green: TOKEN_SLOT_OFFSETS.map((offset) => ({
    row: BASE_CORNERS.green.rowStart + offset.row,
    col: BASE_CORNERS.green.colStart + offset.col,
  })),
};
