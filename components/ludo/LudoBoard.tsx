import { isColorActive, ACTIVE_COLORS_BY_COUNT } from "@/lib/ludo/boardLayout";
import { getAllBoardCells, TOKEN_SLOT_POSITIONS } from "@/lib/ludo/boardGrid";
import type { PlayerCount } from "@/lib/ludo/boardLayout";
import {
  BOARD_FRAME_CLASS,
  BOARD_GRID_CLASS,
  CENTER_HOME_GRID_CLASS,
} from "@/lib/ludo/ludoClasses";

import { BoardCellView } from "./BoardCell";
import { BoardToken } from "./BoardToken";
import { CenterHome } from "./CenterHome";
import { GridPlaced } from "./GridPlaced";
import type { MockToken } from "./types";

interface LudoBoardProps {
  playerCount: PlayerCount;
  mockTokens?: MockToken[];
}

function defaultTokensForCount(playerCount: PlayerCount): MockToken[] {
  const tokens: MockToken[] = [];

  for (const color of ACTIVE_COLORS_BY_COUNT[playerCount]) {
    for (const slot of TOKEN_SLOT_POSITIONS[color]) {
      tokens.push({ color, row: slot.row, col: slot.col });
    }
  }

  return tokens;
}

export function LudoBoard({ playerCount, mockTokens }: LudoBoardProps) {
  const cells = getAllBoardCells();
  const tokens = (mockTokens ?? defaultTokensForCount(playerCount)).filter(
    (token) => isColorActive(token.color, playerCount),
  );

  const renderableCells = cells.filter((cell) => cell.kind !== "empty");

  return (
    <div className="relative aspect-square w-full max-w-[min(100vw-1rem,100svh-7rem,520px)]">
      <div className={BOARD_FRAME_CLASS}>
        <div className={BOARD_GRID_CLASS}>
          {renderableCells.map((cell) => (
            <GridPlaced key={`${cell.row}-${cell.col}`} row={cell.row} col={cell.col}>
              <BoardCellView cell={cell} />
            </GridPlaced>
          ))}

          <div className={CENTER_HOME_GRID_CLASS}>
            <CenterHome />
          </div>

          {tokens.map((token, index) => (
            <GridPlaced
              key={`token-${token.color}-${index}`}
              row={token.row}
              col={token.col}
              className="pointer-events-none z-10 flex items-center justify-center"
            >
              <BoardToken color={token.color} size="sm" />
            </GridPlaced>
          ))}
        </div>
      </div>
    </div>
  );
}
