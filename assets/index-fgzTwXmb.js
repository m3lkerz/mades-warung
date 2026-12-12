(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{title:`Nasi Campur`,note:`Bij alle Nasi Campur's kies je tussen nasi putih, nasi kuning, nasi goreng of bami goreng.`,items:[{name:`Nasi Campur klein`,price:`€ 16,50`,description:`Eén soort vlees, twee soorten groenten en 1 sambal goreng telor.`},{name:`Nasi Campur Speciaal`,price:`€ 19,50`,description:`Twee soorten vlees, twee soorten groenten en 1 sambal goreng telor.`},{name:`Gado Gado`,price:`€ 10,50`,description:`Vegetarische groenteschotel met pindasaus.`},{name:`Nasi Campur Vega`,price:`€ 16,50`,description:`Drie soorten groenten, tempé of tahu en 1 sambal goreng telor.`},{name:`Nasi Campur 2 pers.`,price:`€ 32,50`,description:`Twee soorten vlees, drie soorten groenten, twee saté ayam, satésaus en twee sambal goreng telor.`}]},{title:`Soep`,note:`Geserveerd met nasi putih (witte rijst).`,items:[{name:`Soto Ayam`,price:`€ 9,50`,description:`Indonesische kippensoep gevuld met mihoen, taugé, kip en een ei.`},{name:`Bakso — tot 16:00`,price:`€ 11,50`,description:`Soep met runderballetjes, tahu en mihoen.`},{name:`Vegan soup — tot 16:00`,price:`€ 9,50`,description:`Dikke kokosbouillon gevuld met taugé, tahu, aardappel en tomaat.`}]},{title:`Saté`,items:[{name:`Saté Ayam`,price:`€ 9,50`,description:`Vier stokjes saté ayam met satésaus.`},{name:`Saté Lilit`,price:`€ 2,50`,description:`Balinese kipsaté van gemalen kipfilet met o.a. citroengras, kokos en limoen (per stokje).`}]},{title:`Snacks`,items:[{name:`Lumpia kip`,price:`€ 2,50`},{name:`Lumpia vega`,price:`€ 2,50`},{name:`Pastei`,price:`€ 3,75`},{name:`Risolles`,price:`€ 3,75`},{name:`Martabak`,price:`€ 4,50`},{name:`Berkedel jagung`,price:`€ 4,50`},{name:`Lemper`,price:`€ 3,75`}]},{title:`Sayur`,note:`Groenten — € 2,75 per 100 gram.`,items:[{name:`Sambal goreng boontjes`},{name:`Taugé tahu`},{name:`Tumis broccoli`},{name:`Terong`},{name:`Urap`},{name:`Groente van de dag`},{name:`Tahu curry`},{name:`Sambal goreng tempé of tempé manis`}]},{title:`Ayam`,note:`Kip — € 3,75 per 100 gram.`,items:[{name:`Ayam Kecap`,description:`Zoete kip.`},{name:`Ayam Sisit`,description:`Pittige geplukte kip met kokos en citroengras.`},{name:`Ayam Curry`,description:`Mild pittige kip met kokos-curry.`},{name:`Ayam Betutu`,description:`Balinese kip met 27 verschillende soorten specerijen.`}]},{title:`Daging`,note:`Rundvlees — € 4,75 per 100 gram.`,items:[{name:`Daging Smoor`,description:`Zoet rundvlees.`},{name:`Daging Rendang`,description:`Mild pittig rundvlees met kokos.`},{name:`Daging Bumbu Bali`,description:`Pittig rundvlees.`}]},{title:`Streetfood`,note:`Tot 16:00.`,items:[{name:`Empek Empek`,price:`€ 11,50`},{name:`Siomay`,price:`€ 11,50`},{name:`Ayam Goreng`,price:`€ 12,50`},{name:`Ikan Goreng`,price:`€ 16,50`},{name:`Pepes Ikan`,price:`€ 7,50`}]},{title:`Toetjes`,items:[{name:`Spekkoek`,price:`€ 3,50`},{name:`Pisang Goreng`,price:`€ 3,50`},{name:`Dadar Gulung`,price:`€ 3,50`}]}],t=[{title:`Menu A`,price:`€ 21,50`,text:`2 soorten rijst, 2 soorten vlees, 2 soorten groente en sambal telor (ei).`,extras:`Kroepoek, serundeng en sambal.`},{title:`Menu B`,price:`€ 26,50`,text:`2 soorten rijst, 2 soorten vlees, 3 soorten groente, 2 saté ayam met satésaus en sambal telor (ei).`,extras:`Kroepoek, serundeng en sambal.`},{title:`Menu C`,price:`€ 29,50`,text:`2 soorten rijst, 3 soorten vlees, 2 soorten groente, tempé of tahu, 2 saté ayam met satésaus en sambal telor (ei).`,extras:`Kroepoek, serundeng, atjar en sambal.`},{title:`Menu D — Vega`,price:`€ 18,50`,text:`2 soorten rijst, 3 soorten groente, tempé of tahu en sambal telor (ei).`,extras:`Kroepoek, serundeng en sambal.`}],n={price:`€ 1,50`},r=[{name:`Spekkoek`,price:`€ 3,50`},{name:`Dadar Gulung`,price:`€ 3,50`}],i=[`Een warung is een kraampje aan de kant van de weg in Indonesië, waar de lokale bevolking koffie drinkt en een hapje eet terwijl de dagelijkse beslommeringen worden besproken. Made's Warung was zo'n kraampje, nog voordat er toerisme was op Bali.`,`Made Masih, de oudste dochter van het gezin, hielp na school haar grootmoeder en moeder en veranderde de Balinese warung langzaam in een ontmoetingsplaats voor toeristen en locals.`,`Peter Steenbergen uit Amsterdam vertrok in 1973 met de auto naar Indonesië. Na een prachtige reis van vier maanden kwam hij aan op Bali. In Kuta ontmoetten Peter en Made elkaar in de kleine warung. Ze werden verliefd en na een jaar in het geheim te hebben gedate besloten ze te trouwen. Wil een verliefd stel op Bali trouwen en is het niet zeker of de ouders toestemming geven, dan kunnen ze weglopen: met goedvinden van de vrouw „ontvoert” de man haar. Gelukkig gaf Made's familie daarna haar zegen en werd er een officiële bruiloft georganiseerd.`,`De warung van Made groeide door en transformeerde door de jaren heen tot een van de meest succesvolle restaurants op Bali, zonder de warung-filosofie te verliezen. Een tafel voor één of twee bestaat daar niet: vreemden zitten bij elkaar aan tafel en contact is snel gelegd.`,`Met inmiddels vijf vestigingen op Bali werd besloten om samen met Kuswati en Bagus Sanou een kleine warung te openen in Amsterdam. Kuswati kwam naar Bali om de recepten en kooktechnieken te leren, terwijl haar man Bagus de winkel verbouwde tot warung.`,`We bieden authentiek Balinees eten dat minder zoet is dan bij de traditionele Indonesische toko's. Onze bumbu's zijn huisgemaakt en bereid uit verse ingrediënten volgens traditioneel Balinees recept. In onze keuken wordt geen gebruik gemaakt van chemische smaakversterkers.`,`We hopen dat het je smaakt en wensen je smakelijk eten — oftewel selamat makan.`],a=`madeswarungamsterdam@gmail.com`;function o(e){let t=e.replace(`,`,`.`).match(/\d+(?:\.\d+)?/);return t?Number(t[0]):0}function s(e){return new Intl.NumberFormat(`nl-NL`,{style:`currency`,currency:`EUR`,minimumFractionDigits:2,maximumFractionDigits:2}).format(e)}function c(e){if(!e)return!1;let[t,n,r]=e.split(`-`).map(Number);return!t||!n||!r?!1:new Date(t,n-1,r).getDay()===2}function l(e){if(!e)return`nog te bepalen`;let[t,n,r]=e.split(`-`).map(Number);return!t||!n||!r?e:new Intl.DateTimeFormat(`nl-NL`,{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`}).format(new Date(t,n-1,r))}function u(){let e=t.slice(0,3),i=t[3],o=r[0],s=n;return`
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
              ${e.map((e,t)=>`
                <label class="calc-radio">
                  <input type="radio" name="menu" value="${t}" ${t===1?`checked`:``} />
                  <span class="calc-radio-title">${e.title}</span>
                  <span class="calc-radio-price">${e.price} p.p.</span>
                </label>`).join(``)}
            </div>
          </fieldset>

          <div class="calc-two">
            <div class="calc-field">
              <label for="calc-vega">Waarvan vegetarisch (${i.title}, ${i.price})</label>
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
              <span>Toetje erbij (${r.map(e=>e.name).join(` / `)}, +${o.price} p.p.)</span>
            </label>
            <label class="calc-check">
              <input type="checkbox" name="tableware" />
              <span>Borden &amp; bestek erbij (+${s.price} p.p., de volgende dag weer opgehaald in kratten)</span>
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
            <a class="btn btn-sun" data-calc-mailto href="mailto:${a}?subject=Cateringaanvraag">Open ingevulde aanvraagmail</a>
            <button class="btn btn-outline-light" type="button" data-calc-copy>Kopieer aanvraagtekst</button>
          </div>
          <p class="calc-copied" data-calc-copied role="status" aria-live="polite"></p>
        </aside>
      </div>
    </section>
  `}function d(){let e=document.querySelector(`[data-cater-calc]`);if(!e)return;e.querySelector(`form`)?.addEventListener(`submit`,e=>e.preventDefault());let i=e.querySelector(`#calc-guests`),u=e.querySelector(`#calc-guests-num`),d=e.querySelector(`[data-calc-guests-out]`),f=e.querySelector(`[data-calc-small-warn]`),p=e.querySelector(`#calc-vega`),m=e.querySelector(`#calc-date`),h=e.querySelector(`[data-calc-tue-warn]`),g=e.querySelector(`input[name="dessert"]`),_=e.querySelector(`input[name="tableware"]`),v=e.querySelector(`#calc-location`),y=e.querySelector(`#calc-diet`),b=e.querySelector(`[data-calc-total]`),x=e.querySelector(`[data-calc-sub]`),S=e.querySelector(`[data-calc-breakdown]`),C=e.querySelector(`[data-calc-mailto]`),w=e.querySelector(`[data-calc-copy]`),T=e.querySelector(`[data-calc-copied]`);if(!i||!u||!p||!m||!g||!_||!v||!y||!b||!x||!S||!C||!w)return;let E=t.slice(0,3).map(e=>({title:e.title,price:o(e.price)})),D={title:t[3].title,price:o(t[3].price)},O=o(r[0].price),k=o(n.price),A=``,j=`Cateringaanvraag`,M=(e,t,n)=>Math.max(t,Math.min(n,Math.round(e||0))),N=t=>{let r=Number(t===`num`?u.value:i.value),o=M(r,10,250);t!==`range`&&(i.value=String(Math.min(150,o))),t!==`num`&&(u.value=String(o));let w=M(Number(p.value),0,o);p.max=String(o),Number(p.value)!==w&&(p.value=String(w));let T=o-w,N=Number(e.querySelector(`input[name="menu"]:checked`)?.value??1),P=E[N]??E[1],F=g.checked,I=_.checked,L=T*P.price,R=w*D.price,z=F?o*O:0,B=I?o*k:0,V=L+R+z+B,H=V/1.09,U=o>0?V/o:0;d&&(d.textContent=`${o} personen`),f&&(f.hidden=o>=20),h&&(h.hidden=!c(m.value)),b.textContent=s(V),x.textContent=`incl. 9% btw · ${s(H)} excl. btw · gem. ${s(U)} p.p.`;let W=[];T>0&&W.push(`<div><dt>${T}× ${P.title}</dt><dd>${s(L)}</dd></div>`),w>0&&W.push(`<div><dt>${w}× ${D.title}</dt><dd>${s(R)}</dd></div>`),F&&W.push(`<div><dt>${o}× Toetje</dt><dd>${s(z)}</dd></div>`),I&&W.push(`<div><dt>${o}× Borden &amp; bestek</dt><dd>${s(B)}</dd></div>`),S.innerHTML=W.join(``);let G=l(m.value),K=v.value.trim()||`Amsterdam (nog te bevestigen)`,q=y.value.trim()||`geen bijzonderheden`;j=`Cateringaanvraag ${o} personen — ${m.value||`datum in overleg`}`,A=[`Hoi Made's Warung,`,``,`Graag ontvangen wij een voorstel voor de volgende aanvraag:`,`- Aantal personen: ${o} (${T>0?`${T}× ${P.title}`:``}${T>0&&w>0?`, `:``}${w>0?`${w}× ${D.title}`:``})`,`- Toetjes: ${F?`ja (${o}× Spekkoek / Dadar Gulung)`:`nee`}`,`- Borden & bestek: ${I?`ja, graag via jullie (${o}× ${n.price})`:`niet nodig`}`,`- Gewenste datum: ${G}${c(m.value)?` (let op: dinsdag)`:``}`,`- Locatie: ${K}`,`- Dieetwensen / allergieën: ${q}`,`- Richtprijs via website: ${s(V)} incl. 9% btw (${s(H)} excl. btw)`,``,`Gewenste bezorg-/ophaaltijd en eventuele opmerkingen:`,``,`Groet,`].join(`
`),C.href=`mailto:${a}?subject=${encodeURIComponent(j)}&body=${encodeURIComponent(A)}`};i.addEventListener(`input`,()=>N(`range`)),u.addEventListener(`input`,()=>N(`num`)),p.addEventListener(`input`,()=>N()),m.addEventListener(`input`,()=>N()),g.addEventListener(`change`,()=>N()),_.addEventListener(`change`,()=>N()),v.addEventListener(`input`,()=>N()),y.addEventListener(`input`,()=>N()),e.querySelectorAll(`input[name="menu"]`).forEach(e=>e.addEventListener(`change`,()=>N())),w.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(`${j}\n\n${A}`),T&&(T.textContent=`Aanvraagtekst gekopieerd — plak in je mail of WhatsApp.`)}catch{T&&(T.textContent=`Kopiëren lukt niet in deze browser — gebruik de knop "Open ingevulde aanvraagmail" of mail naar ${a}.`)}}),N(`range`)}var f=`/`.replace(/\/$/,``),p=`https://maps.google.com/?q=Cornelis+Krusemanstraat+3+Amsterdam`,m=`tel:+31203704231`,h=`madeswarungamsterdam@gmail.com`,g=`https://www.ubereats.com/nl/store/mades-warung-amsterdam-zuid/CmxJIPsET4O4yfTZzgu-jg`,_={w:1600,h:2413},v={w:1600,h:1061},y=new Set([`bainmarie-color`,`vitrine-color`,`team-counter`,`interior-view`,`terrace-sign`,`counter`,`team-facade`,`staff-smile`,`family-close`]);function b({name:e,alt:t,sizes:n=`(max-width: 760px) 100vw, 50vw`,priority:r=!1,eager:i=!1,cls:a=``}){let o=y.has(e)?v:_,s=r?`fetchpriority="high"`:i?``:`loading="lazy"`;return`<img${a?` class="${a}"`:``} src="${f}/assets/photos/${e}.webp" srcset="${f}/assets/photos/${e}-sm.webp 800w, ${f}/assets/photos/${e}.webp 1600w" sizes="${n}" alt="${t}" width="${o.w}" height="${o.h}" ${s} decoding="async" />`}function x(e){return y.has(e)?`page-hero-photo is-landscape`:`page-hero-photo`}var S=[[`Menu`,`/menu`],[`Ons verhaal`,`/our-story`],[`Catering`,`/catering`],[`Werken bij`,`/jobs`],[`Contact`,`/contact`]],C=e=>S.map(([t,n])=>`<a href="${f}${n}" ${e===n?`aria-current="page"`:``}>${t}</a>`).join(``);function w(e){return`
    <a class="skip-link" href="#main">Naar de inhoud</a>
    <header class="site-header" data-header>
      <a class="brand" href="${f}/" aria-label="Made's Warung Amsterdam, home">
        <img src="${f}/assets/mades-logo.png" width="108" height="74" alt="Made's Warung Amsterdam" />
      </a>
      <nav class="desktop-nav" aria-label="Hoofdnavigatie">${C(e)}</nav>
      <p class="open-status"><span class="dot" aria-hidden="true"></span><span data-open-text>Wo t/m ma · 12:00–20:00</span></p>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav">Menu</button>
      <nav class="mobile-nav" id="mobile-nav" aria-label="Mobiele navigatie" hidden>
        <a href="${f}/" ${e===`/`?`aria-current="page"`:``}>Home</a>
        ${C(e)}
        <p class="open-status open-status-mobile"><span class="dot" aria-hidden="true"></span><span data-open-text>Wo t/m ma · 12:00–20:00</span></p>
      </nav>
    </header>
  `}function T(){return`
    <footer class="site-footer">
      <div class="footer-top">
        <p class="footer-sign">Selamat <em>makan.</em></p>
        <a class="btn btn-sun" href="${p}" target="_blank" rel="noopener noreferrer">Route naar de warung</a>
      </div>
      <div class="footer-grid">
        <div>
          <h2>Adres</h2>
          <a href="${p}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3<br>1075 NB Amsterdam</a>
        </div>
        <div>
          <h2>Open</h2>
          <p>Woensdag t/m maandag<br>12:00–20:00<br>Dinsdag gesloten</p>
        </div>
        <div>
          <h2>Contact</h2>
          <a href="${m}">020 370 42 31</a>
          <a href="mailto:${h}">E-mail ons</a>
          <a href="https://www.instagram.com/madeswarungamsterdam/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <div>
          <h2>Pagina's</h2>
          ${S.map(([e,t])=>`<a href="${f}${t}">${e}</a>`).join(``)}
        </div>
      </div>
      <div class="footer-bottom">
        <span>© Made's Warung Amsterdam</span>
        <span>Geen reserveringen, loop gerust binnen.</span>
        <span>Foto's: <a href="https://kayadelarambeljephotography.pixieset.com/" target="_blank" rel="noopener noreferrer">Kaya de la Rambelje</a></span>
      </div>
    </footer>
  `}function E(e,t,n=``){return`${w(e)}<main id="main" class="${n}">${t}</main>${T()}`}var D=[`Ayam Betutu`,`Daging Rendang`,`Saté Lilit`,`Gado Gado`,`Nasi Kuning`,`Sambal goreng telor`,`Soto Ayam`,`Pisang Goreng`,`Spekkoek`,`Tempé`],O=()=>`
  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      ${[0,1].map(()=>`<span>${D.map(e=>`${e}<i>✦</i>`).join(``)}</span>`).join(``)}
    </div>
  </div>`;function k(){return E(`/`,`
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Authentiek Balinees-Indonesisch · Amsterdam-Zuid</p>
        <h1>Bali, <em>opgeschept</em> in Amsterdam.</h1>
        <p class="hero-lead">Huisgemaakte bumbu's, verse ingrediënten en familierecepten uit Kuta. Kies aan de toonbank, eet bij ons of neem mee.</p>
        <ul class="service-tags" aria-label="Services"><li>Take-away</li><li>Eten bij ons</li><li><a href="${g}" target="_blank" rel="noopener noreferrer">Bezorging via Uber Eats</a></li><li>Catering</li></ul>
        <div class="hero-actions">
          <a class="btn btn-ink" href="${f}/menu">Bekijk het menu</a>
          <a class="btn btn-line" href="${p}" target="_blank" rel="noopener noreferrer">Route</a>
        </div>
        <dl class="hero-facts">
          <div><dt>Open</dt><dd>12:00–20:00<br>Dinsdag gesloten</dd></div>
          <div><dt>Adres</dt><dd>Cornelis<br>Krusemanstraat 3</dd></div>
          <div><dt>Bestellen</dt><dd><a href="${m}">020 370 42 31</a></dd></div>
        </dl>
      </div>
      <div class="hero-media">
        <figure class="hero-main">${b({name:`plate-styled`,alt:`Nasi campur met saté lilit, rendang, groenten en sambal op een houten tafel`,sizes:`(max-width: 900px) 100vw, 42vw`,priority:!0})}</figure>
        <figure class="hero-inset">${b({name:`chef-counter`,alt:`Kok achter de vitrine van Made's Warung`,sizes:`(max-width: 900px) 45vw, 18vw`,eager:!0})}</figure>
      </div>
    </section>

    ${O()}

    <section class="how section">
      <figure class="how-photo reveal">${b({name:`bainmarie-color`,alt:`Vitrine vol kleurrijke Balinese gerechten`,sizes:`100vw`})}</figure>
    </section>

    <section class="signatures section">
      <figure class="sig-photo reveal">${b({name:`plate-hand`,alt:`Nasi campur met saté, rendang en sambal op een houten tafel, van boven gezien`,sizes:`(max-width: 900px) 100vw, 45vw`})}</figure>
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
        <a class="link-arrow reveal" href="${f}/menu">Volledig menu <span aria-hidden="true">→</span></a>
      </div>
    </section>

    <section class="gallery section" aria-labelledby="gallery-title">
      <div class="gallery-head reveal">
        <p class="eyebrow">Binnen bij Made's</p>
        <h2 id="gallery-title">Een klein stukje <em>Kuta</em> in Zuid.</h2>
        <p>Een zitje aan het raam, vers sap, Balinese kunst aan de muur en in de keuken altijd een wok die staat te sissen.</p>
      </div>
      <div class="gallery-grid">
        <figure class="g1 reveal">${b({name:`window-seats`,alt:`Zitje aan het raam met planten en Balinese kunst`,sizes:`(max-width: 760px) 50vw, 30vw`})}</figure>
        <figure class="g2 reveal">${b({name:`juice-bottles`,alt:`Flesjes jamu en een glas sap aan het raam`,sizes:`(max-width: 760px) 50vw, 22vw`})}</figure>
        <figure class="g3 reveal">${b({name:`interior-view`,alt:`Binnen bij Made's Warung met uitzicht op het terras`,sizes:`(max-width: 760px) 100vw, 45vw`})}</figure>
        <figure class="g4 reveal">${b({name:`wok`,alt:`Rendang wordt geroerd in een grote wok`,sizes:`(max-width: 760px) 50vw, 22vw`})}</figure>
        <figure class="g5 reveal">${b({name:`dining-room`,alt:`De lichte eetzaal met rotan stoelen en Balinese schilderijen`,sizes:`(max-width: 760px) 50vw, 22vw`})}</figure>
      </div>
    </section>

    <section class="terrace-band" aria-labelledby="terrace-title">
      <figure class="terrace-photo">${b({name:`terrace-sign`,alt:`Vol terras onder de rode parasols voor het uithangbord van Made's Warung`,sizes:`100vw`})}</figure>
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
          <a class="link-arrow" href="${f}/our-story">Lees het hele verhaal <span aria-hidden="true">→</span></a>
        </div>
        <figure class="story-band-photo reveal">${b({name:`family-door`,alt:`De familie achter Made's Warung Amsterdam in de deuropening`,sizes:`(max-width: 900px) 100vw, 34vw`})}</figure>
      </div>
    </section>

    <section class="catering-strip section">
      <div class="catering-strip-copy reveal">
        <p class="eyebrow">Catering vanaf 20 personen</p>
        <h2>De warung <em>bij jou</em> op tafel.</h2>
        <p>Warm geleverd in rechauds, door ons klaargezet en de volgende dag weer opgehaald.</p>
        <a class="btn btn-ink" href="${f}/catering">Bekijk cateringmenu's</a>
      </div>
      <ul class="catering-prices reveal">
        ${t.map(e=>`<li><span>${e.title}</span><strong>${e.price}</strong><small>p.p., incl. levering</small></li>`).join(``)}
      </ul>
    </section>

    <section class="visit section">
      <figure class="visit-photo reveal">${b({name:`counter`,alt:`De toonbank en vitrine van Made's Warung met krijtborden`,sizes:`(max-width: 900px) 100vw, 55vw`})}</figure>
      <div class="visit-copy reveal">
        <p class="eyebrow">Kom langs</p>
        <h2>Loop binnen, kies aan de <em>toonbank.</em></h2>
        <p>Wij zijn een kleinschalig Indonesisch afhaalrestaurant. Omdat we gelimiteerde plekken hebben, nemen we geen reserveringen aan.</p>
        <dl>
          <div><dt>Adres</dt><dd><a href="${p}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3, 1075 NB Amsterdam</a></dd></div>
          <div><dt>Open</dt><dd>Woensdag t/m maandag, 12:00–20:00</dd></div>
          <div><dt>Dicht</dt><dd>Dinsdag</dd></div>
          <div><dt>Bellen</dt><dd><a href="${m}">020 370 42 31</a></dd></div>
        </dl>
      </div>
    </section>
  `,`home-page`)}function A(){let t=e.reduce((e,t)=>e+t.items.length,0),n=e.flatMap(e=>e.items.map(e=>e.price)).filter(Boolean).map(e=>parseFloat(e.replace(`€`,``).replace(`,`,`.`).trim())),r=Math.min(...n).toFixed(2).replace(`.`,`,`),i=Math.max(...n).toFixed(2).replace(`.`,`,`);return E(`/menu`,`
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Dagelijks vers bereid</p>
        <h1>Ons <em>menu</em></h1>
        <p>Van Nasi Campur tot Balinese streetfood. Kies aan de toonbank wat bij je past.</p>
        <dl class="menu-facts">
          <div><dt>Op de kaart</dt><dd>${e.length} categorieën · ${t} gerechten</dd></div>
          <div><dt>Prijzen</dt><dd>€ ${r} – € ${i}</dd></div>
          <div><dt>Bestellen</dt><dd>Take-away · Eten bij ons · <a href="${g}" target="_blank" rel="noopener noreferrer">Uber Eats ↗</a></dd></div>
        </dl>
      </div>
      <figure class="page-hero-photo">${b({name:`plate-nasi-campur`,alt:`Nasi campur met rendang, saté lilit, sambal en huisgemaakte sides op een houten tafel`,sizes:`(max-width: 900px) 100vw, 55vw`,priority:!0})}</figure>
    </section>
    <section class="menu-layout section">
      <aside class="menu-side">
        <nav class="menu-jump" aria-label="Menucategorieën">
          <p class="menu-jump-head">Op de kaart</p>
          ${e.map((e,t)=>`<a href="#menu-${t}"><span>${e.title}</span><small>${e.items.length}</small></a>`).join(``)}
        </nav>
        <div class="menu-side-card">
          <p class="menu-side-card-title">Aan de toonbank</p>
          <p>Kies los per 100 gram (€ 2,75–€ 4,75) of als complete Nasi Campur (€ 16,50–€ 32,50). Dagverse, huisgemaakte bumbu's, zonder chemische smaakversterkers.</p>
          <p class="menu-side-card-contact">Vragen? <a href="${m}">020 370 42 31</a></p>
        </div>
        <div class="menu-side-card menu-side-card--cater">
          <p class="menu-side-card-title">Groep vanaf 20 personen?</p>
          <p>Wij verzorgen ook warme Balinese catering op locatie, incl. levering en opbouw.</p>
          <a class="menu-side-card-link" href="${f}/catering">Bekijk catering →</a>
        </div>
      </aside>
      <div class="menu-sections">
        ${e.map((e,t)=>{let n=e.items.every(e=>!e.description),r=e.note&&/per 100 gram/.test(e.note);return`
          <section class="menu-cat reveal${n?` menu-cat--compact`:``}" id="menu-${t}">
            <header><h2>${e.title}</h2>${e.note?`<p class="${r?`menu-cat-note menu-cat-note--price`:`menu-cat-note`}">${e.note}</p>`:``}</header>
            <ul>
              ${e.items.map(e=>`<li><div class="mi-row"><h3>${e.name}</h3>${e.price?`<span class="mi-dots" aria-hidden="true"></span><strong>${e.price}</strong>`:``}</div>${e.description?`<p>${e.description}</p>`:``}</li>`).join(``)}
            </ul>
          </section>`}).join(``)}
        <div class="menu-disclaimer">
          <p>Prijzen en beschikbaarheid kunnen wijzigen.</p>
          <p>Vraag ons team naar allergenen en de gerechten van vandaag — <a href="${m}">020 370 42 31</a>.</p>
        </div>
      </div>
    </section>
  `,`inner-page`)}function j(){return E(`/our-story`,`
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Ons verhaal · sinds 1973</p>
        <h1>Geboren op Bali. <em>Thuis</em> in Amsterdam.</h1>
      </div>
      <figure class="page-hero-photo">${b({name:`red-umbrella`,alt:`Rode Balinese payung voor het raam`,sizes:`(max-width: 900px) 100vw, 45vw`,priority:!0})}</figure>
    </section>
    <article class="long-story section">
      <p class="story-lead reveal">${i[0]}</p>
      <div class="story-cols">
        <div class="prose reveal">${i.slice(1,3).map(e=>`<p>${e}</p>`).join(``)}</div>
        <figure class="reveal is-landscape">${b({name:`family-close`,alt:`De familie achter Made's Warung lachend in de deuropening van de zaak`,sizes:`(max-width: 900px) 100vw, 40vw`})}</figure>
      </div>
      <blockquote class="reveal"><p>“Een tafel voor één of twee bestaat daar <em>niet.</em>”</p></blockquote>
      <div class="story-cols reverse">
        <figure class="reveal">${b({name:`team-front`,alt:`Het team van Made's Warung voor de zaak`,sizes:`(max-width: 900px) 100vw, 40vw`})}</figure>
        <div class="prose reveal">${i.slice(3).map(e=>`<p>${e}</p>`).join(``)}<p class="sign">Selamat makan.</p></div>
      </div>
    </article>
  `,`inner-page`)}function M(){return E(`/catering`,`
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Vanaf 20 personen</p>
        <h1>Balinese catering, <em>warm</em> bezorgd.</h1>
        <p>Wij brengen alles warm in rechauds, zetten het voor je klaar en halen de materialen de volgende dag weer op.</p>
        <a class="btn btn-ink" href="mailto:${h}?subject=Cateringaanvraag">Vraag catering aan</a>
      </div>
      <div class="page-hero-photo cater-pair">
        <figure>${b({name:`catering-locatie-1`,alt:`Rechauds met warme gerechten opgesteld op een eiland in een lichte keuken met glazen dak`,sizes:`(max-width: 900px) 50vw, 28vw`,priority:!0})}</figure>
        <figure>${b({name:`catering-locatie-2`,alt:`Zes rechauds met curry's en groenten op een werkblad, met lepels en borden ernaast`,sizes:`(max-width: 900px) 50vw, 28vw`,priority:!0})}</figure>
      </div>
    </section>
    <section class="cater-photos section">
      <figure class="reveal">${b({name:`catering-rechauds`,alt:`Rechauds met deksels en stapels borden op een aanrecht, klaar voor een cateringopdracht`,sizes:`(max-width: 900px) 100vw, 90vw`})}</figure>
    </section>
    <section class="section">
      <h2 class="section-title reveal">Catering <em>menu.</em></h2>
      <p class="section-sub reveal">Alle prijzen zijn inclusief levering op locatie in rechauds.</p>
      <div class="cater-grid">
        ${t.map(e=>`<article class="cater-card reveal"><p class="cater-name">${e.title}</p><p class="cater-price">${e.price}<small> p.p.</small></p><p>${e.text}</p><p class="cater-extras">${e.extras}</p></article>`).join(``)}
      </div>
      <div class="cater-dessert reveal">
        <h3>Toetjes</h3>
        <ul>${r.map(e=>`<li><span>${e.name}</span><strong>${e.price}</strong></li>`).join(``)}</ul>
      </div>
      ${u()}
      <div class="cater-notes reveal">
        <h2>Meer informatie</h2>
        <div class="cater-info">
          <p>Voor groepen vanaf 20 personen verzorgen wij Balinese en Indonesische catering op locatie. We brengen alles warm in rechauds en zetten het klaar zodat iedereen zelf kan opscheppen — optioneel met borden en bestek. Zodra alles klaarstaat, gaan wij weer weg.</p>
          <p>We laten kratten achter waarin de borden en het bestek terug kunnen, en halen die de volgende dag op een passend tijdstip weer op. Afwassen is niet nodig.</p>
          <p>Betaling voor de catering dient in zijn geheel vooraf te zijn voldaan.</p>
        </div>
        <div class="cater-cta"><p>Meer vragen?</p><a class="btn btn-sun" href="mailto:${h}?subject=Cateringaanvraag">${h}</a></div>
      </div>
    </section>
  `,`inner-page`)}function N(){return E(`/contact`,`
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Amsterdam-Zuid</p>
        <h1>Kom <em>langs.</em></h1>
        <p>Geen reservering nodig. Kies je gerechten aan de toonbank, neem ze mee of eet bij ons.</p>
        <dl class="contact-list">
          <div><dt>Adres</dt><dd><a href="${p}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3<br>1075 NB Amsterdam</a></dd></div>
          <div><dt>Open</dt><dd>Woensdag t/m maandag, 12:00–20:00<br>Dinsdag gesloten</dd></div>
          <div><dt>Contact</dt><dd><a href="${m}">020 370 42 31</a><br><a href="mailto:${h}">${h}</a></dd></div>
          <div><dt>Volg ons</dt><dd><a href="https://www.instagram.com/madeswarungamsterdam/" target="_blank" rel="noopener noreferrer">@madeswarungamsterdam</a></dd></div>
        </dl>
      </div>
      <figure class="${x(`team-facade`)}">${b({name:`team-facade`,alt:`Het team van Made's Warung voor de gevel, met het logo-uithangbord op de ramen`,sizes:`(max-width: 900px) 100vw, 45vw`,priority:!0})}</figure>
    </section>
    <section class="photo-strip section" aria-label="Sfeer bij Made's Warung">
      <figure class="reveal">${b({name:`team-counter`,alt:`Het lachende team achter de toonbank`,sizes:`(max-width: 760px) 100vw, 50vw`})}</figure>
      <figure class="reveal">${b({name:`vitrine-color`,alt:`Vitrine met verse gerechten van dichtbij`,sizes:`(max-width: 760px) 100vw, 25vw`})}</figure>
      <figure class="reveal">${b({name:`es2`,alt:`Koud dessert in een glas, naast een vaasje gipskruid`,sizes:`(max-width: 760px) 100vw, 25vw`})}</figure>
    </section>
  `,`inner-page`)}function P(){return E(`/jobs`,`
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Join our team</p>
        <h1>Werk mee in <em>onze</em> warung.</h1>
        <p>Wij zijn op zoek naar part- en fulltimers voor in de bediening. Ben jij gepassioneerd, leergierig en op zoek naar een leuke en leerzame (bij)baan? Dan zoeken wij jou!</p>
        <p>We zijn een klein familiebedrijf en zoeken mensen die hun input willen delen nu ons restaurant steeds drukker wordt. Enige affiniteit met de Indonesische keuken is een pré.</p>
        <h2 class="jobs-sub">Wij bieden</h2>
        <ul class="ticks"><li>Passend salaris</li><li>Flexibele werkuren</li><li>Een leuke, frisse werkomgeving</li></ul>
        <a class="btn btn-ink" href="mailto:${h}?subject=Sollicitatie%20Made's%20Warung">Stuur ons een berichtje</a>
        <p class="jobs-note">Vermeld je naam en iets over jezelf — we nemen zo snel mogelijk contact met je op.</p>
      </div>
      <figure class="${x(`staff-smile`)}">${b({name:`staff-smile`,alt:`Lachend teamlid van Made's Warung achter de toonbank`,sizes:`(max-width: 900px) 100vw, 45vw`,priority:!0})}</figure>
    </section>
  `,`inner-page`)}function F(){return E(``,`<section class="not-found section"><p class="eyebrow">404</p><h1>Deze tafel is <em>leeg.</em></h1><p>De pagina die je zoekt bestaat niet.</p><a class="btn btn-ink" href="${f}/">Terug naar home</a></section>`,`inner-page`)}var I=document.querySelector(`#app`),L={"/":k,"/menu":A,"/our-story":j,"/contact":N,"/catering":M,"/jobs":P},R={"/":{title:`Made's Warung Amsterdam | Authentiek Balinees eten`,description:`Authentiek Balinees-Indonesisch eten in Amsterdam-Zuid. Huisgemaakte bumbu's, verse ingrediënten, take-away, dine-in, delivery en catering.`},"/menu":{title:`Menu | Made's Warung Amsterdam`,description:`Bekijk ons menu met Nasi Campur, Balinese kip, rendang, streetfood, vegetarische gerechten en huisgemaakte snacks.`},"/our-story":{title:`Ons verhaal | Made's Warung Amsterdam`,description:`Het verhaal van Made's Warung, van een kleine familiewarung op Bali tot een authentieke Balinese keuken in Amsterdam.`},"/contact":{title:`Contact en openingstijden | Made's Warung Amsterdam`,description:`Je vindt Made's Warung aan de Cornelis Krusemanstraat 3 in Amsterdam. Open van 12:00 tot 20:00, dinsdag gesloten.`},"/catering":{title:`Balinese & Indonesische catering Amsterdam | Made's Warung`,description:`Balinese en Indonesische catering in Amsterdam vanaf 20 personen. Warm bezorgd en klaargezet in rechauds; de volgende dag halen we de kratten weer op.`},"/jobs":{title:`Werken bij | Made's Warung Amsterdam`,description:`Bekijk de vacatures bij Made's Warung Amsterdam en kom werken in ons kleine, betrokken familierestaurant.`}},z=`/`.replace(/\/$/,``);function B(e){return z&&e.startsWith(z)&&(e=e.slice(z.length)||`/`),e.length>1&&e.endsWith(`/`)?e.slice(0,-1):e}function V(e){let t=R[e]??{title:`Pagina niet gevonden | Made's Warung Amsterdam`,description:`Deze pagina bestaat niet.`};document.title=t.title,document.querySelector(`meta[name="description"]`)?.setAttribute(`content`,t.description),document.querySelector(`meta[property="og:title"]`)?.setAttribute(`content`,t.title),document.querySelector(`meta[property="og:description"]`)?.setAttribute(`content`,t.description),document.querySelector(`link[rel="canonical"]`)?.setAttribute(`href`,`https://madeswarungamsterdam.nl${e}`)}function H(){let e=document.querySelector(`.menu-toggle`),t=document.querySelector(`#mobile-nav`);!e||!t||e.addEventListener(`click`,()=>{let n=e.getAttribute(`aria-expanded`)===`true`;e.setAttribute(`aria-expanded`,String(!n)),e.textContent=n?`Menu`:`Sluiten`,G(),t.hidden=n,document.body.classList.toggle(`menu-open`,!n)})}function U(){let e=document.querySelectorAll(`.open-status`);if(!e.length)return;let t=new Date(new Date().toLocaleString(`en-US`,{timeZone:`Europe/Amsterdam`})),n=t.getDay(),r=t.getHours()*60+t.getMinutes(),i=n!==2&&r>=720&&r<1200,a=`Gesloten · morgen vanaf 12:00`;i?a=`Nu open · tot 20:00`:n!==2&&r<720?a=`Vandaag open vanaf 12:00`:(n===1||n===2)&&(a=`Gesloten · woensdag weer open`),e.forEach(e=>{e.classList.toggle(`is-open`,i),e.classList.toggle(`is-closed`,!i);let t=e.querySelector(`[data-open-text]`);t&&(t.textContent=a)})}var W=!1;function G(){let e=document.querySelector(`[data-header]`)?.offsetHeight??72;document.documentElement.style.setProperty(`--header-h`,`${e}px`)}function K(){if(G(),W)return;W=!0;let e=()=>document.querySelector(`[data-header]`)?.classList.toggle(`is-scrolled`,window.scrollY>8);e(),window.addEventListener(`scroll`,e,{passive:!0}),window.addEventListener(`resize`,G,{passive:!0})}var q=null;function J(){let e=document.querySelectorAll(`.reveal`);if(q?.disconnect(),window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){e.forEach(e=>e.classList.add(`is-visible`));return}q=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`is-visible`),q?.unobserve(e.target))})},{threshold:.12,rootMargin:`0px 0px -40px`}),e.forEach(e=>q.observe(e))}var Y=null;function X(){Y?.disconnect(),Y=null;let e=document.querySelector(`.menu-jump`),t=Array.from(document.querySelectorAll(`.menu-jump a[href^="#"]`)),n=Array.from(document.querySelectorAll(`.menu-cat[id]`));if(!e||!t.length||!n.length)return;let r=new Map(t.map(e=>[e.getAttribute(`href`).slice(1),e])),i=``,a=(n,a=!0)=>{if(!(!n||n===i)&&(i=n,t.forEach(e=>{let t=e.getAttribute(`href`)===`#${n}`;e.classList.toggle(`is-active`,t),t?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`)}),a&&e.scrollWidth>e.clientWidth)){let t=r.get(n);if(t){let n=t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollTo({left:Math.max(0,n),behavior:r?`auto`:`smooth`})}}};a(n[0].id,!1),t.forEach(e=>{e.addEventListener(`click`,()=>a(e.getAttribute(`href`).slice(1),!1))});let o=new Set;Y=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting?o.add(e.target.id):o.delete(e.target.id)});let t=n.find(e=>o.has(e.id));t&&a(t.id)},{rootMargin:`-18% 0px -65% 0px`,threshold:0}),n.forEach(e=>Y.observe(e))}var Z=!1;function ee(){if(Z)return;Z=!0;let e=document.querySelector(`.brand img`);!e||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||(e.classList.add(`logo-intro`),e.addEventListener(`animationend`,()=>e.classList.remove(`logo-intro`),{once:!0}))}function Q(e={}){I.classList.add(`is-transitioning`);let t=B(window.location.pathname);I.innerHTML=(L[t]??F)(),I.dataset.route=t,document.body.className=`route-${t===`/`?`home`:t.replaceAll(`/`,`-`)}`,V(t),H(),U(),K(),J(),X(),d(),e.scrollToTop!==!1&&window.scrollTo({top:0,behavior:`instant`}),requestAnimationFrame(()=>I.classList.remove(`is-transitioning`))}document.addEventListener(`click`,e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let t=e.target.closest(`a[href]`);if(!t)return;let n=new URL(t.href,window.location.href);if(n.origin!==window.location.origin||t.target===`_blank`||n.hash)return;let r=B(n.pathname);r in L&&(e.preventDefault(),r!==B(window.location.pathname)&&(window.history.pushState({},``,n.pathname),Q()))}),window.addEventListener(`popstate`,()=>Q());var $=B(window.location.pathname);I.dataset.route===$?(V($),H(),U(),K(),J(),X(),d()):Q({scrollToTop:!1}),ee();