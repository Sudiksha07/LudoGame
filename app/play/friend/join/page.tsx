"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { LobbyRoom } from "@/components/lobby/LobbyRoom";
import { useRoomLobby } from "@/hooks/useRoomLobby";
import { useSocket } from "@/hooks/useSocket";
import { getPlayerName, setActiveRoomCode } from "@/lib/player-session";
import type { Room } from "@/types/room";
import {
  MIN_PLAYERS_TO_START,
  SOCKET_EVENTS,
  type JoinRoomPayload,
  type RoomActionResponse,
} from "@/types/socket";

export default function JoinRoomPage() {
  const router = useRouter();
  const { socket, isConnected } = useSocket();
  const [playerName, setPlayerName] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [initialRoom, setInitialRoom] = useState<Room | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isJoining, setIsJoining] = useState(false);

  const {
    room,
    error: lobbyError,
    isHost,
    isStarting,
    startGame,
  } = useRoomLobby(initialRoom);

  useEffect(() => {
    const name = getPlayerName();

    if (!name) {
      router.replace("/play/friend");
      return;
    }

    setPlayerName(name);
  }, [router]);

  const handleJoinRoom = () => {
    if (!playerName) {
      return;
    }

    setError(null);
    setIsJoining(true);

    const payload: JoinRoomPayload = {
      code: code.trim().toUpperCase(),
      name: playerName,
    };

    socket.emit(
      SOCKET_EVENTS.ROOM_JOIN,
      payload,
      (response: RoomActionResponse) => {
        setIsJoining(false);

        if (response.success && response.room) {
          setInitialRoom(response.room);
          setActiveRoomCode(response.room.code);
          return;
        }

        setError(response.error ?? "Failed to join room");
      },
    );
  };

  const activeRoom = room ?? initialRoom;
  const canStart = Boolean(
    activeRoom && activeRoom.players.length >= MIN_PLAYERS_TO_START,
  );

  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#07131f] px-4 py-10 text-white">
      <div className="absolute left-1/2 top-[-100px] h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-blue-500/20 blur-[90px]" />

      <div className="relative w-full max-w-md">
        <div className="flex min-h-[620px] flex-col rounded-[32px] border border-white/10 bg-[#101d2c]/95 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
          <div className="mb-6 flex justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-yellow-400 bg-gradient-to-br from-blue-500 to-blue-900 text-4xl shadow-[0_0_35px_rgba(250,204,21,0.35)]">
              🎲
            </div>
          </div>

          <h1 className="text-center text-3xl font-black tracking-wide">
            JOIN ROOM
          </h1>

          <p className="mt-3 text-center text-sm leading-6 text-slate-400">
            {"Enter room code shared by your friend"}
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-xl border border-white/10 bg-[#07131f] px-4 py-3 text-center text-sm">
              Player Name:
              <span className="ml-2 font-semibold text-green-400">
                {playerName}
              </span>
            </div>

            {activeRoom && playerName ? (
              <LobbyRoom
                room={activeRoom}
                playerName={playerName}
                isHost={isHost}
                canStart={canStart}
                isStarting={isStarting}
                onStartGame={startGame}
                error={lobbyError}
              />
            ) : (
              <>
                <label>
                  <span className="mb-2 block text-sm font-semibold text-slate-300">
                    Room Code
                  </span>
                  <input
                    type="text"
                    value={code}
                    onChange={(event) =>
                      setCode(event.target.value.toUpperCase().slice(0, 6))
                    }
                    placeholder="ABC123"
                    className="w-full rounded-2xl border border-white/10 bg-[#07131f] px-4 py-4 text-center text-3xl font-black tracking-[0.35em] text-yellow-300 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30"
                  />
                </label>

                <button
                  type="button"
                  onClick={handleJoinRoom}
                  disabled={!isConnected || isJoining || code.length !== 6}
                  className="mt-4 w-full rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 py-4 font-black text-black shadow-lg transition hover:scale-[1.02] disabled:opacity-40"
                >
                  {isJoining ? "JOINING..." : "JOIN ROOM"}
                </button>
              </>
            )}

            {error ? (
              <p className="rounded-xl bg-red-500/10 p-3 text-center text-sm text-red-400">
                {error}
              </p>
            ) : null}
          </div>

          <Link
            href="/play/friend"
            className="mt-auto block pt-8 text-center text-sm font-semibold text-blue-400 hover:text-blue-300"
          >
            ← Back
          </Link>
        </div>

        <div className="mt-5 flex justify-center gap-3">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
          <span className="h-3 w-3 rounded-full bg-blue-500" />
        </div>
      </div>
    </div>
  );
}
