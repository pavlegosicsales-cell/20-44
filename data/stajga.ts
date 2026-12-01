/*
  Studio Štajga — lokal 06 (2. sprat, levo). Zasebna strana /stajga.
  Copy je klijentov (dostavljen 01.12.2026 na ćirilici), ovde preslovljen na latinicu
  jer je ceo sajt na latinici; sadržaj nije menjan.
  Fotke: originali u brand assets/stajga/ (stigle 01.12.2026), web verzije u public/images/stajga/.
*/

const P = (w: number, h: number) => ({ w, h });

export const stajga = {
  naziv: "Studio Štajga",
  podnaslov:
    "Studio Štajga je autorski kreativni prostor koji povezuje muziku, film, dizajn i različite umetničke prakse kroz saradnju, razmenu ideja i znanja.",
  pasusi: [
    "Smeštena u ljubičastom ambijentu sa pogledom na jedno od najlepših beogradskih arhitektonskih zdanja, zgradu Geozavoda, Štajga tokom dana nudi prostor za kreativni rad, kovorking i razvijanje novih projekata, dok sa dolaskom večeri menja svoj ritam i postaje mesto susreta muzike, druženja i drugačijih umetničkih izraza.",
    "Kroz radionice, masterklasove, panel-diskusije, džem-sesije, male koncerte, filmske projekcije i DJ nastupe, Štajga spaja pop kulturu i eksperimentalni duh. Verujemo da umetničko delo nije samo njegov konačni oblik, već čitav proces koji mu prethodi. Zato podjednako vrednujemo istraživanje, eksperimentisanje, razmenu znanja i iskustava, kao i sve nevidljive faze stvaranja koje prethode finalnom rezultatu.",
    "Svojim intimnim karakterom, prostor je pogodan i za manje proslave, rođendane, privatna okupljanja i posebne muzičke događaje, poput preslušavanja novih albuma.",
  ],
  // Formati iz klijentovog teksta
  formati: ["Radionice", "Masterklasovi", "Panel-diskusije", "Džem-sesije", "Mali koncerti", "Filmske projekcije", "DJ nastupi"],
  mesto: "Karađorđeva 44 · 2. sprat",
  vreme: "Kreativni rad tokom dana · Muzika uveče",
  // Dan i veče iz drugog pasusa
  ritam: [
    { kad: "Dan", sta: "Kovorking" },
    { kad: "Veče", sta: "Muzika" },
  ],
  poster: {
    src: "/images/stajga/stj-bend-uzivo.jpg",
    alt: "Bend svira uživo ispod kosog krova Štajge, ljubičasto i narandžasto svetlo",
    pozicija: "42% 50%",
  },
  slike: [
    { src: "/images/stajga/stj-publika.jpg", alt: "Puna Štajga uveče, publika uz bar u crvenom i ljubičastom svetlu", ...P(1600, 1118) },
    { src: "/images/stajga/stj-bend-uzivo.jpg", alt: "Mali koncert: bas, gitara i didžeridu ispod kosog krova", ...P(1600, 1067) },
    { src: "/images/stajga/stj-dj-pult.jpg", alt: "DJ za pultom, publika igra iza njega", ...P(1600, 1117) },
    { src: "/images/stajga/stj-sintisajzeri.jpg", alt: "Dvojica za sintisajzerima i drum mašinom, disko kugla na stolu", ...P(1600, 1067) },
    { src: "/images/stajga/stj-dj-odozgo.jpg", alt: "DJ set odozgo: mikseta, disko kugla i šljokice na stolu", ...P(1066, 1600) },
    { src: "/images/stajga/stj-ljudi-vece.jpg", alt: "Gosti u razgovoru pod ljubičastim svetlom i grednim krovom", ...P(1600, 1061) },
    { src: "/images/lokal-studio-stajga.jpg", alt: "Tri stara televizora jedan na drugom u ljubičastom svetlu", ...P(1200, 1600) },
    { src: "/images/stajga/stj-detalj-biljke.jpg", alt: "Biljke i vaza na polici u ljubičastom svetlu", ...P(1066, 1600) },
    { src: "/images/stajga/stj-pogled-grad.jpg", alt: "Pogled iz Štajge na zgradu Geozavoda u sumrak", ...P(1600, 1168) },
  ],
} as const;
