import { cn } from "@/lib/utils"

export type Suit = "spade" | "heart" | "diamond" | "club" | "joker-red" | "joker-black"
export type Rank =
  | "A"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "10"
  | "J"
  | "Q"
  | "K"
  | "BIG"
  | "SMALL"

const SUIT_GLYPH: Record<Suit, string> = {
  spade: "♠",
  heart: "♥",
  diamond: "♦",
  club: "♣",
  "joker-red": "★",
  "joker-black": "★",
}

const isRed = (s: Suit) => s === "heart" || s === "diamond" || s === "joker-red"

type Size = "xs" | "sm" | "md" | "lg"

const SIZE: Record<Size, string> = {
  xs: "w-8 h-11 text-[10px]",
  sm: "w-10 h-14 text-xs",
  md: "w-14 h-20 text-sm",
  lg: "w-20 h-28 text-base",
}

export interface PlayingCardProps {
  rank: Rank
  suit: Suit
  size?: Size
  highlight?: boolean
  dim?: boolean
  className?: string
  label?: string
}

export function PlayingCard({
  rank,
  suit,
  size = "md",
  highlight = false,
  dim = false,
  className,
  label,
}: PlayingCardProps) {
  const red = isRed(suit)
  const isJoker = suit === "joker-red" || suit === "joker-black"

  if (isJoker) {
    return (
      <div
        className={cn(
          "relative inline-flex flex-col items-center justify-between rounded-md border bg-card shadow-[0_1px_0_rgba(0,0,0,0.04),0_2px_8px_-4px_rgba(26,42,34,0.18)] transition-all",
          SIZE[size],
          highlight && "ring-2 ring-primary ring-offset-2 ring-offset-background",
          dim && "opacity-40",
          className,
        )}
        aria-label={label ?? (suit === "joker-red" ? "Big Joker" : "Small Joker")}
      >
        <div
          className={cn(
            "px-1.5 pt-1 self-start font-semibold leading-none tracking-tight",
            red ? "text-[var(--color-suit-red)]" : "text-[var(--color-suit-black)]",
          )}
        >
          {suit === "joker-red" ? "大王" : "小王"}
        </div>
        <div
          className={cn(
            "font-display text-2xl",
            red ? "text-[var(--color-suit-red)]" : "text-[var(--color-suit-black)]",
          )}
        >
          ★
        </div>
        <div
          className={cn(
            "px-1.5 pb-1 self-end rotate-180 font-semibold leading-none tracking-tight",
            red ? "text-[var(--color-suit-red)]" : "text-[var(--color-suit-black)]",
          )}
        >
          {suit === "joker-red" ? "大王" : "小王"}
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "relative inline-flex flex-col items-stretch justify-between rounded-md border bg-card shadow-[0_1px_0_rgba(0,0,0,0.04),0_2px_8px_-4px_rgba(26,42,34,0.18)] transition-all",
        SIZE[size],
        highlight && "ring-2 ring-primary ring-offset-2 ring-offset-background",
        dim && "opacity-40",
        className,
      )}
      aria-label={label ?? `${rank} of ${suit}`}
    >
      <div
        className={cn(
          "flex items-center gap-0.5 px-1.5 pt-1 leading-none font-display font-semibold",
          red ? "text-[var(--color-suit-red)]" : "text-[var(--color-suit-black)]",
        )}
      >
        <span>{rank}</span>
      </div>
      <div
        className={cn(
          "self-center font-display",
          size === "xs"
            ? "text-base"
            : size === "sm"
              ? "text-xl"
              : size === "md"
                ? "text-3xl"
                : "text-4xl",
          red ? "text-[var(--color-suit-red)]" : "text-[var(--color-suit-black)]",
        )}
      >
        {SUIT_GLYPH[suit]}
      </div>
      <div
        className={cn(
          "flex items-center gap-0.5 px-1.5 pb-1 self-end rotate-180 leading-none font-display font-semibold",
          red ? "text-[var(--color-suit-red)]" : "text-[var(--color-suit-black)]",
        )}
      >
        <span>{rank}</span>
      </div>
    </div>
  )
}

export function CardBack({
  size = "md",
  className,
}: {
  size?: Size
  className?: string
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative rounded-md border shadow-[0_1px_0_rgba(0,0,0,0.04),0_2px_8px_-4px_rgba(26,42,34,0.18)] overflow-hidden",
        SIZE[size],
        className,
      )}
      style={{
        backgroundColor: "var(--color-primary)",
        backgroundImage:
          "repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0 4px, transparent 4px 8px), repeating-linear-gradient(-45deg, rgba(0,0,0,0.06) 0 4px, transparent 4px 8px)",
      }}
    >
      <div className="absolute inset-1.5 rounded-sm border border-[rgba(255,255,255,0.18)]" />
    </div>
  )
}
