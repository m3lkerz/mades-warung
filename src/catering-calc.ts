import { cateringDesserts, cateringMenus, cateringTableware } from './data'

const MAIL = 'madeswarungamsterdam@gmail.com'
const BTW_RATE = 0.09

function parseEuro(price: string): number {
  const m = price.replace(',', '.').match(/\d+(?:\.\d+)?/)
  return m ? Number(m[0]) : 0
}

function fmtEuro(amount: number): string {
  return new Intl.NumberFormat('nl-NL', {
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
  if (!dateIso) return 'nog te bepalen'
  const [y, m, d] = dateIso.split('-').map(Number)
  if (!y || !m || !d) return dateIso
  return new Intl.DateTimeFormat('nl-NL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(y, m - 1, d))
}

export function cateringCalculatorMarkup(): string {
  const mainMenus = cateringMenus.slice(0, 3)
  const vegaMenu = cateringMenus[3]
  const dessert = cateringDesserts[0]
  const tableware = cateringTableware
  return `
    <section class="cater-calc reveal" aria-labelledby="calc-heading" data-cater-calc>
      <div class="cater-calc-head">
        <p class="eyebrow">Direct een indicatie</p>
        <h2 id="calc-heading">Bereken je <em>catering.</em></h2>
        <p>Stel het gezelschap samen en zie direct de richtprijs (incl. &amp; excl. 9% btw). Met één klik open je een kant-en-klare aanvraagmail.</p>
      </div>
      <div class="cater-calc-grid">
        <form class="cater-calc-form" novalidate>
          <div class="calc-field">
            <div class="calc-label-row">
              <label for="calc-guests">Aantal personen totaal</label>
              <output class="calc-val" for="calc-guests" data-calc-guests-out>30 personen</output>
            </div>
            <div class="calc-range-row">
              <input id="calc-guests" name="guests" type="range" min="10" max="150" step="1" value="30" />
              <input id="calc-guests-num" aria-label="Aantal personen (getal)" type="number" min="10" max="250" value="30" />
            </div>
            <p class="calc-hint" data-calc-small-warn hidden>
              Warme catering in rechauds verzorgen we vanaf <strong>20 personen</strong>. Voor 10–19 personen maken we graag individuele warme maaltijden of een afhaalbestelling op maat — stuur ons gerust je wensen.
            </p>
          </div>

          <fieldset class="calc-fieldset">
            <legend>Hoofdmenu</legend>
            <div class="calc-radios">
              ${mainMenus
                .map(
                  (m, i) => `
                <label class="calc-radio">
                  <input type="radio" name="menu" value="${i}" ${i === 1 ? 'checked' : ''} />
                  <span class="calc-radio-title">${m.title}</span>
                  <span class="calc-radio-price">${m.price} p.p.</span>
                </label>`,
                )
                .join('')}
            </div>
          </fieldset>

          <div class="calc-two">
            <div class="calc-field">
              <label for="calc-vega">Waarvan vegetarisch (${vegaMenu.title}, ${vegaMenu.price})</label>
              <input id="calc-vega" name="vega" type="number" min="0" max="150" value="0" />
            </div>
            <div class="calc-field">
              <label for="calc-date">Gewenste datum</label>
              <input id="calc-date" name="date" type="date" />
            </div>
          </div>
          <p class="calc-hint calc-hint--warn" data-calc-tue-warn hidden>
            Op <strong>dinsdag</strong> is de winkel standaard gesloten. Vermeld je datum gerust — voor grotere groepen kijken we of een uitzondering mogelijk is.
          </p>

          <div class="calc-checks">
            <label class="calc-check">
              <input type="checkbox" name="dessert" />
              <span>Toetje erbij (${cateringDesserts.map(d => d.name).join(' / ')}, +${dessert.price} p.p.)</span>
            </label>
            <label class="calc-check">
              <input type="checkbox" name="tableware" />
              <span>Borden &amp; bestek erbij (+${tableware.price} p.p., de volgende dag weer opgehaald in kratten)</span>
            </label>
          </div>

          <div class="calc-two">
            <div class="calc-field">
              <label for="calc-location">Locatie / buurt (optioneel)</label>
              <input id="calc-location" name="location" type="text" placeholder="Bijv. Amsterdam-Zuid / Zuidas" maxlength="120" />
            </div>
            <div class="calc-field">
              <label for="calc-diet">Dieetwensen / allergieën (optioneel)</label>
              <input id="calc-diet" name="diet" type="text" placeholder="Bijv. 2× glutenvrij, mild pittig" maxlength="160" />
            </div>
          </div>
        </form>

        <aside class="cater-calc-summary" aria-live="polite">
          <p class="calc-sum-eyebrow">Prijsindicatie</p>
          <p class="calc-sum-total" data-calc-total>€ 0,00</p>
          <p class="calc-sum-sub" data-calc-sub>incl. 9% btw · excl. btw € 0,00</p>
          <dl class="calc-breakdown" data-calc-breakdown></dl>
          <p class="calc-sum-note">Inclusief warm bezorgen en opbouw in rechauds in Amsterdam (vanaf 20 pers.). Betaling vooraf op factuur.</p>
          <div class="calc-actions">
            <a class="btn btn-sun" data-calc-mailto href="mailto:${MAIL}?subject=Cateringaanvraag">Open ingevulde aanvraagmail</a>
            <button class="btn btn-outline-light" type="button" data-calc-copy>Kopieer aanvraagtekst</button>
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

  const mainMenus = cateringMenus.slice(0, 3).map(m => ({ title: m.title, price: parseEuro(m.price) }))
  const vegaMenu = { title: cateringMenus[3].title, price: parseEuro(cateringMenus[3].price) }
  const dessertPrice = parseEuro(cateringDesserts[0].price)
  const tablewarePrice = parseEuro(cateringTableware.price)

  let latestMailBody = ''
  let latestSubject = 'Cateringaanvraag'

  const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, Math.round(val || 0)))

  const update = (source?: 'range' | 'num') => {
    const rawGuests = source === 'num' ? Number(numEl.value) : Number(rangeEl.value)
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

    if (guestsOut) guestsOut.textContent = `${guests} personen`
    if (smallWarn) smallWarn.hidden = guests >= 20
    if (tueWarn) tueWarn.hidden = !isTuesday(dateEl.value)

    totalEl.textContent = fmtEuro(totalIncl)
    subEl.textContent = `incl. 9% btw · ${fmtEuro(totalExcl)} excl. btw · gem. ${fmtEuro(perPerson)} p.p.`

    const rows: string[] = []
    if (regular > 0) rows.push(`<div><dt>${regular}× ${chosen.title}</dt><dd>${fmtEuro(regTotal)}</dd></div>`)
    if (vega > 0) rows.push(`<div><dt>${vega}× ${vegaMenu.title}</dt><dd>${fmtEuro(vegaTotal)}</dd></div>`)
    if (withDessert) rows.push(`<div><dt>${guests}× Toetje</dt><dd>${fmtEuro(desTotal)}</dd></div>`)
    if (withTableware) rows.push(`<div><dt>${guests}× Borden &amp; bestek</dt><dd>${fmtEuro(tableTotal)}</dd></div>`)
    breakdownEl.innerHTML = rows.join('')

    const dateLabel = formatDateNl(dateEl.value)
    const loc = locEl.value.trim() || 'Amsterdam (nog te bevestigen)'
    const diet = dietEl.value.trim() || 'geen bijzonderheden'
    latestSubject = `Cateringaanvraag ${guests} personen — ${dateEl.value || 'datum in overleg'}`
    latestMailBody = [
      "Hoi Made's Warung,",
      '',
      'Graag ontvangen wij een voorstel voor de volgende aanvraag:',
      `- Aantal personen: ${guests} (${regular > 0 ? `${regular}× ${chosen.title}` : ''}${regular > 0 && vega > 0 ? ', ' : ''}${vega > 0 ? `${vega}× ${vegaMenu.title}` : ''})`,
      `- Toetjes: ${withDessert ? `ja (${guests}× Spekkoek / Dadar Gulung)` : 'nee'}`,
      `- Borden & bestek: ${withTableware ? `ja, graag via jullie (${guests}× ${cateringTableware.price})` : 'niet nodig'}`,
      `- Gewenste datum: ${dateLabel}${isTuesday(dateEl.value) ? ' (let op: dinsdag)' : ''}`,
      `- Locatie: ${loc}`,
      `- Dieetwensen / allergieën: ${diet}`,
      `- Richtprijs via website: ${fmtEuro(totalIncl)} incl. 9% btw (${fmtEuro(totalExcl)} excl. btw)`,
      '',
      'Gewenste bezorg-/ophaaltijd en eventuele opmerkingen:',
      '',
      'Groet,',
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
      if (copiedEl) copiedEl.textContent = 'Aanvraagtekst gekopieerd — plak in je mail of WhatsApp.'
    } catch {
      if (copiedEl) copiedEl.textContent = `Kopiëren lukt niet in deze browser — gebruik de knop "Open ingevulde aanvraagmail" of mail naar ${MAIL}.`
    }
  })

  update('range')
}
