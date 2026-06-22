const PLAYER_NAME_KEY = "ludo-player-name";
const ACTIVE_ROOM_KEY = "ludo-active-room";
const ACTIVE_GAME_ROOM_KEY = "ludo-active-game-room";
const ACTIVE_GAME_STATE_KEY = "ludo-active-game-state";
const COMPUTER_PLAYER_COUNT_KEY = "ludo-computer-player-count";

export type ComputerPlayerCount = 2 | 3 | 4;

export function getPlayerName(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return sessionStorage.getItem(PLAYER_NAME_KEY);
}

export function setPlayerName(name: string): void {
  sessionStorage.setItem(PLAYER_NAME_KEY, name.trim());
}

export function getActiveRoomCode(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return sessionStorage.getItem(ACTIVE_ROOM_KEY);
}

export function setActiveRoomCode(code: string): void {
  sessionStorage.setItem(ACTIVE_ROOM_KEY, code);
}

export function clearActiveRoomCode(): void {
  sessionStorage.removeItem(ACTIVE_ROOM_KEY);
}

export function clearActiveGameRoom(): void {
  sessionStorage.removeItem(ACTIVE_GAME_ROOM_KEY);
}

export function setActiveGameRoom(room: unknown): void {
  sessionStorage.setItem(ACTIVE_GAME_ROOM_KEY, JSON.stringify(room));
}

export function setActiveGameState(state: unknown): void {
  sessionStorage.setItem(ACTIVE_GAME_STATE_KEY, JSON.stringify(state));
}

export function getActiveGameState<T>(): T | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = sessionStorage.getItem(ACTIVE_GAME_STATE_KEY);

  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

export function getActiveGameRoom<T>(): T | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = sessionStorage.getItem(ACTIVE_GAME_ROOM_KEY);

  if (!value) {
    return null;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
}

export function clearGameSession(): void {
  clearActiveRoomCode();
  clearActiveGameRoom();
  sessionStorage.removeItem(ACTIVE_GAME_STATE_KEY);
}

export function setComputerPlayerCount(count: ComputerPlayerCount): void {
  sessionStorage.setItem(COMPUTER_PLAYER_COUNT_KEY, String(count));
}

export function getComputerPlayerCount(): ComputerPlayerCount | null {
  if (typeof window === "undefined") {
    return null;
  }

  const value = sessionStorage.getItem(COMPUTER_PLAYER_COUNT_KEY);

  if (value === "2" || value === "3" || value === "4") {
    return Number(value) as ComputerPlayerCount;
  }

  return null;
}

export function clearComputerSession(): void {
  sessionStorage.removeItem(COMPUTER_PLAYER_COUNT_KEY);
}
