import type { PlayerColor } from "@/types/game";

import type { PlayerCount } from "@/lib/ludo/boardLayout";

export interface MockToken {
  color: PlayerColor;
  row: number;
  col: number;
}

export interface LudoHudPlayer {
  color: PlayerColor;
  name: string;
  isActive: boolean;
  isCurrentTurn?: boolean;
}

export interface LudoGameScreenProps {
  playerCount: PlayerCount;
  players?: LudoHudPlayer[];
  mockTokens?: MockToken[];
  title?: string;
  subtitle?: string;
  onLeave?: () => void;
  leaveLabel?: string;
  isLeaving?: boolean;
}
