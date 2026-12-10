import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createHighlighter } from 'shiki'

const root = resolve('docs/.vitepress/dist/algorithms')
const pages = ['sliding-window', 'union-find']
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
    const output = input.replace(/<pre data-language="python" tabindex="0"><code([^>]*)>([\s\S]*?)<\/code><\/pre>/g,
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
