import {
  cateringDesserts,
  cateringMenus,
  cateringMenusEn,
  menuSections,
  menuSectionsEn,
  storyParagraphs,
  storyParagraphsEn,
} from './data'
import { cateringCalculatorMarkup } from './catering-calc'
import { altLang, formatPrice, makeT, routePath, type Lang } from './lang'

const B = import.meta.env.BASE_URL.replace(/\/$/, '')

const MAPS = 'https://maps.app.goo.gl/E3LDdzzXj1v4bcmn7'
const TEL = 'tel:+31203704231'
const MAIL = 'madeswarungamsterdam@gmail.com'
const UBER = 'https://www.ubereats.com/nl/store/mades-warung-amsterdam-zuid/CmxJIPsET4O4yfTZzgu-jg'

const tr = (lang: Lang) => ({
  t: makeT(lang),
  L: (route: string) => `${B}${routePath(lang, route)}`,
  px: (price: string) => formatPrice(price, lang),
})

const localizedMenu = (lang: Lang) =>
  lang === 'nl'
    ? menuSections
    : menuSections.map((section, i) => {
        const en = menuSectionsEn[i]
        return {
          title: en.title,
          note: en.note,
          items: section.items.map((item, j) => ({
            name: en.items[j]?.name ?? item.name,
            price: item.price,
            description: en.items[j]?.description,
          })),
        }
      })

const localizedCateringMenus = (lang: Lang) =>
  lang === 'nl' ? cateringMenus : cateringMenus.map((menu, i) => ({ ...menu, ...cateringMenusEn[i] }))

type Img = { name: string; alt: string; sizes?: string; priority?: boolean; eager?: boolean; cls?: string }

const PORTRAIT = { w: 1600, h: 2413 }
const LANDSCAPE = { w: 1600, h: 1061 }
const landscapes = new Set(['bainmarie-color', 'vitrine-color', 'team-counter', 'interior-view', 'terrace-sign', 'team-facade', 'staff-smile', 'family-close'])

function img({ name, alt, sizes = '(max-width: 760px) 100vw, 50vw', priority = false, eager = false, cls = '' }: Img) {
  const d = landscapes.has(name) ? LANDSCAPE : PORTRAIT
  const loadingAttr = priority ? 'fetchpriority="high"' : eager ? '' : 'loading="lazy"'
  return `<img${cls ? ` class="${cls}"` : ''} src="${B}/assets/photos/${name}.webp" srcset="${B}/assets/photos/${name}-sm.webp 800w, ${B}/assets/photos/${name}.webp 1600w" sizes="${sizes}" alt="${alt}" width="${d.w}" height="${d.h}" ${loadingAttr} decoding="async" />`
}
function heroFigureClass(name: string) {
  return landscapes.has(name) ? 'page-hero-photo is-landscape' : 'page-hero-photo'
}

const navItems = (lang: Lang): [string, string][] => {
  const t = makeT(lang)
  return [
    ['Menu', '/menu'],
    [t('Ons verhaal', 'Our story'), '/our-story'],
    ['Catering', '/catering'],
    [t('Werken bij', 'Jobs'), '/jobs'],
    ['Contact', '/contact'],
  ]
}

const navLinks = (active: string, lang: Lang) =>
  navItems(lang)
    .map(([label, route]) => `<a href="${B}${routePath(lang, route)}" ${active === route ? 'aria-current="page"' : ''}>${label}</a>`)
    .join('')

const langSwitch = (activePath: string, lang: Lang) => {
  const other = altLang(lang)
  const route = activePath || '/'
  return `<a class="lang-switch" href="${B}${routePath(other, route)}" lang="${other}" hreflang="${other}" aria-label="${other === 'en' ? 'English version' : 'Nederlandse versie'}">${other.toUpperCase()}</a>`
}

export function header(activePath: string, lang: Lang = 'nl') {
  const { t, L } = tr(lang)
  const openText = t('Wo t/m ma · 12:00–20:00', 'Wed–Mon · 12:00–20:00')
  return `
    <a class="skip-link" href="#main">${t('Naar de inhoud', 'Skip to content')}</a>
    <header class="site-header" data-header>
      <a class="brand" href="${L('/')}" aria-label="Made's Warung Amsterdam, home">
        <img src="${B}/assets/mades-logo.png" width="108" height="74" alt="" />
      </a>
      <nav class="desktop-nav" aria-label="${t('Hoofdnavigatie', 'Main navigation')}">${navLinks(activePath, lang)}</nav>
      ${langSwitch(activePath, lang)}
      <p class="open-status"><span class="dot" aria-hidden="true"></span><span data-open-text>${openText}</span></p>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav">Menu</button>
      <nav class="mobile-nav" id="mobile-nav" aria-label="${t('Mobiele navigatie', 'Mobile navigation')}" hidden>
        <a href="${L('/')}" ${activePath === '/' ? 'aria-current="page"' : ''}>Home</a>
        ${navLinks(activePath, lang)}
        <p class="open-status open-status-mobile"><span class="dot" aria-hidden="true"></span><span data-open-text>${openText}</span></p>
      </nav>
    </header>
  `
}

export function footer(lang: Lang = 'nl') {
  const { t } = tr(lang)
  return `
    <footer class="site-footer">
      <div class="footer-top">
        <p class="footer-sign">Selamat <em>makan.</em></p>
        <a class="btn btn-sun" href="${MAPS}" target="_blank" rel="noopener noreferrer">${t('Route naar de warung', 'Directions to the warung')}</a>
      </div>
      <div class="footer-grid">
        <div>
          <h2>${t('Adres', 'Address')}</h2>
          <a href="${MAPS}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3<br>1075 NB Amsterdam</a>
        </div>
        <div>
          <h2>Open</h2>
          <p>${t('Woensdag t/m maandag<br>12:00–20:00<br>Dinsdag gesloten', 'Wednesday to Monday<br>12:00–20:00<br>Closed on Tuesday')}</p>
        </div>
        <div>
          <h2>Contact</h2>
          <a href="${TEL}">020 370 42 31</a>
          <a href="mailto:${MAIL}">${t('E-mail ons', 'Email us')}</a>
          <a href="https://www.instagram.com/madeswarungamsterdam/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <div>
          <h2>${t("Pagina's", 'Pages')}</h2>
          ${navItems(lang).map(([l, route]) => `<a href="${B}${routePath(lang, route)}">${l}</a>`).join('')}
        </div>
      </div>
      <div class="footer-bottom">
        <span>© Made's Warung Amsterdam</span>
        <span>${t('Geen reserveringen, loop gerust binnen.', 'No reservations, just walk in.')}</span>
        <span>${t("Foto's", 'Photos')}: <a href="https://kayadelarambeljephotography.pixieset.com/" target="_blank" rel="noopener noreferrer">Kaya de la Rambelje</a></span>
      </div>
    </footer>
  `
}

function shell(lang: Lang, path: string, content: string, pageClass = '') {
  return `${header(path, lang)}<main id="main" tabindex="-1" class="${pageClass}">${content}</main>${footer(lang)}`
}

const dishes = ['Ayam Betutu', 'Daging Rendang', 'Saté Lilit', 'Gado Gado', 'Nasi Kuning', 'Sambal goreng telor', 'Soto Ayam', 'Pisang Goreng', 'Spekkoek', 'Tempé']
const marquee = () => `
  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      ${[0, 1].map(() => `<span>${dishes.map(d => `${d}<i>✦</i>`).join('')}</span>`).join('')}
    </div>
  </div>`

export function homePage(lang: Lang = 'nl') {
  const { t, L, px } = tr(lang)
  return shell(lang, '/', `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">${t(`Authentiek Balinees-Indonesisch · Amsterdam-Zuid`, `Authentic Balinese-Indonesian · Amsterdam South`)}</p>
        <h1>${t(`Bali, <em>opgeschept</em> in Amsterdam.`, `Bali, <em>served up</em> in Amsterdam.`)}</h1>
        <p class="hero-lead">${t(`Huisgemaakte bumbu's, verse ingrediënten en familierecepten uit Kuta. Kies aan de toonbank, eet bij ons of neem mee.`, `Homemade bumbu (spice pastes), fresh ingredients and family recipes from Kuta. Choose at the counter, eat in or take away.`)}</p>
        <ul class="service-tags" aria-label="Services"><li>Take-away</li><li>${t(`Eten bij ons`, `Dine in`)}</li><li><a href="${UBER}" target="_blank" rel="noopener noreferrer">${t(`Bezorging via Uber Eats`, `Delivery via Uber Eats`)}</a></li><li>Catering</li></ul>
        <div class="hero-actions">
          <a class="btn btn-ink" href="${L('/menu')}">${t(`Bekijk het menu`, `View the menu`)}</a>
          <a class="btn btn-line" href="${MAPS}" target="_blank" rel="noopener noreferrer">${t('Route', 'Directions')}</a>
        </div>
        <dl class="hero-facts">
          <div><dt>Open</dt>${t(`<dd>12:00–20:00<br>Dinsdag gesloten</dd>`, `<dd>12:00–20:00<br>Closed on Tuesday</dd>`)}</div>
          <div><dt>${t('Adres', 'Address')}</dt><dd><a href="${MAPS}" target="_blank" rel="noopener noreferrer">Cornelis<br>Krusemanstraat 3</a></dd></div>
          <div><dt>${t('Bestellen', 'Order')}</dt><dd><a href="${TEL}">020 370 42 31</a></dd></div>
        </dl>
      </div>
      <div class="hero-media">
        <figure class="hero-main">${img({ name: 'plate-styled', alt: t("Nasi campur met saté lilit, rendang, groenten en sambal op een houten tafel", "Nasi campur with sate lilit, rendang, vegetables and sambal on a wooden table"), sizes: '(max-width: 900px) 100vw, 42vw', priority: true })}</figure>
        <figure class="hero-inset">${img({ name: 'chef-counter', alt: t("Kok achter de vitrine van Made's Warung", "Cook behind the display counter at Made's Warung"), sizes: '(max-width: 900px) 45vw, 18vw', eager: true })}</figure>
      </div>
    </section>

    ${marquee()}

    <section class="how section">
      <figure class="how-photo reveal">${img({ name: 'bainmarie-color', alt: t("Vitrine vol kleurrijke Balinese gerechten", "Display counter full of colourful Balinese dishes"), sizes: '100vw' })}</figure>
    </section>

    <section class="signatures section">
      <figure class="sig-photo reveal">${img({ name: 'wok', alt: t("Rendang wordt geroerd in een grote wok", "Rendang being stirred in a large wok"), sizes: '(max-width: 900px) 100vw, 45vw' })}</figure>
      <div class="sig-list">
        <p class="eyebrow reveal">${t(`Begin met de klassiekers`, `Start with the classics`)}</p>
        <h2 class="reveal">${t(`Wat je <em>moet</em> proeven.`, `What you <em>must</em> taste.`)}</h2>
        <ul>
          <li class="reveal"><div><h3>Ayam Betutu</h3><p>${t(`Balinese kip met 27 verschillende specerijen.`, `Balinese chicken with 27 different spices.`)}</p></div><strong>${px('€ 3,75')} <small>/100 g</small></strong></li>
          <li class="reveal"><div><h3>${t('Nasi Campur Speciaal', 'Nasi Campur Special')}</h3><p>${t(`Twee soorten vlees, twee groenten en sambal goreng telor.`, `Two meats, two vegetables and sambal goreng telor.`)}</p></div><strong>${px('€ 19,50')}</strong></li>
          <li class="reveal"><div><h3>Saté Lilit</h3><p>${t(`Balinese kipsaté met citroengras, kokos en limoen.`, `Balinese chicken satay with lemongrass, coconut and lime.`)}</p></div><strong>${px('€ 2,50')} <small>${t('/stuk', '/stick')}</small></strong></li>
          <li class="reveal"><div><h3>Gado Gado</h3><p>${t(`Vegetarische groenteschotel met huisgemaakte pindasaus.`, `Vegetarian vegetable platter with homemade peanut sauce.`)}</p></div><strong>${px('€ 10,50')}</strong></li>
          <li class="reveal"><div><h3>Soto Ayam</h3><p>${t(`Kippensoep met mihoen, taugé en ei.`, `Chicken soup with rice noodles, beansprouts and egg.`)}</p></div><strong>${px('€ 9,50')}</strong></li>
        </ul>
        <a class="link-arrow reveal" href="${L('/menu')}">${t(`Volledig menu`, `Full menu`)} <span aria-hidden="true">→</span></a>
      </div>
    </section>

    <section class="gallery section" aria-labelledby="gallery-title">
      <div class="gallery-head reveal">
        <p class="eyebrow">${t(`Binnen bij Made's`, `Inside Made's`)}</p>
        <h2 id="gallery-title">${t(`Een klein stukje <em>Kuta</em> in Zuid.`, `A little piece of <em>Kuta</em> in Amsterdam South.`)}</h2>
        <p>${t(`Een zitje aan het raam, vers sap, Balinese kunst aan de muur en in de keuken altijd een wok die staat te sissen.`, `A seat by the window, fresh juice, Balinese art on the walls and in the kitchen always a wok sizzling away.`)}</p>
      </div>
      <div class="gallery-grid">
        <figure class="g1 reveal">${img({ name: 'window-seats', alt: t("Zitje aan het raam met planten en Balinese kunst", "Window seat with plants and Balinese art"), sizes: '(max-width: 760px) 50vw, 30vw' })}</figure>
        <figure class="g2 reveal">${img({ name: 'juice-bottles', alt: t("Flesjes jamu en een glas sap aan het raam", "Bottles of jamu and a glass of juice by the window"), sizes: '(max-width: 760px) 50vw, 22vw' })}</figure>
        <figure class="g3 reveal">${img({ name: 'interior-view', alt: t("Binnen bij Made's Warung met uitzicht op het terras", "Inside Made's Warung with a view of the terrace"), sizes: '(max-width: 760px) 100vw, 45vw' })}</figure>
        <figure class="g4 reveal">${img({ name: 'es2', alt: t("Koud dessert in een glas, naast een vaasje gipskruid", "Cold dessert in a glass next to a small vase of baby's breath"), sizes: '(max-width: 760px) 50vw, 22vw' })}</figure>
        <figure class="g5 reveal">${img({ name: 'dining-room', alt: t("De lichte eetzaal met rotan stoelen en Balinese schilderijen", "The light dining room with rattan chairs and Balinese paintings"), sizes: '(max-width: 760px) 50vw, 22vw' })}</figure>
      </div>
    </section>

    <section class="terrace-band" aria-labelledby="terrace-title">
      <figure class="terrace-photo">${img({ name: 'terrace-sign', alt: t("Vol terras onder de rode parasols voor het uithangbord van Made's Warung", "Busy terrace under the red parasols in front of the Made's Warung sign"), sizes: '100vw' })}</figure>
      <div class="terrace-card reveal">
        <p class="eyebrow">${t(`Ons terras`, `Our terrace`)}</p>
        <h2 id="terrace-title">${t(`Rode parasols, <em>zon</em> en sambal.`, `Red parasols, <em>sun</em> and sambal.`)}</h2>
        <p>${t(`Bij mooi weer eet je buiten op ons terras aan de Cornelis Krusemanstraat. Wie het eerst komt, die het eerst maalt.`, `When the weather is nice you can eat outside on our terrace on Cornelis Krusemanstraat. First come, first served.`)}</p>
      </div>
    </section>

    <section class="story-band">
      <div class="story-band-inner section">
        <div class="story-year reveal" aria-hidden="true" role="presentation"><svg viewBox="0 0 400 110" width="100%"><text x="0" y="95" font-size="120" fill="currentColor">1973</text></svg></div>
        <div class="story-band-copy reveal">
          <p class="eyebrow">${t(`Ons verhaal</p>`, `Our story</p>`)}
          <h2>${t(`Van een kraampje in Kuta naar de <em>Cornelis Krusemanstraat.</em>`, `From a stall in Kuta to <em>Cornelis Krusemanstraat.</em>`)}</h2>
          <p>${t(`Peter reed in 1973 met de auto van Amsterdam naar Bali en ontmoette Made in de warung van haar familie. Inmiddels telt Made's Warung vijf vestigingen op Bali — en met Kuswati en Bagus Sanou één kleine warung in Amsterdam.`, `In 1973 Peter drove from Amsterdam to Bali and met Made in her family's warung. Today Made's Warung has five locations in Bali — and, with Kuswati and Bagus Sanou, one small warung in Amsterdam.`)}</p>
          <a class="link-arrow" href="${L('/our-story')}">${t(`Lees het hele verhaal`, `Read the full story`)} <span aria-hidden="true">→</span></a>
        </div>
        <figure class="story-band-photo reveal">${img({ name: 'family-door', alt: t("De familie achter Made's Warung Amsterdam in de deuropening", "The family behind Made's Warung Amsterdam in the doorway"), sizes: '(max-width: 900px) 100vw, 34vw' })}</figure>
      </div>
    </section>

    <section class="catering-strip section">
      <div class="catering-strip-copy reveal">
        <p class="eyebrow">${t(`Catering vanaf 20 personen`, `Catering from 20 people`)}</p>
        <h2>${t(`De warung <em>bij jou</em> op tafel.`, `The warung <em>at your table.</em>`)}</h2>
        <p>${t(`Warm geleverd in rechauds, door ons klaargezet en de volgende dag weer opgehaald.`, `Delivered hot in chafing dishes, set up by us and collected again the next day.`)}</p>
        <a class="btn btn-ink" href="${L('/catering')}">${t(`Bekijk cateringmenu's`, `View catering menus`)}</a>
      </div>
      <ul class="catering-prices reveal">
        ${localizedCateringMenus(lang).map(m => `<li><span>${m.title}</span><strong>${px(m.price)}</strong><small>${t(`p.p., incl. levering`, `per person, incl. delivery`)}</small></li>`).join('')}
      </ul>
    </section>

    <section class="visit section">
      <figure class="visit-photo reveal">${img({ name: 'team-facade', alt: t("Het team van Made's Warung voor de gevel, met het logo-uithangbord op de ramen", "The Made's Warung team in front of the façade, with the logo sign on the windows"), sizes: '(max-width: 900px) 100vw, 55vw' })}</figure>
      <div class="visit-copy reveal">
        <p class="eyebrow">${t(`Kom langs</p>`, `Come by</p>`)}
        <h2>${t(`Loop binnen, kies aan de <em>toonbank.</em>`, `Walk in and choose at the <em>counter.</em>`)}</h2>
        <p>${t(`Wij zijn een kleinschalig Indonesisch afhaalrestaurant. Omdat we gelimiteerde plekken hebben, nemen we geen reserveringen aan.`, `We are a small Indonesian takeaway restaurant. As seating is limited, we do not take reservations.`)}</p>
        <dl>
          <div><dt>${t('Adres', 'Address')}</dt><dd><a href="${MAPS}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3, 1075 NB Amsterdam</a></dd></div>
          <div><dt>Open</dt>${t(`<dd>Woensdag t/m maandag, 12:00–20:00</dd>`, `<dd>Wednesday to Monday, 12:00–20:00</dd>`)}</div>
          <div><dt>${t('Dicht', 'Closed')}</dt><dd>${t('Dinsdag', 'Tuesday')}</dd></div>
          <div><dt>${t('Bellen', 'Call')}</dt><dd><a href="${TEL}">020 370 42 31</a></dd></div>
        </dl>
      </div>
    </section>
  `, 'home-page')
}

export function menuPage(lang: Lang = 'nl') {
  const { t, L, px } = tr(lang)
  const sections = localizedMenu(lang)
  const totalItems = sections.reduce((n, s) => n + s.items.length, 0)
  const prices = sections.flatMap(s => s.items.map(it => it.price)).filter(Boolean).map(p => parseFloat(p!.replace('€', '').replace(',', '.').trim()))
  const min = Math.min(...prices).toFixed(2).replace('.', ',')
  const max = Math.max(...prices).toFixed(2).replace('.', ',')
  return shell(lang, '/menu', `
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">${t(`Dagelijks vers bereid`, `Freshly made every day`)}</p>
        <h1>${t(`Ons <em>menu</em>`, `Our <em>menu</em>`)}</h1>
        <p>${t(`Van Nasi Campur tot Balinese streetfood. Kies aan de toonbank wat bij je past.`, `From Nasi Campur to Balinese street food. Choose at the counter what suits you.`)}</p>
        <dl class="menu-facts">
          <div><dt>${t('Op de kaart', 'On the menu')}</dt><dd>${sections.length} ${t('categorieën', 'categories')} · ${totalItems} ${t('gerechten', 'dishes')}</dd></div>
          <div><dt>${t('Prijzen', 'Prices')}</dt><dd>${px('€ ' + min)} – ${px('€ ' + max)}</dd></div>
          <div><dt>${t('Bestellen', 'Order')}</dt><dd>Take-away · ${t(`Eten bij ons`, `Dine in`)} · <a href="${UBER}" target="_blank" rel="noopener noreferrer">Uber Eats ↗</a></dd></div>
        </dl>
      </div>
      <figure class="page-hero-photo">${img({ name: 'plate-nasi-campur', alt: t("Nasi campur met rendang, saté lilit, sambal en huisgemaakte sides op een houten tafel", "Nasi campur with rendang, sate lilit, sambal and homemade sides on a wooden table"), sizes: '(max-width: 900px) 100vw, 55vw', priority: true })}</figure>
    </section>
    <section class="menu-layout section">
      <aside class="menu-side">
        <nav class="menu-jump" aria-label="${t(`Menucategorieën`, `Menu categories`)}">
          <p class="menu-jump-head">${t('Op de kaart', 'On the menu')}</p>
          ${sections.map((s, i) => `<a href="#menu-${i}"><span>${s.title}</span><small>${s.items.length}</small></a>`).join('')}
        </nav>
        <div class="menu-side-card">
          <p class="menu-side-card-title">${t(`Aan de toonbank`, `At the counter`)}</p>
          <p>${t(`Kies los per 100 gram (€ 2,75–€ 4,75) of als complete Nasi Campur (€ 16,50–€ 32,50). Dagverse, huisgemaakte bumbu's, zonder chemische smaakversterkers.`, `Choose by the 100 grams (€2.75–€4.75) or as a complete Nasi Campur (€16.50–€32.50). Freshly made daily, homemade bumbu, no chemical flavour enhancers.`)}</p>
          <p class="menu-side-card-contact">${t(`Vragen? <a`, `Questions? <a`)} href="${TEL}">020 370 42 31</a></p>
        </div>
        <div class="menu-side-card menu-side-card--cater">
          <p class="menu-side-card-title">${t(`Groep vanaf 20 personen?`, `Group of 20 or more?`)}</p>
          <p>${t(`Wij verzorgen ook warme Balinese catering op locatie, incl. levering en opbouw.`, `We also provide hot Balinese catering on location, including delivery and set-up.`)}</p>
          <a class="menu-side-card-link" href="${L('/catering')}">${t(`Bekijk catering →`, `View catering →`)}</a>
        </div>
      </aside>
      <div class="menu-sections">
        ${sections.map((s, i) => {
          const compact = s.items.every(it => !it.description)
          const per100 = s.note && /per 100 gram/.test(s.note)
          return `
          <section class="menu-cat reveal${compact ? ' menu-cat--compact' : ''}" id="menu-${i}">
            <header><h2>${s.title}</h2>${s.note ? `<p class="${per100 ? 'menu-cat-note menu-cat-note--price' : 'menu-cat-note'}">${s.note}</p>` : ''}</header>
            <ul>
              ${s.items.map(it => `<li><div class="mi-row"><h3>${it.name}</h3>${it.price ? `<span class="mi-dots" aria-hidden="true"></span><strong>${px(it.price)}</strong>` : ''}</div>${it.description ? `<p>${it.description}</p>` : ''}</li>`).join('')}
            </ul>
          </section>`
        }).join('')}
        <div class="menu-disclaimer">
          <p>${t(`Prijzen en beschikbaarheid kunnen wijzigen.`, `Prices and availability may change.`)}</p>
          <p>${t(`Vraag ons team naar allergenen en de gerechten van vandaag — <a`, `Ask our team about allergens and today's dishes — <a`)} href="${TEL}">020 370 42 31</a>.</p>
        </div>
      </div>
    </section>
  `, 'inner-page')
}

export function storyPage(lang: Lang = 'nl') {
  const { t } = tr(lang)
  const story = lang === 'en' ? storyParagraphsEn : storyParagraphs
  return shell(lang, '/our-story', `
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">${t(`Ons verhaal · sinds 1973`, `Our story · since 1973`)}</p>
        <h1>${t(`Geboren op Bali. <em>Thuis</em> in Amsterdam.`, `Born in Bali. <em>At home</em> in Amsterdam.`)}</h1>
      </div>
      <figure class="page-hero-photo">${img({ name: 'red-umbrella', alt: t("Rode Balinese payung voor het raam", "Red Balinese payung (ceremonial umbrella) in the window"), sizes: '(max-width: 900px) 100vw, 45vw', priority: true })}</figure>
    </section>
    <article class="long-story section">
      <p class="story-lead reveal">${story[0]}</p>
      <div class="story-cols">
        <div class="prose reveal">${story.slice(1, 3).map(p => `<p>${p}</p>`).join('')}</div>
        <figure class="reveal is-landscape">${img({ name: 'family-close', alt: t("De familie achter Made's Warung lachend in de deuropening van de zaak", "The family behind Made's Warung smiling in the doorway of the restaurant"), sizes: '(max-width: 900px) 100vw, 40vw' })}</figure>
      </div>
      <blockquote class="reveal"><p>${t(`“Een tafel voor één of twee bestaat daar <em>niet.</em>”`, `“A table for one or two does not <em>exist</em> there.”`)}</p></blockquote>
      <div class="story-cols reverse">
        <figure class="reveal">${img({ name: 'team-front', alt: t("Het team van Made's Warung voor de zaak", "The Made's Warung team in front of the restaurant"), sizes: '(max-width: 900px) 100vw, 40vw' })}</figure>
        <div class="prose reveal">${story.slice(3).map(p => `<p>${p}</p>`).join('')}<p class="sign">Selamat makan.</p></div>
      </div>
    </article>
  `, 'inner-page')
}

export function cateringPage(lang: Lang = 'nl') {
  const { t, px } = tr(lang)
  return shell(lang, '/catering', `
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">${t(`Vanaf 20 personen`, `From 20 people`)}</p>
        <h1>${t(`Balinese catering, <em>warm</em> bezorgd.`, `Balinese catering, <em>delivered</em> hot.`)}</h1>
        <p>${t(`Wij brengen alles warm in rechauds, zetten het voor je klaar en halen de materialen de volgende dag weer op.`, `We bring everything hot in chafing dishes, set it up for you and collect the materials again the next day.`)}</p>
        <a class="btn btn-ink" href="mailto:${MAIL}${t(`?subject=Cateringaanvraag`, `?subject=Catering%20request`)}">${t(`Vraag catering aan`, `Request catering`)}</a>
      </div>
      <div class="page-hero-photo cater-pair">
        <figure>${img({ name: 'catering-locatie-1', alt: t("Rechauds met warme gerechten opgesteld op een eiland in een lichte keuken met glazen dak", "Chafing dishes with hot dishes set up on an island in a bright kitchen with a glass roof"), sizes: '(max-width: 900px) 50vw, 28vw', priority: true })}</figure>
        <figure>${img({ name: 'catering-locatie-2', alt: t("Zes rechauds met curry's en groenten op een werkblad, met lepels en borden ernaast", "Six chafing dishes with curries and vegetables on a worktop, with spoons and plates beside them"), sizes: '(max-width: 900px) 50vw, 28vw', priority: true })}</figure>
      </div>
    </section>
    <section class="cater-photos section">
      <figure class="reveal">${img({ name: 'catering-rechauds', alt: t("Rechauds met deksels en stapels borden op een aanrecht, klaar voor een cateringopdracht", "Chafing dishes with lids and stacks of plates on a counter, ready for a catering job"), sizes: '(max-width: 900px) 100vw, 90vw' })}</figure>
    </section>
    <section class="section">
      <h2 class="section-title reveal">Catering <em>menu.</em></h2>
      <p class="section-sub reveal">${t(`Alle prijzen zijn inclusief levering op locatie in rechauds.`, `All prices include delivery on location in chafing dishes.`)}</p>
      <div class="cater-grid">
        ${localizedCateringMenus(lang).map(m => `<article class="cater-card reveal"><p class="cater-name">${m.title}</p><p class="cater-price">${px(m.price)}<small>${t(` p.p.</small>`, `  per person</small>`)}</p><p>${m.text}</p><p class="cater-extras">${m.extras}</p></article>`).join('')}
      </div>
      <div class="cater-dessert reveal">
        ${t(`<h3>Toetjes</h3>`, `<h3>Desserts</h3>`)}
        <ul>${cateringDesserts.map(d => `<li><span>${d.name}</span><strong>${px(d.price)}</strong></li>`).join('')}</ul>
      </div>
      ${cateringCalculatorMarkup(lang)}
      <div class="cater-notes reveal">
        <h2>${t(`Meer informatie`, `More information`)}</h2>
        <div class="cater-info">
          <p>${t(`Voor groepen vanaf 20 personen verzorgen wij Balinese en Indonesische catering op locatie. We brengen alles warm in rechauds en zetten het klaar zodat iedereen zelf kan opscheppen — optioneel met borden en bestek. Zodra alles klaarstaat, gaan wij weer weg.`, `For groups of 20 or more we provide Balinese and Indonesian catering on location. We bring everything hot in chafing dishes and set it up so everyone can help themselves — optionally with plates and cutlery. As soon as everything is ready, we leave.`)}</p>
          <p>${t(`We laten kratten achter waarin de borden en het bestek terug kunnen, en halen die de volgende dag op een passend tijdstip weer op. Afwassen is niet nodig.`, `We leave crates for the plates and cutlery and collect them again the next day at a convenient time. No washing up needed.`)}</p>
          <p>${t(`Betaling voor de catering dient in zijn geheel vooraf te zijn voldaan.`, `Payment for the catering must be made in full in advance.`)}</p>
        </div>
        <div class="cater-cta"><p>${t(`Meer vragen?`, `More questions?`)}</p><a class="btn btn-sun" href="mailto:${MAIL}${t(`?subject=Cateringaanvraag`, `?subject=Catering%20request`)}">${MAIL}</a></div>
      </div>
    </section>
  `, 'inner-page')
}

export function contactPage(lang: Lang = 'nl') {
  const { t } = tr(lang)
  return shell(lang, '/contact', `
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">${t('Amsterdam-Zuid', 'Amsterdam South')}</p>
        <h1>${t(`Kom <em>langs.</em>`, `Come <em>by.</em>`)}</h1>
        <p>${t(`Geen reservering nodig. Kies je gerechten aan de toonbank, neem ze mee of eet bij ons.`, `No reservation needed. Choose your dishes at the counter, take them away or eat in.`)}</p>
        <dl class="contact-list">
          <div><dt>${t('Adres', 'Address')}</dt><dd><a href="${MAPS}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3<br>1075 NB Amsterdam</a></dd></div>
          <div><dt>Open</dt><dd>${t(`Woensdag t/m maandag, 12:00–20:00<br>Dinsdag gesloten`, `Wednesday to Monday, 12:00–20:00<br>Closed on Tuesday`)}</dd></div>
          <div><dt>Contact</dt><dd><a href="${TEL}">020 370 42 31</a><br><a href="mailto:${MAIL}">${MAIL}</a></dd></div>
          <div><dt>${t(`Volg ons`, `Follow us`)}</dt><dd><a href="https://www.instagram.com/madeswarungamsterdam/" target="_blank" rel="noopener noreferrer">@madeswarungamsterdam</a></dd></div>
        </dl>
      </div>
      <figure class="${heroFigureClass('team-facade')}">${img({ name: 'team-facade', alt: t("Het team van Made's Warung voor de gevel, met het logo-uithangbord op de ramen", "The Made's Warung team in front of the façade, with the logo sign on the windows"), sizes: '(max-width: 900px) 100vw, 45vw', priority: true })}</figure>
    </section>
    <section class="photo-strip photo-strip--two section" aria-label="${t("Sfeer bij Made's Warung", "Atmosphere at Made's Warung")}">
      <figure class="reveal">${img({ name: 'terrace-sign', alt: t("Vol terras onder de rode parasols voor het uithangbord van Made's Warung", "Busy terrace under the red parasols in front of the Made's Warung sign"), sizes: '(max-width: 760px) 100vw, 50vw' })}</figure>
      <figure class="reveal">${img({ name: 'bainmarie-color', alt: t("Vitrine vol kleurrijke Balinese gerechten", "Display counter full of colourful Balinese dishes"), sizes: '(max-width: 760px) 100vw, 50vw' })}</figure>
    </section>
  `, 'inner-page')
}

export function jobsPage(lang: Lang = 'nl') {
  const { t } = tr(lang)
  return shell(lang, '/jobs', `
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">${t('Werken bij ons', 'Join our team')}</p>
        <h1>${t(`Werk mee in <em>onze</em> warung.`, `Work in <em>our</em> warung.`)}</h1>
        <p>${t(`Wij zijn op zoek naar part- en fulltimers voor in de bediening. Ben jij gepassioneerd, leergierig en op zoek naar een leuke en leerzame (bij)baan? Dan zoeken wij jou!`, `We are looking for part-time and full-time staff for front of house. Are you passionate, eager to learn and looking for a fun and educational job? Then we are looking for you!`)}</p>
        <p>${t(`We zijn een klein familiebedrijf en zoeken mensen die hun input willen delen nu ons restaurant steeds drukker wordt. Enige affiniteit met de Indonesische keuken is een pré.`, `We are a small family business and are looking for people who want to share their input as our restaurant gets busier. Some affinity with Indonesian cuisine is a plus.`)}</p>
        <h2 class="jobs-sub">${t(`Wij bieden`, `We offer`)}</h2>
        <ul class="ticks"><li>${t(`Passend salaris`, `A fair salary`)}</li><li>${t(`Flexibele werkuren`, `Flexible working hours`)}</li><li>${t(`Een leuke, frisse werkomgeving`, `A fun, fresh working environment`)}</li></ul>
        <a class="btn btn-ink" href="mailto:${MAIL}?subject=${encodeURIComponent(t("Sollicitatie Made's Warung", "Job application Made's Warung"))}">${t(`Stuur ons een berichtje`, `Send us a message`)}</a>
        <p class="jobs-note">${t(`Vermeld je naam en iets over jezelf — we nemen zo snel mogelijk contact met je op.`, `Include your name and a few words about yourself — we will get back to you as soon as possible.`)}</p>
      </div>
      <figure class="${heroFigureClass('staff-smile')}">${img({ name: 'staff-smile', alt: t("Lachend teamlid van Made's Warung achter de toonbank", "Smiling Made's Warung team member behind the counter"), sizes: '(max-width: 900px) 100vw, 45vw', priority: true })}</figure>
    </section>
  `, 'inner-page')
}

export function notFoundPage(lang: Lang = 'nl') {
  const { t, L } = tr(lang)
  return shell(lang, '', `<section class="not-found section"><p class="eyebrow">404</p><h1>${t('Deze tafel is <em>leeg.</em>', 'This table is <em>empty.</em>')}</h1><p>${t('De pagina die je zoekt bestaat niet.', 'The page you are looking for does not exist.')}</p><a class="btn btn-ink" href="${L('/')}">${t('Terug naar home', 'Back to home')}</a></section>`, 'inner-page')
}
