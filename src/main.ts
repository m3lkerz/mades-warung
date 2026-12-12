import './style.css'
import { parseRoute, routePath, type Lang } from './lang'
import { initCateringCalculator } from './catering-calc'
import {
  cateringPage,
  contactPage,
  homePage,
  jobsPage,
  menuPage,
  notFoundPage,
  storyPage,
} from './templates'

const app = document.querySelector<HTMLDivElement>('#app')!

const routes: Record<string, (lang: Lang) => string> = {
  '/': homePage,
  '/menu': menuPage,
  '/our-story': storyPage,
  '/contact': contactPage,
  '/catering': cateringPage,
  '/jobs': jobsPage,
}

type Meta = { title: string; description: string }

const pageMeta: Record<string, Meta> = {
  '/': {
    title: "Made's Warung Amsterdam | Authentiek Balinees eten",
    description: "Authentiek Balinees-Indonesisch eten in Amsterdam-Zuid. Huisgemaakte bumbu's, verse ingrediënten, take-away, dine-in, delivery en catering.",
  },
  '/menu': {
    title: "Menu | Made's Warung Amsterdam",
    description: 'Bekijk ons menu met Nasi Campur, Balinese kip, rendang, streetfood, vegetarische gerechten en huisgemaakte snacks.',
  },
  '/our-story': {
    title: "Ons verhaal | Made's Warung Amsterdam",
    description: "Het verhaal van Made's Warung, van een kleine familiewarung op Bali tot een authentieke Balinese keuken in Amsterdam.",
  },
  '/contact': {
    title: "Contact en openingstijden | Made's Warung Amsterdam",
    description: "Je vindt Made's Warung aan de Cornelis Krusemanstraat 3 in Amsterdam. Open van 12:00 tot 20:00, dinsdag gesloten.",
  },
  '/catering': {
    title: "Balinese & Indonesische catering Amsterdam | Made's Warung",
    description: 'Balinese en Indonesische catering in Amsterdam vanaf 20 personen. Warm bezorgd en klaargezet in rechauds; de volgende dag halen we de kratten weer op.',
  },
  '/jobs': {
    title: "Werken bij | Made's Warung Amsterdam",
    description: "Bekijk de vacatures bij Made's Warung Amsterdam en kom werken in ons kleine, betrokken familierestaurant.",
  },
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

function normalizePath(path: string) {
  if (BASE && path.startsWith(BASE)) path = path.slice(BASE.length) || '/'
  if (path.length > 1 && path.endsWith('/')) return path.slice(0, -1)
  return path
}

const pageMetaEn: Record<string, Meta> = {
  '/': {
    title: "Made's Warung Amsterdam | Authentic Balinese food",
    description: "Authentic Balinese-Indonesian food in Amsterdam South. Homemade bumbu, fresh ingredients, takeaway, dine-in, delivery and catering.",
  },
  '/menu': {
    title: "Menu | Made's Warung Amsterdam",
    description: 'See our menu with Nasi Campur, Balinese chicken, rendang, street food, vegetarian dishes and homemade snacks.',
  },
  '/our-story': {
    title: "Our story | Made's Warung Amsterdam",
    description: "The story of Made's Warung, from a small family warung in Bali to an authentic Balinese kitchen in Amsterdam.",
  },
  '/contact': {
    title: "Contact and opening hours | Made's Warung Amsterdam",
    description: "Find Made's Warung at Cornelis Krusemanstraat 3 in Amsterdam. Open 12:00 to 20:00, closed on Tuesdays.",
  },
  '/catering': {
    title: "Balinese & Indonesian catering Amsterdam | Made's Warung",
    description: 'Balinese and Indonesian catering in Amsterdam for groups of 20 or more. Delivered hot and set up in chafing dishes; we collect the crates the next day.',
  },
  '/jobs': {
    title: "Jobs | Made's Warung Amsterdam",
    description: "See the vacancies at Made's Warung Amsterdam and come and work in our small, close-knit family restaurant.",
  },
}

const SITE = 'https://madeswarungamsterdam.nl'

function updateMeta(route: string, lang: Lang) {
  const known = route in pageMeta
  const meta = known
    ? (lang === 'en' ? pageMetaEn : pageMeta)[route]
    : {
        title: lang === 'en' ? "Page not found | Made's Warung Amsterdam" : "Pagina niet gevonden | Made's Warung Amsterdam",
        description: lang === 'en' ? 'This page does not exist.' : 'Deze pagina bestaat niet.',
      }
  document.documentElement.lang = lang
  document.title = meta.title
  document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', meta.description)
  document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', meta.title)
  document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', meta.description)
  let ogLocale = document.querySelector<HTMLMetaElement>('meta[property="og:locale"]')
  if (!ogLocale) {
    ogLocale = document.createElement('meta')
    ogLocale.setAttribute('property', 'og:locale')
    document.head.appendChild(ogLocale)
  }
  ogLocale.setAttribute('content', lang === 'en' ? 'en_GB' : 'nl_NL')
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => el.remove())
  if (!known) return
  const url = (l: Lang) => `${SITE}${routePath(l, route)}`
  document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute('href', url(lang))
  const alternates: [string, string][] = [['nl', url('nl')], ['en', url('en')], ['x-default', url('nl')]]
  for (const [hreflang, href] of alternates) {
    const link = document.createElement('link')
    link.rel = 'alternate'
    link.hreflang = hreflang
    link.href = href
    document.head.appendChild(link)
  }
}

let escapeBound = false
function setMobileMenu(open: boolean) {
  const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle')
  const nav = document.querySelector<HTMLElement>('#mobile-nav')
  if (!toggle || !nav) return
  toggle.setAttribute('aria-expanded', String(open))
  toggle.textContent = open ? (document.documentElement.lang === 'en' ? 'Close' : 'Sluiten') : 'Menu'
  syncHeaderHeight()
  nav.hidden = !open
  document.body.classList.toggle('menu-open', open)
}

function initMobileMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle')
  const nav = document.querySelector<HTMLElement>('#mobile-nav')
  if (!toggle || !nav) return

  toggle.addEventListener('click', () => setMobileMenu(toggle.getAttribute('aria-expanded') !== 'true'))
  if (escapeBound) return
  escapeBound = true
  document.addEventListener('keydown', event => {
    const button = document.querySelector<HTMLButtonElement>('.menu-toggle')
    if (event.key !== 'Escape' || button?.getAttribute('aria-expanded') !== 'true') return
    setMobileMenu(false)
    button.focus()
  })
}

function initOpenStatus() {
  const nodes = document.querySelectorAll<HTMLElement>('.open-status')
  if (!nodes.length) return
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Amsterdam' }))
  const day = now.getDay() // 2 = dinsdag
  const mins = now.getHours() * 60 + now.getMinutes()
  const open = day !== 2 && mins >= 720 && mins < 1200
  const en = document.documentElement.lang === 'en'
  let text = en ? 'Closed · opens tomorrow at 12:00' : 'Gesloten · morgen vanaf 12:00'
  if (open) text = en ? 'Open now · until 20:00' : 'Nu open · tot 20:00'
  else if (day !== 2 && mins < 720) text = en ? 'Open today from 12:00' : 'Vandaag open vanaf 12:00'
  else if (day === 1 || day === 2) text = en ? 'Closed · reopens on Wednesday' : 'Gesloten · woensdag weer open'
  nodes.forEach(el => {
    el.classList.toggle('is-open', open)
    el.classList.toggle('is-closed', !open)
    const span = el.querySelector<HTMLElement>('[data-open-text]')
    if (span) span.textContent = text
  })
}

let headerScrollBound = false
function syncHeaderHeight() {
  const h = document.querySelector<HTMLElement>('[data-header]')?.offsetHeight ?? 72
  document.documentElement.style.setProperty('--header-h', `${h}px`)
}
function initHeaderScroll() {
  syncHeaderHeight()
  if (headerScrollBound) return
  headerScrollBound = true
  const onScroll = () => document.querySelector<HTMLElement>('[data-header]')?.classList.toggle('is-scrolled', window.scrollY > 8)
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', syncHeaderHeight, { passive: true })
}

let revealObserver: IntersectionObserver | null = null
function initReveals() {
  const targets = document.querySelectorAll<HTMLElement>('.reveal')
  revealObserver?.disconnect()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach(target => target.classList.add('is-visible'))
    return
  }

  revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver?.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px' },
  )
  targets.forEach(target => revealObserver!.observe(target))
}

let menuSpyObserver: IntersectionObserver | null = null
function initMenuScrollspy() {
  menuSpyObserver?.disconnect()
  menuSpyObserver = null
  const nav = document.querySelector<HTMLElement>('.menu-jump')
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.menu-jump a[href^="#"]'))
  const sections = Array.from(document.querySelectorAll<HTMLElement>('.menu-cat[id]'))
  if (!nav || !links.length || !sections.length) return

  const linkById = new Map(links.map(a => [a.getAttribute('href')!.slice(1), a]))
  let currentId = ''

  const setActive = (id: string, syncStrip = true) => {
    if (!id || id === currentId) return
    currentId = id
    links.forEach(a => {
      const active = a.getAttribute('href') === `#${id}`
      a.classList.toggle('is-active', active)
      if (active) a.setAttribute('aria-current', 'true')
      else a.removeAttribute('aria-current')
    })
    if (syncStrip && nav.scrollWidth > nav.clientWidth) {
      const activeLink = linkById.get(id)
      if (activeLink) {
        const targetLeft = activeLink.offsetLeft - (nav.clientWidth - activeLink.offsetWidth) / 2
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        nav.scrollTo({ left: Math.max(0, targetLeft), behavior: reduced ? 'auto' : 'smooth' })
      }
    }
  }

  setActive(sections[0].id, false)

  links.forEach(a => {
    a.addEventListener('click', () => setActive(a.getAttribute('href')!.slice(1), false))
  })

  const visible = new Set<string>()
  menuSpyObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target.id)
        else visible.delete(entry.target.id)
      })
      const firstVisible = sections.find(s => visible.has(s.id))
      if (firstVisible) setActive(firstVisible.id)
    },
    { rootMargin: '-18% 0px -65% 0px', threshold: 0 },
  )
  sections.forEach(s => menuSpyObserver!.observe(s))
}

let logoIntroPlayed = false
function initLogoIntro() {
  if (logoIntroPlayed) return
  logoIntroPlayed = true
  const logo = document.querySelector<HTMLElement>('.brand img')
  if (!logo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  logo.classList.add('logo-intro')
  logo.addEventListener('animationend', () => logo.classList.remove('logo-intro'), { once: true })
}

let renderedPath = normalizePath(window.location.pathname)

function render(options: { scrollToTop?: boolean } = {}) {
  app.classList.add('is-transitioning')
  const path = normalizePath(window.location.pathname)
  renderedPath = path
  const { lang, route } = parseRoute(path)
  const renderPage = routes[route] ?? notFoundPage
  app.innerHTML = renderPage(lang)
  app.dataset.route = path
  document.body.className = `route-${route === '/' ? 'home' : route.replaceAll('/', '-')} lang-${lang}`
  updateMeta(route, lang)
  initMobileMenu()
  initOpenStatus()
  initHeaderScroll()
  initReveals()
  initMenuScrollspy()
  initCateringCalculator()
  if (options.scrollToTop !== false) window.scrollTo({ top: 0, behavior: 'instant' })
  requestAnimationFrame(() => app.classList.remove('is-transitioning'))
}

document.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href]')
  if (!link) return
  const url = new URL(link.href, window.location.href)
  if (url.origin !== window.location.origin || link.target === '_blank' || url.hash) return
  const target = normalizePath(url.pathname)
  if (!(parseRoute(target).route in routes)) return
  event.preventDefault()
  if (target === normalizePath(window.location.pathname)) return
  window.history.pushState({}, '', url.pathname)
  render()
})

// Een ankerlink (#menu-2) geeft ook een popstate, maar de pagina blijft dezelfde: dan niet opnieuw opbouwen
window.addEventListener('popstate', () => {
  if (normalizePath(window.location.pathname) === renderedPath) return
  render()
})

const initialPath = normalizePath(window.location.pathname)
if (app.dataset.route === initialPath) {
  const initial = parseRoute(initialPath)
  updateMeta(initial.route, initial.lang)
  initMobileMenu()
  initOpenStatus()
  initHeaderScroll()
  initReveals()
  initMenuScrollspy()
  initCateringCalculator()
} else {
  render({ scrollToTop: false })
}
initLogoIntro()
