/*
  Sve fotografije sajta na jednom mestu, za /galerija i filtere po lokalima.
  `lokal` je slug iz data/lokali.ts, ili "kuca" za detalje koji ne pripadaju jednom lokalu
  (hodnik, neon, stari putokaz sa splava).

  Nove fotke (02.12.2026, Drive „2044 fotke za sajt"): originali stoje van repoa u `20/slike/`
  (TIFF-ovi do 37 MB), web verzije u public/images/galerija/ (najduža strana 2000px, q80).
  Fotke lokala sa svojim stranama se ne dupliraju ovde: uzimaju se iz data/gore.ts,
  data/opservatorijum.ts i data/stajga.ts.
*/

import { gore } from "@/data/gore";
import { opservatorijum } from "@/data/opservatorijum";
import { stajga } from "@/data/stajga";
import { prkos } from "@/data/prkos";
import { vukosava } from "@/data/vukosava";

export type Fotka = { src: string; alt: string; w: number; h: number; lokal: string };

const G = "/images/galerija/";

const klub: Fotka[] = [
  { src: G + "klub-kugla-laseri.jpg", alt: "Disko kugla i crveni laseri iznad podijuma", w: 1336, h: 2000, lokal: "main-klub" },
  { src: G + "klub-prvi-red.jpg", alt: "Prvi red ispred DJ pulta u crvenom svetlu", w: 2000, h: 1336, lokal: "main-klub" },
  { src: G + "klub-ruka-plavo.jpg", alt: "Ruka u vazduhu pod plavim reflektorima", w: 2000, h: 1336, lokal: "main-klub" },
  { src: G + "klub-svetla.jpg", alt: "Pun podijum, crveni zraci preko publike", w: 2000, h: 1336, lokal: "main-klub" },
  { src: G + "klub-ruke-gore.jpg", alt: "Ruke gore na podijumu, crveno svetlo", w: 2000, h: 1336, lokal: "main-klub" },
  { src: G + "klub-ruke-kugla.jpg", alt: "Publika ispod disko kugle i crvenih neonskih linija", w: 1336, h: 2000, lokal: "main-klub" },
  { src: G + "klub-torbica.jpg", alt: "Detalj: torbica i tetovaža u crvenom svetlu", w: 1336, h: 2000, lokal: "main-klub" },
  { src: "/images/club-1.jpg", alt: "Podijum pod plavim laserima i crvenim zavesama", w: 1836, h: 1072, lokal: "main-klub" },
  { src: "/images/club-6.jpg", alt: "DJ-evi i publika ispred zida sa plakatima", w: 1170, h: 780, lokal: "main-klub" },
  { src: "/images/club-2.jpg", alt: "Pogled odozgo na DJ pult i publiku", w: 1170, h: 1560, lokal: "main-klub" },
  { src: "/images/club-7.jpg", alt: "DJ za pultom u pokretu, topla svetla", w: 1170, h: 782, lokal: "main-klub" },
  { src: "/images/club-5.jpg", alt: "Portret DJ-a ispred betonskog zida", w: 1170, h: 1560, lokal: "main-klub" },
  { src: "/images/club-4.jpg", alt: "DJ sa kačketom za pultom, tragovi svetla", w: 1170, h: 1560, lokal: "main-klub" },
  { src: "/images/club-3.jpg", alt: "Publika i DJ u mraku", w: 1170, h: 1560, lokal: "main-klub" },
];

const basta: Fotka[] = [
  { src: G + "basta-koncert-3.jpg", alt: "Koncert u bašti odozgo, puna bašta i crvene LED linije na lozi", w: 2000, h: 2000, lokal: "basta" },
  { src: G + "basta-koncert-1.jpg", alt: "Bend svira u bašti, publika pod plavim i žutim svetlom", w: 2000, h: 1500, lokal: "basta" },
  { src: G + "basta-koncert-2.jpg", alt: "Bašta iz ugla, bend i publika između crvenih LED linija", w: 2000, h: 1500, lokal: "basta" },
  { src: G + "basta-koncert-4.jpg", alt: "Gitaristi na bini u bašti, publika u ljubičastom svetlu", w: 2000, h: 1500, lokal: "basta" },
  { src: G + "basta-mural.jpg", alt: "Gužva u bašti ispod murala sa velikim očima", w: 2000, h: 1125, lokal: "basta" },
  { src: G + "basta-vece.jpg", alt: "Stolovi u bašti uveče, crvene LED linije duž zida", w: 960, h: 1280, lokal: "basta" },
  { src: G + "basta-noc.jpg", alt: "Prazna bašta noću, mural i barske stolice u crvenom svetlu", w: 1125, h: 2000, lokal: "basta" },
  { src: G + "basta-dan.jpg", alt: "Prazna bašta danju: beton, biljke i mural uz zid", w: 1125, h: 2000, lokal: "basta" },
];

const kuca: Fotka[] = [
  { src: G + "kuca-tabla-ponton.jpg", alt: "Stari putokaz: 20/44 klub, ponton", w: 1500, h: 2000, lokal: "kuca" },
  { src: G + "kuca-harmony.jpg", alt: "Neon „harmony of chaos\" iznad ulaza", w: 1500, h: 2000, lokal: "kuca" },
  { src: G + "kuca-hodnik.jpg", alt: "Gužva u hodniku pod crvenim neonskim linijama", w: 1336, h: 2000, lokal: "kuca" },
];


const ostali: Fotka[] = [
  { src: "/images/lokal-bar-44.jpg", alt: "Bar 44", w: 1600, h: 1065, lokal: "bar-44" },
];

const izStrane = (slike: readonly { src: string; alt: string; w: number; h: number }[], lokal: string): Fotka[] =>
  slike.map((s) => ({ src: s.src, alt: s.alt, w: s.w, h: s.h, lokal }));

const grupe: Fotka[][] = [
  klub,
  basta,
  izStrane(gore.slike, "lounge-bar"),
  izStrane(opservatorijum.slike, "opservatorijum"),
  izStrane(stajga.slike, "studio-stajga"),
  izStrane([{ src: prkos.poster.src, alt: prkos.poster.alt, w: 1333, h: 2000 }, ...prkos.slike, ...prkos.vise], "prkos-bar"),
  izStrane([vukosava.poster, ...vukosava.slike, ...vukosava.vise], "vukosava-bar"),
  kuca,
  ostali,
];

/* „Sve": naizmenično iz svake grupe (klub, bašta, GORE, …), da se prostori mešaju
   umesto da idu u blokovima. Unutar filtera ostaje redosled iz grupe. */
function naizmenicno(g: Fotka[][]): Fotka[] {
  const out: Fotka[] = [];
  const max = Math.max(...g.map((x) => x.length));
  for (let i = 0; i < max; i++) for (const x of g) if (x[i]) out.push(x[i]);
  // ista fotka može biti i poster i u karuselu: bez duplikata
  return out.filter((f, i) => out.findIndex((o) => o.src === f.src) === i);
}

export const fotke = naizmenicno(grupe);

/* Redosled filtera; prikazuju se samo oni koji imaju bar jednu fotku. */
export const filteri: { kljuc: string; naziv: string }[] = [
  { kljuc: "main-klub", naziv: "Main klub" },
  { kljuc: "basta", naziv: "Bašta" },
  { kljuc: "lounge-bar", naziv: "GORE Lounge" },
  { kljuc: "opservatorijum", naziv: "Opservatorijum" },
  { kljuc: "studio-stajga", naziv: "Studio Štajga" },
  { kljuc: "vukosava-bar", naziv: "Vukosava" },
  { kljuc: "bar-44", naziv: "Bar 44" },
  { kljuc: "prkos-bar", naziv: "Prkos bar" },
  { kljuc: "kuca", naziv: "Detalji kuće" },
].filter((f) => fotke.some((x) => x.lokal === f.kljuc));
