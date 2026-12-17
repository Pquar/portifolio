import { ArrowRight } from 'lucide-react'
import { Link } from '~/components/ui/link'

const SOLUTIONS = [
  {
    title: 'Atrix Gestão ERP',
    description:
      'Financeiro, estoque, compras, NF-e/NFS-e, PDV e dashboards em um só sistema. Produto próprio, na nuvem ou no seu servidor.',
    cta: 'Ver planos',
    href: '#planos',
  },
  {
    title: 'Software sob medida',
    description:
      'Sistemas web e desktop, apps mobile e APIs desenhados para o processo da sua empresa.',
    cta: 'Solicitar orçamento',
    href: '#contato',
  },
  {
    title: 'Automação com IA',
    description:
      'Agentes e fluxos automáticos que tiram o trabalho repetitivo das mãos do seu time.',
    cta: 'Solicitar orçamento',
    href: '#contato',
  },
  {
    title: 'Sites e landing pages',
    description: 'Presença digital rápida, clara e pensada para gerar contato comercial.',
    cta: 'Solicitar orçamento',
    href: '#contato',
  },
]

export function Solutions() {
  return (
    <section id="solucoes" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 xl:px-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 className="max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-neutral-900 dark:text-zinc-100 md:text-5xl">
          O que fazemos pela sua operação
        </h2>
        <p className="max-w-md text-neutral-500 dark:text-zinc-400">
          Quatro frentes, um mesmo time. Cada projeto começa com diagnóstico e termina com suporte.
        </p>
      </div>
      <div className="mt-14 grid border-t border-neutral-200 dark:border-zinc-800 sm:grid-cols-2 lg:grid-cols-4">
        {SOLUTIONS.map(({ title, description, cta, href }, i) => (
          <Link
            key={title}
            href={href}
            className="group flex min-h-[300px] flex-col gap-4 border-b border-neutral-200 px-0 py-9 transition-colors hover:bg-neutral-50 dark:border-zinc-800 dark:hover:bg-zinc-900 sm:border-r sm:px-7"
          >
            <span className="text-sm tabular-nums text-neutral-400 dark:text-zinc-500">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="font-display text-2xl font-semibold leading-tight text-neutral-900 dark:text-zinc-100">
              {title}
            </span>
            <span className="flex-1 leading-relaxed text-neutral-500 dark:text-zinc-400">
              {description}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-900 dark:text-zinc-100">
              {cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
