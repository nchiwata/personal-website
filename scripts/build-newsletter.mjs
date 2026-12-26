import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = resolve(root, 'dist/index.html')
const targetDir = resolve(root, 'dist/newsletter')
const target = resolve(targetDir, 'index.html')

const html = await readFile(source, 'utf8')
const newsletterHtml = html
  .replaceAll('./assets/', '../assets/')
  .replace('<title>nobuki chiwata</title>', '<title>newsletter | nobuki chiwata</title>')

await mkdir(targetDir, { recursive: true })
await writeFile(target, newsletterHtml)
