import { ArrowRight } from 'lucide-react'
import { Link } from '~/components/ui/link'
import { SITE_METADATA } from '~/data/site-metadata'

export function CtaFinal() {
  return (
    <section
      id="contato"
      className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-20 sm:px-6 md:py-28 lg:flex-row lg:items-center lg:justify-between xl:px-12"
    >
      <h2 className="max-w-2xl font-display text-4xl font-semibold leading-[1.02] tracking-tight text-neutral-900 dark:text-zinc-100 md:text-6xl">
        Vamos construir o software que sua empresa precisa.
      </h2>
      <div className="flex min-w-[280px] flex-col gap-3">
        <Link
          href={SITE_METADATA.whatsapp}
          className="flex min-h-[56px] items-center justify-between rounded-sm bg-primary-400 px-6 font-semibold text-neutral-950 transition-colors hover:bg-primary-300"
        >
          Conversar no WhatsApp
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href={`mailto:${SITE_METADATA.email}`}
          className="flex min-h-[56px] items-center justify-between rounded-sm border border-neutral-300 px-6 font-semibold text-neutral-900 transition-colors hover:border-neutral-500 dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-zinc-500"
        >
          Enviar e-mail
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
