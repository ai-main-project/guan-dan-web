"use client"

import { useState } from "react"
import { PlayingCard, type Rank, type Suit } from "./playing-card"
import { SectionHeader } from "./section-header"
import { cn } from "@/lib/utils"

type Card = { r: Rank; s: Suit; highlight?: boolean }

type Hand = {
  id: string
  cn: string
  en: string
  desc: string
  example: Card[]
  badge?: string
  bombTier?: number // for bombs ordering
}

const BASIC: Hand[] = [
  {
    id: "single",
    cn: "单张",
    en: "Single",
    desc: "1 张牌。最小的牌型，但也是收尾的关键。",
    example: [{ r: "5", s: "spade" }],
  },
  {
    id: "pair",
    cn: "对子",
    en: "Pair",
    desc: "2 张相同点数的牌（花色不限）。",
    example: [
      { r: "9", s: "heart" },
      { r: "9", s: "club" },
    ],
  },
  {
    id: "triple",
    cn: "三同张",
    en: "Triple",
    desc: "3 张相同点数。通常作为「三带二」的一部分。",
    example: [
      { r: "7", s: "spade" },
      { r: "7", s: "heart" },
      { r: "7", s: "diamond" },
    ],
  },
  {
    id: "tripair",
    cn: "三带二",
    en: "Triple + Pair",
    desc: "3 张相同 + 1 个对子，共 5 张。比较时只看三同的点数。",
    example: [
      { r: "K", s: "spade", highlight: true },
      { r: "K", s: "heart", highlight: true },
      { r: "K", s: "club", highlight: true },
      { r: "4", s: "diamond" },
      { r: "4", s: "spade" },
    ],
  },
  {
    id: "straight",
    cn: "顺子",
    en: "Straight",
    desc: "5 张连续点数（不计花色）。A 可作 1 或 14，但只能选其一。",
    example: [
      { r: "5", s: "club" },
      { r: "6", s: "heart" },
      { r: "7", s: "spade" },
      { r: "8", s: "diamond" },
      { r: "9", s: "spade" },
    ],
  },
  {
    id: "tube",
    cn: "连对（木板）",
    en: "Consecutive Pairs",
    desc: "3 个连续对子，共 6 张，俗称「木板」。",
    example: [
      { r: "5", s: "spade" },
      { r: "5", s: "heart" },
      { r: "6", s: "club" },
      { r: "6", s: "diamond" },
      { r: "7", s: "spade" },
      { r: "7", s: "heart" },
    ],
  },
  {
    id: "plate",
    cn: "钢板",
    en: "Plate",
    desc: "2 个连续的三同张，共 6 张，俗称「钢板」。",
    example: [
      { r: "8", s: "spade" },
      { r: "8", s: "heart" },
      { r: "8", s: "club" },
      { r: "9", s: "diamond" },
      { r: "9", s: "spade" },
      { r: "9", s: "heart" },
    ],
  },
]

const BOMBS: Hand[] = [
  {
    id: "bomb4",
    cn: "四炸",
    en: "4-Bomb",
    desc: "4 张相同点数。最弱的炸弹，可压一切非炸牌型。",
    example: [
      { r: "6", s: "spade" },
      { r: "6", s: "heart" },
      { r: "6", s: "club" },
      { r: "6", s: "diamond" },
    ],
    bombTier: 1,
    badge: "Bomb",
  },
  {
    id: "bomb5",
    cn: "五炸",
    en: "5-Bomb",
    desc: "5 张相同点数。可压同花顺以下的任何炸弹。",
    example: [
      { r: "Q", s: "spade" },
      { r: "Q", s: "heart" },
      { r: "Q", s: "club" },
      { r: "Q", s: "diamond" },
      { r: "Q", s: "spade" },
    ],
    bombTier: 2,
    badge: "Bomb",
  },
  {
    id: "flush",
    cn: "同花顺",
    en: "Straight Flush",
    desc: "5 张同一花色的连续顺子，俗称「火箭」。位列五炸之上、六炸之下。",
    example: [
      { r: "8", s: "heart" },
      { r: "9", s: "heart" },
      { r: "10", s: "heart" },
      { r: "J", s: "heart" },
      { r: "Q", s: "heart" },
    ],
    bombTier: 3,
    badge: "Bomb",
  },
  {
    id: "bomb6",
    cn: "六炸",
    en: "6-Bomb",
    desc: "6 张相同点数。可压同花顺。",
    example: [
      { r: "10", s: "spade" },
      { r: "10", s: "heart" },
      { r: "10", s: "club" },
      { r: "10", s: "diamond" },
      { r: "10", s: "spade" },
      { r: "10", s: "heart" },
    ],
    bombTier: 4,
    badge: "Bomb",
  },
  {
    id: "bomb78",
    cn: "七 / 八炸",
    en: "7- & 8-Bomb",
    desc: "7 或 8 张相同点数。极少出现，仅次于王炸。",
    example: [
      { r: "A", s: "spade" },
      { r: "A", s: "heart" },
      { r: "A", s: "club" },
      { r: "A", s: "diamond" },
      { r: "A", s: "spade" },
      { r: "A", s: "heart" },
      { r: "A", s: "club" },
    ],
    bombTier: 5,
    badge: "Bomb",
  },
  {
    id: "rocket",
    cn: "王炸",
    en: "Joker Bomb",
    desc: "两副牌中全部 4 张王。最大牌型，无敌。",
    example: [
      { r: "BIG", s: "joker-red" },
      { r: "BIG", s: "joker-red" },
      { r: "SMALL", s: "joker-black" },
      { r: "SMALL", s: "joker-black" },
    ],
    bombTier: 6,
    badge: "Ultimate",
  },
]

export function SectionHandTypes() {
  const [tab, setTab] = useState<"basic" | "bomb">("basic")
  const list = tab === "basic" ? BASIC : BOMBS

  return (
    <section id="hands" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeader
          number="03"
          eyebrow="Hand types · 牌型"
          title={<>能出哪些牌？</>}
          description={
            <>
              掼蛋的牌型分两类：常规<strong className="text-foreground">基础牌型</strong>
              （单、对、三、顺、连对、钢板）只能压同类同形；而
              <strong className="text-foreground">炸弹</strong>
              超越规则，可压几乎一切非炸牌型，并按张数与花色排出严格的等级。
            </>
          }
        />

        {/* Tabs */}
        <div className="inline-flex rounded-md border border-border bg-card p-1 mb-8">
          {(
            [
              ["basic", "基础牌型", "Basic"],
              ["bomb", "炸弹", "Bombs"],
            ] as const
          ).map(([k, cn1, en]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={cn(
                "px-4 py-2 rounded-sm text-sm font-medium transition-colors flex items-baseline gap-2",
                tab === k
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span>{cn1}</span>
              <span className="text-[10px] uppercase tracking-wider opacity-70">
                {en}
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {list.map((hand) => (
            <HandCard key={hand.id} hand={hand} />
          ))}
        </div>

        {tab === "bomb" && (
          <div className="mt-12 rounded-lg border border-border bg-muted/40 p-6 md:p-8">
            <div className="text-xs tracking-wider uppercase text-muted-foreground mb-3">
              炸弹大小排序 · From small to ultimate
            </div>
            <div className="flex items-center gap-2 flex-wrap text-sm">
              {[
                "4 炸",
                "5 炸",
                "同花顺",
                "6 炸",
                "7 炸",
                "8 炸",
                "9 炸",
                "10 炸",
                "王炸",
              ].map((t, i, arr) => (
                <span key={t} className="flex items-center gap-2">
                  <span
                    className={cn(
                      "px-3 py-1 rounded-md font-display",
                      i === arr.length - 1
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border",
                    )}
                  >
                    {t}
                  </span>
                  {i < arr.length - 1 && (
                    <span className="text-muted-foreground/60">&lt;</span>
                  )}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              同张数炸弹比点数；不同张数炸弹比张数。
              <strong className="text-foreground">同花顺</strong>
              夹在 5 炸与 6 炸之间，是唯一非「同点」的炸弹。
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

function HandCard({ hand }: { hand: Hand }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6 hover:border-primary/30 transition-colors group">
      <div className="flex items-baseline justify-between gap-3 mb-4">
        <div>
          <div className="font-display text-2xl text-foreground">{hand.cn}</div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground mt-0.5">
            {hand.en}
          </div>
        </div>
        {hand.badge && (
          <span
            className={cn(
              "text-[10px] uppercase tracking-wider px-2 py-1 rounded-full",
              hand.badge === "Ultimate"
                ? "bg-primary text-primary-foreground"
                : "bg-accent/15 text-accent border border-accent/30",
            )}
          >
            {hand.badge}
          </span>
        )}
      </div>
      <div className="flex items-end gap-1 min-h-[5.5rem]">
        {hand.example.map((c, i) => (
          <PlayingCard
            key={i}
            rank={c.r}
            suit={c.s}
            size="sm"
            highlight={c.highlight}
          />
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{hand.desc}</p>
    </div>
  )
}
