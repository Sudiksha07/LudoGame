import type { Room } from "@/types/room";
import { MAX_PLAYERS, MIN_PLAYERS_TO_START } from "@/types/socket";

interface LobbyRoomProps {
  room: Room;
  playerName: string;
  isHost: boolean;
  canStart: boolean;
  isStarting: boolean;
  onStartGame: () => void;
  error?: string | null;
}

export function LobbyRoom({
  room,
  playerName,
  isHost,
  canStart,
  isStarting,
  onStartGame,
  error,
}: LobbyRoomProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-yellow-400/30 bg-[#07131f] p-5 text-center">
        <p className="text-sm font-medium text-yellow-300">
          Room code — share with friends
        </p>
        <p className="mt-2 text-4xl font-black tracking-[0.3em] text-yellow-300">
          {room.code}
        </p>
        <p className="mt-3 text-sm text-slate-400">
          Playing as <strong className="text-white">{playerName}</strong>
          {isHost ? " (Host)" : ""}
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#07131f] p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            Players in lobby
          </h2>
          <span className="text-sm font-medium text-slate-300">
            {room.players.length} / {MAX_PLAYERS}
          </span>
        </div>

        <ul className="space-y-2">
          {room.players.map((player, index) => (
            <li
              key={player.id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#101d2c] px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/20 text-sm font-bold text-blue-300">
                  {index + 1}
                </span>
                <span className="font-medium text-white">{player.name}</span>
              </div>
              {player.id === room.hostId ? (
                <span className="rounded-full bg-yellow-400/20 px-2.5 py-1 text-xs font-semibold text-yellow-300">
                  Host
                </span>
              ) : null}
            </li>
          ))}

          {Array.from({ length: MAX_PLAYERS - room.players.length }).map(
            (_, index) => (
              <li
                key={`empty-${index}`}
                className="flex items-center gap-3 rounded-xl border border-dashed border-white/10 px-4 py-3 text-sm text-slate-500"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-dashed border-white/20">
                  {room.players.length + index + 1}
                </span>
                Waiting for player...
              </li>
            ),
          )}
        </ul>
      </div>

      {isHost ? (
        <div className="space-y-3">
          <button
            type="button"
            onClick={onStartGame}
            disabled={!canStart || isStarting}
            className="w-full rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 py-4 font-black text-black shadow-lg transition hover:scale-[1.02] disabled:opacity-40"
          >
            {isStarting
              ? "STARTING..."
              : canStart
                ? "START GAME"
                : `NEED AT LEAST ${MIN_PLAYERS_TO_START} PLAYERS`}
          </button>
          <p className="text-center text-xs text-slate-500">
            Up to {MAX_PLAYERS} players can join before you start.
          </p>
        </div>
      ) : (
        <p className="rounded-xl border border-white/10 bg-[#101d2c] px-4 py-3 text-center text-sm text-slate-400">
          Waiting for the host to start the game...
        </p>
      )}

      {error ? (
        <p className="rounded-xl bg-red-500/10 p-3 text-center text-sm text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}
