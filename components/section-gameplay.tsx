import { PlayingCard } from "./playing-card"
import { SectionHeader } from "./section-header"

export function SectionGameplay() {
  return (
    <section id="play" className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeader
          number="04"
          eyebrow="Your turn · 玩法"
          title={<>怎么打？怎么贡？</>}
          description={
            <>
              掼蛋的牌局节奏在 <strong className="text-foreground">出牌</strong>
              、<strong className="text-foreground">压牌</strong>、
              <strong className="text-foreground">贡牌还贡</strong> 三个动作中循环。
              理解它们，你就能上桌作战了。
            </>
          }
        />

        {/* Five core actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-20">
          {ACTIONS.map((a) => (
            <div
              key={a.id}
              className="rounded-lg border border-border bg-card p-6 flex flex-col"
            >
              <div className="flex items-baseline justify-between gap-3">
                <div>
                  <div className="font-display text-3xl">{a.cn}</div>
                  <div className="font-display italic text-muted-foreground text-sm mt-0.5">
                    {a.pinyin}
                  </div>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-accent border border-accent/30 px-2 py-1 rounded-full">
                  {a.en}
                </span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">
                {a.desc}
              </p>
              <div className="mt-4 pt-4 border-t border-dashed border-border text-xs tracking-wider uppercase text-muted-foreground">
                {a.when}
              </div>
            </div>
          ))}
        </div>

        {/* Turn flow */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-24">
          <div className="md:col-span-5">
            <div className="text-xs tracking-[0.18em] uppercase text-primary">
              出牌轮转 · Turn flow
            </div>
            <h3 className="mt-3 font-display text-3xl md:text-4xl leading-tight">
              一轮怎么走？
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              出牌按 <strong className="text-foreground">逆时针</strong>{" "}
              依次轮转。某玩家出一手牌后，下家可以选择：
              <strong className="text-foreground">压同类型更大的牌</strong>，
              <strong className="text-foreground">出炸弹</strong>，或者
              <strong className="text-foreground">「过」（pass）</strong>。
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              当其他三人连续过牌，最后一位出牌者就 <strong className="text-foreground">「拿头」</strong>
              ，可以重新出任意牌型。
            </p>
          </div>

          <div className="md:col-span-7">
            <ol className="rounded-lg border border-border bg-card divide-y divide-border overflow-hidden">
              {[
                ["首家", "出任意一手牌型（如三带二、连对、炸弹等）。"],
                ["下家", "出更大的同类型牌、或炸弹、或选择过牌。"],
                ["再下家", "继续选择压牌或过牌。"],
                ["三人皆过", "最后压牌者重新拿头，开新一轮，可换任意牌型。"],
                ["手牌出完", "立即获得名次（头/二/三游），但牌局继续直至定下末游。"],
              ].map(([t, d], i) => (
                <li key={t} className="flex items-start gap-5 px-6 py-5">
                  <div className="numeral font-display text-3xl text-primary leading-none w-10 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <div className="font-display text-base">{t}</div>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                      {d}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Tribute system */}
        <div>
          <div className="flex items-baseline justify-between flex-wrap gap-3 mb-6">
            <div>
              <div className="text-xs tracking-[0.18em] uppercase text-accent">
                贡牌还贡 · Tribute
              </div>
              <h3 className="mt-2 font-display text-3xl md:text-4xl leading-tight">
                输家进贡，赢家还礼
              </h3>
            </div>
            <p className="max-w-md text-sm text-muted-foreground leading-relaxed">
              第二局起，依据上局成绩，
              <strong className="text-foreground">末游需向头游进贡最大牌</strong>，
              头游回赠一张小牌 — 这是掼蛋的标志性机制。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TributeCard
              variant="big"
              title="大贡 · Double"
              when="上局对方双下"
              gives="末游 + 三游 各 1 张最大牌"
              gets="头游 + 二游 各还 1 张 ≤ 10 的牌"
            />
            <TributeCard
              variant="small"
              title="小贡 · Single"
              when="上局对方拿头未双下"
              gives="末游 1 张最大牌"
              gets="头游还 1 张 ≤ 10 的牌"
            />
            <TributeCard
              variant="resist"
              title="抗贡 · Resist"
              when="末游手中 2 张大王"
              gives="拒绝进贡"
              gets="改由头游先出牌"
            />
          </div>

          <div className="mt-10 rounded-lg border border-border bg-card p-6 md:p-8">
            <div className="text-xs tracking-wider uppercase text-muted-foreground mb-4">
              示例 · 末游进贡（打 2 时）
            </div>
            <div className="flex flex-wrap items-center gap-6 md:gap-10">
              <Step n="①" label="末游手牌中最大的非红心级牌">
                <div className="flex gap-1.5">
                  <PlayingCard rank="BIG" suit="joker-red" size="sm" highlight />
                  <PlayingCard rank="A" suit="spade" size="sm" dim />
                  <PlayingCard rank="K" suit="club" size="sm" dim />
                </div>
              </Step>
              <Arrow />
              <Step n="②" label="进贡给头游">
                <div className="flex gap-1.5">
                  <PlayingCard rank="BIG" suit="joker-red" size="sm" />
                </div>
              </Step>
              <Arrow />
              <Step n="③" label="头游还贡 ≤ 10 的牌">
                <div className="flex gap-1.5">
                  <PlayingCard rank="5" suit="diamond" size="sm" />
                </div>
              </Step>
            </div>
            <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
              红心级牌（百搭）<strong className="text-foreground">不参与进贡</strong>
              ，所以末游可以保留它。
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

const ACTIONS = [
  {
    id: "lead",
    cn: "出",
    pinyin: "chū · 出牌",
    en: "Lead",
    desc: "新一轮起手者出一个合法牌型，决定本轮的牌型与张数。",
    when: "新一轮 · 你拿头",
  },
  {
    id: "follow",
    cn: "压",
    pinyin: "yā · 压牌",
    en: "Beat",
    desc: "用同类型更大的牌型盖过上家。如三带二只能用更大的三带二压。",
    when: "轮到你时 · 同类型",
  },
  {
    id: "pass",
    cn: "过",
    pinyin: "guò · 过牌",
    en: "Pass",
    desc: "无法或不想压牌时选择过。三家连续过则最后压牌者拿头。",
    when: "任何时候 · 不出",
  },
  {
    id: "bomb",
    cn: "炸",
    pinyin: "zhà · 炸弹",
    en: "Bomb",
    desc: "炸弹可压几乎任何牌型，按张数与同花顺排序。打出大炸常是翻盘关键。",
    when: "任何牌型上 · 跨型压制",
  },
  {
    id: "win",
    cn: "走",
    pinyin: "zǒu · 出完",
    en: "Out",
    desc: "出完手中所有牌，立即结算名次。出最后一手必须有牌可压或自己拿头。",
    when: "手牌归零",
  },
  {
    id: "tribute",
    cn: "贡",
    pinyin: "gòng · 进贡",
    en: "Tribute",
    desc: "上局末游开局时，将手中最大牌（非红心级牌）交给头游；头游回赠一张小牌。",
    when: "局首 · 上局成绩决定",
  },
]

function Arrow() {
  return (
    <div className="font-display text-3xl text-muted-foreground/50">→</div>
  )
}

function Step({
  n,
  label,
  children,
}: {
  n: string
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-center">
        <div className="font-display text-xl text-primary">{n}</div>
        <div className="text-[11px] tracking-wider uppercase text-muted-foreground mt-1 max-w-[10rem]">
          {label}
        </div>
      </div>
      {children}
    </div>
  )
}

function TributeCard({
  variant,
  title,
  when,
  gives,
  gets,
}: {
  variant: "big" | "small" | "resist"
  title: string
  when: string
  gives: string
  gets: string
}) {
  const accent =
    variant === "big"
      ? "border-primary/40 bg-primary/5"
      : variant === "small"
        ? "border-accent/40 bg-accent/5"
        : "border-border bg-card"

  return (
    <div className={`rounded-lg border ${accent} p-6 flex flex-col`}>
      <div className="font-display text-xl">{title}</div>
      <div className="text-[11px] tracking-wider uppercase text-muted-foreground mt-1">
        触发条件 · {when}
      </div>
      <dl className="mt-5 space-y-3 text-sm">
        <div>
          <dt className="text-xs uppercase tracking-wider text-muted-foreground">
            进贡
          </dt>
          <dd className="mt-1 leading-relaxed">{gives}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-wider text-muted-foreground">
            还贡
          </dt>
          <dd className="mt-1 leading-relaxed text-muted-foreground">{gets}</dd>
        </div>
      </dl>
    </div>
  )
}
