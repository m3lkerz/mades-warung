export type Lang = 'nl' | 'en'

const EN_PREFIX = '/en'

export function parseRoute(path: string): { lang: Lang; route: string } {
  if (path === EN_PREFIX || path.startsWith(`${EN_PREFIX}/`)) return { lang: 'en', route: path.slice(EN_PREFIX.length) || '/' }
  return { lang: 'nl', route: path }
}

export function routePath(lang: Lang, route: string): string {
  if (lang === 'nl') return route
  return route === '/' ? EN_PREFIX : `${EN_PREFIX}${route}`
}

export function altLang(lang: Lang): Lang {
  return lang === 'nl' ? 'en' : 'nl'
}

export function makeT(lang: Lang) {
  return (nl: string, en: string) => (lang === 'en' ? en : nl)
}

// € 16,50 (nl) -> €16.50 (en)
export function formatPrice(price: string, lang: Lang): string {
  return lang === 'en' ? price.replace('€ ', '€').replace(',', '.') : price
}
