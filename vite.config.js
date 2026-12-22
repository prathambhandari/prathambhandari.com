import { fileURLToPath } from 'node:url'
import { defineConfig, normalizePath, runnerImport } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const entry = normalizePath(fileURLToPath(new URL('./src/App.jsx', import.meta.url)))
let templates = new Set([entry])

export default defineConfig({
  plugins: [{
    name: 'portfolio',
    // Static JSX has no browser-side React tree to hot-update. Refresh the
    // document when a template or one of its data sources changes.
    handleHotUpdate({ file, server }) {
      if (!templates.has(file)) return
      server.ws.send({ type: 'full-reload' })
      return []
    },
    transformIndexHtml: {
      order: 'pre',
      async handler(html) {
        const { module, dependencies } = await runnerImport(entry)
        templates = new Set([entry, ...dependencies.map(normalizePath)])
        const markup = renderToStaticMarkup(createElement(module.default))
        return html.replace('<!--portfolio-->', () => markup)
      },
    },
  }],
})
