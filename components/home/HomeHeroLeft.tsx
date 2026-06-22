export function HomeHeroLeft() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="relative">
        <div className="absolute -left-5 top-4 text-xl text-red-500 sm:text-2xl">
          ♟
        </div>
        <div className="absolute -right-5 top-10 text-xl text-blue-400 sm:text-2xl">
          ♟
        </div>
        <div className="absolute -left-5 bottom-8 text-xl text-yellow-400 sm:text-2xl">
          ♟
        </div>
        <div className="absolute -right-5 bottom-8 text-xl text-green-400 sm:text-2xl">
          ♟
        </div>

        <div className="relative aspect-square w-[140px] overflow-hidden rounded-full border-4 border-zinc-600 shadow-2xl sm:w-[180px] md:w-[220px] lg:w-[260px] xl:w-[300px]">
          <div className="grid h-full w-full grid-cols-2 grid-rows-2">
            <div className="bg-[#ef4444]" />
            <div className="bg-[#34d759]" />
            <div className="bg-[#4a90e2]" />
            <div className="bg-[#f5b942]" />
          </div>

          <div className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#f4efe6] sm:h-16 sm:w-16">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-800 text-sm sm:h-10 sm:w-10 sm:text-base">
              🎲
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
