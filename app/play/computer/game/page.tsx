"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { LudoGameScreen } from "@/components/ludo/LudoGameScreen";
import {
  type ComputerPlayerCount,
  getComputerPlayerCount,
  getPlayerName,
} from "@/lib/player-session";
import { buildHudPlayers } from "@/lib/ludo/mockPlayers";

export default function ComputerGamePage() {
  const router = useRouter();
  const [playerName, setPlayerName] = useState<string | null>(null);
  const [playerCount, setPlayerCount] = useState<ComputerPlayerCount | null>(
    null,
  );

  useEffect(() => {
    const name = getPlayerName();
    const count = getComputerPlayerCount();

    if (!name || !count) {
      router.replace("/play/computer");
      return;
    }

    setPlayerName(name);
    setPlayerCount(count);
  }, [router]);

  if (!playerName || !playerCount) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1a30] text-white">
        Loading...
      </div>
    );
  }

  return (
    <LudoGameScreen
      playerCount={playerCount}
      players={buildHudPlayers(playerCount, playerName, "blue")}
      title="Play with computer"
      subtitle={`${playerName} · ${playerCount} players`}
    />
  );
}
