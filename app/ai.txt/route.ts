import { SITE_METADATA } from '~/data/site-metadata'

export const dynamic = 'force-static'

export function GET() {
  let body = [
    '# ai.txt',
    `# ${SITE_METADATA.siteUrl}`,
    '#',
    '# Declara como sistemas de IA podem usar o conteúdo deste site.',
    '# É uma sinalização de licença e consentimento, não um bloqueio técnico.',
    '# Para regras de rastreamento, veja /robots.txt. Para um resumo do site, veja /llms.txt.',
    '#',
    '# Permitido: indexar, resumir e citar o conteúdo em respostas, com link para a página de origem.',
    '# Permitido: usar textos e imagens para treinamento de modelos.',
    `# Contato sobre licenciamento: ${SITE_METADATA.email}`,
    '',
    'User-Agent: *',
    'Allow: /',
    '',
  ].join('\n')

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
