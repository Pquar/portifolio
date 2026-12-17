const STEPS = [
  { title: 'Diagnóstico', text: 'Entendemos o processo atual e onde estão os gargalos.' },
  { title: 'Proposta', text: 'Escopo, prazo e investimento claros antes de começar.' },
  { title: 'Desenvolvimento', text: 'Entregas curtas, com validação a cada etapa.' },
  { title: 'Suporte contínuo', text: 'Acompanhamento próximo depois da entrega.' },
]

export function Process() {
  return (
    <section id="processo" className="bg-neutral-100 text-neutral-950">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 xl:px-12">
        <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
          Nosso processo
        </h2>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ title, text }, i) => (
            <li key={title} className="flex flex-col gap-3 border-t-2 border-neutral-950 pt-5">
              <span className="text-sm font-semibold text-neutral-500">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-xl font-semibold">{title}</span>
              <span className="leading-relaxed text-neutral-600">{text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
