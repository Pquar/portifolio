import { ArrowRight } from 'lucide-react'
import { Link } from '~/components/ui/link'
import { SITE_METADATA } from '~/data/site-metadata'

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 md:pb-24 md:pt-28 xl:px-12">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-600 dark:text-primary-400">
        Engenharia de Software, IA e Automação
      </p>
      <h1 className="mt-8 max-w-5xl font-display text-5xl font-semibold leading-[1.02] tracking-tight text-neutral-900 dark:text-zinc-100 sm:text-6xl lg:text-7xl xl:text-8xl">
        Tecnologia própria para empresas que querem operar melhor.
      </h1>
      <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <p className="max-w-xl text-lg leading-relaxed text-neutral-600 dark:text-zinc-400">
          Sistemas sob medida, automação de processos com IA e o Atrix ERP — do diagnóstico ao
          suporte, com um time que fala a língua do seu negócio.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href={SITE_METADATA.whatsapp}
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-sm bg-primary-400 px-7 font-semibold text-neutral-950 transition-colors hover:bg-primary-300"
          >
            Solicitar orçamento
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="#solucoes"
            className="inline-flex min-h-[52px] items-center rounded-sm border border-neutral-300 px-7 font-semibold text-neutral-900 transition-colors hover:border-neutral-500 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-500"
          >
            Conhecer soluções
          </Link>
        </div>
      </div>
    </section>
  )
}
