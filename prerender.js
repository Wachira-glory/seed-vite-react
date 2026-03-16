import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const toAbsolute = (p) => path.resolve(__dirname, p)

const template = fs.readFileSync(toAbsolute('dist/index.html'), 'utf-8')
// Import routesToPrerender from the built server bundle
const { render, routesToPrerender } = await import('./dist/server/static-build.js')

// Use the routes extracted from router config (via static-build.js)
// Fallback to ['/'] if nothing is found
const routes = routesToPrerender || ['/']

console.log('Prerendering routes:', routes)

for (const url of routes) {
  const { html } = await render(url)

  const appHtml = template.replace('<!--app-html-->', html)

  const filePath = url === '/' 
    ? 'dist/index.html' 
    : `dist${url}/index.html`

  const dir = path.dirname(toAbsolute(filePath))
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }

  fs.writeFileSync(toAbsolute(filePath), appHtml)
  console.log('pre-rendered:', filePath)
}
