"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { setActiveGameRoom, setActiveGameState } from "@/lib/player-session";
import { useSocket } from "@/hooks/useSocket";
import {
  SOCKET_EVENTS,
  type RoomActionResponse,
  type RoomUpdatePayload,
} from "@/types/socket";
import type { Room } from "@/types/room";

export function useRoomLobby(initialRoom: Room | null) {
  const router = useRouter();
  const { socket, socketId } = useSocket();
  const [room, setRoom] = useState<Room | null>(initialRoom);
  const [error, setError] = useState<string | null>(null);
  const [isStarting, setIsStarting] = useState(false);

  useEffect(() => {
    setRoom(initialRoom);
  }, [initialRoom]);

  useEffect(() => {
    const handleRoomUpdate = (payload: RoomUpdatePayload) => {
      setRoom(payload.room);
    };

    const handleGameStarted = (payload: RoomActionResponse) => {
      if (!payload.room) {
        return;
      }

      setRoom(payload.room);
      setActiveGameRoom(payload.room);

      if (payload.gameState) {
        setActiveGameState(payload.gameState);
      }

      router.push(`/play/friend/game/${payload.room.code}`);
    };

    socket.on(SOCKET_EVENTS.ROOM_PLAYER_JOINED, handleRoomUpdate);
    socket.on(SOCKET_EVENTS.ROOM_PLAYER_LEFT, handleRoomUpdate);
    socket.on(SOCKET_EVENTS.ROOM_STARTED, handleGameStarted);

    return () => {
      socket.off(SOCKET_EVENTS.ROOM_PLAYER_JOINED, handleRoomUpdate);
      socket.off(SOCKET_EVENTS.ROOM_PLAYER_LEFT, handleRoomUpdate);
      socket.off(SOCKET_EVENTS.ROOM_STARTED, handleGameStarted);
    };
  }, [router, socket]);

  const startGame = useCallback(() => {
    setError(null);
    setIsStarting(true);

    socket.emit(SOCKET_EVENTS.ROOM_START, (response: RoomActionResponse) => {
      setIsStarting(false);

      if (response.success && response.room) {
        setRoom(response.room);
        setActiveGameRoom(response.room);

        if (response.gameState) {
          setActiveGameState(response.gameState);
        }

        router.push(`/play/friend/game/${response.room.code}`);
        return;
      }

      setError(response.error ?? "Failed to start game");
    });
  }, [router, socket]);

  const isHost = Boolean(room && socketId && room.hostId === socketId);

  return {
    room,
    error,
    isHost,
    isStarting,
    startGame,
  };
}
