import { Button } from "@/components/ui/Button";

export function HomeHeroRight() {
  return (
    <div className="flex h-full max-w-lg flex-col justify-center">
      <p className="mb-2 text-xs uppercase tracking-[4px] text-zinc-400 sm:text-sm">
        NO INSTALL • PLAY ONLINE
      </p>

      <h1 className="mb-2 text-4xl font-extrabold sm:text-5xl lg:text-6xl">
        <span className="text-[#ef4444]">L</span>
        <span className="text-[#34d759]">U</span>
        <span className="text-[#f5b942]">D</span>
        <span className="text-[#4a90e2]">O</span>
      </h1>

      <p className="mb-4 text-sm leading-6 text-zinc-300 sm:mb-5 sm:text-base sm:leading-7">
        Roll the dice, race your tokens home, and challenge friends online.
        Play against the computer or create a room and invite your friends.
      </p>

      <div className="space-y-2.5 sm:space-y-3">
        <Button
          href="/play/computer"
          className="w-full rounded-3xl bg-gradient-to-r from-[#3d72e7] to-[#295fd3] p-4 text-left sm:p-5"
        >
          <div>
            <h3 className="text-lg font-semibold sm:text-xl">Play with Computer</h3>
            <p className="mt-1 text-sm text-blue-100">Practice solo against AI</p>
          </div>
        </Button>

        <Button
          href="/play/friend"
          className="w-full rounded-3xl bg-gradient-to-r from-[#ff9950] to-[#f8b43c] p-4 text-left text-black sm:p-5"
        >
          <div>
            <h3 className="text-lg font-semibold sm:text-xl">Play with Friend</h3>
            <p className="mt-1 text-sm">Create or join a room</p>
          </div>
        </Button>
      </div>
    </div>
  );
}
