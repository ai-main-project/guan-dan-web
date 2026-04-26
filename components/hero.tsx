import { PlayingCard, CardBack } from "./playing-card"

export function Hero() {
  return (
    <header className="relative overflow-hidden border-b border-border">
      <div className="mx-auto max-w-6xl px-6 pt-10 pb-24 md:pt-14 md:pb-32">
        {/* Top eyebrow */}
        <div className="flex items-center justify-between text-xs tracking-[0.18em] text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="inline-block h-px w-6 bg-foreground/30" />
            掼蛋 · 图解教程
          </span>
          <span className="hidden md:inline">江苏 · 淮安 · 国民牌戏</span>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-8">
            <p className="font-display italic text-muted-foreground text-lg md:text-xl">
              一副两副，叠起一桌
            </p>
            <h1 className="mt-2 font-display font-light tracking-tight text-foreground text-balance text-[clamp(3rem,9vw,7.5rem)] leading-[0.95]">
              图解 <span className="italic font-normal">掼蛋</span>
              <span className="block text-primary">从零上桌</span>
            </h1>
            <p className="mt-8 max-w-xl text-base md:text-lg leading-relaxed text-muted-foreground">
              掼蛋源自江苏淮安，风靡长三角与全国。
              四人两队，对家为伴；从打&nbsp;2&nbsp;开始，一路升至&nbsp;A，谁先过&nbsp;A，谁就赢得整局。
              本指南用图示一步步带你入门。
            </p>
          </div>

          {/* Card fan */}
          <div className="md:col-span-4 relative h-56 md:h-72">
            <div className="absolute inset-0 flex items-center justify-center md:justify-end gap-0">
              <div className="-rotate-[18deg] -mr-6 translate-y-3">
                <PlayingCard rank="A" suit="spade" size="lg" />
              </div>
              <div className="-rotate-[6deg] -mr-6 -translate-y-2">
                <PlayingCard rank="K" suit="heart" size="lg" />
              </div>
              <div className="rotate-[6deg] -mr-6 -translate-y-3">
                <PlayingCard rank="2" suit="heart" size="lg" highlight />
              </div>
              <div className="rotate-[18deg] translate-y-2">
                <CardBack size="lg" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <dl className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-lg border border-border bg-border">
          {[
            { v: "108", l: "张牌（两副）" },
            { v: "4", l: "名玩家 · 两队" },
            { v: "27", l: "张起手牌" },
            { v: "2 → A", l: "由低至高升级" },
          ].map((s) => (
            <div key={s.l} className="bg-card px-5 py-6">
              <div className="font-display text-3xl md:text-4xl text-primary numeral">
                {s.v}
              </div>
              <div className="mt-1 text-xs tracking-[0.18em] text-muted-foreground">
                {s.l}
              </div>
            </div>
          ))}
        </dl>

        {/* By line */}
        <div className="mt-12 flex items-center gap-3 text-xs tracking-[0.18em] text-muted-foreground">
          <span className="inline-block h-px flex-1 bg-foreground/15" />
          <span>玉色主题 · 一桌如春</span>
          <span className="inline-block h-px flex-1 bg-foreground/15" />
        </div>
      </div>
    </header>
  )
}
