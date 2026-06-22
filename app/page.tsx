import { HomeGridBackground } from "@/components/home/HomeGridBackground";
import { HomeHeroLeft } from "@/components/home/HomeHeroLeft";
import { HomeHeroRight } from "@/components/home/HomeHeroRight";

export default function HomePage() {
  return (
    <div className="relative h-full max-h-full overflow-hidden bg-[#081420] text-white">
      <HomeGridBackground />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 py-3 sm:px-6 sm:py-4">
        <div className="grid h-full w-full grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-3 sm:gap-6 lg:gap-8">
          <HomeHeroLeft />
          <HomeHeroRight />
        </div>
      </div>
    </div>
  );
}
