"use client";

import { useCallback, useState } from "react";

import type { GameState } from "@/types/game";

export function useGame(initialState?: GameState) {
  const [gameState, setGameState] = useState<GameState | null>(
    initialState ?? null,
  );

  const updateGameState = useCallback((nextState: GameState) => {
    setGameState(nextState);
  }, []);

  const resetGame = useCallback(() => {
    setGameState(null);
  }, []);

  return {
    gameState,
    updateGameState,
    resetGame,
  };
}
