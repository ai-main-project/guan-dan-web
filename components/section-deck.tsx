import { PlayingCard, type Rank, type Suit } from "./playing-card"
import { SectionHeader } from "./section-header"

const RANKS: Rank[] = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"]
const SUITS: { key: Suit; cn: string; symbol: string }[] = [
  { key: "spade", cn: "黑桃", symbol: "♠" },
  { key: "heart", cn: "红桃", symbol: "♥" },
  { key: "club", cn: "梅花", symbol: "♣" },
  { key: "diamond", cn: "方块", symbol: "♦" },
]

export function SectionDeck() {
  return (
    <section id="deck" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeader
          number="01"
          eyebrow="牌组"
          title={<>牌从哪里来？</>}
          description={
            <>
              掼蛋使用 <strong className="text-foreground">两副完整扑克牌</strong>
              ，共 108 张：每副 52 张点数牌外加大、小王，叠在一起便是掼蛋的全部世界。
              其中最特别的是 <strong className="text-foreground">级牌</strong>
              ——它的点数随着牌局而变，是掼蛋的灵魂。
            </>
          }
        />

        {/* Deck composition card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16">
          <div className="md:col-span-5 rounded-lg border border-border bg-card p-6">
            <div className="text-xs tracking-[0.18em] text-muted-foreground">
              一副完整扑克
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="numeral font-display text-5xl text-primary">54</span>
              <span className="text-muted-foreground">张 / 副</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              52 张点数牌（4 花色 × 13 点数）外加 1 张大王 与 1 张小王。
            </p>
            <div className="mt-6 flex items-center gap-2 flex-wrap">
              <PlayingCard rank="A" suit="spade" size="sm" />
              <PlayingCard rank="A" suit="heart" size="sm" />
              <PlayingCard rank="A" suit="club" size="sm" />
              <PlayingCard rank="A" suit="diamond" size="sm" />
              <span className="numeral text-2xl text-muted-foreground mx-1">×13</span>
              <PlayingCard rank="BIG" suit="joker-red" size="sm" />
              <PlayingCard rank="SMALL" suit="joker-black" size="sm" />
            </div>
          </div>

          <div className="md:col-span-2 flex items-center justify-center">
            <div className="font-display text-4xl text-muted-foreground">×&nbsp;2</div>
          </div>

          <div className="md:col-span-5 rounded-lg border border-primary/30 bg-primary/5 p-6">
            <div className="text-xs tracking-[0.18em] text-primary/80">
              掼蛋牌组
            </div>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="numeral font-display text-5xl text-primary">108</span>
              <span className="text-primary/70">张 / 整局</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-foreground/80">
              两副洗在一起。每位玩家发到 27 张牌，没有底牌。
            </p>
            <div className="mt-6 grid grid-cols-4 gap-2 text-center">
              {[
                ["52", "点数牌 ×2"],
                ["8", "花色 (4×2)"],
                ["4", "王 (2红 2黑)"],
                ["27", "起手张数"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="numeral font-display text-2xl text-primary">{v}</div>
                  <div className="text-[10px] tracking-[0.12em] text-muted-foreground mt-1">
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All cards grid */}
        <div className="mt-20">
          <div className="flex items-baseline justify-between mb-6 flex-wrap gap-4">
            <h3 className="font-display text-2xl md:text-3xl">所有点数牌</h3>
            <p className="text-sm text-muted-foreground">
              4 花色 × 13 点数 = 52 张 / 副
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 md:p-8 overflow-x-auto">
            <div className="space-y-3 min-w-[640px]">
              {SUITS.map((suit) => (
                <div key={suit.key} className="flex items-center gap-3">
                  <div className="w-20 shrink-0 text-right pr-2 flex items-baseline justify-end gap-1.5">
                    <span
                      className="font-display text-base"
                      style={{
                        color:
                          suit.key === "heart" || suit.key === "diamond"
                            ? "var(--color-suit-red)"
                            : "var(--color-foreground)",
                      }}
                    >
                      {suit.symbol}
                    </span>
                    <span className="font-display text-sm">{suit.cn}</span>
                  </div>
                  <div className="flex gap-1.5">
                    {RANKS.map((r) => (
                      <PlayingCard key={r} rank={r} suit={suit.key} size="xs" />
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3 pt-4 border-t border-dashed border-border mt-4">
                <div className="w-20 shrink-0 text-right pr-2">
                  <div className="font-display text-sm">王 牌</div>
                </div>
                <div className="flex gap-1.5">
                  <PlayingCard rank="BIG" suit="joker-red" size="xs" />
                  <PlayingCard rank="SMALL" suit="joker-black" size="xs" />
                  <span className="text-xs text-muted-foreground self-center ml-2">
                    每副 1 大 1 小，共 4 张
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Level card explainer */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <div className="text-xs tracking-[0.18em] text-accent">
              级牌 · 灵魂之牌
            </div>
            <h3 className="mt-3 font-display text-3xl md:text-4xl leading-tight">
              级牌：随等级而变的灵魂牌
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              一局牌中，与<strong className="text-foreground">本局打的等级</strong>
              点数相同的所有牌都是 <strong className="text-foreground">级牌</strong>。
              它们的牌力被提升到&nbsp;A&nbsp;之上，仅次于王。
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              其中 <strong className="text-[var(--color-suit-red)]">红桃级牌</strong>
              更是百搭——可以代替任意点数和花色，与其他牌组成牌型，俗称
              「逢人配」「红心万能」。
            </p>
          </div>

          <div className="md:col-span-7 rounded-lg border border-border bg-card p-6 md:p-8">
            <div className="text-xs tracking-[0.18em] text-muted-foreground mb-4">
              示例 · 当前打 2
            </div>
            <div className="flex items-end justify-between gap-2 flex-wrap">
              <Tier
                label="王"
                sub="最大"
                cards={[
                  { r: "BIG" as Rank, s: "joker-red" as Suit },
                  { r: "SMALL" as Rank, s: "joker-black" as Suit },
                ]}
              />
              <Arrow />
              <Tier
                label="级牌"
                sub="本局点数 2"
                accent
                cards={[
                  { r: "2" as Rank, s: "heart" as Suit, highlight: true, badge: "百搭" },
                  { r: "2" as Rank, s: "spade" as Suit },
                ]}
              />
              <Arrow />
              <Tier
                label="A"
                sub="最大点数"
                cards={[{ r: "A" as Rank, s: "spade" as Suit }]}
              />
              <Arrow />
              <Tier
                label="K…3"
                sub="顺次递减"
                cards={[
                  { r: "K" as Rank, s: "club" as Suit },
                  { r: "3" as Rank, s: "diamond" as Suit },
                ]}
              />
            </div>
            <div className="mt-6 pt-5 border-t border-dashed border-border text-sm text-muted-foreground">
              单牌大小：<span className="text-foreground">大王 &gt; 小王 &gt; 红桃级牌 &gt; 其他级牌 &gt; A &gt; K &gt; … &gt; 3</span>
              。点数 2 此时不再最小，而是「级牌」。
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Arrow() {
  return (
    <div className="self-center font-display text-2xl text-muted-foreground/60 px-1">
      →
    </div>
  )
}

function Tier({
  label,
  sub,
  cards,
  accent,
}: {
  label: string
  sub: string
  accent?: boolean
  cards: { r: Rank; s: Suit; highlight?: boolean; badge?: string }[]
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex gap-1 relative">
        {cards.map((c, i) => (
          <div key={i} className="relative">
            <PlayingCard rank={c.r} suit={c.s} size="sm" highlight={c.highlight} />
            {c.badge && (
              <span className="absolute -top-2 -right-2 rounded-full bg-accent text-accent-foreground text-[9px] tracking-wider px-1.5 py-0.5 font-medium">
                {c.badge}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="text-center">
        <div className={`font-display text-sm ${accent ? "text-accent" : ""}`}>
          {label}
        </div>
        <div className="text-[10px] tracking-[0.12em] text-muted-foreground">
          {sub}
        </div>
      </div>
    </div>
  )
}
