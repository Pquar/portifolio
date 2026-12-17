const STATS = [
  { value: '50+', label: 'empresas atendidas' },
  { value: '200+', label: 'usuários ativos no Atrix' },
  { value: '98%', label: 'de satisfação' },
  { value: '24h', label: 'tempo médio de resposta' },
]

export function Stats() {
  return (
    <section aria-label="Números" className="border-y border-neutral-200 dark:border-zinc-800">
      <div className="mx-auto grid max-w-6xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 xl:px-12">
        {STATS.map(({ value, label }, i) => (
          <div
            key={label}
            className={`flex flex-col gap-2 py-8 md:py-10 ${i % 2 === 1 ? 'border-l border-neutral-200 pl-6 dark:border-zinc-800 md:pl-8' : 'pr-6'} ${i === 2 ? 'lg:border-l lg:border-neutral-200 lg:pl-8 lg:dark:border-zinc-800' : ''}`}
          >
            <span className="font-display text-4xl font-semibold tracking-tight text-neutral-900 dark:text-zinc-100 md:text-5xl">
              {value}
            </span>
            <span className="text-sm text-neutral-500 dark:text-zinc-400">{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
