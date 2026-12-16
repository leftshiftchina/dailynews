import { readFile, writeFile, mkdir, cp, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'
import { createHighlighter } from 'shiki'

const root = resolve('docs/.vitepress/dist/algorithms')
// Host the Chinese variable font with the static site so individual CJK subsets
// do not depend on an external CDN. Use a separate family name for code blocks.
const fontPackage = resolve('node_modules/@fontsource-variable/noto-sans-sc')
const fontTarget = resolve(root, 'fonts/noto-sans-sc')
await mkdir(fontTarget, { recursive: true })
const fontCSS = await readFile(resolve(fontPackage, 'index.css'), 'utf8')
if (!fontCSS.includes('Noto Sans SC Variable')) {
  throw new Error('Unexpected Noto Sans SC font family')
}
await writeFile(resolve(fontTarget, 'index.css'),
  fontCSS.replaceAll('Noto Sans SC Variable', 'Algorithm Noto Sans SC'), 'utf8')
await cp(resolve(fontPackage, 'files'), resolve(fontTarget, 'files'), { recursive: true })
for (const name of await readdir(fontPackage)) {
  if (/^(license|ofl)(\.|$)/i.test(name)) {
    await cp(resolve(fontPackage, name), resolve(fontTarget, name))
  }
}
console.log('[algorithm-code] Self-hosted Noto Sans SC font resources')

// Version shared CSS and JS URLs by their contents to avoid stale service-worker caches.
const assets = ['article-theme.css', 'code-block.css', 'code-block.js']
const assetVersions = new Map(await Promise.all(assets.map(async name => {
  const bytes = await readFile(resolve(root, name))
  return [name, createHash('sha256').update(bytes).digest('hex').slice(0, 12)]
})))
const versionAssets = html => html.replace(
  /((?:href|src)="\.\.\/)(article-theme\.css|code-block\.css|code-block\.js)(?:\?[^"]*)?"/g,
  (_, prefix, name) => prefix + name + '?v=' + assetVersions.get(name) + '"'
)

const pages = ['sliding-window', 'union-find', 'dynamic-programming', 'binary-search', 'monotonic-stack', 'prefix-sum']
const highlighter = await createHighlighter({ themes: ['github-light'], langs: ['python'] })
const entities = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" }
const decode = value => value.replace(/&(#(?:x[\da-f]+|\d+)|lt|gt|amp|quot|apos);/gi, (entity, key) => {
  if (key[0] !== '#') return entities[key.toLowerCase()] ?? entity
  const hex = key[1].toLowerCase() === 'x'
  const cp = Number.parseInt(key.slice(hex ? 2 : 1), hex ? 16 : 10)
  return cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : entity
})

try {
  for (const page of pages) {
    const path = resolve(root, page, 'index.html')
    const input = await readFile(path, 'utf8')
    let count = 0
    const output = versionAssets(input).replace(/<pre data-language="python" tabindex="0"><code([^>]*)>([\s\S]*?)<\/code><\/pre>/g,
      (_, attributes, source) => {
        const plain = decode(source)
        const html = highlighter.codeToHtml(plain, { lang: 'python', theme: 'github-light' })
        const inner = html.match(/<code(?:\s[^>]*)?>([\s\S]*?)<\/code>/)
        if (!inner || decode(inner[1].replace(/<[^>]*>/g, '')) !== plain) {
          throw new Error('Highlighted source does not match original: ' + page)
        }
        count++
        return html.replace(/<code(?:\s[^>]*)?>/, '<code' + attributes + '>')
      })
    if (count === 0) throw new Error('No Python code blocks found: ' + page)
    await writeFile(path, output, 'utf8')
    console.log('[algorithm-code] ' + page + ': ' + count + ' blocks highlighted')
  }
} finally {
  highlighter.dispose()
}
