"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { getPlayerName, setPlayerName } from "@/lib/player-session";

export default function PlayFriendPage() {
  const router = useRouter();
  const [name, setName] = useState("");

  useEffect(() => {
    const existingName = getPlayerName();

    if (existingName) {
      setName(existingName);
    }
  }, []);

  const trimmedName = name.trim();
  const isNameValid = trimmedName.length >= 2;

  const handleCreateRoom = () => {
    if (!isNameValid) {
      return;
    }

    setPlayerName(trimmedName);
    router.push("/play/friend/create");
  };

  const handleJoinRoom = () => {
    if (!isNameValid) {
      return;
    }

    setPlayerName(trimmedName);
    router.push("/play/friend/join");
  };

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
            PLAY WITH FRIEND
          </h1>

          <p className="mt-3 text-center text-sm leading-6 text-slate-400">
            Create a private room or join your friend&apos;s game using a room
            code. Up to 4 players can play together.
          </p>

          <div className="mt-8 space-y-4">
            <label>
              <span className="mb-2 block text-sm font-semibold text-slate-300">
                Your Name
              </span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Player name"
                maxLength={20}
                className="w-full rounded-2xl border border-white/10 bg-[#07131f] px-4 py-4 text-center text-2xl font-black text-yellow-300 outline-none placeholder:text-slate-500 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/30"
              />
            </label>

            <button
              type="button"
              onClick={handleCreateRoom}
              disabled={!isNameValid}
              className="mt-4 w-full rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 py-4 font-black text-black shadow-lg transition hover:scale-[1.02] disabled:opacity-40"
            >
              CREATE ROOM
            </button>

            <button
              type="button"
              onClick={handleJoinRoom}
              disabled={!isNameValid}
              className="w-full rounded-2xl border border-yellow-400 py-4 font-black text-yellow-300 transition hover:bg-yellow-400/10 disabled:opacity-40"
            >
              JOIN ROOM
            </button>

            {!isNameValid ? (
              <p className="rounded-xl bg-red-500/10 p-3 text-center text-sm text-red-400">
                Name must contain at least 2 characters
              </p>
            ) : null}
          </div>

          <Link
            href="/"
            className="mt-auto block pt-8 text-center text-sm font-semibold text-blue-400 hover:text-blue-300"
          >
            ← Back to Home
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
