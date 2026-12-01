/*
  Studio Štajga — lokal 06 (2. sprat, levo). Zasebna strana /stajga.
  Copy je klijentov (dostavljen 01.12.2026 na ćirilici), ovde preslovljen na latinicu
  jer je ceo sajt na latinici; sadržaj nije menjan.
  Fotke: za sada samo jedna (public/images/lokal-studio-stajga.jpg); karusel čeka nove.
*/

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
    src: "/images/lokal-studio-stajga.jpg",
    alt: "Tri stara televizora jedan na drugom u ljubičastom svetlu Studija Štajga",
    pozicija: "50% 40%",
  },
} as const;
