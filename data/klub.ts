/*
  Main klub — lokal 01 (prizemlje, centar), glavni podijum. Zasebna strana /klub.
  Tekst je klijentov (engleski, stigao 01.12.2026, preveden; isti kao u data/onama.ts i opisu u lokali.ts).
  Ne dopisivati činjenice. Radno vreme kluba još nije potvrđeno, zato ga nema.
  Fotke: klub-* sa Drive-a (02.12.2026, sigurno Karađorđeva); club-1..7 su starije, nije potvrđeno
  da li su iz Karađorđeve ili sa splava (otvoreno pitanje), pa idu na kraj karusela i u galeriju.
*/

const P = (w: number, h: number) => ({ w, h });
const G = "/images/galerija/";

export const klub = {
  naziv: "Main klub",
  podnaslov: "Glavni podijum ostaje srce kluba.",
  pasusi: [
    "Lokalni rezidenti i strani gosti, program koji ide kroz house, disco, techno, electro, breaks i mnogo toga između.",
    "Osnovan 2009, 20/44 je 15 godina proveo na splavu na Savi i postao jedna od najprepoznatljivijih klupskih institucija Beograda. 2024. seli se u novi dom u Karađorđevoj 44 i u novi prostor donosi isti duh, poznata lica i muzički identitet.",
  ],
  oznake: ["House", "Disco", "Techno", "Electro", "Breaks"],
  mesto: "Karađorđeva 44 · Prizemlje",
  vreme: "Lokalni rezidenti i strani gosti",
  ritam: [
    { kad: "Lokalni", sta: "Rezidenti" },
    { kad: "Strani", sta: "Gosti" },
  ],
  zavrsna: "Glavni podijum ostaje srce kluba.",
  poster: {
    src: G + "klub-kugla-laseri.jpg",
    alt: "Disko kugla i crveni laseri iznad podijuma",
    pozicija: "50% 35%",
    ...P(1336, 2000),
  },
  slike: [
    { src: G + "klub-prvi-red.jpg", alt: "Prvi red ispred DJ pulta u crvenom svetlu", ...P(2000, 1336) },
    { src: G + "klub-ruka-plavo.jpg", alt: "Ruka u vazduhu pod plavim reflektorima", ...P(2000, 1336) },
    { src: G + "klub-svetla.jpg", alt: "Pun podijum, crveni zraci preko publike", ...P(2000, 1336) },
    { src: G + "klub-ruke-gore.jpg", alt: "Ruke gore na podijumu, crveno svetlo", ...P(2000, 1336) },
    { src: G + "klub-ruke-kugla.jpg", alt: "Publika ispod disko kugle i crvenih neonskih linija", ...P(1336, 2000) },
    { src: G + "klub-torbica.jpg", alt: "Detalj: torbica i tetovaža u crvenom svetlu", ...P(1336, 2000) },
    { src: "/images/club-1.jpg", alt: "Podijum pod plavim laserima i crvenim zavesama", ...P(1836, 1072) },
    { src: "/images/club-6.jpg", alt: "DJ-evi i publika ispred zida sa plakatima", ...P(1170, 780) },
    { src: "/images/club-2.jpg", alt: "Pogled odozgo na DJ pult i publiku", ...P(1170, 1560) },
  ],
  vise: [
    { src: "/images/club-7.jpg", alt: "DJ za pultom u pokretu, topla svetla", ...P(1170, 782) },
    { src: "/images/club-5.jpg", alt: "Portret DJ-a ispred betonskog zida", ...P(1170, 1560) },
    { src: "/images/club-4.jpg", alt: "DJ sa kačketom za pultom, tragovi svetla", ...P(1170, 1560) },
    { src: "/images/club-3.jpg", alt: "Publika i DJ u mraku", ...P(1170, 1560) },
  ],
} as const;
