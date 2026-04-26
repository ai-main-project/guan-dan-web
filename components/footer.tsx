export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <div className="font-display text-3xl leading-tight">
              开局即两副，
              <br />
              一桌见高低。
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-md">
              掼蛋（Guāndàn）发源于江苏淮安，是一种结合了升级与跑得快机制的合作型扑克游戏。
              本指南为初学者而作，意在让你坐到牌桌前，便能听懂、出牌、配合。
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground mb-3">
              快速跳转
            </div>
            <ul className="space-y-2 text-sm">
              <li><a href="#deck" className="hover:text-primary transition-colors">01 · 牌组</a></li>
              <li><a href="#goal" className="hover:text-primary transition-colors">02 · 目标</a></li>
              <li><a href="#hands" className="hover:text-primary transition-colors">03 · 牌型</a></li>
              <li><a href="#play" className="hover:text-primary transition-colors">04 · 玩法</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground mb-3">
              术语速查
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {[
                ["级牌", "本局点数同等级的牌"],
                ["双下", "同伴包揽前二"],
                ["头游", "首位出完的玩家"],
                ["拿头", "三家过牌后开新轮"],
                ["钢板", "两连续三同张"],
                ["木板", "三连续对子"],
                ["王炸", "四王同出"],
                ["抗贡", "拒绝向头游进贡"],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-dashed border-border/60 pb-2">
                  <dt className="font-display text-foreground">{k}</dt>
                  <dd className="text-xs text-muted-foreground mt-0.5 leading-snug">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-border flex items-center justify-between text-xs uppercase tracking-wider text-muted-foreground flex-wrap gap-3">
          <span>掼蛋图解教程 · A Visual Guide to Guandan</span>
          <span className="font-display italic">© 玉色 · jade theme</span>
        </div>
      </div>
    </footer>
  )
}
