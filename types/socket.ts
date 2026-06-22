import type { GameState } from "./game";
import type { Room } from "./room";

export const SOCKET_EVENTS = {
  ROOM_CREATE: "room:create",
  ROOM_JOIN: "room:join",
  ROOM_LEAVE: "room:leave",
  ROOM_START: "room:start",
  ROOM_CREATED: "room:created",
  ROOM_JOINED: "room:joined",
  ROOM_ERROR: "room:error",
  ROOM_PLAYER_JOINED: "room:player-joined",
  ROOM_PLAYER_LEFT: "room:player-left",
  ROOM_STARTED: "room:started",
  ROOM_UPDATED: "room:updated",
  GAME_STATE: "game:state",
  GAME_ROLL_DICE: "game:roll-dice",
  GAME_MOVE_TOKEN: "game:move-token",
  GAME_DICE_ROLLED: "game:dice-rolled",
  GAME_TOKEN_MOVED: "game:token-moved",
  GAME_TURN_CHANGED: "game:turn-changed",
  GAME_TURN_SKIPPED: "game:turn-skipped",
  GAME_END_TURN: "game:end-turn",
  GAME_OVER: "game:over",
  GAME_ERROR: "game:error",
} as const;

export type SocketEvent = (typeof SOCKET_EVENTS)[keyof typeof SOCKET_EVENTS];

export interface RoomActionResponse {
  success: boolean;
  room?: Room;
  gameState?: GameState;
  error?: string;
}

export interface GameStatePayload {
  gameState: GameState;
  skippedPlayerName?: string;
}

export interface RoomUpdatePayload {
  room: Room;
}

export interface GameOverPayload {
  reason: "all_friends_left" | "winner";
  message: string;
  winnerId?: string;
}

export interface CreateRoomPayload {
  name: string;
}

export interface JoinRoomPayload {
  code: string;
  name: string;
}

export const MIN_PLAYERS_TO_START = 2;
export const MAX_PLAYERS = 4;
