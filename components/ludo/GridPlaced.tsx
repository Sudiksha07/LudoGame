import type { CSSProperties, ReactNode } from "react";

interface GridPlacedProps {
  row: number;
  col: number;
  className?: string;
  children?: ReactNode;
}

/** Places a child on the 15×15 board grid using Tailwind arbitrary properties + CSS vars. */
export function GridPlaced({
  row,
  col,
  className = "",
  children,
}: GridPlacedProps) {
  const placementStyle = {
    "--gr": row + 1,
    "--gc": col + 1,
  } as CSSProperties;

  return (
    <div
      className={`[grid-row:var(--gr)] [grid-column:var(--gc)] ${className}`.trim()}
      style={placementStyle}
    >
      {children}
    </div>
  );
}
