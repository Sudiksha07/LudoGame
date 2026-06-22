import type { ArrowDirection } from "@/lib/ludo/boardGrid";

interface IconProps {
  className?: string;
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2l2.9 6.9 7.4.6-5.6 4.9 1.7 7.2L12 18.8 5.6 21.6l1.7-7.2L1.7 9.5l7.4-.6L12 2z" />
    </svg>
  );
}

export function EntryArrowIcon({
  direction,
  className,
}: IconProps & { direction: ArrowDirection }) {
  const rotation: Record<ArrowDirection, string> = {
    right: "rotate-0",
    down: "rotate-90",
    left: "rotate-180",
    up: "-rotate-90",
  };

  return (
    <svg
      viewBox="0 0 24 24"
      className={`${className ?? ""} ${rotation[direction]}`}
      fill="currentColor"
      aria-hidden
    >
      <path d="M4 8.5 8.5 12 4 15.5V8.5Z" />
      <path d="M9 8.5 13.5 12 9 15.5V8.5Z" />
    </svg>
  );
}
