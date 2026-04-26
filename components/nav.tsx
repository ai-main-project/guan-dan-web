export function Nav() {
  return (
    <nav className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
        <a href="#top" className="flex items-baseline gap-2 group">
          <span className="font-display text-lg leading-none">掼蛋</span>
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground group-hover:text-foreground transition-colors">
            Guandan · Visual Guide
          </span>
        </a>
        <ul className="hidden md:flex items-center gap-7 text-sm">
          {[
            ["#deck", "01 牌组"],
            ["#goal", "02 目标"],
            ["#hands", "03 牌型"],
            ["#play", "04 玩法"],
          ].map(([href, label]) => (
            <li key={href}>
              <a
                href={href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#play"
          className="text-xs uppercase tracking-wider px-3 py-1.5 rounded-full border border-foreground/15 hover:border-foreground/40 transition-colors"
        >
          上桌 →
        </a>
      </div>
    </nav>
  )
}
