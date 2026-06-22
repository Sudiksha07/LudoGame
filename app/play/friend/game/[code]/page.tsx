"use client";

import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import { LudoGameScreen } from "@/components/ludo/LudoGameScreen";
import { useSocket } from "@/hooks/useSocket";
import { buildFriendHudPlayers } from "@/lib/ludo/mockPlayers";
import {
  clearGameSession,
  getActiveRoomCode,
  getPlayerName,
} from "@/lib/player-session";
import {
  SOCKET_EVENTS,
  type GameOverPayload,
} from "@/types/socket";

export default function FriendGamePage() {
  const router = useRouter();
  const params = useParams<{ code: string }>();
  const roomCode = params.code?.toUpperCase() ?? "";
  const { socket } = useSocket();
  const [playerName, setPlayerName] = useState<string | null>(null);
  const [friendsLeftMessage, setFriendsLeftMessage] = useState<string | null>(
    null,
  );
  const [isExiting, setIsExiting] = useState(false);

  const handleExit = useCallback(() => {
    setIsExiting(true);
    socket.emit(SOCKET_EVENTS.ROOM_LEAVE, () => {
      clearGameSession();
      router.replace("/");
    });
  }, [router, socket]);

  useEffect(() => {
    const name = getPlayerName();
    const activeRoom = getActiveRoomCode();

    if (!name) {
      router.replace("/play/friend");
      return;
    }

    if (!activeRoom || activeRoom !== roomCode) {
      router.replace("/play/friend/join");
      return;
    }

    setPlayerName(name);
  }, [roomCode, router]);

  useEffect(() => {
    const handleGameOver = (payload: GameOverPayload) => {
      if (payload.reason !== "all_friends_left") {
        return;
      }

      setFriendsLeftMessage(payload.message);
      clearGameSession();

      window.setTimeout(() => {
        router.replace("/");
      }, 2500);
    };

    socket.on(SOCKET_EVENTS.GAME_OVER, handleGameOver);

    return () => {
      socket.off(SOCKET_EVENTS.GAME_OVER, handleGameOver);
    };
  }, [router, socket]);

  if (friendsLeftMessage) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1a30] px-4 text-white">
        <div className="max-w-md rounded-3xl border border-amber-400/30 bg-[#101d2c] p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-amber-300">
            Game ended
          </p>
          <h1 className="mt-3 text-2xl font-bold">{friendsLeftMessage}</h1>
          <p className="mt-3 text-sm text-slate-400">Redirecting to home...</p>
        </div>
      </div>
    );
  }

  if (!playerName) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1a30] text-white">
        Loading...
      </div>
    );
  }

  const playerCount = 4 as const;
  const placeholderNames = Array.from({ length: playerCount }, (_, index) =>
    index === 0 ? playerName : `Player ${index + 1}`,
  );

  return (
    <LudoGameScreen
      playerCount={playerCount}
      players={buildFriendHudPlayers(playerCount, placeholderNames)}
      title={`Room ${roomCode}`}
      subtitle={playerName}
      onLeave={handleExit}
      leaveLabel="Leave game"
      isLeaving={isExiting}
    />
  );
}
