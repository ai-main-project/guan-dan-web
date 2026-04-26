export function SectionHeader({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string
  eyebrow: string
  title: React.ReactNode
  description: React.ReactNode
}) {
  return (
    <div className="mb-16">
      <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground flex items-center gap-2">
        <span className="numeral text-primary text-sm not-italic">Section {number}</span>
        <span aria-hidden>·</span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-display font-light text-balance text-4xl md:text-6xl tracking-tight leading-[1.05]">
        {title}
      </h2>
      <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  )
}
