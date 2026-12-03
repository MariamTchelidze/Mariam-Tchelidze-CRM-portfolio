import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { Resvg } from '@resvg/resvg-js'

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = path.join(projectRoot, 'public')

const palette = {
  bg: '#17120F',
  surface: '#231B16',
  green: '#89B894',
  amber: '#D9A760',
  cream: '#F5EDE4',
  muted: '#B3A396',
}

const escapeXml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function text(x, y, value, { size = 24, color = palette.cream, font = 'body', weight = 500, anchor = 'start', spacing = 0 } = {}) {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font === 'display' ? 'Cormorant Garamond, Georgia, serif' : 'Plus Jakarta Sans, Arial, sans-serif'}" font-size="${size}" font-weight="${weight}" letter-spacing="${spacing}" fill="${color}">${escapeXml(value)}</text>`
}

function badge(x, y, size) {
  const fontSize = Math.round(size * 0.38)
  return `<g><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${Math.round(size * 0.22)}" fill="${palette.surface}" stroke="${palette.green}" stroke-opacity=".55" stroke-width="2"/><text x="${x + size / 2}" y="${y + size * 0.65}" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="${fontSize}" font-weight="600" fill="${palette.cream}">MT<tspan fill="${palette.green}">.</tspan></text></g>`
}

function pill(x, y, width, label, { height = 54, size = 19, color = palette.cream, stroke = palette.green } = {}) {
  return `<g><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${height / 2}" fill="${palette.surface}" stroke="${stroke}" stroke-opacity=".52" stroke-width="1.5"/><text x="${x + width / 2}" y="${y + height / 2 + size * 0.34}" text-anchor="middle" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="${size}" font-weight="600" fill="${color}">${escapeXml(label)}</text></g>`
}

function coverShell(width, height, contents, variant) {
  const inset = variant === 'story' ? 34 : 22
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="woodland" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${palette.bg}"/><stop offset="1" stop-color="${palette.surface}"/></linearGradient>
      <radialGradient id="glow"><stop offset="0" stop-color="${palette.green}" stop-opacity=".18"/><stop offset="1" stop-color="${palette.green}" stop-opacity="0"/></radialGradient>
      <pattern id="grain" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${palette.cream}" opacity=".04"/></pattern>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#woodland)"/>
    <rect width="${width}" height="${height}" fill="url(#grain)"/>
    <circle cx="${Math.round(width * 0.9)}" cy="${Math.round(height * 0.12)}" r="${Math.round(Math.min(width, height) * 0.31)}" fill="url(#glow)"/>
    <rect x="${inset}" y="${inset}" width="${width - inset * 2}" height="${height - inset * 2}" rx="${variant === 'story' ? 34 : 26}" fill="none" stroke="${palette.green}" stroke-opacity=".34" stroke-width="2"/>
    <path d="M${inset + 28} ${inset + 2}h94m-94 0v64M${width - inset - 28} ${height - inset - 2}h-94m94 0v-64" fill="none" stroke="${palette.amber}" stroke-opacity=".55" stroke-width="2"/>
    ${contents}
  </svg>`
}

function flowMotif(cx, cy, scale = 1) {
  const offsets = [-100, 0, 100]
  const nodes = offsets.map((offset, index) => `<g><circle cx="${cx + offset * scale}" cy="${cy}" r="${24 * scale}" fill="${palette.surface}" stroke="${index === 2 ? palette.amber : palette.green}" stroke-opacity=".8" stroke-width="2"/><circle cx="${cx + offset * scale}" cy="${cy}" r="${6 * scale}" fill="${index === 2 ? palette.amber : palette.green}"/></g>`).join('')
  const links = `<path d="M${cx - 76 * scale} ${cy}h${52 * scale}m${48 * scale} 0h${52 * scale}" stroke="${palette.green}" stroke-opacity=".5" stroke-width="2" stroke-dasharray="5 8"/>`
  return `<g>${links}${nodes}</g>`
}

function landscapeCover() {
  const contents = [
    badge(82, 78, 78),
    text(184, 110, 'CRM / LIFECYCLE', { size: 15, color: palette.green, weight: 700, spacing: 3 }),
    text(184, 156, 'Mariam Tchelidze', { size: 48, font: 'display', weight: 600 }),
    text(82, 264, 'iGaming CRM & Lifecycle', { size: 40, font: 'display', weight: 600 }),
    text(82, 310, 'Execution Specialist', { size: 40, font: 'display', weight: 600 }),
    flowMotif(1000, 278, 0.78),
    pill(82, 390, 245, 'Brevo & Symplify', { height: 54, size: 18 }),
    pill(344, 390, 290, 'Multi-Brand CRM (20k+)', { height: 54, size: 18, stroke: palette.amber }),
    pill(651, 390, 254, 'HTML, CSS & CMS', { height: 54, size: 18 }),
    text(82, 548, 'mariam-tchelidze.vercel.app', { size: 17, color: palette.muted, weight: 600, spacing: 1 }),
    text(1112, 548, 'CRM · EMAIL · LIFECYCLE', { size: 12, color: palette.green, weight: 700, anchor: 'end', spacing: 2 }),
  ].join('')
  return coverShell(1200, 630, contents, 'landscape')
}

function squareCover() {
  const contents = [
    badge(94, 90, 96),
    text(94, 244, 'iGAMING CRM / LIFECYCLE', { size: 16, color: palette.green, weight: 700, spacing: 3 }),
    text(94, 340, 'Mariam', { size: 76, font: 'display', weight: 600 }),
    text(94, 414, 'Tchelidze', { size: 76, font: 'display', weight: 600 }),
    text(94, 510, 'iGaming CRM & Lifecycle', { size: 35, font: 'display', weight: 600 }),
    text(94, 556, 'Execution Specialist', { size: 35, font: 'display', weight: 600 }),
    flowMotif(540, 672, 0.9),
    pill(130, 760, 820, 'Brevo & Symplify', { height: 68, size: 24 }),
    pill(130, 846, 820, 'Multi-Brand CRM (20k+)', { height: 68, size: 24, stroke: palette.amber }),
    pill(130, 932, 820, 'HTML, CSS & CMS', { height: 68, size: 24 }),
    text(540, 1035, 'mariam-tchelidze.vercel.app', { size: 19, color: palette.muted, weight: 600, anchor: 'middle', spacing: 1 }),
  ].join('')
  return coverShell(1080, 1080, contents, 'square')
}

function storyCover() {
  const contents = [
    badge(486, 112, 108),
    text(540, 306, 'Mariam Tchelidze', { size: 66, font: 'display', weight: 600, anchor: 'middle' }),
    text(540, 426, 'iGaming CRM & Lifecycle', { size: 48, font: 'display', weight: 600, anchor: 'middle' }),
    text(540, 488, 'Execution Specialist', { size: 48, font: 'display', weight: 600, anchor: 'middle' }),
    text(540, 620, 'MULTI-BRAND CRM / PLAYER LIFECYCLE', { size: 18, color: palette.green, weight: 700, anchor: 'middle', spacing: 3 }),
    flowMotif(540, 738, 1.05),
    pill(172, 860, 736, 'Brevo Campaigns & Symplify Journeys', { height: 76, size: 25 }),
    pill(172, 958, 736, '20k+ Active Contacts', { height: 76, size: 25, stroke: palette.amber }),
    pill(172, 1056, 736, 'Responsive Email & CMS Promo Work', { height: 76, size: 25 }),
    `<rect x="150" y="1232" width="780" height="272" rx="30" fill="${palette.surface}" fill-opacity=".22" stroke="${palette.green}" stroke-opacity=".22" stroke-width="2" stroke-dasharray="10 12"/>`,
    text(540, 1584, 'mariam-tchelidze.vercel.app', { size: 22, color: palette.muted, weight: 600, anchor: 'middle', spacing: 1 }),
    text(540, 1642, 'CAMPAIGNS · JOURNEYS · CRM', { size: 15, color: palette.amber, weight: 700, anchor: 'middle', spacing: 3 }),
  ].join('')
  return coverShell(1080, 1920, contents, 'story')
}

const covers = [
  { filename: 'og-cover.png', width: 1200, height: 630, svg: landscapeCover() },
  { filename: 'og-square.png', width: 1080, height: 1080, svg: squareCover() },
  { filename: 'story-cover.png', width: 1080, height: 1920, svg: storyCover() },
]

await mkdir(publicDir, { recursive: true })

// Render the three explicit share dimensions so social previews stay crisp at native size.
for (const cover of covers) {
  const png = new Resvg(cover.svg).render().asPng()
  await writeFile(path.join(publicDir, cover.filename), png)
  process.stdout.write(`Generated ${cover.filename} (${cover.width}x${cover.height})\n`)
}
