import { SectionHeader } from "./section-header"

export function SectionGoal() {
  return (
    <section id="goal" className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeader
          number="02"
          eyebrow="The goal · 目标"
          title={<>怎样才算赢？</>}
          description={
            <>
              掼蛋是 <strong className="text-foreground">两人一队</strong> 的合作牌戏：
              对家是同伴，邻家是对手。每队从 <strong className="text-foreground">打 2</strong> 起步，按胜负升级，
              最先 <strong className="text-foreground">「过 A」</strong> 的队伍取得最终胜利。
            </>
          }
        />

        {/* Seating diagram */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          <div className="md:col-span-6">
            <div className="rounded-lg border border-border bg-card p-8 h-full">
              <div className="text-xs tracking-wider uppercase text-muted-foreground mb-6">
                座位 · 对家为友
              </div>
              <SeatingDiagram />
              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="inline-block w-3 h-3 rounded-sm bg-primary" />
                  <span className="text-muted-foreground">A 队 · 南北 / 上下家</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-block w-3 h-3 rounded-sm bg-accent" />
                  <span className="text-muted-foreground">B 队 · 东西 / 左右家</span>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="rounded-lg border border-border bg-card p-8 h-full">
              <div className="text-xs tracking-wider uppercase text-muted-foreground mb-6">
                出完牌的次序 · 名次
              </div>
              <ol className="space-y-4">
                {[
                  ["头游", "Head", "首位出完所有牌的玩家。", "1st"],
                  ["二游", "Second", "第二位出完牌的玩家。", "2nd"],
                  ["三游", "Third", "第三位出完牌的玩家。", "3rd"],
                  ["末游", "Last", "最后剩下未出完的玩家，需向头游进贡。", "4th"],
                ].map(([cn, en, desc, badge]) => (
                  <li key={cn} className="flex items-start gap-4">
                    <div className="numeral font-display text-3xl text-primary leading-none w-10 shrink-0">
                      {badge}
                    </div>
                    <div>
                      <div className="font-display text-lg leading-none">
                        {cn}{" "}
                        <span className="text-xs uppercase tracking-wider text-muted-foreground ml-1">
                          {en}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Level ladder */}
        <div className="mt-20">
          <div className="flex items-baseline justify-between flex-wrap gap-3 mb-6">
            <h3 className="font-display text-2xl md:text-3xl">升级阶梯</h3>
            <p className="text-sm text-muted-foreground">
              从 2 开始，逐级而上 — 跨过 A 即胜。
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 md:p-6 overflow-x-auto">
            <div className="flex items-center gap-2 min-w-max">
              {["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"].map(
                (r, i, arr) => (
                  <div key={r} className="flex items-center gap-2">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-12 h-16 rounded-md border border-border flex items-center justify-center font-display text-2xl text-foreground bg-background">
                        {r}
                      </div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                        {i === 0 ? "起步" : i === arr.length - 1 ? "终点" : ""}
                      </div>
                    </div>
                    {i < arr.length - 1 && (
                      <div className="text-muted-foreground/60 font-display">→</div>
                    )}
                  </div>
                ),
              )}
              <div className="ml-3 px-4 py-3 rounded-md bg-primary text-primary-foreground font-display text-sm">
                过 A 胜 ★
              </div>
            </div>
          </div>
        </div>

        {/* Scoring table */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5">
            <h3 className="font-display text-2xl md:text-3xl leading-tight">
              升几级，看名次
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              升级幅度由 <strong className="text-foreground">头游搭档</strong>
              的名次决定。两人都打得好，跳得就快。
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              特别地，要 <strong className="text-foreground">过 A</strong>
              ，必须本方在打 A 时仍能拿下头游 — 否则停在 A，下一局重打。
            </p>
          </div>

          <div className="md:col-span-7">
            <div className="rounded-lg border border-border overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/60 text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="text-left px-5 py-3 font-medium">同队名次</th>
                    <th className="text-left px-5 py-3 font-medium">俗称</th>
                    <th className="text-right px-5 py-3 font-medium">升级</th>
                  </tr>
                </thead>
                <tbody className="bg-card">
                  {[
                    ["头游 + 二游", "双下", "+3 级"],
                    ["头游 + 三游", "一三", "+2 级"],
                    ["头游 + 末游", "一四", "+1 级"],
                    ["未拿下头游", "—", "不升级"],
                  ].map(([n, t, up], i) => (
                    <tr
                      key={n}
                      className={
                        i < 3
                          ? "border-t border-border"
                          : "border-t border-border text-muted-foreground"
                      }
                    >
                      <td className="px-5 py-4 font-medium">{n}</td>
                      <td className="px-5 py-4 text-muted-foreground">{t}</td>
                      <td className="px-5 py-4 text-right font-display text-lg text-primary">
                        {up}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SeatingDiagram() {
  return (
    <div className="relative aspect-square max-w-md mx-auto">
      {/* Table */}
      <div className="absolute inset-[18%] rounded-full bg-primary/10 border border-primary/30" />
      <div className="absolute inset-[28%] rounded-full border border-dashed border-primary/30 flex items-center justify-center">
        <span className="font-display italic text-primary text-sm">桌面</span>
      </div>

      {/* Players */}
      {[
        { pos: "top", label: "北 · 我", team: "A" },
        { pos: "right", label: "东 · 对手", team: "B" },
        { pos: "bottom", label: "南 · 队友", team: "A" },
        { pos: "left", label: "西 · 对手", team: "B" },
      ].map((p) => {
        const posStyles =
          p.pos === "top"
            ? "top-0 left-1/2 -translate-x-1/2"
            : p.pos === "right"
              ? "right-0 top-1/2 -translate-y-1/2"
              : p.pos === "bottom"
                ? "bottom-0 left-1/2 -translate-x-1/2"
                : "left-0 top-1/2 -translate-y-1/2"

        const teamColor =
          p.team === "A"
            ? "border-primary/60 bg-primary text-primary-foreground"
            : "border-accent/60 bg-accent text-accent-foreground"

        return (
          <div
            key={p.pos}
            className={`absolute ${posStyles} flex flex-col items-center gap-2`}
          >
            <div
              className={`w-16 h-16 rounded-full border-2 flex items-center justify-center font-display ${teamColor}`}
            >
              {p.label.split(" · ")[0]}
            </div>
            <div className="text-[11px] tracking-wider uppercase text-muted-foreground">
              {p.label.split(" · ")[1]}
            </div>
          </div>
        )
      })}

      {/* Diagonal connecting line - team A */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <line
          x1="50"
          y1="14"
          x2="50"
          y2="86"
          stroke="var(--color-primary)"
          strokeWidth="0.5"
          strokeDasharray="2 2"
          opacity="0.5"
        />
        <line
          x1="14"
          y1="50"
          x2="86"
          y2="50"
          stroke="var(--color-accent)"
          strokeWidth="0.5"
          strokeDasharray="2 2"
          opacity="0.5"
        />
      </svg>
    </div>
  )
}
