import type { BoardCell } from "@/lib/ludo/boardGrid";
import { getCellClassName, LUDO_COLOR } from "@/lib/ludo/ludoClasses";

import { EntryArrowIcon, StarIcon } from "./icons";

interface BoardCellViewProps {
  cell: BoardCell;
}

export function BoardCellView({ cell }: BoardCellViewProps) {
  if (cell.kind === "empty" || cell.kind === "center") {
    return <div className="h-full w-full" aria-hidden />;
  }

  const palette = cell.color ? LUDO_COLOR[cell.color] : null;

  return (
    <div className={getCellClassName(cell)}>
      {cell.kind === "start" && palette ? (
        <span className="absolute left-1/2 top-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 text-black/55 drop-shadow-sm">
          <StarIcon className="h-full w-full" />
        </span>
      ) : null}

      {cell.kind === "entry" && palette && cell.arrow ? (
        <span
          className={`absolute left-1/2 top-1/2 h-[52%] w-[52%] -translate-x-1/2 -translate-y-1/2 ${palette.entry}`}
        >
          <EntryArrowIcon direction={cell.arrow} className="h-full w-full" />
        </span>
      ) : null}

      {cell.kind === "safe" ? (
        <StarIcon className="absolute left-1/2 top-1/2 h-[42%] w-[42%] -translate-x-1/2 -translate-y-1/2 text-black/55" />
      ) : null}
    </div>
  );
}
