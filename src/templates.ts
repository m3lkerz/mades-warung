import { cateringDesserts, cateringMenus, menuSections, storyParagraphs } from './data'
import { cateringCalculatorMarkup } from './catering-calc'

const B = import.meta.env.BASE_URL.replace(/\/$/, '')

const MAPS = 'https://maps.google.com/?q=Cornelis+Krusemanstraat+3+Amsterdam'
const TEL = 'tel:+31203704231'
const MAIL = 'madeswarungamsterdam@gmail.com'
const UBER = 'https://www.ubereats.com/nl/store/mades-warung-amsterdam-zuid/CmxJIPsET4O4yfTZzgu-jg'

type Img = { name: string; alt: string; sizes?: string; priority?: boolean; eager?: boolean; cls?: string }

const PORTRAIT = { w: 1600, h: 2413 }
const LANDSCAPE = { w: 1600, h: 1061 }
const landscapes = new Set(['bainmarie-color', 'vitrine-color', 'team-counter', 'interior-view', 'terrace-sign', 'counter', 'team-facade', 'staff-smile', 'family-close'])

function img({ name, alt, sizes = '(max-width: 760px) 100vw, 50vw', priority = false, eager = false, cls = '' }: Img) {
  const d = landscapes.has(name) ? LANDSCAPE : PORTRAIT
  const loadingAttr = priority ? 'fetchpriority="high"' : eager ? '' : 'loading="lazy"'
  return `<img${cls ? ` class="${cls}"` : ''} src="${B}/assets/photos/${name}.webp" srcset="${B}/assets/photos/${name}-sm.webp 800w, ${B}/assets/photos/${name}.webp 1600w" sizes="${sizes}" alt="${alt}" width="${d.w}" height="${d.h}" ${loadingAttr} decoding="async" />`
}
function heroFigureClass(name: string) {
  return landscapes.has(name) ? 'page-hero-photo is-landscape' : 'page-hero-photo'
}

const navItems = [
  ['Menu', '/menu'],
  ['Ons verhaal', '/our-story'],
  ['Catering', '/catering'],
  ['Werken bij', '/jobs'],
  ['Contact', '/contact'],
]

const navLinks = (active: string) =>
  navItems.map(([label, href]) => `<a href="${B}${href}" ${active === href ? 'aria-current="page"' : ''}>${label}</a>`).join('')

export function header(activePath: string) {
  return `
    <a class="skip-link" href="#main">Naar de inhoud</a>
    <header class="site-header" data-header>
      <a class="brand" href="${B}/" aria-label="Made's Warung Amsterdam, home">
        <img src="${B}/assets/mades-logo.png" width="108" height="74" alt="Made's Warung Amsterdam" />
      </a>
      <nav class="desktop-nav" aria-label="Hoofdnavigatie">${navLinks(activePath)}</nav>
      <p class="open-status"><span class="dot" aria-hidden="true"></span><span data-open-text>Wo t/m ma · 12:00–20:00</span></p>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav">Menu</button>
      <nav class="mobile-nav" id="mobile-nav" aria-label="Mobiele navigatie" hidden>
        <a href="${B}/" ${activePath === '/' ? 'aria-current="page"' : ''}>Home</a>
        ${navLinks(activePath)}
        <p class="open-status open-status-mobile"><span class="dot" aria-hidden="true"></span><span data-open-text>Wo t/m ma · 12:00–20:00</span></p>
      </nav>
    </header>
  `
}

export function footer() {
  return `
    <footer class="site-footer">
      <div class="footer-top">
        <p class="footer-sign">Selamat <em>makan.</em></p>
        <a class="btn btn-sun" href="${MAPS}" target="_blank" rel="noopener noreferrer">Route naar de warung</a>
      </div>
      <div class="footer-grid">
        <div>
          <h2>Adres</h2>
          <a href="${MAPS}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3<br>1075 NB Amsterdam</a>
        </div>
        <div>
          <h2>Open</h2>
          <p>Woensdag t/m maandag<br>12:00–20:00<br>Dinsdag gesloten</p>
        </div>
        <div>
          <h2>Contact</h2>
          <a href="${TEL}">020 370 42 31</a>
          <a href="mailto:${MAIL}">E-mail ons</a>
          <a href="https://www.instagram.com/madeswarungamsterdam/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <div>
          <h2>Pagina's</h2>
          ${navItems.map(([l, h]) => `<a href="${B}${h}">${l}</a>`).join('')}
        </div>
      </div>
      <div class="footer-bottom">
        <span>© Made's Warung Amsterdam</span>
        <span>Geen reserveringen, loop gerust binnen.</span>
        <span>Foto's: <a href="https://kayadelarambeljephotography.pixieset.com/" target="_blank" rel="noopener noreferrer">Kaya de la Rambelje</a></span>
      </div>
    </footer>
  `
}

function shell(path: string, content: string, pageClass = '') {
  return `${header(path)}<main id="main" class="${pageClass}">${content}</main>${footer()}`
}

const dishes = ['Ayam Betutu', 'Daging Rendang', 'Saté Lilit', 'Gado Gado', 'Nasi Kuning', 'Sambal goreng telor', 'Soto Ayam', 'Pisang Goreng', 'Spekkoek', 'Tempé']
const marquee = () => `
  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      ${[0, 1].map(() => `<span>${dishes.map(d => `${d}<i>✦</i>`).join('')}</span>`).join('')}
    </div>
  </div>`

export function homePage() {
  return shell('/', `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Authentiek Balinees-Indonesisch · Amsterdam-Zuid</p>
        <h1>Bali, <em>opgeschept</em> in Amsterdam.</h1>
        <p class="hero-lead">Huisgemaakte bumbu's, verse ingrediënten en familierecepten uit Kuta. Kies aan de toonbank, eet bij ons of neem mee.</p>
        <ul class="service-tags" aria-label="Services"><li>Take-away</li><li>Eten bij ons</li><li><a href="${UBER}" target="_blank" rel="noopener noreferrer">Bezorging via Uber Eats</a></li><li>Catering</li></ul>
        <div class="hero-actions">
          <a class="btn btn-ink" href="${B}/menu">Bekijk het menu</a>
          <a class="btn btn-line" href="${MAPS}" target="_blank" rel="noopener noreferrer">Route</a>
        </div>
        <dl class="hero-facts">
          <div><dt>Open</dt><dd>12:00–20:00<br>Dinsdag gesloten</dd></div>
          <div><dt>Adres</dt><dd>Cornelis<br>Krusemanstraat 3</dd></div>
          <div><dt>Bestellen</dt><dd><a href="${TEL}">020 370 42 31</a></dd></div>
        </dl>
      </div>
      <div class="hero-media">
        <figure class="hero-main">${img({ name: 'plate-styled', alt: "Nasi campur met saté lilit, rendang, groenten en sambal op een houten tafel", sizes: '(max-width: 900px) 100vw, 42vw', priority: true })}</figure>
        <figure class="hero-inset">${img({ name: 'chef-counter', alt: "Kok achter de vitrine van Made's Warung", sizes: '(max-width: 900px) 45vw, 18vw', eager: true })}</figure>
      </div>
    </section>

    ${marquee()}

    <section class="how section">
      <figure class="how-photo reveal">${img({ name: 'bainmarie-color', alt: "Vitrine vol kleurrijke Balinese gerechten", sizes: '100vw' })}</figure>
    </section>

    <section class="signatures section">
      <figure class="sig-photo reveal">${img({ name: 'plate-hand', alt: "Nasi campur met saté, rendang en sambal op een houten tafel, van boven gezien", sizes: '(max-width: 900px) 100vw, 45vw' })}</figure>
      <div class="sig-list">
        <p class="eyebrow reveal">Begin met de klassiekers</p>
        <h2 class="reveal">Wat je <em>moet</em> proeven.</h2>
        <ul>
          <li class="reveal"><div><h3>Ayam Betutu</h3><p>Balinese kip met 27 verschillende specerijen.</p></div><strong>€ 3,75 <small>/100 g</small></strong></li>
          <li class="reveal"><div><h3>Nasi Campur Speciaal</h3><p>Twee soorten vlees, twee groenten en sambal goreng telor.</p></div><strong>€ 19,50</strong></li>
          <li class="reveal"><div><h3>Saté Lilit</h3><p>Balinese kipsaté met citroengras, kokos en limoen.</p></div><strong>€ 2,50 <small>/stuk</small></strong></li>
          <li class="reveal"><div><h3>Gado Gado</h3><p>Vegetarische groenteschotel met huisgemaakte pindasaus.</p></div><strong>€ 10,50</strong></li>
          <li class="reveal"><div><h3>Soto Ayam</h3><p>Kippensoep met mihoen, taugé en ei.</p></div><strong>€ 9,50</strong></li>
        </ul>
        <a class="link-arrow reveal" href="${B}/menu">Volledig menu <span aria-hidden="true">→</span></a>
      </div>
    </section>

    <section class="gallery section" aria-labelledby="gallery-title">
      <div class="gallery-head reveal">
        <p class="eyebrow">Binnen bij Made's</p>
        <h2 id="gallery-title">Een klein stukje <em>Kuta</em> in Zuid.</h2>
        <p>Een zitje aan het raam, vers sap, Balinese kunst aan de muur en in de keuken altijd een wok die staat te sissen.</p>
      </div>
      <div class="gallery-grid">
        <figure class="g1 reveal">${img({ name: 'window-seats', alt: "Zitje aan het raam met planten en Balinese kunst", sizes: '(max-width: 760px) 50vw, 30vw' })}</figure>
        <figure class="g2 reveal">${img({ name: 'juice-bottles', alt: "Flesjes jamu en een glas sap aan het raam", sizes: '(max-width: 760px) 50vw, 22vw' })}</figure>
        <figure class="g3 reveal">${img({ name: 'interior-view', alt: "Binnen bij Made's Warung met uitzicht op het terras", sizes: '(max-width: 760px) 100vw, 45vw' })}</figure>
        <figure class="g4 reveal">${img({ name: 'wok', alt: "Rendang wordt geroerd in een grote wok", sizes: '(max-width: 760px) 50vw, 22vw' })}</figure>
        <figure class="g5 reveal">${img({ name: 'dining-room', alt: "De lichte eetzaal met rotan stoelen en Balinese schilderijen", sizes: '(max-width: 760px) 50vw, 22vw' })}</figure>
      </div>
    </section>

    <section class="terrace-band" aria-labelledby="terrace-title">
      <figure class="terrace-photo">${img({ name: 'terrace-sign', alt: "Vol terras onder de rode parasols voor het uithangbord van Made's Warung", sizes: '100vw' })}</figure>
      <div class="terrace-card reveal">
        <p class="eyebrow">Ons terras</p>
        <h2 id="terrace-title">Rode parasols, <em>zon</em> en sambal.</h2>
        <p>Bij mooi weer eet je buiten op ons terras aan de Cornelis Krusemanstraat. Wie het eerst komt, die het eerst maalt.</p>
      </div>
    </section>

    <section class="story-band">
      <div class="story-band-inner section">
        <div class="story-year reveal" aria-hidden="true" role="presentation"><svg viewBox="0 0 400 110" width="100%"><text x="0" y="95" font-size="120" fill="currentColor">1973</text></svg></div>
        <div class="story-band-copy reveal">
          <p class="eyebrow">Ons verhaal</p>
          <h2>Van een kraampje in Kuta naar de <em>Cornelis Krusemanstraat.</em></h2>
          <p>Peter reed in 1973 met de auto van Amsterdam naar Bali en ontmoette Made in de warung van haar familie. Inmiddels telt Made's Warung vijf vestigingen op Bali — en met Kuswati en Bagus Sanou één kleine warung in Amsterdam.</p>
          <a class="link-arrow" href="${B}/our-story">Lees het hele verhaal <span aria-hidden="true">→</span></a>
        </div>
        <figure class="story-band-photo reveal">${img({ name: 'family-door', alt: "De familie achter Made's Warung Amsterdam in de deuropening", sizes: '(max-width: 900px) 100vw, 34vw' })}</figure>
      </div>
    </section>

    <section class="catering-strip section">
      <div class="catering-strip-copy reveal">
        <p class="eyebrow">Catering vanaf 20 personen</p>
        <h2>De warung <em>bij jou</em> op tafel.</h2>
        <p>Warm geleverd in rechauds, door ons klaargezet en de volgende dag weer opgehaald.</p>
        <a class="btn btn-ink" href="${B}/catering">Bekijk cateringmenu's</a>
      </div>
      <ul class="catering-prices reveal">
        ${cateringMenus.map(m => `<li><span>${m.title}</span><strong>${m.price}</strong><small>p.p., incl. levering</small></li>`).join('')}
      </ul>
    </section>

    <section class="visit section">
      <figure class="visit-photo reveal">${img({ name: 'counter', alt: "De toonbank en vitrine van Made's Warung met krijtborden", sizes: '(max-width: 900px) 100vw, 55vw' })}</figure>
      <div class="visit-copy reveal">
        <p class="eyebrow">Kom langs</p>
        <h2>Loop binnen, kies aan de <em>toonbank.</em></h2>
        <p>Wij zijn een kleinschalig Indonesisch afhaalrestaurant. Omdat we gelimiteerde plekken hebben, nemen we geen reserveringen aan.</p>
        <dl>
          <div><dt>Adres</dt><dd><a href="${MAPS}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3, 1075 NB Amsterdam</a></dd></div>
          <div><dt>Open</dt><dd>Woensdag t/m maandag, 12:00–20:00</dd></div>
          <div><dt>Dicht</dt><dd>Dinsdag</dd></div>
          <div><dt>Bellen</dt><dd><a href="${TEL}">020 370 42 31</a></dd></div>
        </dl>
      </div>
    </section>
  `, 'home-page')
}

export function menuPage() {
  const totalItems = menuSections.reduce((n, s) => n + s.items.length, 0)
  const prices = menuSections.flatMap(s => s.items.map(it => it.price)).filter(Boolean).map(p => parseFloat(p!.replace('€', '').replace(',', '.').trim()))
  const min = Math.min(...prices).toFixed(2).replace('.', ',')
  const max = Math.max(...prices).toFixed(2).replace('.', ',')
  return shell('/menu', `
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Dagelijks vers bereid</p>
        <h1>Ons <em>menu</em></h1>
        <p>Van Nasi Campur tot Balinese streetfood. Kies aan de toonbank wat bij je past.</p>
        <dl class="menu-facts">
          <div><dt>Op de kaart</dt><dd>${menuSections.length} categorieën · ${totalItems} gerechten</dd></div>
          <div><dt>Prijzen</dt><dd>€ ${min} – € ${max}</dd></div>
          <div><dt>Bestellen</dt><dd>Take-away · Eten bij ons · <a href="${UBER}" target="_blank" rel="noopener noreferrer">Uber Eats ↗</a></dd></div>
        </dl>
      </div>
      <figure class="page-hero-photo">${img({ name: 'plate-nasi-campur', alt: "Nasi campur met rendang, saté lilit, sambal en huisgemaakte sides op een houten tafel", sizes: '(max-width: 900px) 100vw, 55vw', priority: true })}</figure>
    </section>
    <section class="menu-layout section">
      <aside class="menu-side">
        <nav class="menu-jump" aria-label="Menucategorieën">
          <p class="menu-jump-head">Op de kaart</p>
          ${menuSections.map((s, i) => `<a href="#menu-${i}"><span>${s.title}</span><small>${s.items.length}</small></a>`).join('')}
        </nav>
        <div class="menu-side-card">
          <p class="menu-side-card-title">Aan de toonbank</p>
          <p>Kies los per 100 gram (€ 2,75–€ 4,75) of als complete Nasi Campur (€ 16,50–€ 32,50). Dagverse, huisgemaakte bumbu's, zonder chemische smaakversterkers.</p>
          <p class="menu-side-card-contact">Vragen? <a href="${TEL}">020 370 42 31</a></p>
        </div>
        <div class="menu-side-card menu-side-card--cater">
          <p class="menu-side-card-title">Groep vanaf 20 personen?</p>
          <p>Wij verzorgen ook warme Balinese catering op locatie, incl. levering en opbouw.</p>
          <a class="menu-side-card-link" href="${B}/catering">Bekijk catering →</a>
        </div>
      </aside>
      <div class="menu-sections">
        ${menuSections.map((s, i) => {
          const compact = s.items.every(it => !it.description)
          const per100 = s.note && /per 100 gram/.test(s.note)
          return `
          <section class="menu-cat reveal${compact ? ' menu-cat--compact' : ''}" id="menu-${i}">
            <header><h2>${s.title}</h2>${s.note ? `<p class="${per100 ? 'menu-cat-note menu-cat-note--price' : 'menu-cat-note'}">${s.note}</p>` : ''}</header>
            <ul>
              ${s.items.map(it => `<li><div class="mi-row"><h3>${it.name}</h3>${it.price ? `<span class="mi-dots" aria-hidden="true"></span><strong>${it.price}</strong>` : ''}</div>${it.description ? `<p>${it.description}</p>` : ''}</li>`).join('')}
            </ul>
          </section>`
        }).join('')}
        <div class="menu-disclaimer">
          <p>Prijzen en beschikbaarheid kunnen wijzigen.</p>
          <p>Vraag ons team naar allergenen en de gerechten van vandaag — <a href="${TEL}">020 370 42 31</a>.</p>
        </div>
      </div>
    </section>
  `, 'inner-page')
}

export function storyPage() {
  return shell('/our-story', `
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Ons verhaal · sinds 1973</p>
        <h1>Geboren op Bali. <em>Thuis</em> in Amsterdam.</h1>
      </div>
      <figure class="page-hero-photo">${img({ name: 'red-umbrella', alt: "Rode Balinese payung voor het raam", sizes: '(max-width: 900px) 100vw, 45vw', priority: true })}</figure>
    </section>
    <article class="long-story section">
      <p class="story-lead reveal">${storyParagraphs[0]}</p>
      <div class="story-cols">
        <div class="prose reveal">${storyParagraphs.slice(1, 3).map(p => `<p>${p}</p>`).join('')}</div>
        <figure class="reveal is-landscape">${img({ name: 'family-close', alt: "De familie achter Made's Warung lachend in de deuropening van de zaak", sizes: '(max-width: 900px) 100vw, 40vw' })}</figure>
      </div>
      <blockquote class="reveal"><p>“Een tafel voor één of twee bestaat daar <em>niet.</em>”</p></blockquote>
      <div class="story-cols reverse">
        <figure class="reveal">${img({ name: 'team-front', alt: "Het team van Made's Warung voor de zaak", sizes: '(max-width: 900px) 100vw, 40vw' })}</figure>
        <div class="prose reveal">${storyParagraphs.slice(3).map(p => `<p>${p}</p>`).join('')}<p class="sign">Selamat makan.</p></div>
      </div>
    </article>
  `, 'inner-page')
}

export function cateringPage() {
  return shell('/catering', `
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Vanaf 20 personen</p>
        <h1>Balinese catering, <em>warm</em> bezorgd.</h1>
        <p>Wij brengen alles warm in rechauds, zetten het voor je klaar en halen de materialen de volgende dag weer op.</p>
        <a class="btn btn-ink" href="mailto:${MAIL}?subject=Cateringaanvraag">Vraag catering aan</a>
      </div>
      <div class="page-hero-photo cater-pair">
        <figure>${img({ name: 'catering-locatie-1', alt: "Rechauds met warme gerechten opgesteld op een eiland in een lichte keuken met glazen dak", sizes: '(max-width: 900px) 50vw, 28vw', priority: true })}</figure>
        <figure>${img({ name: 'catering-locatie-2', alt: "Zes rechauds met curry's en groenten op een werkblad, met lepels en borden ernaast", sizes: '(max-width: 900px) 50vw, 28vw', priority: true })}</figure>
      </div>
    </section>
    <section class="cater-photos section">
      <figure class="reveal">${img({ name: 'catering-rechauds', alt: "Rechauds met deksels en stapels borden op een aanrecht, klaar voor een cateringopdracht", sizes: '(max-width: 900px) 100vw, 90vw' })}</figure>
    </section>
    <section class="section">
      <h2 class="section-title reveal">Catering <em>menu.</em></h2>
      <p class="section-sub reveal">Alle prijzen zijn inclusief levering op locatie in rechauds.</p>
      <div class="cater-grid">
        ${cateringMenus.map(m => `<article class="cater-card reveal"><p class="cater-name">${m.title}</p><p class="cater-price">${m.price}<small> p.p.</small></p><p>${m.text}</p><p class="cater-extras">${m.extras}</p></article>`).join('')}
      </div>
      <div class="cater-dessert reveal">
        <h3>Toetjes</h3>
        <ul>${cateringDesserts.map(d => `<li><span>${d.name}</span><strong>${d.price}</strong></li>`).join('')}</ul>
      </div>
      ${cateringCalculatorMarkup()}
      <div class="cater-notes reveal">
        <h2>Meer informatie</h2>
        <div class="cater-info">
          <p>Voor groepen vanaf 20 personen verzorgen wij Balinese en Indonesische catering op locatie. We brengen alles warm in rechauds en zetten het klaar zodat iedereen zelf kan opscheppen — optioneel met borden en bestek. Zodra alles klaarstaat, gaan wij weer weg.</p>
          <p>We laten kratten achter waarin de borden en het bestek terug kunnen, en halen die de volgende dag op een passend tijdstip weer op. Afwassen is niet nodig.</p>
          <p>Betaling voor de catering dient in zijn geheel vooraf te zijn voldaan.</p>
        </div>
        <div class="cater-cta"><p>Meer vragen?</p><a class="btn btn-sun" href="mailto:${MAIL}?subject=Cateringaanvraag">${MAIL}</a></div>
      </div>
    </section>
  `, 'inner-page')
}

export function contactPage() {
  return shell('/contact', `
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Amsterdam-Zuid</p>
        <h1>Kom <em>langs.</em></h1>
        <p>Geen reservering nodig. Kies je gerechten aan de toonbank, neem ze mee of eet bij ons.</p>
        <dl class="contact-list">
          <div><dt>Adres</dt><dd><a href="${MAPS}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3<br>1075 NB Amsterdam</a></dd></div>
          <div><dt>Open</dt><dd>Woensdag t/m maandag, 12:00–20:00<br>Dinsdag gesloten</dd></div>
          <div><dt>Contact</dt><dd><a href="${TEL}">020 370 42 31</a><br><a href="mailto:${MAIL}">${MAIL}</a></dd></div>
          <div><dt>Volg ons</dt><dd><a href="https://www.instagram.com/madeswarungamsterdam/" target="_blank" rel="noopener noreferrer">@madeswarungamsterdam</a></dd></div>
        </dl>
      </div>
      <figure class="${heroFigureClass('team-facade')}">${img({ name: 'team-facade', alt: "Het team van Made's Warung voor de gevel, met het logo-uithangbord op de ramen", sizes: '(max-width: 900px) 100vw, 45vw', priority: true })}</figure>
    </section>
    <section class="photo-strip section" aria-label="Sfeer bij Made's Warung">
      <figure class="reveal">${img({ name: 'team-counter', alt: "Het lachende team achter de toonbank", sizes: '(max-width: 760px) 100vw, 50vw' })}</figure>
      <figure class="reveal">${img({ name: 'vitrine-color', alt: "Vitrine met verse gerechten van dichtbij", sizes: '(max-width: 760px) 100vw, 25vw' })}</figure>
      <figure class="reveal">${img({ name: 'es2', alt: "Koud dessert in een glas, naast een vaasje gipskruid", sizes: '(max-width: 760px) 100vw, 25vw' })}</figure>
    </section>
  `, 'inner-page')
}

export function jobsPage() {
  return shell('/jobs', `
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Join our team</p>
        <h1>Werk mee in <em>onze</em> warung.</h1>
        <p>Wij zijn op zoek naar part- en fulltimers voor in de bediening. Ben jij gepassioneerd, leergierig en op zoek naar een leuke en leerzame (bij)baan? Dan zoeken wij jou!</p>
        <p>We zijn een klein familiebedrijf en zoeken mensen die hun input willen delen nu ons restaurant steeds drukker wordt. Enige affiniteit met de Indonesische keuken is een pré.</p>
        <h2 class="jobs-sub">Wij bieden</h2>
        <ul class="ticks"><li>Passend salaris</li><li>Flexibele werkuren</li><li>Een leuke, frisse werkomgeving</li></ul>
        <a class="btn btn-ink" href="mailto:${MAIL}?subject=${encodeURIComponent("Sollicitatie Made's Warung")}">Stuur ons een berichtje</a>
        <p class="jobs-note">Vermeld je naam en iets over jezelf — we nemen zo snel mogelijk contact met je op.</p>
      </div>
      <figure class="${heroFigureClass('staff-smile')}">${img({ name: 'staff-smile', alt: "Lachend teamlid van Made's Warung achter de toonbank", sizes: '(max-width: 900px) 100vw, 45vw', priority: true })}</figure>
    </section>
  `, 'inner-page')
}

export function notFoundPage() {
  return shell('', `<section class="not-found section"><p class="eyebrow">404</p><h1>Deze tafel is <em>leeg.</em></h1><p>De pagina die je zoekt bestaat niet.</p><a class="btn btn-ink" href="${B}/">Terug naar home</a></section>`, 'inner-page')
}
