// Content 1-op-1 overgenomen van madeswarungamsterdam.nl (menu, catering, over, jobs, contact) — 30-09-2026
export type MenuItem = {
  name: string
  price?: string
  description?: string
}

export type MenuSection = {
  title: string
  note?: string
  items: MenuItem[]
}

export const menuSections: MenuSection[] = [
  {
    title: 'Nasi Campur',
    note: "Bij alle Nasi Campur's kies je tussen nasi putih, nasi kuning, nasi goreng of bami goreng.",
    items: [
      { name: 'Nasi Campur klein', price: '€ 16,50', description: 'Eén soort vlees, twee soorten groenten en 1 sambal goreng telor.' },
      { name: 'Nasi Campur Speciaal', price: '€ 19,50', description: 'Twee soorten vlees, twee soorten groenten en 1 sambal goreng telor.' },
      { name: 'Gado Gado', price: '€ 10,50', description: 'Vegetarische groenteschotel met pindasaus, tahu en een ei.' },
      { name: 'Nasi Campur Vega', price: '€ 16,50', description: 'Drie soorten groenten, tempé of tahu en 1 sambal goreng telor.' },
      { name: 'Nasi Campur 2 pers.', price: '€ 32,50', description: 'Twee soorten vlees, drie soorten groenten, twee saté ayam, satésaus en twee sambal goreng telor.' },
    ],
  },
  {
    title: 'Soep',
    note: 'Geserveerd met nasi putih (witte rijst).',
    items: [
      { name: 'Soto Ayam', price: '€ 9,50', description: 'Indonesische kippensoep gevuld met mihoen, taugé, kip en een ei.' },
      { name: 'Bakso — tot 16:00', price: '€ 11,50', description: 'Soep met runderballetjes, tahu en mihoen.' },
      { name: 'Vegan soep — tot 16:00', price: '€ 9,50', description: 'Dikke kokosbouillon gevuld met taugé, tahu, aardappel en tomaat.' },
    ],
  },
  {
    title: 'Saté',
    items: [
      { name: 'Saté Ayam', price: '€ 9,50', description: 'Vier stokjes saté ayam met satésaus.' },
      { name: 'Saté Lilit', price: '€ 2,50', description: 'Balinese kipsaté van gemalen kipfilet met o.a. citroengras, kokos en limoen (per stokje).' },
    ],
  },
  {
    title: 'Snacks',
    items: [
      { name: 'Lumpia kip', price: '€ 2,50', description: 'Loempia met kip.' },
      { name: 'Lumpia vega', price: '€ 2,50', description: 'Loempia met groenten.' },
      { name: 'Pastei', price: '€ 3,75', description: 'Hartig gevuld gebakje.' },
      { name: 'Risolles', price: '€ 3,75', description: 'Gevulde rol met bechamelsaus.' },
      { name: 'Martabak', price: '€ 4,50', description: 'Gevulde gebakken pannenkoek.' },
      { name: 'Berkedel jagung', price: '€ 4,50', description: 'Maïskoekje.' },
      { name: 'Lemper', price: '€ 3,75', description: 'Kleefrijst met kip in bananenblad.' },
    ],
  },
  {
    title: 'Sayur',
    note: 'Groenten — € 2,75 per 100 gram.',
    items: [
      { name: 'Sambal goreng boontjes', description: 'Sperziebonen in pittige sambal.' },
      { name: 'Taugé tahu', description: 'Gestoofde taugé met tahu.' },
      { name: 'Tumis broccoli', description: 'Geroerbakte broccoli met Balinese kruiden.' },
      { name: 'Terong', description: 'Gebakken aubergine in gekruide saus.' },
      { name: 'Urap', description: 'Gestoomde groenten met gekruide geraspte kokos.' },
      { name: 'Groente van de dag', description: 'Wisselende seizoensgroenten.' },
      { name: 'Tahu curry', description: 'Tahu in milde currysaus.' },
      { name: 'Sambal goreng tempé of tempé manis', description: 'Tempé in pittige of zoete sambal.' },
    ],
  },
  {
    title: 'Ayam',
    note: 'Kip — € 3,75 per 100 gram.',
    items: [
      { name: 'Ayam Kecap', description: 'Zoete kip.' },
      { name: 'Ayam Sisit', description: 'Pittige geplukte kip met kokos en citroengras.' },
      { name: 'Ayam Curry', description: 'Mild pittige kip met kokos-curry.' },
      { name: 'Ayam Betutu', description: 'Balinese kip met 27 verschillende soorten specerijen.' },
    ],
  },
  {
    title: 'Daging',
    note: 'Rundvlees — € 4,75 per 100 gram.',
    items: [
      { name: 'Daging Smoor', description: 'Zoet rundvlees.' },
      { name: 'Daging Rendang', description: 'Mild pittig rundvlees met kokos.' },
      { name: 'Daging Bumbu Bali', description: 'Pittig rundvlees.' },
    ],
  },
  {
    title: 'Streetfood',
    note: 'Tot 16:00.',
    items: [
      { name: 'Empek Empek', price: '€ 11,50', description: 'Viskoekje.' },
      { name: 'Siomay', price: '€ 11,50', description: 'Gestoomde dumplings.' },
      { name: 'Ayam Goreng', price: '€ 12,50', description: 'Gebakken kip.' },
      { name: 'Ikan Goreng', price: '€ 16,50', description: 'Gebakken vis.' },
      { name: 'Pepes Ikan', price: '€ 7,50', description: 'Vis in bananenblad.' },
    ],
  },
  {
    title: 'Toetjes',
    items: [
      { name: 'Spekkoek', price: '€ 3,50', description: 'Gelaagde kruidencake.' },
      { name: 'Pisang Goreng', price: '€ 3,50', description: 'Gebakken banaan.' },
      { name: 'Dadar Gulung', price: '€ 3,50', description: 'Kokospannenkoekrol.' },
    ],
  },
]

export const cateringMenus = [
  { title: 'Menu A', price: '€ 21,50', text: '2 soorten rijst, 2 soorten vlees, 2 soorten groente en sambal telor (ei).', extras: 'Kroepoek, serundeng en sambal.' },
  { title: 'Menu B', price: '€ 26,50', text: '2 soorten rijst, 2 soorten vlees, 3 soorten groente, 2 saté ayam met satésaus en sambal telor (ei).', extras: 'Kroepoek, serundeng en sambal.' },
  { title: 'Menu C', price: '€ 29,50', text: '2 soorten rijst, 3 soorten vlees, 2 soorten groente, tempé of tahu, 2 saté ayam met satésaus en sambal telor (ei).', extras: 'Kroepoek, serundeng, atjar en sambal.' },
  { title: 'Menu D — Vega', price: '€ 18,50', text: '2 soorten rijst, 3 soorten groente, tempé of tahu en sambal telor (ei).', extras: 'Kroepoek, serundeng en sambal.' },
]

export const cateringTableware = { price: '€ 1,50' }

export const cateringDesserts = [
  { name: 'Spekkoek', price: '€ 3,50' },
  { name: 'Dadar Gulung', price: '€ 3,50' },
]

export const storyParagraphs = [
  "Een warung is een kraampje aan de kant van de weg in Indonesië, waar de lokale bevolking koffie drinkt en een hapje eet terwijl de dagelijkse beslommeringen worden besproken. Made's Warung was zo'n kraampje, nog voordat er toerisme was op Bali.",
  'Made Masih, de oudste dochter van het gezin, hielp na school haar grootmoeder en moeder en veranderde de Balinese warung langzaam in een ontmoetingsplaats voor toeristen en locals.',
  'Peter Steenbergen uit Amsterdam vertrok in 1973 met de auto naar Indonesië. Na een prachtige reis van vier maanden kwam hij aan op Bali. In Kuta ontmoetten Peter en Made elkaar in de kleine warung. Ze werden verliefd en na een jaar in het geheim te hebben gedate besloten ze te trouwen. Wil een verliefd stel op Bali trouwen en is het niet zeker of de ouders toestemming geven, dan kunnen ze weglopen: met goedvinden van de vrouw „ontvoert” de man haar. Gelukkig gaf Made\'s familie daarna haar zegen en werd er een officiële bruiloft georganiseerd.',
  'De warung van Made groeide door en transformeerde door de jaren heen tot een van de meest succesvolle restaurants op Bali, zonder de warung-filosofie te verliezen. Een tafel voor één of twee bestaat daar niet: vreemden zitten bij elkaar aan tafel en contact is snel gelegd.',
  'Met inmiddels vijf vestigingen op Bali werd besloten om samen met Kuswati en Bagus Sanou een kleine warung te openen in Amsterdam. Kuswati kwam naar Bali om de recepten en kooktechnieken te leren, terwijl haar man Bagus de winkel verbouwde tot warung.',
  "We bieden authentiek Balinees eten dat minder zoet is dan bij de traditionele Indonesische toko's. Onze bumbu's zijn huisgemaakt en bereid uit verse ingrediënten volgens traditioneel Balinees recept. In onze keuken wordt geen gebruik gemaakt van chemische smaakversterkers.",
  'We hopen dat het je smaakt en wensen je smakelijk eten — oftewel selamat makan.',
]

// Engelse teksten naast de Nederlandse data. Prijzen blijven alleen in de Nederlandse data staan (één bron).
export type MenuSectionEn = { title: string; note?: string; items: { name?: string; description?: string }[] }

export const menuSectionsEn: MenuSectionEn[] = [
  {
    title: 'Nasi Campur',
    note: 'With every Nasi Campur you choose white rice, yellow rice, fried rice or fried noodles.',
    items: [
      { name: 'Nasi Campur Small', description: '1 meat, 2 vegetables and 1 sambal goreng telor (egg in sambal).' },
      { name: 'Nasi Campur Special', description: '2 meats, 2 vegetables and 1 sambal goreng telor.' },
      { name: 'Gado Gado', description: 'Vegetarian vegetable platter with peanut sauce, tofu and an egg.' },
      { name: 'Nasi Campur Veg', description: '3 vegetables, tempeh or tofu and 1 sambal goreng telor.' },
      { name: 'Nasi Campur for 2', description: 'Two meats, three vegetables, two chicken satay with peanut sauce and two sambal goreng telor.' },
    ],
  },
  {
    title: 'Soup',
    note: 'Served with white rice.',
    items: [
      { description: 'Indonesian chicken soup with rice noodles, beansprouts, chicken and an egg.' },
      { name: 'Bakso — until 4 pm', description: 'Soup with beef meatballs, tofu and rice noodles.' },
      { name: 'Vegan soup — until 4 pm', description: 'Thick coconut broth with beansprouts, tofu, potato and tomato.' },
    ],
  },
  {
    title: 'Satay',
    items: [
      { description: 'Four chicken satay sticks with peanut sauce.' },
      { description: 'Balinese satay of minced chicken with lemongrass, coconut and lime (per stick).' },
    ],
  },
  {
    title: 'Snacks',
    items: [
      { name: 'Lumpia chicken', description: 'Spring roll with chicken.' },
      { name: 'Lumpia veg', description: 'Spring roll with vegetables.' },
      { description: 'Savoury filled pastry.' },
      { description: 'Filled roll with béchamel.' },
      { description: 'Filled fried pancake.' },
      { name: 'Berkedel jagung', description: 'Corn fritter.' },
      { description: 'Sticky rice with chicken in banana leaf.' },
    ],
  },
  {
    title: 'Vegetables',
    note: 'Vegetables — €2.75 per 100 grams.',
    items: [
      { name: 'Sambal goreng green beans', description: 'Green beans in spicy sambal.' },
      { name: 'Taugé tahu', description: 'Stewed beansprouts with tofu.' },
      { description: 'Stir-fried broccoli with Balinese spices.' },
      { description: 'Fried aubergine in spiced sauce.' },
      { description: 'Steamed vegetables with spiced grated coconut.' },
      { name: 'Vegetable of the day', description: 'Changing seasonal vegetables.' },
      { description: 'Tofu in mild curry sauce.' },
      { name: 'Sambal goreng tempé or tempé manis', description: 'Tempeh in spicy or sweet sambal.' },
    ],
  },
  {
    title: 'Chicken · Ayam',
    note: 'Chicken — €3.75 per 100 grams.',
    items: [
      { description: 'Sweet chicken in soy sauce.' },
      { description: 'Spicy pulled chicken with coconut and lemongrass.' },
      { description: 'Mildly spicy chicken in coconut curry.' },
      { description: 'Balinese chicken with 27 different spices.' },
    ],
  },
  {
    title: 'Beef · Daging',
    note: 'Beef — €4.75 per 100 grams.',
    items: [
      { description: 'Sweet stewed beef.' },
      { description: 'Mildly spicy beef slow-cooked in coconut.' },
      { description: 'Spicy beef in Balinese spice mix.' },
    ],
  },
  {
    title: 'Streetfood',
    note: 'Until 4 pm.',
    items: [
      { description: 'Fish cake.' },
      { description: 'Steamed dumplings.' },
      { description: 'Fried chicken.' },
      { description: 'Fried fish.' },
      { description: 'Fish in banana leaf.' },
    ],
  },
  {
    title: 'Desserts',
    items: [
      { description: 'Layered spice cake.' },
      { description: 'Fried banana.' },
      { description: 'Coconut pancake roll.' },
    ],
  },
]

export const cateringMenusEn = [
  { title: 'Menu A', text: '2 types of rice, 2 meats, 2 vegetables and sambal telor (egg).', extras: 'Kroepoek (prawn crackers), serundeng (spiced coconut) and sambal.' },
  { title: 'Menu B', text: '2 types of rice, 2 meats, 3 vegetables, 2 chicken satay with peanut sauce and sambal telor (egg).', extras: 'Kroepoek, serundeng and sambal.' },
  { title: 'Menu C', text: '2 types of rice, 3 meats, 2 vegetables, tempeh or tofu, 2 chicken satay with peanut sauce and sambal telor (egg).', extras: 'Kroepoek, serundeng, atjar (pickled vegetables) and sambal.' },
  { title: 'Menu D — Veg', text: '2 types of rice, 3 vegetables, tempeh or tofu and sambal telor (egg).', extras: 'Kroepoek, serundeng and sambal.' },
]

export const storyParagraphsEn = [
  "A warung is a small roadside stall in Indonesia where locals drink coffee and eat a snack while talking about everyday life. Made's Warung was just such a stall, long before there was tourism in Bali.",
  'Made Masih, the eldest daughter of the family, helped her grandmother and mother after school and slowly turned the Balinese warung into a meeting place for tourists and locals.',
  'Peter Steenbergen from Amsterdam set off by car for Indonesia in 1973. After a wonderful four-month journey he arrived in Bali. In Kuta, Peter and Made met in the little warung. They fell in love and, after a year of dating in secret, decided to marry. When a couple in love in Bali want to marry and it is not certain the parents will agree, they can elope: with the woman’s consent, the man “kidnaps” her. Fortunately Made’s family gave their blessing afterwards and an official wedding was held.',
  'Made’s warung grew and over the years became one of the most successful restaurants in Bali, without losing the warung philosophy. A table for one or two does not exist there: strangers sit together at the same table and it is easy to strike up a conversation.',
  'With five locations in Bali by now, it was decided to open a small warung in Amsterdam together with Kuswati and Bagus Sanou. Kuswati came to Bali to learn the recipes and cooking techniques, while her husband Bagus turned the shop into a warung.',
  'We serve authentic Balinese food that is less sweet than at traditional Indonesian toko’s. Our bumbu (spice pastes) are homemade and prepared from fresh ingredients following traditional Balinese recipes. No chemical flavour enhancers are used in our kitchen.',
  'We hope you enjoy it and wish you a good meal — or as we say, selamat makan.',
]
