import type { PlayerColor } from "@/types/game";

import { LUDO_COLOR } from "@/lib/ludo/ludoClasses";

interface BoardTokenProps {
  color: PlayerColor;
  size?: "sm" | "md";
}

export function BoardToken({ color, size = "md" }: BoardTokenProps) {
  const palette = LUDO_COLOR[color];
  const dimension = size === "sm" ? "h-[72%] w-[72%]" : "h-[88%] w-[88%]";

  return (
    <div
      className={`relative flex ${dimension} items-end justify-center`}
      aria-hidden
    >
      <div
        className={`absolute bottom-[8%] h-[38%] w-[78%] rounded-[50%] ${palette.tokenBase}`}
      />
      <div
        className={`relative z-10 h-[72%] w-[58%] rounded-full ${palette.tokenHead}`}
      />
    </div>
  );
}
