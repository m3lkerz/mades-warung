(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`/en`;function t(t){return t===e||t.startsWith(`${e}/`)?{lang:`en`,route:t.slice(3)||`/`}:{lang:`nl`,route:t}}function n(t,n){return t===`nl`?n:n===`/`?e:`${e}${n}`}function r(e){return e===`nl`?`en`:`nl`}function i(e){return(t,n)=>e===`en`?n:t}function a(e,t){return t===`en`?e.replace(`€ `,`€`).replace(`,`,`.`):e}var o=[{title:`Nasi Campur`,note:`Bij alle Nasi Campur's kies je tussen nasi putih, nasi kuning, nasi goreng of bami goreng.`,items:[{name:`Nasi Campur klein`,price:`€ 16,50`,description:`Eén soort vlees, twee soorten groenten en 1 sambal goreng telor.`},{name:`Nasi Campur Speciaal`,price:`€ 19,50`,description:`Twee soorten vlees, twee soorten groenten en 1 sambal goreng telor.`},{name:`Gado Gado`,price:`€ 10,50`,description:`Vegetarische groenteschotel met pindasaus, tahu en een ei.`},{name:`Nasi Campur Vega`,price:`€ 16,50`,description:`Drie soorten groenten, tempé of tahu en 1 sambal goreng telor.`},{name:`Nasi Campur 2 pers.`,price:`€ 32,50`,description:`Twee soorten vlees, drie soorten groenten, twee saté ayam, satésaus en twee sambal goreng telor.`}]},{title:`Soep`,note:`Geserveerd met nasi putih (witte rijst).`,items:[{name:`Soto Ayam`,price:`€ 9,50`,description:`Indonesische kippensoep gevuld met mihoen, taugé, kip en een ei.`},{name:`Bakso — tot 16:00`,price:`€ 11,50`,description:`Soep met runderballetjes, tahu en mihoen.`},{name:`Vegan soup — tot 16:00`,price:`€ 9,50`,description:`Dikke kokosbouillon gevuld met taugé, tahu, aardappel en tomaat.`}]},{title:`Saté`,items:[{name:`Saté Ayam`,price:`€ 9,50`,description:`Vier stokjes saté ayam met satésaus.`},{name:`Saté Lilit`,price:`€ 2,50`,description:`Balinese kipsaté van gemalen kipfilet met o.a. citroengras, kokos en limoen (per stokje).`}]},{title:`Snacks`,items:[{name:`Lumpia kip`,price:`€ 2,50`,description:`Loempia met kip.`},{name:`Lumpia vega`,price:`€ 2,50`,description:`Loempia met groenten.`},{name:`Pastei`,price:`€ 3,75`,description:`Hartig gevuld gebakje.`},{name:`Risolles`,price:`€ 3,75`,description:`Gevulde rol met bechamelsaus.`},{name:`Martabak`,price:`€ 4,50`,description:`Gevulde gebakken pannenkoek.`},{name:`Berkedel jagung`,price:`€ 4,50`,description:`Maïskoekje.`},{name:`Lemper`,price:`€ 3,75`,description:`Kleefrijst met kip in bananenblad.`}]},{title:`Sayur`,note:`Groenten — € 2,75 per 100 gram.`,items:[{name:`Sambal goreng boontjes`,description:`Sperziebonen in pittige sambal.`},{name:`Taugé tahu`,description:`Gestoofde taugé met tahu.`},{name:`Tumis broccoli`,description:`Geroerbakte broccoli met Balinese kruiden.`},{name:`Terong`,description:`Gebakken aubergine in gekruide saus.`},{name:`Urap`,description:`Gestoomde groenten met gekruide geraspte kokos.`},{name:`Groente van de dag`,description:`Wisselende seizoensgroenten.`},{name:`Tahu curry`,description:`Tahu in milde currysaus.`},{name:`Sambal goreng tempé of tempé manis`,description:`Tempé in pittige of zoete sambal.`}]},{title:`Ayam`,note:`Kip — € 3,75 per 100 gram.`,items:[{name:`Ayam Kecap`,description:`Zoete kip.`},{name:`Ayam Sisit`,description:`Pittige geplukte kip met kokos en citroengras.`},{name:`Ayam Curry`,description:`Mild pittige kip met kokos-curry.`},{name:`Ayam Betutu`,description:`Balinese kip met 27 verschillende soorten specerijen.`}]},{title:`Daging`,note:`Rundvlees — € 4,75 per 100 gram.`,items:[{name:`Daging Smoor`,description:`Zoet rundvlees.`},{name:`Daging Rendang`,description:`Mild pittig rundvlees met kokos.`},{name:`Daging Bumbu Bali`,description:`Pittig rundvlees.`}]},{title:`Streetfood`,note:`Tot 16:00.`,items:[{name:`Empek Empek`,price:`€ 11,50`,description:`Viskoekje.`},{name:`Siomay`,price:`€ 11,50`,description:`Gestoomde dumplings.`},{name:`Ayam Goreng`,price:`€ 12,50`,description:`Gebakken kip.`},{name:`Ikan Goreng`,price:`€ 16,50`,description:`Gebakken vis.`},{name:`Pepes Ikan`,price:`€ 7,50`,description:`Vis in bananenblad.`}]},{title:`Toetjes`,items:[{name:`Spekkoek`,price:`€ 3,50`,description:`Gelaagde kruidencake.`},{name:`Pisang Goreng`,price:`€ 3,50`,description:`Gebakken banaan.`},{name:`Dadar Gulung`,price:`€ 3,50`,description:`Kokospannenkoekrol.`}]}],s=[{title:`Menu A`,price:`€ 21,50`,text:`2 soorten rijst, 2 soorten vlees, 2 soorten groente en sambal telor (ei).`,extras:`Kroepoek, serundeng en sambal.`},{title:`Menu B`,price:`€ 26,50`,text:`2 soorten rijst, 2 soorten vlees, 3 soorten groente, 2 saté ayam met satésaus en sambal telor (ei).`,extras:`Kroepoek, serundeng en sambal.`},{title:`Menu C`,price:`€ 29,50`,text:`2 soorten rijst, 3 soorten vlees, 2 soorten groente, tempé of tahu, 2 saté ayam met satésaus en sambal telor (ei).`,extras:`Kroepoek, serundeng, atjar en sambal.`},{title:`Menu D — Vega`,price:`€ 18,50`,text:`2 soorten rijst, 3 soorten groente, tempé of tahu en sambal telor (ei).`,extras:`Kroepoek, serundeng en sambal.`}],c={price:`€ 1,50`},l=[{name:`Spekkoek`,price:`€ 3,50`},{name:`Dadar Gulung`,price:`€ 3,50`}],u=[`Een warung is een kraampje aan de kant van de weg in Indonesië, waar de lokale bevolking koffie drinkt en een hapje eet terwijl de dagelijkse beslommeringen worden besproken. Made's Warung was zo'n kraampje, nog voordat er toerisme was op Bali.`,`Made Masih, de oudste dochter van het gezin, hielp na school haar grootmoeder en moeder en veranderde de Balinese warung langzaam in een ontmoetingsplaats voor toeristen en locals.`,`Peter Steenbergen uit Amsterdam vertrok in 1973 met de auto naar Indonesië. Na een prachtige reis van vier maanden kwam hij aan op Bali. In Kuta ontmoetten Peter en Made elkaar in de kleine warung. Ze werden verliefd en na een jaar in het geheim te hebben gedate besloten ze te trouwen. Wil een verliefd stel op Bali trouwen en is het niet zeker of de ouders toestemming geven, dan kunnen ze weglopen: met goedvinden van de vrouw „ontvoert” de man haar. Gelukkig gaf Made's familie daarna haar zegen en werd er een officiële bruiloft georganiseerd.`,`De warung van Made groeide door en transformeerde door de jaren heen tot een van de meest succesvolle restaurants op Bali, zonder de warung-filosofie te verliezen. Een tafel voor één of twee bestaat daar niet: vreemden zitten bij elkaar aan tafel en contact is snel gelegd.`,`Met inmiddels vijf vestigingen op Bali werd besloten om samen met Kuswati en Bagus Sanou een kleine warung te openen in Amsterdam. Kuswati kwam naar Bali om de recepten en kooktechnieken te leren, terwijl haar man Bagus de winkel verbouwde tot warung.`,`We bieden authentiek Balinees eten dat minder zoet is dan bij de traditionele Indonesische toko's. Onze bumbu's zijn huisgemaakt en bereid uit verse ingrediënten volgens traditioneel Balinees recept. In onze keuken wordt geen gebruik gemaakt van chemische smaakversterkers.`,`We hopen dat het je smaakt en wensen je smakelijk eten — oftewel selamat makan.`],d=[{title:`Nasi Campur`,note:`With every Nasi Campur you choose white rice, yellow rice, fried rice or fried noodles.`,items:[{name:`Nasi Campur Small`,description:`1 meat, 2 vegetables and 1 sambal goreng telor (egg in sambal).`},{name:`Nasi Campur Special`,description:`2 meats, 2 vegetables and 1 sambal goreng telor.`},{name:`Gado Gado`,description:`Vegetarian vegetable platter with peanut sauce, tofu and an egg.`},{name:`Nasi Campur Veg`,description:`3 vegetables, tempeh or tofu and 1 sambal goreng telor.`},{name:`Nasi Campur for 2`,description:`Two meats, three vegetables, two chicken satay with peanut sauce and two sambal goreng telor.`}]},{title:`Soup`,note:`Served with white rice.`,items:[{description:`Indonesian chicken soup with rice noodles, beansprouts, chicken and an egg.`},{name:`Bakso — until 4 pm`,description:`Soup with beef meatballs, tofu and rice noodles.`},{name:`Vegan soup — until 4 pm`,description:`Thick coconut broth with beansprouts, tofu, potato and tomato.`}]},{title:`Satay`,items:[{description:`Four chicken satay sticks with peanut sauce.`},{description:`Balinese satay of minced chicken with lemongrass, coconut and lime (per stick).`}]},{title:`Snacks`,items:[{name:`Lumpia chicken`,description:`Spring roll with chicken.`},{name:`Lumpia veg`,description:`Spring roll with vegetables.`},{description:`Savoury filled pastry.`},{description:`Filled roll with béchamel.`},{description:`Filled fried pancake.`},{name:`Berkedel jagung`,description:`Corn fritter.`},{description:`Sticky rice with chicken in banana leaf.`}]},{title:`Vegetables`,note:`Vegetables — €2.75 per 100 grams.`,items:[{description:`Green beans in spicy sambal.`},{name:`Taugé tahu`,description:`Stewed beansprouts with tofu.`},{description:`Stir-fried broccoli with Balinese spices.`},{description:`Fried aubergine in spiced sauce.`},{description:`Steamed vegetables with spiced grated coconut.`},{name:`Vegetable of the day`,description:`Changing seasonal vegetables.`},{description:`Tofu in mild curry sauce.`},{name:`Sambal goreng tempé or tempé manis`,description:`Tempeh in spicy or sweet sambal.`}]},{title:`Chicken · Ayam`,note:`Chicken — €3.75 per 100 grams.`,items:[{description:`Sweet chicken in soy sauce.`},{description:`Spicy pulled chicken with coconut and lemongrass.`},{description:`Mildly spicy chicken in coconut curry.`},{description:`Balinese chicken with 27 different spices.`}]},{title:`Beef · Daging`,note:`Beef — €4.75 per 100 grams.`,items:[{description:`Sweet stewed beef.`},{description:`Mildly spicy beef slow-cooked in coconut.`},{description:`Spicy beef in Balinese spice mix.`}]},{title:`Streetfood`,note:`Until 4 pm.`,items:[{description:`Fish cake.`},{description:`Steamed dumplings.`},{description:`Fried chicken.`},{description:`Fried fish.`},{description:`Fish in banana leaf.`}]},{title:`Desserts`,items:[{description:`Layered spice cake.`},{description:`Fried banana.`},{description:`Coconut pancake roll.`}]}],f=[{title:`Menu A`,text:`2 types of rice, 2 meats, 2 vegetables and sambal telor (egg).`,extras:`Kroepoek (prawn crackers), serundeng (spiced coconut) and sambal.`},{title:`Menu B`,text:`2 types of rice, 2 meats, 3 vegetables, 2 chicken satay with peanut sauce and sambal telor (egg).`,extras:`Kroepoek, serundeng and sambal.`},{title:`Menu C`,text:`2 types of rice, 3 meats, 2 vegetables, tempeh or tofu, 2 chicken satay with peanut sauce and sambal telor (egg).`,extras:`Kroepoek, serundeng, atjar (pickled vegetables) and sambal.`},{title:`Menu D — Veg`,text:`2 types of rice, 3 vegetables, tempeh or tofu and sambal telor (egg).`,extras:`Kroepoek, serundeng and sambal.`}],p=[`A warung is a small roadside stall in Indonesia where locals drink coffee and eat a snack while talking about everyday life. Made's Warung was just such a stall, long before there was tourism in Bali.`,`Made Masih, the eldest daughter of the family, helped her grandmother and mother after school and slowly turned the Balinese warung into a meeting place for tourists and locals.`,`Peter Steenbergen from Amsterdam set off by car for Indonesia in 1973. After a wonderful four-month journey he arrived in Bali. In Kuta, Peter and Made met in the little warung. They fell in love and, after a year of dating in secret, decided to marry. When a couple in love in Bali want to marry and it is not certain the parents will agree, they can elope: with the woman’s consent, the man “kidnaps” her. Fortunately Made’s family gave their blessing afterwards and an official wedding was held.`,`Made’s warung grew and over the years became one of the most successful restaurants in Bali, without losing the warung philosophy. A table for one or two does not exist there: strangers sit together at the same table and it is easy to strike up a conversation.`,`With five locations in Bali by now, it was decided to open a small warung in Amsterdam together with Kuswati and Bagus Sanou. Kuswati came to Bali to learn the recipes and cooking techniques, while her husband Bagus turned the shop into a warung.`,`We serve authentic Balinese food that is less sweet than at traditional Indonesian toko’s. Our bumbu (spice pastes) are homemade and prepared from fresh ingredients following traditional Balinese recipes. No chemical flavour enhancers are used in our kitchen.`,`We hope you enjoy it and wish you a good meal — or as we say, selamat makan.`],m=`madeswarungamsterdam@gmail.com`,h=`nl`,g=()=>h===`en`?`en-GB`:`nl-NL`,_=e=>e===`en`?s.map((e,t)=>({...e,...f[t]})):s;function v(e){let t=e.replace(`,`,`.`).match(/\d+(?:\.\d+)?/);return t?Number(t[0]):0}function y(e){return new Intl.NumberFormat(g(),{style:`currency`,currency:`EUR`,minimumFractionDigits:2,maximumFractionDigits:2}).format(e)}function ee(e){if(!e)return!1;let[t,n,r]=e.split(`-`).map(Number);return!t||!n||!r?!1:new Date(t,n-1,r).getDay()===2}function te(e){if(!e)return h===`en`?`to be determined`:`nog te bepalen`;let[t,n,r]=e.split(`-`).map(Number);return!t||!n||!r?e:new Intl.DateTimeFormat(g(),{weekday:`long`,day:`numeric`,month:`long`,year:`numeric`}).format(new Date(t,n-1,r))}function b(e=`nl`){h=e;let t=i(e),n=t=>a(t,e),r=_(e),o=r.slice(0,3),s=r[3],u=l[0],d={price:n(c.price)};return`
    <section class="cater-calc reveal" aria-labelledby="calc-heading" data-cater-calc>
      <div class="cater-calc-head">
        <p class="eyebrow">${t(`Direct een indicatie`,`An instant estimate`)}</p>
        <h2 id="calc-heading">${t(`Bereken je <em>catering.</em>`,`Calculate your <em>catering.</em>`)}</h2>
        <p>${t(`Stel het gezelschap samen en zie direct de richtprijs (incl. &amp; excl. 9% btw). Met één klik open je een kant-en-klare aanvraagmail.`,`Put your group together and see the indicative price at once (incl. &amp; excl. 9% VAT). One click opens a ready-made request email.`)}</p>
      </div>
      <div class="cater-calc-grid">
        <form class="cater-calc-form" novalidate>
          <div class="calc-field">
            <div class="calc-label-row">
              <label for="calc-guests">${t(`Aantal personen totaal`,`Total number of guests`)}</label>
              <output class="calc-val" for="calc-guests" data-calc-guests-out${t(`>30 personen</output>`,`>30 guests</output>`)}
            </div>
            <div class="calc-range-row">
              <input id="calc-guests" name="guests" type="range" min="10" max="150" step="1" value="30" />
              <input id="calc-guests-num" aria-label="${t(`Aantal personen (getal)`,`Number of guests (number)`)}" type="number" min="10" max="250" value="30" />
            </div>
            <p class="calc-hint" data-calc-small-warn role="status" hidden>
              ${t(`Warme catering in rechauds verzorgen we vanaf <strong>20 personen</strong>. Voor 10–19 personen maken we graag individuele warme maaltijden of een afhaalbestelling op maat — stuur ons gerust je wensen.`,`We provide hot catering in chafing dishes from <strong>20 people</strong>. For 10–19 people we are happy to prepare individual hot meals or a takeaway order — just send us your wishes.`)}
            </p>
          </div>

          <fieldset class="calc-fieldset">
            ${t(`<legend>Hoofdmenu</legend>`,`<legend>Main menu</legend>`)}
            <div class="calc-radios">
              ${o.map((e,r)=>`
                <label class="calc-radio">
                  <input type="radio" name="menu" value="${r}" ${r===1?`checked`:``} />
                  <span class="calc-radio-title">${e.title}</span>
                  <span class="calc-radio-price">${n(e.price)} ${t(`p.p.`,`per person`)}</span>
                </label>`).join(``)}
            </div>
          </fieldset>

          <div class="calc-two">
            <div class="calc-field">
              <label for="calc-vega">${t(`Waarvan vegetarisch (`,`Of which vegetarian (`)}${s.title}, ${n(s.price)})</label>
              <input id="calc-vega" name="vega" type="number" min="0" max="150" value="0" />
            </div>
            <div class="calc-field">
              <label for="calc-date"${t(`>Gewenste datum</label>`,`>Preferred date</label>`)}
              <input id="calc-date" name="date" type="date" />
            </div>
          </div>
          <p class="calc-hint calc-hint--warn" data-calc-tue-warn role="status" hidden>
            ${t(`Op <strong>dinsdag</strong> is de winkel standaard gesloten. Vermeld je datum gerust — voor grotere groepen kijken we of een uitzondering mogelijk is.`,`We are normally closed on <strong>Tuesdays</strong>. Feel free to give your date anyway — for larger groups we will see whether an exception is possible.`)}
          </p>

          <div class="calc-checks">
            <label class="calc-check">
              <input type="checkbox" name="dessert" />
              <span>${t(`Toetje erbij (`,`Add dessert (`)}${l.map(e=>e.name).join(` / `)}, +${n(u.price)} ${t(`p.p.`,`per person`)})</span>
            </label>
            <label class="calc-check">
              <input type="checkbox" name="tableware" />
              <span>${t(`Borden &amp; bestek erbij (+${d.price} p.p., de volgende dag weer opgehaald in kratten)`,`Plates &amp; cutlery included (+${d.price} per person, collected in crates the next day)`)}</span>
            </label>
          </div>

          <div class="calc-two">
            <div class="calc-field">
              <label for="calc-location">${t(`Locatie / buurt (optioneel)`,`Location / neighbourhood (optional)`)}</label>
              <input id="calc-location" name="location" type="text" placeholder="${t(`Bijv. Amsterdam-Zuid / Zuidas`,`E.g. Amsterdam South / Zuidas`)}" maxlength="120" />
            </div>
            <div class="calc-field">
              <label for="calc-diet">${t(`Dieetwensen / allergieën (optioneel)`,`Dietary requirements / allergies (optional)`)}</label>
              <input id="calc-diet" name="diet" type="text" placeholder="${t(`Bijv. 2× glutenvrij, mild pittig`,`E.g. 2× gluten-free, mildly spicy`)}" maxlength="160" />
            </div>
          </div>
        </form>

        <aside class="cater-calc-summary">
          <p class="calc-sum-eyebrow">${t(`Prijsindicatie`,`Price estimate`)}</p>
          <p class="calc-sum-total" data-calc-total role="status">€ 0,00</p>
          <p class="calc-sum-sub" data-calc-sub>${t(`incl. 9% btw · excl. btw € 0,00`,`incl. 9% VAT · excl. VAT €0.00`)}</p>
          <dl class="calc-breakdown" data-calc-breakdown></dl>
          <p class="calc-sum-note">${t(`Inclusief warm bezorgen en opbouw in rechauds in Amsterdam (vanaf 20 pers.). Betaling vooraf op factuur.`,`Includes hot delivery and set-up in chafing dishes in Amsterdam (from 20 people). Payment in advance by invoice.`)}</p>
          <div class="calc-actions">
            <a class="btn btn-sun" data-calc-mailto href="mailto:${m}${t(`?subject=Cateringaanvraag`,`?subject=Catering%20request`)}"${t(`>Open ingevulde aanvraagmail</a>`,`>Open pre-filled request email</a>`)}
            <button class="btn btn-outline-light" type="button" data-calc-copy>${t(`Kopieer aanvraagtekst`,`Copy request text`)}</button>
          </div>
          <p class="calc-copied" data-calc-copied role="status" aria-live="polite"></p>
        </aside>
      </div>
    </section>
  `}function x(){let e=document.querySelector(`[data-cater-calc]`);if(!e)return;h=document.documentElement.lang===`en`?`en`:`nl`;let t=i(h);e.querySelector(`form`)?.addEventListener(`submit`,e=>e.preventDefault());let n=e.querySelector(`#calc-guests`),r=e.querySelector(`#calc-guests-num`),o=e.querySelector(`[data-calc-guests-out]`),s=e.querySelector(`[data-calc-small-warn]`),u=e.querySelector(`#calc-vega`),d=e.querySelector(`#calc-date`),f=e.querySelector(`[data-calc-tue-warn]`),p=e.querySelector(`input[name="dessert"]`),g=e.querySelector(`input[name="tableware"]`),b=e.querySelector(`#calc-location`),x=e.querySelector(`#calc-diet`),S=e.querySelector(`[data-calc-total]`),C=e.querySelector(`[data-calc-sub]`),w=e.querySelector(`[data-calc-breakdown]`),T=e.querySelector(`[data-calc-mailto]`),E=e.querySelector(`[data-calc-copy]`),D=e.querySelector(`[data-calc-copied]`);if(!n||!r||!u||!d||!p||!g||!b||!x||!S||!C||!w||!T||!E)return;let O=_(h),k=O.slice(0,3).map(e=>({title:e.title,price:v(e.price)})),A={title:O[3].title,price:v(O[3].price)},ne=v(l[0].price),j=v(c.price),M=``,N=t(`Cateringaanvraag`,`Catering request`),P=(e,t,n)=>Math.max(t,Math.min(n,Math.round(e||0))),F=i=>{let l=Number(i===`num`?r.value:n.value),h=P(l,10,250);i!==`range`&&(n.value=String(Math.min(150,h))),i!==`num`&&(r.value=String(h));let _=P(Number(u.value),0,h);u.max=String(h),Number(u.value)!==_&&(u.value=String(_));let v=h-_,E=Number(e.querySelector(`input[name="menu"]:checked`)?.value??1),D=k[E]??k[1],O=p.checked,F=g.checked,I=v*D.price,L=_*A.price,R=O?h*ne:0,z=F?h*j:0,B=I+L+R+z,V=B/1.09,H=h>0?B/h:0;o&&(o.textContent=`${h} ${t(`personen`,`guests`)}`),s&&(s.hidden=h>=20),f&&(f.hidden=!ee(d.value)),S.textContent=y(B),C.textContent=t(`incl. 9% btw · ${y(V)} excl. btw · gem. ${y(H)} p.p.`,`incl. 9% VAT · ${y(V)} excl. VAT · avg. ${y(H)} per person`);let U=[];v>0&&U.push(`<div><dt>${v}× ${D.title}</dt><dd>${y(I)}</dd></div>`),_>0&&U.push(`<div><dt>${_}× ${A.title}</dt><dd>${y(L)}</dd></div>`),O&&U.push(`<div><dt>${h}× ${t(`Toetje`,`Dessert`)}</dt><dd>${y(R)}</dd></div>`),F&&U.push(`<div><dt>${h}× ${t(`Borden &amp; bestek`,`Plates &amp; cutlery`)}</dt><dd>${y(z)}</dd></div>`),w.innerHTML=U.join(``);let re=te(d.value),ie=b.value.trim()||t(`Amsterdam (nog te bevestigen)`,`Amsterdam (to be confirmed)`),ae=x.value.trim()||t(`geen bijzonderheden`,`no special requirements`);N=t(`Cateringaanvraag ${h} personen — ${d.value||`datum in overleg`}`,`Catering request ${h} guests — ${d.value||`date to be agreed`}`),M=[t(`Hoi Made's Warung,`,`Hi Made's Warung,`),``,t(`Graag ontvangen wij een voorstel voor de volgende aanvraag:`,`We would like to receive a proposal for the following request:`),`${t(`- Aantal personen`,`- Number of guests`)}: ${h} (${v>0?`${v}× ${D.title}`:``}${v>0&&_>0?`, `:``}${_>0?`${_}× ${A.title}`:``})`,`${t(`- Toetjes`,`- Desserts`)}: ${O?t(`ja (${h}× Spekkoek / Dadar Gulung)`,`yes (${h}× Spekkoek / Dadar Gulung)`):t(`nee`,`no`)}`,`${t(`- Borden & bestek`,`- Plates & cutlery`)}: ${F?t(`ja, graag via jullie (${h}× ${c.price})`,`yes, please via you (${h}× ${a(c.price,`en`)})`):t(`niet nodig`,`not needed`)}`,`${t(`- Gewenste datum`,`- Preferred date`)}: ${re}${ee(d.value)?t(` (let op: dinsdag)`,` (note: Tuesday)`):``}`,`${t(`- Locatie`,`- Location`)}: ${ie}`,`${t(`- Dieetwensen / allergieën`,`- Dietary requirements / allergies`)}: ${ae}`,t(`- Richtprijs via website: ${y(B)} incl. 9% btw (${y(V)} excl. btw)`,`- Estimated price via website: ${y(B)} incl. 9% VAT (${y(V)} excl. VAT)`),``,t(`Gewenste bezorg-/ophaaltijd en eventuele opmerkingen:`,`Preferred delivery / collection time and any comments:`),``,t(`Groet,`,`Kind regards,`)].join(`
`),T.href=`mailto:${m}?subject=${encodeURIComponent(N)}&body=${encodeURIComponent(M)}`};n.addEventListener(`input`,()=>F(`range`)),r.addEventListener(`input`,()=>F(`num`)),u.addEventListener(`input`,()=>F()),d.addEventListener(`input`,()=>F()),p.addEventListener(`change`,()=>F()),g.addEventListener(`change`,()=>F()),b.addEventListener(`input`,()=>F()),x.addEventListener(`input`,()=>F()),e.querySelectorAll(`input[name="menu"]`).forEach(e=>e.addEventListener(`change`,()=>F())),E.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(`${N}\n\n${M}`),D&&(D.textContent=t(`Aanvraagtekst gekopieerd — plak in je mail of WhatsApp.`,`Request text copied — paste it into your email or WhatsApp.`))}catch{D&&(D.textContent=t(`Kopiëren lukt niet in deze browser — gebruik de knop "Open ingevulde aanvraagmail" of mail naar ${m}.`,`Copying does not work in this browser — use the "Open pre-filled request email" button or email ${m}.`))}}),F(`range`)}var S=`/`.replace(/\/$/,``),C=`https://maps.app.goo.gl/E3LDdzzXj1v4bcmn7`,w=`tel:+31203704231`,T=`madeswarungamsterdam@gmail.com`,E=`https://www.ubereats.com/nl/store/mades-warung-amsterdam-zuid/CmxJIPsET4O4yfTZzgu-jg`,D=e=>({t:i(e),L:t=>`${S}${n(e,t)}`,px:t=>a(t,e)}),O=e=>e===`nl`?o:o.map((e,t)=>{let n=d[t];return{title:n.title,note:n.note,items:e.items.map((e,t)=>({name:n.items[t]?.name??e.name,price:e.price,description:n.items[t]?.description}))}}),k=e=>e===`nl`?s:s.map((e,t)=>({...e,...f[t]})),A={w:1600,h:2413},ne={w:1600,h:1061},j=new Set([`bainmarie-color`,`vitrine-color`,`team-counter`,`interior-view`,`terrace-sign`,`team-facade`,`staff-smile`,`family-close`]);function M({name:e,alt:t,sizes:n=`(max-width: 760px) 100vw, 50vw`,priority:r=!1,eager:i=!1,cls:a=``}){let o=j.has(e)?ne:A,s=r?`fetchpriority="high"`:i?``:`loading="lazy"`;return`<img${a?` class="${a}"`:``} src="${S}/assets/photos/${e}.webp" srcset="${S}/assets/photos/${e}-sm.webp 800w, ${S}/assets/photos/${e}.webp 1600w" sizes="${n}" alt="${t}" width="${o.w}" height="${o.h}" ${s} decoding="async" />`}function N(e){return j.has(e)?`page-hero-photo is-landscape`:`page-hero-photo`}var P=e=>{let t=i(e);return[[`Menu`,`/menu`],[t(`Ons verhaal`,`Our story`),`/our-story`],[`Catering`,`/catering`],[t(`Werken bij`,`Jobs`),`/jobs`],[`Contact`,`/contact`]]},F=(e,t)=>P(t).map(([r,i])=>`<a href="${S}${n(t,i)}" ${e===i?`aria-current="page"`:``}>${r}</a>`).join(``),I=(e,t)=>{let i=r(t);return`<a class="lang-switch" href="${S}${n(i,e||`/`)}" lang="${i}" hreflang="${i}" aria-label="${i===`en`?`English version`:`Nederlandse versie`}">${i.toUpperCase()}</a>`};function L(e,t=`nl`){let{t:n,L:r}=D(t),i=n(`Wo t/m ma · 12:00–20:00`,`Wed–Mon · 12:00–20:00`);return`
    <a class="skip-link" href="#main">${n(`Naar de inhoud`,`Skip to content`)}</a>
    <header class="site-header" data-header>
      <a class="brand" href="${r(`/`)}" aria-label="Made's Warung Amsterdam, home">
        <img src="${S}/assets/mades-logo.png" width="108" height="74" alt="" />
      </a>
      <nav class="desktop-nav" aria-label="${n(`Hoofdnavigatie`,`Main navigation`)}">${F(e,t)}</nav>
      ${I(e,t)}
      <p class="open-status"><span class="dot" aria-hidden="true"></span><span data-open-text>${i}</span></p>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-nav">Menu</button>
      <nav class="mobile-nav" id="mobile-nav" aria-label="${n(`Mobiele navigatie`,`Mobile navigation`)}" hidden>
        <a href="${r(`/`)}" ${e===`/`?`aria-current="page"`:``}>Home</a>
        ${F(e,t)}
        <p class="open-status open-status-mobile"><span class="dot" aria-hidden="true"></span><span data-open-text>${i}</span></p>
      </nav>
    </header>
  `}function R(e=`nl`){let{t}=D(e);return`
    <footer class="site-footer">
      <div class="footer-top">
        <p class="footer-sign">Selamat <em>makan.</em></p>
        <a class="btn btn-sun" href="${C}" target="_blank" rel="noopener noreferrer">${t(`Route naar de warung`,`Directions to the warung`)}</a>
      </div>
      <div class="footer-grid">
        <div>
          <h2>${t(`Adres`,`Address`)}</h2>
          <a href="${C}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3<br>1075 NB Amsterdam</a>
        </div>
        <div>
          <h2>Open</h2>
          <p>${t(`Woensdag t/m maandag<br>12:00–20:00<br>Dinsdag gesloten`,`Wednesday to Monday<br>12:00–20:00<br>Closed on Tuesday`)}</p>
        </div>
        <div>
          <h2>Contact</h2>
          <a href="${w}">020 370 42 31</a>
          <a href="mailto:${T}">${t(`E-mail ons`,`Email us`)}</a>
          <a href="https://www.instagram.com/madeswarungamsterdam/" target="_blank" rel="noopener noreferrer">Instagram</a>
        </div>
        <div>
          <h2>${t(`Pagina's`,`Pages`)}</h2>
          ${P(e).map(([t,r])=>`<a href="${S}${n(e,r)}">${t}</a>`).join(``)}
        </div>
      </div>
      <div class="footer-bottom">
        <span>© Made's Warung Amsterdam</span>
        <span>${t(`Geen reserveringen, loop gerust binnen.`,`No reservations, just walk in.`)}</span>
        <span>${t(`Foto's`,`Photos`)}: <a href="https://kayadelarambeljephotography.pixieset.com/" target="_blank" rel="noopener noreferrer">Kaya de la Rambelje</a></span>
      </div>
    </footer>
  `}function z(e,t,n,r=``){return`${L(t,e)}<main id="main" tabindex="-1" class="${r}">${n}</main>${R(e)}`}var B=[`Ayam Betutu`,`Daging Rendang`,`Saté Lilit`,`Gado Gado`,`Nasi Kuning`,`Sambal goreng telor`,`Soto Ayam`,`Pisang Goreng`,`Spekkoek`,`Tempé`],V=()=>`
  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      ${[0,1].map(()=>`<span>${B.map(e=>`${e}<i>✦</i>`).join(``)}</span>`).join(``)}
    </div>
  </div>`;function H(e=`nl`){let{t,L:n,px:r}=D(e);return z(e,`/`,`
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">${t(`Authentiek Balinees-Indonesisch · Amsterdam-Zuid`,`Authentic Balinese-Indonesian · Amsterdam South`)}</p>
        <h1>${t(`Bali, <em>opgeschept</em> in Amsterdam.`,`Bali, <em>served up</em> in Amsterdam.`)}</h1>
        <p class="hero-lead">${t(`Huisgemaakte bumbu's, verse ingrediënten en familierecepten uit Kuta. Kies aan de toonbank, eet bij ons of neem mee.`,`Homemade bumbu (spice pastes), fresh ingredients and family recipes from Kuta. Choose at the counter, eat in or take away.`)}</p>
        <ul class="service-tags" aria-label="Services"><li>Take-away</li><li>${t(`Eten bij ons`,`Dine in`)}</li><li><a href="${E}" target="_blank" rel="noopener noreferrer">${t(`Bezorging via Uber Eats`,`Delivery via Uber Eats`)}</a></li><li>Catering</li></ul>
        <div class="hero-actions">
          <a class="btn btn-ink" href="${n(`/menu`)}">${t(`Bekijk het menu`,`View the menu`)}</a>
          <a class="btn btn-line" href="${C}" target="_blank" rel="noopener noreferrer">${t(`Route`,`Directions`)}</a>
        </div>
        <dl class="hero-facts">
          <div><dt>Open</dt>${t(`<dd>12:00–20:00<br>Dinsdag gesloten</dd>`,`<dd>12:00–20:00<br>Closed on Tuesday</dd>`)}</div>
          <div><dt>${t(`Adres`,`Address`)}</dt><dd>Cornelis<br>Krusemanstraat 3</dd></div>
          <div><dt>${t(`Bestellen`,`Order`)}</dt><dd><a href="${w}">020 370 42 31</a></dd></div>
        </dl>
      </div>
      <div class="hero-media">
        <figure class="hero-main">${M({name:`plate-styled`,alt:t(`Nasi campur met saté lilit, rendang, groenten en sambal op een houten tafel`,`Nasi campur with sate lilit, rendang, vegetables and sambal on a wooden table`),sizes:`(max-width: 900px) 100vw, 42vw`,priority:!0})}</figure>
        <figure class="hero-inset">${M({name:`chef-counter`,alt:t(`Kok achter de vitrine van Made's Warung`,`Cook behind the display counter at Made's Warung`),sizes:`(max-width: 900px) 45vw, 18vw`,eager:!0})}</figure>
      </div>
    </section>

    ${V()}

    <section class="how section">
      <figure class="how-photo reveal">${M({name:`bainmarie-color`,alt:t(`Vitrine vol kleurrijke Balinese gerechten`,`Display counter full of colourful Balinese dishes`),sizes:`100vw`})}</figure>
    </section>

    <section class="signatures section">
      <figure class="sig-photo reveal">${M({name:`wok`,alt:t(`Rendang wordt geroerd in een grote wok`,`Rendang being stirred in a large wok`),sizes:`(max-width: 900px) 100vw, 45vw`})}</figure>
      <div class="sig-list">
        <p class="eyebrow reveal">${t(`Begin met de klassiekers`,`Start with the classics`)}</p>
        <h2 class="reveal">${t(`Wat je <em>moet</em> proeven.`,`What you <em>must</em> taste.`)}</h2>
        <ul>
          <li class="reveal"><div><h3>Ayam Betutu</h3><p>${t(`Balinese kip met 27 verschillende specerijen.`,`Balinese chicken with 27 different spices.`)}</p></div><strong>€ 3,75 <small>/100 g</small></strong></li>
          <li class="reveal"><div><h3>Nasi Campur Speciaal</h3><p>${t(`Twee soorten vlees, twee groenten en sambal goreng telor.`,`Two meats, two vegetables and sambal goreng telor.`)}</p></div><strong>€ 19,50</strong></li>
          <li class="reveal"><div><h3>Saté Lilit</h3><p>${t(`Balinese kipsaté met citroengras, kokos en limoen.`,`Balinese chicken satay with lemongrass, coconut and lime.`)}</p></div><strong>€ 2,50 <small>/stuk</small></strong></li>
          <li class="reveal"><div><h3>Gado Gado</h3><p>${t(`Vegetarische groenteschotel met huisgemaakte pindasaus.`,`Vegetarian vegetable platter with homemade peanut sauce.`)}</p></div><strong>€ 10,50</strong></li>
          <li class="reveal"><div><h3>Soto Ayam</h3><p>${t(`Kippensoep met mihoen, taugé en ei.`,`Chicken soup with rice noodles, beansprouts and egg.`)}</p></div><strong>€ 9,50</strong></li>
        </ul>
        <a class="link-arrow reveal" href="${n(`/menu`)}">${t(`Volledig menu`,`Full menu`)} <span aria-hidden="true">→</span></a>
      </div>
    </section>

    <section class="gallery section" aria-labelledby="gallery-title">
      <div class="gallery-head reveal">
        <p class="eyebrow">${t(`Binnen bij Made's`,`Inside Made's`)}</p>
        <h2 id="gallery-title">${t(`Een klein stukje <em>Kuta</em> in Zuid.`,`A little piece of <em>Kuta</em> in Amsterdam South.`)}</h2>
        <p>${t(`Een zitje aan het raam, vers sap, Balinese kunst aan de muur en in de keuken altijd een wok die staat te sissen.`,`A seat by the window, fresh juice, Balinese art on the walls and in the kitchen always a wok sizzling away.`)}</p>
      </div>
      <div class="gallery-grid">
        <figure class="g1 reveal">${M({name:`window-seats`,alt:t(`Zitje aan het raam met planten en Balinese kunst`,`Window seat with plants and Balinese art`),sizes:`(max-width: 760px) 50vw, 30vw`})}</figure>
        <figure class="g2 reveal">${M({name:`juice-bottles`,alt:t(`Flesjes jamu en een glas sap aan het raam`,`Bottles of jamu and a glass of juice by the window`),sizes:`(max-width: 760px) 50vw, 22vw`})}</figure>
        <figure class="g3 reveal">${M({name:`interior-view`,alt:t("${t(`Binnen bij Made's`, `Inside Made's`)} Warung met uitzicht op het terras",`Inside Made's Warung with a view of the terrace`),sizes:`(max-width: 760px) 100vw, 45vw`})}</figure>
        <figure class="g4 reveal">${M({name:`es2`,alt:t(`Koud dessert in een glas, naast een vaasje gipskruid`,`Cold dessert in a glass next to a small vase of baby's breath`),sizes:`(max-width: 760px) 50vw, 22vw`})}</figure>
        <figure class="g5 reveal">${M({name:`dining-room`,alt:t(`De lichte eetzaal met rotan stoelen en Balinese schilderijen`,`The light dining room with rattan chairs and Balinese paintings`),sizes:`(max-width: 760px) 50vw, 22vw`})}</figure>
      </div>
    </section>

    <section class="terrace-band" aria-labelledby="terrace-title">
      <figure class="terrace-photo">${M({name:`terrace-sign`,alt:t(`Vol terras onder de rode parasols voor het uithangbord van Made's Warung`,`Busy terrace under the red parasols in front of the Made's Warung sign`),sizes:`100vw`})}</figure>
      <div class="terrace-card reveal">
        <p class="eyebrow">${t(`Ons terras`,`Our terrace`)}</p>
        <h2 id="terrace-title">${t(`Rode parasols, <em>zon</em> en sambal.`,`Red parasols, <em>sun</em> and sambal.`)}</h2>
        <p>${t(`Bij mooi weer eet je buiten op ons terras aan de Cornelis Krusemanstraat. Wie het eerst komt, die het eerst maalt.`,`When the weather is nice you can eat outside on our terrace on Cornelis Krusemanstraat. First come, first served.`)}</p>
      </div>
    </section>

    <section class="story-band">
      <div class="story-band-inner section">
        <div class="story-year reveal" aria-hidden="true" role="presentation"><svg viewBox="0 0 400 110" width="100%"><text x="0" y="95" font-size="120" fill="currentColor">1973</text></svg></div>
        <div class="story-band-copy reveal">
          <p class="eyebrow">${t(`Ons verhaal</p>`,`Our story</p>`)}
          <h2>${t(`Van een kraampje in Kuta naar de <em>Cornelis Krusemanstraat.</em>`,`From a stall in Kuta to <em>Cornelis Krusemanstraat.</em>`)}</h2>
          <p>${t(`Peter reed in 1973 met de auto van Amsterdam naar Bali en ontmoette Made in de warung van haar familie. Inmiddels telt Made's Warung vijf vestigingen op Bali — en met Kuswati en Bagus Sanou één kleine warung in Amsterdam.`,`In 1973 Peter drove from Amsterdam to Bali and met Made in her family's warung. Today Made's Warung has five locations in Bali — and, with Kuswati and Bagus Sanou, one small warung in Amsterdam.`)}</p>
          <a class="link-arrow" href="${n(`/our-story`)}">${t(`Lees het hele verhaal`,`Read the full story`)} <span aria-hidden="true">→</span></a>
        </div>
        <figure class="story-band-photo reveal">${M({name:`family-door`,alt:t(`De familie achter Made's Warung Amsterdam in de deuropening`,`The family behind Made's Warung Amsterdam in the doorway`),sizes:`(max-width: 900px) 100vw, 34vw`})}</figure>
      </div>
    </section>

    <section class="catering-strip section">
      <div class="catering-strip-copy reveal">
        <p class="eyebrow">${t(`Catering vanaf 20 personen`,`Catering from 20 people`)}</p>
        <h2>${t(`De warung <em>bij jou</em> op tafel.`,`The warung <em>at your table.</em>`)}</h2>
        <p>${t(`Warm geleverd in rechauds, door ons klaargezet en de volgende dag weer opgehaald.`,`Delivered hot in chafing dishes, set up by us and collected again the next day.`)}</p>
        <a class="btn btn-ink" href="${n(`/catering`)}">${t(`Bekijk cateringmenu's`,`View catering menus`)}</a>
      </div>
      <ul class="catering-prices reveal">
        ${k(e).map(e=>`<li><span>${e.title}</span><strong>${r(e.price)}</strong><small>${t(`p.p., incl. levering`,`per person, incl. delivery`)}</small></li>`).join(``)}
      </ul>
    </section>

    <section class="visit section">
      <figure class="visit-photo reveal">${M({name:`team-facade`,alt:t(`Het team van Made's Warung voor de gevel, met het logo-uithangbord op de ramen`,`The Made's Warung team in front of the façade, with the logo sign on the windows`),sizes:`(max-width: 900px) 100vw, 55vw`})}</figure>
      <div class="visit-copy reveal">
        <p class="eyebrow">${t(`Kom langs</p>`,`Come by</p>`)}
        <h2>${t(`Loop binnen, kies aan de <em>toonbank.</em>`,`Walk in and choose at the <em>counter.</em>`)}</h2>
        <p>${t(`Wij zijn een kleinschalig Indonesisch afhaalrestaurant. Omdat we gelimiteerde plekken hebben, nemen we geen reserveringen aan.`,`We are a small Indonesian takeaway restaurant. As seating is limited, we do not take reservations.`)}</p>
        <dl>
          <div><dt>${t(`Adres`,`Address`)}</dt><dd><a href="${C}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3, 1075 NB Amsterdam</a></dd></div>
          <div><dt>Open</dt>${t(`<dd>Woensdag t/m maandag, 12:00–20:00</dd>`,`<dd>Wednesday to Monday, 12:00–20:00</dd>`)}</div>
          <div><dt>${t(`Dicht`,`Closed`)}</dt><dd>${t(`Dinsdag`,`Tuesday`)}</dd></div>
          <div><dt>${t(`Bellen`,`Call`)}</dt><dd><a href="${w}">020 370 42 31</a></dd></div>
        </dl>
      </div>
    </section>
  `,`home-page`)}function U(e=`nl`){let{t,L:n,px:r}=D(e),i=O(e),a=i.reduce((e,t)=>e+t.items.length,0),o=i.flatMap(e=>e.items.map(e=>e.price)).filter(Boolean).map(e=>parseFloat(e.replace(`€`,``).replace(`,`,`.`).trim())),s=Math.min(...o).toFixed(2).replace(`.`,`,`),c=Math.max(...o).toFixed(2).replace(`.`,`,`);return z(e,`/menu`,`
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">${t(`Dagelijks vers bereid`,`Freshly made every day`)}</p>
        <h1>${t(`Ons <em>menu</em>`,`Our <em>menu</em>`)}</h1>
        <p>${t(`Van Nasi Campur tot Balinese streetfood. Kies aan de toonbank wat bij je past.`,`From Nasi Campur to Balinese street food. Choose at the counter what suits you.`)}</p>
        <dl class="menu-facts">
          <div><dt>${t(`Op de kaart`,`On the menu`)}</dt><dd>${i.length} ${t(`categorieën`,`categories`)} · ${a} ${t(`gerechten`,`dishes`)}</dd></div>
          <div><dt>${t(`Prijzen`,`Prices`)}</dt><dd>${r(`€ `+s)} – ${r(`€ `+c)}</dd></div>
          <div><dt>${t(`Bestellen`,`Order`)}</dt><dd>Take-away · ${t(`Eten bij ons`,`Dine in`)} · <a href="${E}" target="_blank" rel="noopener noreferrer">Uber Eats ↗</a></dd></div>
        </dl>
      </div>
      <figure class="page-hero-photo">${M({name:`plate-nasi-campur`,alt:t(`Nasi campur met rendang, saté lilit, sambal en huisgemaakte sides op een houten tafel`,`Nasi campur with rendang, sate lilit, sambal and homemade sides on a wooden table`),sizes:`(max-width: 900px) 100vw, 55vw`,priority:!0})}</figure>
    </section>
    <section class="menu-layout section">
      <aside class="menu-side">
        <nav class="menu-jump" aria-label="${t(`Menucategorieën`,`Menu categories`)}">
          <p class="menu-jump-head">${t(`Op de kaart`,`On the menu`)}</p>
          ${i.map((e,t)=>`<a href="#menu-${t}"><span>${e.title}</span><small>${e.items.length}</small></a>`).join(``)}
        </nav>
        <div class="menu-side-card">
          <p class="menu-side-card-title">${t(`Aan de toonbank`,`At the counter`)}</p>
          <p>${t(`Kies los per 100 gram (€ 2,75–€ 4,75) of als complete Nasi Campur (€ 16,50–€ 32,50). Dagverse, huisgemaakte bumbu's, zonder chemische smaakversterkers.`,`Choose by the 100 grams (€2.75–€4.75) or as a complete Nasi Campur (€16.50–€32.50). Freshly made daily, homemade bumbu, no chemical flavour enhancers.`)}</p>
          <p class="menu-side-card-contact">${t(`Vragen? <a`,`Questions? <a`)} href="${w}">020 370 42 31</a></p>
        </div>
        <div class="menu-side-card menu-side-card--cater">
          <p class="menu-side-card-title">${t(`Groep vanaf 20 personen?`,`Group of 20 or more?`)}</p>
          <p>${t(`Wij verzorgen ook warme Balinese catering op locatie, incl. levering en opbouw.`,`We also provide hot Balinese catering on location, including delivery and set-up.`)}</p>
          <a class="menu-side-card-link" href="${n(`/catering`)}">${t(`Bekijk catering →`,`View catering →`)}</a>
        </div>
      </aside>
      <div class="menu-sections">
        ${i.map((e,t)=>{let n=e.items.every(e=>!e.description),i=e.note&&/per 100 gram/.test(e.note);return`
          <section class="menu-cat reveal${n?` menu-cat--compact`:``}" id="menu-${t}">
            <header><h2>${e.title}</h2>${e.note?`<p class="${i?`menu-cat-note menu-cat-note--price`:`menu-cat-note`}">${e.note}</p>`:``}</header>
            <ul>
              ${e.items.map(e=>`<li><div class="mi-row"><h3>${e.name}</h3>${e.price?`<span class="mi-dots" aria-hidden="true"></span><strong>${r(e.price)}</strong>`:``}</div>${e.description?`<p>${e.description}</p>`:``}</li>`).join(``)}
            </ul>
          </section>`}).join(``)}
        <div class="menu-disclaimer">
          <p>${t(`Prijzen en beschikbaarheid kunnen wijzigen.`,`Prices and availability may change.`)}</p>
          <p>${t(`Vraag ons team naar allergenen en de gerechten van vandaag — <a`,`Ask our team about allergens and today's dishes — <a`)} href="${w}">020 370 42 31</a>.</p>
        </div>
      </div>
    </section>
  `,`inner-page`)}function re(e=`nl`){let{t}=D(e),n=e===`en`?p:u;return z(e,`/our-story`,`
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">${t(`Ons verhaal · sinds 1973`,`Our story · since 1973`)}</p>
        <h1>${t(`Geboren op Bali. <em>Thuis</em> in Amsterdam.`,`Born in Bali. <em>At home</em> in Amsterdam.`)}</h1>
      </div>
      <figure class="page-hero-photo">${M({name:`red-umbrella`,alt:t(`Rode Balinese payung voor het raam`,`Red Balinese payung (ceremonial umbrella) in the window`),sizes:`(max-width: 900px) 100vw, 45vw`,priority:!0})}</figure>
    </section>
    <article class="long-story section">
      <p class="story-lead reveal">${n[0]}</p>
      <div class="story-cols">
        <div class="prose reveal">${n.slice(1,3).map(e=>`<p>${e}</p>`).join(``)}</div>
        <figure class="reveal is-landscape">${M({name:`family-close`,alt:t(`De familie achter Made's Warung lachend in de deuropening van de zaak`,`The family behind Made's Warung smiling in the doorway of the restaurant`),sizes:`(max-width: 900px) 100vw, 40vw`})}</figure>
      </div>
      <blockquote class="reveal"><p>${t(`“Een tafel voor één of twee bestaat daar <em>niet.</em>”`,`“A table for one or two does not <em>exist</em> there.”`)}</p></blockquote>
      <div class="story-cols reverse">
        <figure class="reveal">${M({name:`team-front`,alt:t(`Het team van Made's Warung voor de zaak`,`The Made's Warung team in front of the restaurant`),sizes:`(max-width: 900px) 100vw, 40vw`})}</figure>
        <div class="prose reveal">${n.slice(3).map(e=>`<p>${e}</p>`).join(``)}<p class="sign">Selamat makan.</p></div>
      </div>
    </article>
  `,`inner-page`)}function ie(e=`nl`){let{t,px:n}=D(e);return z(e,`/catering`,`
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">${t(`Vanaf 20 personen`,`From 20 people`)}</p>
        <h1>${t(`Balinese catering, <em>warm</em> bezorgd.`,`Balinese catering, <em>delivered</em> hot.`)}</h1>
        <p>${t(`Wij brengen alles warm in rechauds, zetten het voor je klaar en halen de materialen de volgende dag weer op.`,`We bring everything hot in chafing dishes, set it up for you and collect the materials again the next day.`)}</p>
        <a class="btn btn-ink" href="mailto:${T}${t(`?subject=Cateringaanvraag`,`?subject=Catering%20request`)}">${t(`Vraag catering aan`,`Request catering`)}</a>
      </div>
      <div class="page-hero-photo cater-pair">
        <figure>${M({name:`catering-locatie-1`,alt:t(`Rechauds met warme gerechten opgesteld op een eiland in een lichte keuken met glazen dak`,`Chafing dishes with hot dishes set up on an island in a bright kitchen with a glass roof`),sizes:`(max-width: 900px) 50vw, 28vw`,priority:!0})}</figure>
        <figure>${M({name:`catering-locatie-2`,alt:t(`Zes rechauds met curry's en groenten op een werkblad, met lepels en borden ernaast`,`Six chafing dishes with curries and vegetables on a worktop, with spoons and plates beside them`),sizes:`(max-width: 900px) 50vw, 28vw`,priority:!0})}</figure>
      </div>
    </section>
    <section class="cater-photos section">
      <figure class="reveal">${M({name:`catering-rechauds`,alt:t(`Rechauds met deksels en stapels borden op een aanrecht, klaar voor een cateringopdracht`,`Chafing dishes with lids and stacks of plates on a counter, ready for a catering job`),sizes:`(max-width: 900px) 100vw, 90vw`})}</figure>
    </section>
    <section class="section">
      <h2 class="section-title reveal">Catering <em>menu.</em></h2>
      <p class="section-sub reveal">${t(`Alle prijzen zijn inclusief levering op locatie in rechauds.`,`All prices include delivery on location in chafing dishes.`)}</p>
      <div class="cater-grid">
        ${k(e).map(e=>`<article class="cater-card reveal"><p class="cater-name">${e.title}</p><p class="cater-price">${n(e.price)}<small>${t(` p.p.</small>`,`  per person</small>`)}</p><p>${e.text}</p><p class="cater-extras">${e.extras}</p></article>`).join(``)}
      </div>
      <div class="cater-dessert reveal">
        ${t(`<h3>Toetjes</h3>`,`<h3>Desserts</h3>`)}
        <ul>${l.map(e=>`<li><span>${e.name}</span><strong>${n(e.price)}</strong></li>`).join(``)}</ul>
      </div>
      ${b(e)}
      <div class="cater-notes reveal">
        <h2>${t(`Meer informatie`,`More information`)}</h2>
        <div class="cater-info">
          <p>${t(`Voor groepen vanaf 20 personen verzorgen wij Balinese en Indonesische catering op locatie. We brengen alles warm in rechauds en zetten het klaar zodat iedereen zelf kan opscheppen — optioneel met borden en bestek. Zodra alles klaarstaat, gaan wij weer weg.`,`For groups of 20 or more we provide Balinese and Indonesian catering on location. We bring everything hot in chafing dishes and set it up so everyone can help themselves — optionally with plates and cutlery. As soon as everything is ready, we leave.`)}</p>
          <p>${t(`We laten kratten achter waarin de borden en het bestek terug kunnen, en halen die de volgende dag op een passend tijdstip weer op. Afwassen is niet nodig.`,`We leave crates for the plates and cutlery and collect them again the next day at a convenient time. No washing up needed.`)}</p>
          <p>${t(`Betaling voor de catering dient in zijn geheel vooraf te zijn voldaan.`,`Payment for the catering must be made in full in advance.`)}</p>
        </div>
        <div class="cater-cta"><p>${t(`Meer vragen?`,`More questions?`)}</p><a class="btn btn-sun" href="mailto:${T}${t(`?subject=Cateringaanvraag`,`?subject=Catering%20request`)}">${T}</a></div>
      </div>
    </section>
  `,`inner-page`)}function ae(e=`nl`){let{t}=D(e);return z(e,`/contact`,`
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Amsterdam-Zuid</p>
        <h1>${t(`Kom <em>langs.</em>`,`Come <em>by.</em>`)}</h1>
        <p>${t(`Geen reservering nodig. Kies je gerechten aan de toonbank, neem ze mee of eet bij ons.`,`No reservation needed. Choose your dishes at the counter, take them away or eat in.`)}</p>
        <dl class="contact-list">
          <div><dt>${t(`Adres`,`Address`)}</dt><dd><a href="${C}" target="_blank" rel="noopener noreferrer">Cornelis Krusemanstraat 3<br>1075 NB Amsterdam</a></dd></div>
          <div><dt>Open</dt><dd>${t(`Woensdag t/m maandag, 12:00–20:00<br>Dinsdag gesloten`,`Wednesday to Monday, 12:00–20:00<br>Closed on Tuesday`)}</dd></div>
          <div><dt>Contact</dt><dd><a href="${w}">020 370 42 31</a><br><a href="mailto:${T}">${T}</a></dd></div>
          <div><dt>${t(`Volg ons`,`Follow us`)}</dt><dd><a href="https://www.instagram.com/madeswarungamsterdam/" target="_blank" rel="noopener noreferrer">@madeswarungamsterdam</a></dd></div>
        </dl>
      </div>
      <figure class="${N(`team-facade`)}">${M({name:`team-facade`,alt:t(`Het team van Made's Warung voor de gevel, met het logo-uithangbord op de ramen`,`The Made's Warung team in front of the façade, with the logo sign on the windows`),sizes:`(max-width: 900px) 100vw, 45vw`,priority:!0})}</figure>
    </section>
    <section class="photo-strip photo-strip--two section" aria-label="${t(`Sfeer bij Made's Warung`,`Atmosphere at Made's Warung`)}">
      <figure class="reveal">${M({name:`terrace-sign`,alt:t(`Vol terras onder de rode parasols voor het uithangbord van Made's Warung`,`Busy terrace under the red parasols in front of the Made's Warung sign`),sizes:`(max-width: 760px) 100vw, 50vw`})}</figure>
      <figure class="reveal">${M({name:`bainmarie-color`,alt:t(`Vitrine vol kleurrijke Balinese gerechten`,`Display counter full of colourful Balinese dishes`),sizes:`(max-width: 760px) 100vw, 50vw`})}</figure>
    </section>
  `,`inner-page`)}function oe(e=`nl`){let{t}=D(e);return z(e,`/jobs`,`
    <section class="page-hero">
      <div class="page-hero-copy">
        <p class="eyebrow">Join our team</p>
        <h1>${t(`Werk mee in <em>onze</em> warung.`,`Work in <em>our</em> warung.`)}</h1>
        <p>${t(`Wij zijn op zoek naar part- en fulltimers voor in de bediening. Ben jij gepassioneerd, leergierig en op zoek naar een leuke en leerzame (bij)baan? Dan zoeken wij jou!`,`We are looking for part-time and full-time staff for front of house. Are you passionate, eager to learn and looking for a fun and educational job? Then we are looking for you!`)}</p>
        <p>${t(`We zijn een klein familiebedrijf en zoeken mensen die hun input willen delen nu ons restaurant steeds drukker wordt. Enige affiniteit met de Indonesische keuken is een pré.`,`We are a small family business and are looking for people who want to share their input as our restaurant gets busier. Some affinity with Indonesian cuisine is a plus.`)}</p>
        <h2 class="jobs-sub">${t(`Wij bieden`,`We offer`)}</h2>
        <ul class="ticks"><li>${t(`Passend salaris`,`A fair salary`)}</li><li>${t(`Flexibele werkuren`,`Flexible working hours`)}</li><li>${t(`Een leuke, frisse werkomgeving`,`A fun, fresh working environment`)}</li></ul>
        <a class="btn btn-ink" href="mailto:${T}?subject=${encodeURIComponent(t(`Sollicitatie Made's Warung`,`Job application Made's Warung`))}">${t(`Stuur ons een berichtje`,`Send us a message`)}</a>
        <p class="jobs-note">${t(`Vermeld je naam en iets over jezelf — we nemen zo snel mogelijk contact met je op.`,`Include your name and a few words about yourself — we will get back to you as soon as possible.`)}</p>
      </div>
      <figure class="${N(`staff-smile`)}">${M({name:`staff-smile`,alt:t(`Lachend teamlid van Made's Warung achter de toonbank`,`Smiling Made's Warung team member behind the counter`),sizes:`(max-width: 900px) 100vw, 45vw`,priority:!0})}</figure>
    </section>
  `,`inner-page`)}function se(e=`nl`){let{t,L:n}=D(e);return z(e,``,`<section class="not-found section"><p class="eyebrow">404</p><h1>${t(`Deze tafel is <em>leeg.</em>`,`This table is <em>empty.</em>`)}</h1><p>${t(`De pagina die je zoekt bestaat niet.`,`The page you are looking for does not exist.`)}</p><a class="btn btn-ink" href="${n(`/`)}">${t(`Terug naar home`,`Back to home`)}</a></section>`,`inner-page`)}var W=document.querySelector(`#app`),G={"/":H,"/menu":U,"/our-story":re,"/contact":ae,"/catering":ie,"/jobs":oe},K={"/":{title:`Made's Warung Amsterdam | Authentiek Balinees eten`,description:`Authentiek Balinees-Indonesisch eten in Amsterdam-Zuid. Huisgemaakte bumbu's, verse ingrediënten, take-away, dine-in, delivery en catering.`},"/menu":{title:`Menu | Made's Warung Amsterdam`,description:`Bekijk ons menu met Nasi Campur, Balinese kip, rendang, streetfood, vegetarische gerechten en huisgemaakte snacks.`},"/our-story":{title:`Ons verhaal | Made's Warung Amsterdam`,description:`Het verhaal van Made's Warung, van een kleine familiewarung op Bali tot een authentieke Balinese keuken in Amsterdam.`},"/contact":{title:`Contact en openingstijden | Made's Warung Amsterdam`,description:`Je vindt Made's Warung aan de Cornelis Krusemanstraat 3 in Amsterdam. Open van 12:00 tot 20:00, dinsdag gesloten.`},"/catering":{title:`Balinese & Indonesische catering Amsterdam | Made's Warung`,description:`Balinese en Indonesische catering in Amsterdam vanaf 20 personen. Warm bezorgd en klaargezet in rechauds; de volgende dag halen we de kratten weer op.`},"/jobs":{title:`Werken bij | Made's Warung Amsterdam`,description:`Bekijk de vacatures bij Made's Warung Amsterdam en kom werken in ons kleine, betrokken familierestaurant.`}},q=`/`.replace(/\/$/,``);function J(e){return q&&e.startsWith(q)&&(e=e.slice(q.length)||`/`),e.length>1&&e.endsWith(`/`)?e.slice(0,-1):e}var ce={"/":{title:`Made's Warung Amsterdam | Authentic Balinese food`,description:`Authentic Balinese-Indonesian food in Amsterdam South. Homemade bumbu, fresh ingredients, takeaway, dine-in, delivery and catering.`},"/menu":{title:`Menu | Made's Warung Amsterdam`,description:`See our menu with Nasi Campur, Balinese chicken, rendang, street food, vegetarian dishes and homemade snacks.`},"/our-story":{title:`Our story | Made's Warung Amsterdam`,description:`The story of Made's Warung, from a small family warung in Bali to an authentic Balinese kitchen in Amsterdam.`},"/contact":{title:`Contact and opening hours | Made's Warung Amsterdam`,description:`Find Made's Warung at Cornelis Krusemanstraat 3 in Amsterdam. Open 12:00 to 20:00, closed on Tuesdays.`},"/catering":{title:`Balinese & Indonesian catering Amsterdam | Made's Warung`,description:`Balinese and Indonesian catering in Amsterdam for groups of 20 or more. Delivered hot and set up in chafing dishes; we collect the crates the next day.`},"/jobs":{title:`Jobs | Made's Warung Amsterdam`,description:`See the vacancies at Made's Warung Amsterdam and come and work in our small, close-knit family restaurant.`}},le=`https://madeswarungamsterdam.nl`;function ue(e,t){let r=e in K,i=r?(t===`en`?ce:K)[e]:{title:t===`en`?`Page not found | Made's Warung Amsterdam`:`Pagina niet gevonden | Made's Warung Amsterdam`,description:t===`en`?`This page does not exist.`:`Deze pagina bestaat niet.`};document.documentElement.lang=t,document.title=i.title,document.querySelector(`meta[name="description"]`)?.setAttribute(`content`,i.description),document.querySelector(`meta[property="og:title"]`)?.setAttribute(`content`,i.title),document.querySelector(`meta[property="og:description"]`)?.setAttribute(`content`,i.description);let a=document.querySelector(`meta[property="og:locale"]`);if(a||(a=document.createElement(`meta`),a.setAttribute(`property`,`og:locale`),document.head.appendChild(a)),a.setAttribute(`content`,t===`en`?`en_GB`:`nl_NL`),document.querySelectorAll(`link[rel="alternate"][hreflang]`).forEach(e=>e.remove()),!r)return;let o=t=>`${le}${n(t,e)}`;document.querySelector(`link[rel="canonical"]`)?.setAttribute(`href`,o(t));let s=[[`nl`,o(`nl`)],[`en`,o(`en`)],[`x-default`,o(`nl`)]];for(let[e,t]of s){let n=document.createElement(`link`);n.rel=`alternate`,n.hreflang=e,n.href=t,document.head.appendChild(n)}}var de=!1;function fe(e){let t=document.querySelector(`.menu-toggle`),n=document.querySelector(`#mobile-nav`);!t||!n||(t.setAttribute(`aria-expanded`,String(e)),t.textContent=e?document.documentElement.lang===`en`?`Close`:`Sluiten`:`Menu`,Y(),n.hidden=!e,document.body.classList.toggle(`menu-open`,e))}function pe(){let e=document.querySelector(`.menu-toggle`),t=document.querySelector(`#mobile-nav`);!e||!t||(e.addEventListener(`click`,()=>fe(e.getAttribute(`aria-expanded`)!==`true`)),!de&&(de=!0,document.addEventListener(`keydown`,e=>{let t=document.querySelector(`.menu-toggle`);e.key===`Escape`&&t?.getAttribute(`aria-expanded`)===`true`&&(fe(!1),t.focus())})))}function me(){let e=document.querySelectorAll(`.open-status`);if(!e.length)return;let t=new Date(new Date().toLocaleString(`en-US`,{timeZone:`Europe/Amsterdam`})),n=t.getDay(),r=t.getHours()*60+t.getMinutes(),i=n!==2&&r>=720&&r<1200,a=document.documentElement.lang===`en`,o=a?`Closed · opens tomorrow at 12:00`:`Gesloten · morgen vanaf 12:00`;i?o=a?`Open now · until 20:00`:`Nu open · tot 20:00`:n!==2&&r<720?o=a?`Open today from 12:00`:`Vandaag open vanaf 12:00`:(n===1||n===2)&&(o=a?`Closed · reopens on Wednesday`:`Gesloten · woensdag weer open`),e.forEach(e=>{e.classList.toggle(`is-open`,i),e.classList.toggle(`is-closed`,!i);let t=e.querySelector(`[data-open-text]`);t&&(t.textContent=o)})}var he=!1;function Y(){let e=document.querySelector(`[data-header]`)?.offsetHeight??72;document.documentElement.style.setProperty(`--header-h`,`${e}px`)}function ge(){if(Y(),he)return;he=!0;let e=()=>document.querySelector(`[data-header]`)?.classList.toggle(`is-scrolled`,window.scrollY>8);e(),window.addEventListener(`scroll`,e,{passive:!0}),window.addEventListener(`resize`,Y,{passive:!0})}var X=null;function _e(){let e=document.querySelectorAll(`.reveal`);if(X?.disconnect(),window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){e.forEach(e=>e.classList.add(`is-visible`));return}X=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`is-visible`),X?.unobserve(e.target))})},{threshold:.12,rootMargin:`0px 0px -40px`}),e.forEach(e=>X.observe(e))}var Z=null;function Q(){Z?.disconnect(),Z=null;let e=document.querySelector(`.menu-jump`),t=Array.from(document.querySelectorAll(`.menu-jump a[href^="#"]`)),n=Array.from(document.querySelectorAll(`.menu-cat[id]`));if(!e||!t.length||!n.length)return;let r=new Map(t.map(e=>[e.getAttribute(`href`).slice(1),e])),i=``,a=(n,a=!0)=>{if(!(!n||n===i)&&(i=n,t.forEach(e=>{let t=e.getAttribute(`href`)===`#${n}`;e.classList.toggle(`is-active`,t),t?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`)}),a&&e.scrollWidth>e.clientWidth)){let t=r.get(n);if(t){let n=t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,r=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;e.scrollTo({left:Math.max(0,n),behavior:r?`auto`:`smooth`})}}};a(n[0].id,!1),t.forEach(e=>{e.addEventListener(`click`,()=>a(e.getAttribute(`href`).slice(1),!1))});let o=new Set;Z=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting?o.add(e.target.id):o.delete(e.target.id)});let t=n.find(e=>o.has(e.id));t&&a(t.id)},{rootMargin:`-18% 0px -65% 0px`,threshold:0}),n.forEach(e=>Z.observe(e))}var ve=!1;function ye(){if(ve)return;ve=!0;let e=document.querySelector(`.brand img`);!e||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||(e.classList.add(`logo-intro`),e.addEventListener(`animationend`,()=>e.classList.remove(`logo-intro`),{once:!0}))}var be=J(window.location.pathname);function $(e={}){W.classList.add(`is-transitioning`);let n=J(window.location.pathname);be=n;let{lang:r,route:i}=t(n);W.innerHTML=(G[i]??se)(r),W.dataset.route=n,document.body.className=`route-${i===`/`?`home`:i.replaceAll(`/`,`-`)} lang-${r}`,ue(i,r),pe(),me(),ge(),_e(),Q(),x(),e.scrollToTop!==!1&&window.scrollTo({top:0,behavior:`instant`}),requestAnimationFrame(()=>W.classList.remove(`is-transitioning`))}document.addEventListener(`click`,e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let n=e.target.closest(`a[href]`);if(!n)return;let r=new URL(n.href,window.location.href);if(r.origin!==window.location.origin||n.target===`_blank`||r.hash)return;let i=J(r.pathname);t(i).route in G&&(e.preventDefault(),i!==J(window.location.pathname)&&(window.history.pushState({},``,r.pathname),$()))}),window.addEventListener(`popstate`,()=>{J(window.location.pathname)!==be&&$()});var xe=J(window.location.pathname);if(W.dataset.route===xe){let e=t(xe);ue(e.route,e.lang),pe(),me(),ge(),_e(),Q(),x()}else $({scrollToTop:!1});ye();