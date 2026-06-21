export function PageHeader({
  title,
  subtitle,
  emoji,
}: {
  title: string
  subtitle: string
  emoji?: string
}) {
  return (
    <div className="mb-8">
      <h1 className="text-heading text-3xl font-bold text-foreground sm:text-4xl">
        {emoji ? <span className="mr-2">{emoji}</span> : null}
        {title}
      </h1>
      <p className="mt-2 max-w-2xl text-pretty text-muted-foreground">{subtitle}</p>
    </div>
  )
}
