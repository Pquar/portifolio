import { genPageMetadata } from 'app/seo'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { Link } from '~/components/ui/link'
import { SITE_METADATA } from '~/data/site-metadata'

export let metadata = genPageMetadata({
  title: 'Links',
  description: 'Site, Atrix ERP, Instagram e cases da Aclonm.',
})

const LINKS = [
  { label: 'Site', sub: 'aclonm.com', href: SITE_METADATA.siteUrl },
  { label: 'Atrix Gestão ERP', sub: 'Nosso sistema de gestão', href: '/#planos' },
  { label: 'Instagram', sub: '@aclonm.ia', href: SITE_METADATA.instagram },
  { label: 'Cases e projetos', sub: 'Veja o que já entregamos', href: '/projects' },
]

const SERVICES = [
  'Sistemas empresariais',
  'Automação com IA',
  'Sites e landing pages',
  'Alocação técnica',
]

export default function LinksPage() {
  return (
    <div className="flex min-h-screen justify-center bg-[#0a0a0b] px-5 pb-10 pt-14 text-zinc-100">
      <div className="flex w-full max-w-[440px] flex-col gap-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <Image
            src={SITE_METADATA.siteLogo}
            alt="Logo Aclonm"
            width={88}
            height={88}
            className="h-[88px] w-[88px] rounded-[20px] border border-zinc-800 bg-zinc-900 object-contain"
            priority
          />
          <div className="flex flex-col gap-1.5">
            <h1 className="font-display text-[32px] font-bold leading-tight tracking-tight">
              ACLONM
            </h1>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-400">
              Engenharia de Software, IA e Automação
            </p>
          </div>
          <p className="max-w-[340px] text-[15px] leading-relaxed text-zinc-400">
            Sistemas sob medida, automação de processos com IA e sites para empresas que querem
            crescer com tecnologia própria.
          </p>
        </div>

        <Link
          href={SITE_METADATA.whatsapp}
          className="flex min-h-[60px] items-center justify-between gap-3 rounded px-[22px] text-base font-semibold text-neutral-950 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary-400"
          style={{ backgroundColor: '#5b8cff' }}
        >
          Solicitar orçamento no WhatsApp
          <ArrowRight className="h-5 w-5" />
        </Link>

        <nav aria-label="Links" className="flex flex-col gap-3">
          {LINKS.map(({ label, sub, href }, i) => (
            <Link
              key={label}
              href={href}
              className="flex min-h-[64px] items-center gap-4 rounded border border-zinc-800 bg-[#121215] px-5 py-3 transition hover:border-zinc-600 hover:bg-zinc-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-primary-400"
            >
              <span className="w-5 text-xs font-semibold tabular-nums text-zinc-500">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex flex-1 flex-col gap-0.5">
                <span className="text-base font-semibold text-zinc-100">{label}</span>
                <span className="text-[13px] text-zinc-400">{sub}</span>
              </span>
              <ArrowUpRight className="h-[18px] w-[18px] text-zinc-400" />
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3.5 border-t border-zinc-800 pt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">
            O que fazemos
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            {SERVICES.map((s) => (
              <div key={s} className="rounded border border-zinc-800 p-3.5 text-sm leading-snug">
                {s}
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Aclonm · {SITE_METADATA.city}, SC
        </p>
      </div>
    </div>
  )
}
