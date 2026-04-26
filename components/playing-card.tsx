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

// 每种尺寸的「卡片框、角标字号、中心字号、内边距」全部一起缩放，
// 保证内容总高度 < 卡片高度，文本不溢出。
const SIZE_TOKENS: Record<
  Size,
  {
    box: string
    cornerText: string
    cornerPad: string
    centerText: string
    jokerLabel: string
    jokerLabelPad: string
    jokerCenter: string
  }
> = {
  xs: {
    box: "w-8 h-11",
    cornerText: "text-[9px]",
    cornerPad: "px-1 pt-0.5 pb-0.5",
    centerText: "text-sm",
    jokerLabel: "text-[8px]",
    jokerLabelPad: "px-0.5 pt-0.5 pb-0.5",
    jokerCenter: "text-base",
  },
  sm: {
    box: "w-10 h-14",
    cornerText: "text-[10px]",
    cornerPad: "px-1 pt-1 pb-1",
    centerText: "text-lg",
    jokerLabel: "text-[9px]",
    jokerLabelPad: "px-0.5 pt-1 pb-1",
    jokerCenter: "text-lg",
  },
  md: {
    box: "w-14 h-20",
    cornerText: "text-xs",
    cornerPad: "px-1.5 pt-1.5 pb-1.5",
    centerText: "text-2xl",
    jokerLabel: "text-[11px]",
    jokerLabelPad: "px-1 pt-1.5 pb-1.5",
    jokerCenter: "text-2xl",
  },
  lg: {
    box: "w-20 h-28",
    cornerText: "text-sm",
    cornerPad: "px-2 pt-2 pb-2",
    centerText: "text-3xl",
    jokerLabel: "text-xs",
    jokerLabelPad: "px-1.5 pt-2 pb-2",
    jokerCenter: "text-3xl",
  },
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
  const t = SIZE_TOKENS[size]
  const colorClass = red ? "text-[var(--color-suit-red)]" : "text-[var(--color-suit-black)]"

  if (isJoker) {
    const labelText = suit === "joker-red" ? "大王" : "小王"
    return (
      <div
        className={cn(
          "relative inline-flex flex-col items-stretch justify-between rounded-md border bg-card overflow-hidden shadow-[0_1px_0_rgba(0,0,0,0.04),0_2px_8px_-4px_rgba(26,42,34,0.18)] transition-all",
          t.box,
          highlight && "ring-2 ring-primary ring-offset-2 ring-offset-background",
          dim && "opacity-40",
          className,
        )}
        aria-label={label ?? (suit === "joker-red" ? "Big Joker" : "Small Joker")}
      >
        <div
          className={cn(
            "self-start font-semibold leading-none tracking-tight whitespace-nowrap",
            t.jokerLabel,
            t.jokerLabelPad,
            colorClass,
          )}
        >
          {labelText}
        </div>
        <div className={cn("self-center leading-none font-display", t.jokerCenter, colorClass)}>
          ★
        </div>
        <div
          className={cn(
            "self-end rotate-180 font-semibold leading-none tracking-tight whitespace-nowrap",
            t.jokerLabel,
            t.jokerLabelPad,
            colorClass,
          )}
        >
          {labelText}
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "relative inline-flex flex-col items-stretch justify-between rounded-md border bg-card overflow-hidden shadow-[0_1px_0_rgba(0,0,0,0.04),0_2px_8px_-4px_rgba(26,42,34,0.18)] transition-all",
        t.box,
        highlight && "ring-2 ring-primary ring-offset-2 ring-offset-background",
        dim && "opacity-40",
        className,
      )}
      aria-label={label ?? `${rank} of ${suit}`}
    >
      <div
        className={cn(
          "self-start leading-none font-display font-semibold whitespace-nowrap",
          t.cornerText,
          t.cornerPad,
          colorClass,
        )}
      >
        {rank}
      </div>
      <div className={cn("self-center leading-none font-display", t.centerText, colorClass)}>
        {SUIT_GLYPH[suit]}
      </div>
      <div
        className={cn(
          "self-end rotate-180 leading-none font-display font-semibold whitespace-nowrap",
          t.cornerText,
          t.cornerPad,
          colorClass,
        )}
      >
        {rank}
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
        SIZE_TOKENS[size].box,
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
