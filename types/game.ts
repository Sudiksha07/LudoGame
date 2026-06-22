export type PlayerColor = "red" | "green" | "yellow" | "blue";

export type TokenState = "base" | "active" | "home_stretch" | "finished";

export interface Token {
  id: number;
  color: PlayerColor;
  state: TokenState;
  boardIndex: number;
  homeStretchIndex: number;
  finished: boolean;
}

export interface Player {
  id: string;
  name: string;
  color: PlayerColor;
  tokens: Token[];
  isComputer: boolean;
}

export type GamePhase = "waiting" | "rolling" | "moving" | "finished";

export interface PlayerRanking {
  playerId: string;
  place: number;
  name: string;
}

export interface GameState {
  roomCode: string;
  players: Player[];
  currentPlayerIndex: number;
  lastDiceRoll: number | null;
  phase: GamePhase;
  winnerId: string | null;
  rankings: PlayerRanking[];
  turnStartedAt: number | null;
  turnDeadline: number | null;
  consecutiveSixes: number;
  extraTurnPending: boolean;
}
