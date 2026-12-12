# Made's Warung: website

Statische site (Vite + TypeScript, prerendered HTML) voor https://madeswarungamsterdam.nl. Tweetalig: Nederlands op `/…`, Engels op `/en/…`.

## Inhoud aanpassen
- **Prijzen, menu, catering, verhaal:** `src/data.ts` (Nederlands) en daaronder de Engelse teksten. Prijzen staan alleen in het Nederlandse deel; de Engelse versie leest ze daar. Zet bij een prijswijziging ook `mail/feiten.md` gelijk (daar lezen de conceptmails de prijzen).
- **Teksten per pagina:** `src/templates.ts` (`t('Nederlands', 'English')`). **Calculator:** `src/catering-calc.ts`.
- **Foto's:** `public/assets/photos/<naam>.webp` plus `<naam>-sm.webp` (800 px breed). Geen metadata meenemen (`cwebp` doet dat standaard goed).
- **Beveiligingsheaders en caching:** `public/_headers`. CSP en referrer-policy staan als meta in `index.html`.

## Commando's
```
npm run dev      # lokaal ontwikkelen
npm test         # bouwen + QA (12 pagina's, toegankelijkheid, mobiel); vite preview op :4173 moet draaien
npm run deploy   # bouwen en uitrollen naar Cloudflare Pages
```
`npm test` verwacht een draaiende `npm run preview -- --port 4173` en Google Chrome op de standaardplek.

## Hosting
- **Cloudflare Pages**, project `mades-warung` (adres `mades-warung.pages.dev`). Domein en DNS staan in Cloudflare; het domein zelf is geregistreerd bij Squarespace (nameservers wijzen naar Cloudflare).
- Uitrollen vraagt `CLOUDFLARE_API_TOKEN` (alleen Pages: Edit) en `CLOUDFLARE_ACCOUNT_ID` als omgevingsvariabelen. **Sla een token nooit op in een bestand of in de repo.**
- **DNS niet aanpassen zonder na te denken:** de mail van het domein loopt via Google (5 MX-records en een TXT-record in de Cloudflare-zone). Verwijder die niet.
- De oude GitHub Pages-uitrol (`gh-pages`) is niet meer in gebruik.
