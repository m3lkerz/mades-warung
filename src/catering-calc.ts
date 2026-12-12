import { cateringDesserts, cateringMenus, cateringMenusEn, cateringTableware } from './data'
import { formatPrice, makeT, type Lang } from './lang'

const MAIL = 'madeswarungamsterdam@gmail.com'
const BTW_RATE = 0.09

let currentLang: Lang = 'nl'
const locale = () => (currentLang === 'en' ? 'en-GB' : 'nl-NL')
const menusFor = (lang: Lang) => (lang === 'en' ? cateringMenus.map((m, i) => ({ ...m, ...cateringMenusEn[i] })) : cateringMenus)

function parseEuro(price: string): number {
  const m = price.replace(',', '.').match(/\d+(?:\.\d+)?/)
  return m ? Number(m[0]) : 0
}

function fmtEuro(amount: number): string {
  return new Intl.NumberFormat(locale(), {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

function isTuesday(dateIso: string): boolean {
  if (!dateIso) return false
  const [y, m, d] = dateIso.split('-').map(Number)
  if (!y || !m || !d) return false
  return new Date(y, m - 1, d).getDay() === 2
}

function formatDateNl(dateIso: string): string {
  if (!dateIso) return currentLang === 'en' ? 'to be determined' : 'nog te bepalen'
  const [y, m, d] = dateIso.split('-').map(Number)
  if (!y || !m || !d) return dateIso
  return new Intl.DateTimeFormat(locale(), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(y, m - 1, d))
}

export function cateringCalculatorMarkup(lang: Lang = 'nl'): string {
  currentLang = lang
  const t = makeT(lang)
  const px = (price: string) => formatPrice(price, lang)
  const menus = menusFor(lang)
  const mainMenus = menus.slice(0, 3)
  const vegaMenu = menus[3]
  const dessert = cateringDesserts[0]
  const tableware = { price: px(cateringTableware.price) }
  return `
    <section class="cater-calc reveal" aria-labelledby="calc-heading" data-cater-calc>
      <div class="cater-calc-head">
        <p class="eyebrow">${t(`Direct een indicatie`, `An instant estimate`)}</p>
        <h2 id="calc-heading">${t(`Bereken je <em>catering.</em>`, `Calculate your <em>catering.</em>`)}</h2>
        <p>${t(`Stel het gezelschap samen en zie direct de richtprijs (incl. &amp; excl. 9% btw). Met één klik open je een kant-en-klare aanvraagmail.`, `Put your group together and see the indicative price at once (incl. &amp; excl. 9% VAT). One click opens a ready-made request email.`)}</p>
      </div>
      <div class="cater-calc-grid">
        <form class="cater-calc-form" novalidate>
          <div class="calc-field">
            <div class="calc-label-row">
              <label for="calc-guests">${t(`Aantal personen totaal`, `Total number of guests`)}</label>
              <output class="calc-val" for="calc-guests" data-calc-guests-out${t(`>30 personen</output>`, `>30 guests</output>`)}
            </div>
            <div class="calc-range-row">
              <input id="calc-guests" name="guests" type="range" min="10" max="150" step="1" value="30" />
              <input id="calc-guests-num" aria-label="${t(`Aantal personen (getal)`, `Number of guests (number)`)}" type="number" min="10" max="250" value="30" />
            </div>
            <p class="calc-hint" data-calc-small-warn role="status" hidden>
              ${t(`Warme catering in rechauds verzorgen we vanaf <strong>20 personen</strong>. Voor 10–19 personen maken we graag individuele warme maaltijden of een afhaalbestelling op maat — stuur ons gerust je wensen.`, `We provide hot catering in chafing dishes from <strong>20 people</strong>. For 10–19 people we are happy to prepare individual hot meals or a takeaway order — just send us your wishes.`)}
            </p>
          </div>

          <fieldset class="calc-fieldset">
            ${t(`<legend>Hoofdmenu</legend>`, `<legend>Main menu</legend>`)}
            <div class="calc-radios">
              ${mainMenus
                .map(
                  (m, i) => `
                <label class="calc-radio">
                  <input type="radio" name="menu" value="${i}" ${i === 1 ? 'checked' : ''} />
                  <span class="calc-radio-title">${m.title}</span>
                  <span class="calc-radio-price">${px(m.price)} ${t('p.p.', 'per person')}</span>
                </label>`,
                )
                .join('')}
            </div>
          </fieldset>

          <div class="calc-two">
            <div class="calc-field">
              <label for="calc-vega">${t(`Waarvan vegetarisch (`, `Of which vegetarian (`)}${vegaMenu.title}, ${px(vegaMenu.price)})</label>
              <input id="calc-vega" name="vega" type="number" min="0" max="150" value="0" />
            </div>
            <div class="calc-field">
              <label for="calc-date"${t(`>Gewenste datum</label>`, `>Preferred date</label>`)}
              <input id="calc-date" name="date" type="date" />
            </div>
          </div>
          <p class="calc-hint calc-hint--warn" data-calc-tue-warn role="status" hidden>
            ${t(`Op <strong>dinsdag</strong> is de winkel standaard gesloten. Vermeld je datum gerust — voor grotere groepen kijken we of een uitzondering mogelijk is.`, `We are normally closed on <strong>Tuesdays</strong>. Feel free to give your date anyway — for larger groups we will see whether an exception is possible.`)}
          </p>

          <div class="calc-checks">
            <label class="calc-check">
              <input type="checkbox" name="dessert" />
              <span>${t(`Toetje erbij (`, `Add dessert (`)}${cateringDesserts.map(d => d.name).join(' / ')}, +${px(dessert.price)} ${t('p.p.', 'per person')})</span>
            </label>
            <label class="calc-check">
              <input type="checkbox" name="tableware" />
              <span>${t(`Borden &amp; bestek erbij (+${tableware.price} p.p., de volgende dag weer opgehaald in kratten)`, `Add plates &amp; cutlery (+${tableware.price} per person, collected in crates the next day)`)}</span>
            </label>
          </div>

          <div class="calc-two">
            <div class="calc-field">
              <label for="calc-location">${t(`Locatie / buurt (optioneel)`, `Location / neighbourhood (optional)`)}</label>
              <input id="calc-location" name="location" type="text" placeholder="${t(`Bijv. Amsterdam-Zuid / Zuidas`, `E.g. Amsterdam South / Zuidas`)}" maxlength="120" />
            </div>
            <div class="calc-field">
              <label for="calc-diet">${t(`Dieetwensen / allergieën (optioneel)`, `Dietary requirements / allergies (optional)`)}</label>
              <input id="calc-diet" name="diet" type="text" placeholder="${t(`Bijv. 2× glutenvrij, mild pittig`, `E.g. 2× gluten-free, mildly spicy`)}" maxlength="160" />
            </div>
          </div>
        </form>

        <aside class="cater-calc-summary">
          <p class="calc-sum-eyebrow">${t(`Prijsindicatie`, `Price estimate`)}</p>
          <p class="calc-sum-total" data-calc-total role="status">€ 0,00</p>
          <p class="calc-sum-sub" data-calc-sub>${t(`incl. 9% btw · excl. btw € 0,00`, `incl. 9% VAT · excl. VAT €0.00`)}</p>
          <dl class="calc-breakdown" data-calc-breakdown></dl>
          <p class="calc-sum-note">${t(`Inclusief warm bezorgen en opbouw in rechauds in Amsterdam (vanaf 20 pers.). Betaling vooraf op factuur.`, `Includes hot delivery and set-up in chafing dishes in Amsterdam (from 20 people). Payment in advance by invoice.`)}</p>
          <div class="calc-actions">
            <a class="btn btn-sun" data-calc-mailto href="mailto:${MAIL}${t(`?subject=Cateringaanvraag`, `?subject=Catering%20request`)}"${t(`>Open ingevulde aanvraagmail</a>`, `>Open pre-filled request email</a>`)}
            <button class="btn btn-outline-light" type="button" data-calc-copy>${t(`Kopieer aanvraagtekst`, `Copy request text`)}</button>
          </div>
          <p class="calc-copied" data-calc-copied role="status" aria-live="polite"></p>
        </aside>
      </div>
    </section>
  `
}

export function initCateringCalculator(): void {
  const root = document.querySelector<HTMLElement>('[data-cater-calc]')
  if (!root) return
  currentLang = document.documentElement.lang === 'en' ? 'en' : 'nl'
  const t = makeT(currentLang)

  // Enter in een invoerveld mag de pagina niet herladen (invoer zou in de URL belanden)
  root.querySelector('form')?.addEventListener('submit', event => event.preventDefault())

  const rangeEl = root.querySelector<HTMLInputElement>('#calc-guests')
  const numEl = root.querySelector<HTMLInputElement>('#calc-guests-num')
  const guestsOut = root.querySelector<HTMLElement>('[data-calc-guests-out]')
  const smallWarn = root.querySelector<HTMLElement>('[data-calc-small-warn]')
  const vegaEl = root.querySelector<HTMLInputElement>('#calc-vega')
  const dateEl = root.querySelector<HTMLInputElement>('#calc-date')
  const tueWarn = root.querySelector<HTMLElement>('[data-calc-tue-warn]')
  const dessertEl = root.querySelector<HTMLInputElement>('input[name="dessert"]')
  const tablewareEl = root.querySelector<HTMLInputElement>('input[name="tableware"]')
  const locEl = root.querySelector<HTMLInputElement>('#calc-location')
  const dietEl = root.querySelector<HTMLInputElement>('#calc-diet')
  const totalEl = root.querySelector<HTMLElement>('[data-calc-total]')
  const subEl = root.querySelector<HTMLElement>('[data-calc-sub]')
  const breakdownEl = root.querySelector<HTMLElement>('[data-calc-breakdown]')
  const mailtoEl = root.querySelector<HTMLAnchorElement>('[data-calc-mailto]')
  const copyBtn = root.querySelector<HTMLButtonElement>('[data-calc-copy]')
  const copiedEl = root.querySelector<HTMLElement>('[data-calc-copied]')

  if (!rangeEl || !numEl || !vegaEl || !dateEl || !dessertEl || !tablewareEl || !locEl || !dietEl || !totalEl || !subEl || !breakdownEl || !mailtoEl || !copyBtn) return

  const menus = menusFor(currentLang)
  const mainMenus = menus.slice(0, 3).map(m => ({ title: m.title, price: parseEuro(m.price) }))
  const vegaMenu = { title: menus[3].title, price: parseEuro(menus[3].price) }
  const dessertPrice = parseEuro(cateringDesserts[0].price)
  const tablewarePrice = parseEuro(cateringTableware.price)

  let latestMailBody = ''
  let latestSubject = t('Cateringaanvraag', 'Catering request')

  const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, Math.round(val || 0)))

  const update = (source?: 'range' | 'num') => {
    const rawGuests = source === 'range' ? Number(rangeEl.value) : Number(numEl.value)
    const guests = clamp(rawGuests, 10, 250)
    if (source !== 'range') rangeEl.value = String(Math.min(150, guests))
    if (source !== 'num') numEl.value = String(guests)

    const vega = clamp(Number(vegaEl.value), 0, guests)
    vegaEl.max = String(guests)
    if (Number(vegaEl.value) !== vega) vegaEl.value = String(vega)

    const regular = guests - vega
    const menuIdx = Number(root.querySelector<HTMLInputElement>('input[name="menu"]:checked')?.value ?? 1)
    const chosen = mainMenus[menuIdx] ?? mainMenus[1]
    const withDessert = dessertEl.checked
    const withTableware = tablewareEl.checked

    const regTotal = regular * chosen.price
    const vegaTotal = vega * vegaMenu.price
    const desTotal = withDessert ? guests * dessertPrice : 0
    const tableTotal = withTableware ? guests * tablewarePrice : 0
    const totalIncl = regTotal + vegaTotal + desTotal + tableTotal
    const totalExcl = totalIncl / (1 + BTW_RATE)
    const perPerson = guests > 0 ? totalIncl / guests : 0

    if (guestsOut) guestsOut.textContent = `${guests} ${t('personen', 'guests')}`
    if (smallWarn) smallWarn.hidden = guests >= 20
    if (tueWarn) tueWarn.hidden = !isTuesday(dateEl.value)

    totalEl.textContent = fmtEuro(totalIncl)
    subEl.textContent = t(`incl. 9% btw · ${fmtEuro(totalExcl)} excl. btw · gem. ${fmtEuro(perPerson)} p.p.`, `incl. 9% VAT · ${fmtEuro(totalExcl)} excl. VAT · avg. ${fmtEuro(perPerson)} per person`)

    const rows: string[] = []
    if (regular > 0) rows.push(`<div><dt>${regular}× ${chosen.title}</dt><dd>${fmtEuro(regTotal)}</dd></div>`)
    if (vega > 0) rows.push(`<div><dt>${vega}× ${vegaMenu.title}</dt><dd>${fmtEuro(vegaTotal)}</dd></div>`)
    if (withDessert) rows.push(`<div><dt>${guests}× ${t('Toetje', 'Dessert')}</dt><dd>${fmtEuro(desTotal)}</dd></div>`)
    if (withTableware) rows.push(`<div><dt>${guests}× ${t('Borden &amp; bestek', 'Plates &amp; cutlery')}</dt><dd>${fmtEuro(tableTotal)}</dd></div>`)
    breakdownEl.innerHTML = rows.join('')

    const dateLabel = formatDateNl(dateEl.value)
    const loc = locEl.value.trim() || t('Amsterdam (nog te bevestigen)', 'Amsterdam (to be confirmed)')
    const diet = dietEl.value.trim() || t('geen bijzonderheden', 'no special requirements')
    latestSubject = t(`Cateringaanvraag ${guests} personen — ${dateEl.value || 'datum in overleg'}`, `Catering request ${guests} guests — ${dateEl.value || 'date to be agreed'}`)
    latestMailBody = [
      t("Hoi Made's Warung,", "Hi Made's Warung,"),
      '',
      t('Graag ontvangen wij een voorstel voor de volgende aanvraag:', 'We would like to receive a proposal for the following request:'),
      `${t('- Aantal personen', '- Number of guests')}: ${guests} (${regular > 0 ? `${regular}× ${chosen.title}` : ''}${regular > 0 && vega > 0 ? ', ' : ''}${vega > 0 ? `${vega}× ${vegaMenu.title}` : ''})`,
      `${t('- Toetjes', '- Desserts')}: ${withDessert ? t(`ja (${guests}× Spekkoek / Dadar Gulung)`, `yes (${guests}× Spekkoek / Dadar Gulung)`) : t('nee', 'no')}`,
      `${t('- Borden & bestek', '- Plates & cutlery')}: ${withTableware ? t(`ja, graag via jullie (${guests}× ${cateringTableware.price})`, `yes, please provide them (${guests}× ${formatPrice(cateringTableware.price, 'en')})`) : t('niet nodig', 'not needed')}`,
      `${t('- Gewenste datum', '- Preferred date')}: ${dateLabel}${isTuesday(dateEl.value) ? t(' (let op: dinsdag)', ' (note: Tuesday)') : ''}`,
      `${t('- Locatie', '- Location')}: ${loc}`,
      `${t('- Dieetwensen / allergieën', '- Dietary requirements / allergies')}: ${diet}`,
      t(`- Richtprijs via website: ${fmtEuro(totalIncl)} incl. 9% btw (${fmtEuro(totalExcl)} excl. btw)`, `- Estimated price via website: ${fmtEuro(totalIncl)} incl. 9% VAT (${fmtEuro(totalExcl)} excl. VAT)`),
      '',
      t('Gewenste bezorg-/ophaaltijd en eventuele opmerkingen:', 'Preferred delivery / collection time and any comments:'),
      '',
      t('Groet,', 'Kind regards,'),
    ].join('\n')

    mailtoEl.href = `mailto:${MAIL}?subject=${encodeURIComponent(latestSubject)}&body=${encodeURIComponent(latestMailBody)}`
  }

  rangeEl.addEventListener('input', () => update('range'))
  numEl.addEventListener('input', () => update('num'))
  vegaEl.addEventListener('input', () => update())
  dateEl.addEventListener('input', () => update())
  dessertEl.addEventListener('change', () => update())
  tablewareEl.addEventListener('change', () => update())
  locEl.addEventListener('input', () => update())
  dietEl.addEventListener('input', () => update())
  root.querySelectorAll<HTMLInputElement>('input[name="menu"]').forEach(r => r.addEventListener('change', () => update()))

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(`${latestSubject}\n\n${latestMailBody}`)
      if (copiedEl) copiedEl.textContent = t('Aanvraagtekst gekopieerd — plak in je mail of WhatsApp.', 'Request text copied — paste it into your email or WhatsApp.')
    } catch {
      if (copiedEl) copiedEl.textContent = t(`Kopiëren lukt niet in deze browser — gebruik de knop "Open ingevulde aanvraagmail" of mail naar ${MAIL}.`, `Copying does not work in this browser — use the "Open pre-filled request email" button or email ${MAIL}.`)
    }
  })

  update('range')
}
