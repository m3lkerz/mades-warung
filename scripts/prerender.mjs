import { chromium } from 'playwright-core'
import { preview } from 'vite'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const nlRoutes = ['/', '/menu', '/our-story', '/contact', '/catering', '/jobs']
const enRoutes = nlRoutes.map(route => (route === '/' ? '/en' : `/en${route}`))
const routes = [...nlRoutes, ...enRoutes]
const SITE = 'https://madeswarungamsterdam.nl'
const PRIORITY = { '/': '1.0', '/menu': '0.9', '/catering': '0.9', '/contact': '0.8', '/our-story': '0.7', '/jobs': '0.5' }
const port = 4190
const BASE = (process.env.BASE_PATH || '/').replace(/\/$/, '')
const baseURL = `http://127.0.0.1:${port}${BASE}`
const executablePath = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

// Prerender zonder tijdgebonden status of testpad: de open-status wordt in de browser opnieuw berekend
const neutralizeOpenStatus = page =>
  page.evaluate(() => {
    document.documentElement.removeAttribute('style')
    document.querySelector('.logo-intro')?.classList.remove('logo-intro')
    document.querySelectorAll('.open-status').forEach(el => {
      el.classList.remove('is-open', 'is-closed')
      const span = el.querySelector('[data-open-text]')
      if (span) span.textContent = document.documentElement.lang === 'en' ? 'Wed–Mon · 12:00–20:00' : 'Wo t/m ma · 12:00–20:00'
    })
  })

const server = await preview({
  preview: { host: '127.0.0.1', port, strictPort: true },
  base: process.env.BASE_PATH || '/',
  logLevel: 'silent',
})
const browser = await chromium.launch({ headless: true, executablePath })
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })

try {
  for (const route of routes) {
    const page = await context.newPage()
    await page.goto(`${baseURL}${route}`, { waitUntil: 'networkidle' })
    await neutralizeOpenStatus(page)
    const html = await page.content()
    const target = route === '/' ? join('dist', 'index.html') : join('dist', route.slice(1), 'index.html')
    await mkdir(join(target, '..'), { recursive: true })
    await writeFile(target, html, 'utf8')
    // Naast /menu/index.html ook /menu.html: GitHub Pages serveert dan /menu zonder doorverwijzing naar /menu/
    if (route !== '/') await writeFile(join('dist', `${route.slice(1)}.html`), html, 'utf8')
    await page.close()
    console.log(`Prerendered ${route} -> ${target}`)
  }

  const urlOf = route => `${SITE}${route === '/' ? '/' : route}`
  const sitemap = nlRoutes
    .map((route, i) => {
      const nl = urlOf(route)
      const en = urlOf(enRoutes[i])
      const alternates = `<xhtml:link rel="alternate" hreflang="nl" href="${nl}"/><xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="x-default" href="${nl}"/>`
      return [nl, en].map(loc => `  <url><loc>${loc}</loc><priority>${PRIORITY[route]}</priority>${alternates}</url>`).join('\n')
    })
    .join('\n')
  await writeFile(
    join('dist', 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemap}\n</urlset>\n`,
    'utf8',
  )
  console.log('Sitemap -> dist/sitemap.xml')

  const missing = await context.newPage()
  await missing.goto(`${baseURL}/definitely-missing`, { waitUntil: 'networkidle' })
  await neutralizeOpenStatus(missing)
  await missing.evaluate(() => {
    document.querySelector('link[rel="canonical"]')?.remove()
    document.querySelectorAll('script[type="application/ld+json"]').forEach(el => el.remove())
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.appendChild(robots)
  })
  const missingHtml = (await missing.content()).replaceAll('definitely-missing', '404')
  await writeFile(join('dist', '404.html'), missingHtml, 'utf8')
  await missing.close()
  console.log('Prerendered 404 -> dist/404.html')
} finally {
  await context.close()
  await browser.close()
  await new Promise(resolve => server.httpServer.close(resolve))
}
