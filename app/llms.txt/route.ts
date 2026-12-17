import { allBlogs } from 'contentlayer/generated'
import { SITE_METADATA } from '~/data/site-metadata'

export const dynamic = 'force-static'

export function GET() {
  let site = SITE_METADATA.siteUrl
  let posts = allBlogs
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((p) => `- [${p.title}](${site}/${p.path})${p.summary ? `: ${p.summary.trim()}` : ''}`)

  let body = [
    '# ACLONM Software',
    '',
    '> Engenharia de Software, IA e Automação. Sistemas sob medida, automação de processos com IA, sites e o Atrix Gestão ERP para empresas privadas. Sediada em Balneário Camboriú, SC, Brasil.',
    '',
    'A ACLONM desenvolve software para empresas: sistemas web e desktop, apps mobile, APIs, agentes de IA e sites. O Atrix Gestão ERP é o produto próprio da empresa, com financeiro, estoque, compras, NF-e/NFS-e, PDV e dashboards, oferecido em nuvem ou em servidor do cliente.',
    '',
    '## Páginas principais',
    '',
    `- [Início](${site}/): soluções, processo de trabalho, planos e contato`,
    `- [Soluções](${site}/#solucoes): Atrix ERP, software sob medida, automação com IA, sites e landing pages`,
    `- [Planos](${site}/#planos): projetos por demanda e planos mensais do Atrix Gestão ERP`,
    `- [Cases e projetos](${site}/projects): trabalhos entregues`,
    `- [Links](${site}/links): canais oficiais da empresa`,
    '',
    '## Contato',
    '',
    `- [WhatsApp](${SITE_METADATA.whatsapp}): orçamentos e atendimento comercial`,
    `- [E-mail](mailto:${SITE_METADATA.email})`,
    `- [Instagram](${SITE_METADATA.instagram})`,
    '',
    ...(posts.length ? ['## Blog', '', ...posts, ''] : []),
    '## Optional',
    '',
    `- [Sitemap](${site}/sitemap.xml)`,
    `- [ai.txt](${site}/ai.txt): permissões de uso do conteúdo por IA`,
    '',
  ].join('\n')

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
